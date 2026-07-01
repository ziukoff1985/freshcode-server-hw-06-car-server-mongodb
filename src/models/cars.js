const mongoose = require('mongoose');
// ----------------------------------
const { Schema } = mongoose;
// ----------------------------------

const carsSchema = new Schema(
    {
        brand: {
            type: String,
            required: true,
        },
        model: {
            type: String,
            required: true,
        },
        year: {
            type: Number,
            // required: true,
            min: 1900,
            max: new Date().getFullYear(),
            default: new Date().getFullYear(),
        },
        color: {
            type: String,
            required: true,
        },
        engine_type: {
            type: String,
            required: true,
        },
        bodywork_type: {
            type: String,
            required: true,
        },
        gear_type: {
            type: String,
            required: true,
        },
        new: {
            type: Boolean,
            // required: true,
            default: true,
        },
        logo: {
            type: String,
            default: null,
        },
        typeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Type',
            required: true,
            // default: null,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

const Car = mongoose.model('Car', carsSchema);

module.exports = Car;
