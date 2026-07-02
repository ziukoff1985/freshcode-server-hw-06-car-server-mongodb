const { Router } = require('express');
// ----------------------------------
const typesController = require('../controllers/type.controllers');
const { paginate, validateBody } = require('../middleware/index');
const {
    NEW_TYPE_VALIDATION_SCHEMA,
    PATCH_TYPE_VALIDATION_SCHEMA,
} = require('../utils/validationSchemas');
// ----------------------------------
const typesRouter = Router();

typesRouter
    .route('/')
    .get(paginate.paginateElements, typesController.getAllTypes)
    .post(validateBody(NEW_TYPE_VALIDATION_SCHEMA), typesController.createType);

typesRouter
    .route('/:id')
    .get(typesController.getTypeById)
    .delete(typesController.deleteType)
    .patch(
        validateBody(PATCH_TYPE_VALIDATION_SCHEMA),
        typesController.patchType,
    );

module.exports = typesRouter;
