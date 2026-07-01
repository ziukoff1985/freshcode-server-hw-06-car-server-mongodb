const { Router } = require('express');
// ----------------------------------
const carsRouter = require('./carsRouter');
// const typesRouter = require('./typesRouter');
// ----------------------------------
const router = Router();

router.use('/cars', carsRouter);
// router.use('/types', typesRouter);

module.exports = router;
