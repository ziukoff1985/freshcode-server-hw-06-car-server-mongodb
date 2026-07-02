const createError = require('http-errors');
const mongoose = require('mongoose');
// --------------------------------
const { Car, Type } = require('../models/index');
// --------------------------------

class CarController {
    async getAllCars(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const cars = await Car.aggregate([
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
            res.status(200).json(cars);
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async getCarById(req, res, next) {
        try {
            const { id } = req.params;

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
            res.status(200).json(car);
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async getCarByBrand(req, res, next) {
        try {
            const { brand } = req.query;

            if (!brand) {
                return next(createError(400, 'Brand query is required'));
            }

            const carByBrand = await Car.aggregate([
                {
                    $match: {
                        brand: { $regex: new RegExp(brand, 'i') },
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

            if (!carByBrand.length) {
                return next(createError(404, 'No cars found'));
            }

            console.log(`Result is: ${JSON.stringify(carByBrand, null, 2)}`);
            res.status(200).json(carByBrand);
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async getCarByColor(req, res, next) {
        try {
            const { color } = req.query;

            if (!color) {
                return next(createError(400, 'Color query is required'));
            }

            const carByColor = await Car.aggregate([
                {
                    $match: {
                        color: { $regex: new RegExp(color, 'i') },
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

            if (!carByColor.length) {
                return next(createError(404, 'No cars found'));
            }

            console.log(`Result is: ${JSON.stringify(carByColor, null, 2)}`);
            res.status(200).json(carByColor);
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async createCar(req, res, next) {
        try {
            const { body } = req;

            const type = await Type.findOne({ type: body.type });
            if (!type) {
                return next(createError(404, 'Type not found'));
            }

            const newCar = await Car.create({
                ...body,
                typeId: type._id,
            });

            console.log(`Result is: ${JSON.stringify(newCar, null, 2)}`);
            res.status(201).json(newCar);
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async patchCar(req, res, next) {
        try {
            const { id } = req.params;
            const { body } = req;

            if (body.type) {
                const type = await Type.findOne({ type: body.type });
                if (!type) {
                    return next(createError(404, 'Type not found'));
                }
                body.typeId = type._id;
            }

            const updatedCar = await Car.findOneAndUpdate({ _id: id }, body, {
                returnDocument: 'after',
            });

            if (!updatedCar) {
                return next(createError(404, 'Car not found'));
            }

            console.log(
                `Patched car is: ${JSON.stringify(updatedCar, null, 2)}`,
            );
            res.status(200).json(updatedCar);
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async deleteCar(req, res, next) {
        try {
            const { id } = req.params;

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
