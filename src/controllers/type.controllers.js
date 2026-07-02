const createError = require('http-errors');
const mongoose = require('mongoose');
// --------------------------------
const { Type } = require('../models/index');
// --------------------------------

class TypeController {
    async getAllTypes(req, res, next) {
        try {
            const { limit, offset } = req.pagination;

            const total = await Type.countDocuments();

            const types = await Type.find()
                .sort({ _id: 1 })
                .limit(limit)
                .skip(offset);
            if (!types) {
                return next(createError(404, 'Types not found'));
            }

            console.log(`Result is: ${JSON.stringify(types, null, 2)}`);
            res.status(200).json({
                data: types,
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

    async getTypeById(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createError(400, 'Invalid Type ID format'));
            }

            const type = await Type.findOne({ _id: id });
            if (!type) {
                return next(createError(404, 'Type not found'));
            }

            console.log(`Result is: ${JSON.stringify(type, null, 2)}`);
            res.status(200).json({
                data: type,
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async createType(req, res, next) {
        try {
            const { body } = req;

            const newType = await Type.create(body);

            console.log(`Result is: ${JSON.stringify(newType, null, 2)}`);
            res.status(201).json({
                data: newType,
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async patchType(req, res, next) {
        try {
            const { id } = req.params;
            const { body } = req;

            const updatedType = await Type.findOneAndUpdate(
                {
                    _id: id,
                },
                body,
                {
                    returnDocument: 'after',
                },
            );

            if (!updatedType) {
                return next(createError(404, 'Type not found'));
            }

            console.log(
                `Patched type is: ${JSON.stringify(updatedType, null, 2)}`,
            );
            res.status(200).json({
                data: updatedType,
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }

    async deleteType(req, res, next) {
        try {
            const { id } = req.params;

            const deletedType = await Type.findOneAndDelete({ _id: id });
            if (!deletedType) {
                return next(createError(404, 'Type not found'));
            }

            console.log(
                `Deleted type is: ${JSON.stringify(deletedType, null, 2)}`,
            );
            res.status(200).json({
                message: 'Type deleted successfully',
            });
        } catch (error) {
            console.error(error.message);
            next(error);
        }
    }
}

module.exports = new TypeController();
