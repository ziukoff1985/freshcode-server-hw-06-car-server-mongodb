const Yup = require('yup');
// ----------------------------------

// General schemas
const STRING_SCHEMA_REQUIRED = Yup.string();
const STRING_SCHEMA_NULLABLE = Yup.string().nullable();
const NUMBER_SCHEMA_NULLABLE = Yup.number().nullable();
const BOOLEAN_SCHEMA_NULLABLE = Yup.boolean().nullable();

// Pagination
const PAGINATION_VALIDATION_SCHEMA = Yup.object().shape({
    limit: Yup.number().min(1).max(100).required(),
    offset: Yup.number().min(0).required(),
});

// Entity schemas
const NEW_CAR_VALIDATION_SCHEMA = Yup.object().shape({
    // id: STRING_SCHEMA_NULLABLE,
    brand: STRING_SCHEMA_REQUIRED,
    model: STRING_SCHEMA_REQUIRED,
    year: NUMBER_SCHEMA_NULLABLE.min(1900).max(new Date().getFullYear()),
    color: STRING_SCHEMA_REQUIRED,
    engine_type: STRING_SCHEMA_REQUIRED,
    bodywork_type: STRING_SCHEMA_REQUIRED,
    gear_type: STRING_SCHEMA_REQUIRED,
    new: BOOLEAN_SCHEMA_NULLABLE,
    logo: STRING_SCHEMA_NULLABLE,
    type: STRING_SCHEMA_REQUIRED,
});

const PATCH_CAR_VALIDATION_SCHEMA = Yup.object().shape({
    brand: STRING_SCHEMA_NULLABLE,
    model: STRING_SCHEMA_NULLABLE,
    year: NUMBER_SCHEMA_NULLABLE.min(1900).max(new Date().getFullYear()),
    color: STRING_SCHEMA_NULLABLE,
    engine_type: STRING_SCHEMA_NULLABLE,
    bodywork_type: STRING_SCHEMA_NULLABLE,
    gear_type: STRING_SCHEMA_NULLABLE,
    new: BOOLEAN_SCHEMA_NULLABLE,
    logo: STRING_SCHEMA_NULLABLE,
    typeId: STRING_SCHEMA_NULLABLE,
});

const NEW_TYPE_VALIDATION_SCHEMA = Yup.object().shape({
    type: STRING_SCHEMA_REQUIRED,
});

const PATCH_TYPE_VALIDATION_SCHEMA = Yup.object().shape({
    type: STRING_SCHEMA_NULLABLE,
});

module.exports = {
    PAGINATION_VALIDATION_SCHEMA,
    NEW_CAR_VALIDATION_SCHEMA,
    PATCH_CAR_VALIDATION_SCHEMA,
    NEW_TYPE_VALIDATION_SCHEMA,
    PATCH_TYPE_VALIDATION_SCHEMA,
};
