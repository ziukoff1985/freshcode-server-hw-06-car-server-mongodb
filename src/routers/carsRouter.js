const { Router } = require('express');
// ----------------------------------
const carsController = require('../controllers/car.controllers');
const {
    paginate,
    validateBody,
    upload,
    attachFileToBody,
} = require('../middleware/index');
const {
    NEW_CAR_VALIDATION_SCHEMA,
    PATCH_CAR_VALIDATION_SCHEMA,
} = require('../utils/validationSchemas');
// ----------------------------------
const carsRouter = Router();

carsRouter
    .route('/')
    .get(paginate.paginateElements, carsController.getAllCars)
    .post(
        upload.uploadLogos.single('logo'),
        attachFileToBody('logo'),
        validateBody(NEW_CAR_VALIDATION_SCHEMA),
        carsController.createCar,
    );

carsRouter.route('/stats/by-type').get(carsController.getCarsStatsByType);

carsRouter
    .route('/:id')
    .get(carsController.getCarById)
    .delete(carsController.deleteCar)
    .patch(
        upload.uploadLogos.single('logo'),
        attachFileToBody('logo'),
        validateBody(PATCH_CAR_VALIDATION_SCHEMA),
        carsController.patchCar,
    );

module.exports = carsRouter;
