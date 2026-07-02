const express = require('express');
// -------------------------------
const router = require('./routers/index');
const { errorHandlers } = require('./middleware/index');
const { staticPath } = require('./config/staticConfig');
// -------------------------------

const app = express();
app.use(express.json());

app.use(express.static(staticPath));

app.use('/api', router);

app.get('/', (req, res) => {
    res.send('This is Cars Shop home page');
});

const { errorHandler, validationErrorHandler } = errorHandlers;

app.use(validationErrorHandler);
app.use(errorHandler);

module.exports = app;
