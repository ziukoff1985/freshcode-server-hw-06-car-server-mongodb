const createError = require('http-errors');
const mongoose = require('mongoose');
// --------------------------------
const { Car, Type } = require('../models/index');
const { deleteLogoFile } = require('../utils/deleteLogoFile');
// --------------------------------

class CarController {
    async getAllCars(req, res, next) {
        try {
            const { limit, offset } = req.pagination;
            const { brand, color } = req.query;

            // Dynamic object for filteration
            const filter = {};
            if (brand) {
                filter.brand = { $regex: brand, $options: 'i' };
            }
            if (color) {
                filter.color = { $regex: color, $options: 'i' };
            }

            // Get total number of cars including filtered
            const total = await Car.countDocuments(filter);

            const cars = await Car.aggregate([
                {
                    $match: filter,
                },
                {
                    $lookup: {
                        from: 'types',
                        localField: 'typeId',
                        foreignField: '_id',
                        as: 'carType',
                    },
                },
                {
                    $unwind: '$carType',
                },
                {
                    $project: {
                        _id: 1,
                        brand: 1,
                        model: 1,
                        year: 1,
                        color: 1,
                        engine_type: 1,
                        bodywork_type: 1,
                        gear_type: 1,
                        new: 1,
                        logo: 1,
                        carType: '$carType.type',
                    },
                },
                {
                    $sort: {
                        year: -1,
                    },
                },
                {
                    $skip: offset,
                },
                {
                    $limit: limit,
                },
            ]);

            if (!cars.length) {
                return next(createError(404, 'Cars not found'));
            }

            console.log(`Result is: ${JSON.stringify(cars, null, 2)}`);

            // Full info for usability on frontend
            res.status(200).json({
                data: cars,
                meta: {
                    total,
                    limit,
                    offset,
                },
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async getCarById(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createError(400, 'Invalid Car ID format'));
            }

            const car = await Car.aggregate([
                {
                    $match: {
                        _id: new mongoose.Types.ObjectId(id),
                    },
                },
                {
                    $lookup: {
                        from: 'types',
                        localField: 'typeId',
                        foreignField: '_id',
                        as: 'carType',
                    },
                },
                {
                    $unwind: '$carType',
                },
                {
                    $project: {
                        _id: 1,
                        brand: 1,
                        model: 1,
                        year: 1,
                        color: 1,
                        engine_type: 1,
                        bodywork_type: 1,
                        gear_type: 1,
                        new: 1,
                        logo: 1,
                        carType: '$carType.type',
                    },
                },
            ]);

            if (!car.length) {
                return next(createError(404, 'Car not found'));
            }

            console.log(`Result is: ${JSON.stringify(car, null, 2)}`);

            // For usability on frontend
            res.status(200).json({
                data: car[0],
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    // Get cars stats by type
    async getCarsStatsByType(req, res, next) {
        try {
            const stats = await Car.aggregate([
                {
                    $lookup: {
                        from: 'types',
                        localField: 'typeId',
                        foreignField: '_id',
                        as: 'typeInfo',
                    },
                },
                { $unwind: '$typeInfo' },
                {
                    $group: {
                        _id: '$typeInfo._id',
                        type: { $first: '$typeInfo.type' },
                        count: { $sum: 1 },
                    },
                },
                {
                    $project: {
                        _id: 0,
                        type: 1,
                        count: 1,
                    },
                },
                {
                    $sort: {
                        count: -1,
                    },
                },
            ]);

            console.log(`Result is: ${JSON.stringify(stats, null, 2)}`);
            res.status(200).json({
                data: stats,
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async createCar(req, res, next) {
        try {
            const { body, file } = req;

            const type = await Type.findOne({ type: body.type });
            if (!type) {
                return next(createError(404, 'Type not found'));
            }

            const newCar = await Car.create({
                ...body,
                typeId: type._id,
            });

            console.log(`Created car is: ${JSON.stringify(newCar, null, 2)}`);
            res.status(201).json({
                data: newCar,
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async patchCar(req, res, next) {
        try {
            const { id } = req.params;
            const { body } = req;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createError(400, 'Invalid Car ID format'));
            }

            const currentCar = await Car.findById(id);
            if (!currentCar) {
                return next(createError(404, 'Car not found'));
            }

            if (body.type) {
                const type = await Type.findOne({ type: body.type });
                if (!type) {
                    return next(createError(404, 'Type not found'));
                }
                body.typeId = type._id;
            }

            // If new logo file uploaded - delete previously saved one
            if (req.file && currentCar.logo) {
                await deleteLogoFile(currentCar.logo);
            }

            const updatedCar = await Car.findOneAndUpdate({ _id: id }, body, {
                returnDocument: 'after',
            });

            console.log(
                `Patched car is: ${JSON.stringify(updatedCar, null, 2)}`,
            );
            res.status(200).json({
                data: updatedCar,
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async deleteCar(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createError(400, 'Invalid Car ID format'));
            }

            const deletedCar = await Car.findOneAndDelete({ _id: id });
            if (!deletedCar) {
                return next(createError(404, 'Car not found'));
            }

            console.log(
                `Deleted car is: ${JSON.stringify(deletedCar, null, 2)}`,
            );
            res.status(200).json({
                message: 'Car deleted successfully',
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }
}

module.exports = new CarController();
