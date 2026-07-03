const { ValidationError } = require('yup');
// -------------------------------
const { deleteLogoFile } = require('../utils/deleteLogoFile');
// -------------------------------

const validationErrorHandler = async (err, req, res, next) => {
    if (err instanceof ValidationError) {
        if (req.file) {
            console.log(
                `[Validation Shield] Cleaning up uploaded file: ${req.file.filename}`,
            );
            // Delete just uploaded logo file if validation error happens
            await deleteLogoFile(req.file.filename);
        }

        return res.status(400).send({
            errors: [
                {
                    title: 'Validation Error',
                    detail: err.errors,
                },
            ],
        });
    }

    next(err);
};

const errorHandler = async (err, req, res, next) => {
    if (req.file) {
        console.log(
            `[Error Shield] Cleaning up uploaded file: ${req.file.filename}`,
        );
        // Delete just uploaded logo file if error happens
        await deleteLogoFile(req.file.filename);
    }

    if (res.headersSent) {
        return;
    }

    if (err.code === 11000) {
        const field = Object.keys(err.keyPattern)[0];
        const value = err.keyValue[field];

        return res.status(400).send({
            errors: [
                {
                    title: 'Duplicate Error',
                    detail: `${field} "${value}" already exists`,
                },
            ],
        });
    }

    res.status(err?.status ?? 500).send({
        errors: [
            {
                title: err?.message ?? 'Internal Server Error',
            },
        ],
    });
};

module.exports = {
    validationErrorHandler,
    errorHandler,
};
