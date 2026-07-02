const { Router } = require('express');
// ----------------------------------
const carsController = require('../controllers/car.controllers');
const { paginate, validateBody } = require('../middleware/index');
const {
    NEW_CAR_VALIDATION_SCHEMA,
    PATCH_CAR_VALIDATION_SCHEMA,
} = require('../utils/validationSchemas');
// ----------------------------------
const carsRouter = Router();

carsRouter
    .route('/')
    .get(paginate.paginateElements, carsController.getAllCars)
    .post(validateBody(NEW_CAR_VALIDATION_SCHEMA), carsController.createCar);

carsRouter
    .route('/search-by-brand')
    .get(paginate.paginateElements, carsController.getCarByBrand);

carsRouter
    .route('/search-by-color')
    .get(paginate.paginateElements, carsController.getCarByColor);

carsRouter
    .route('/:id')
    .get(carsController.getCarById)
    .delete(carsController.deleteCar)
    .patch(validateBody(PATCH_CAR_VALIDATION_SCHEMA), carsController.patchCar);

module.exports = carsRouter;
