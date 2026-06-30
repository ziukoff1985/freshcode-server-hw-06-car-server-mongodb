const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();
const http = require('http');
// ----------------------------------
const app = require('./src/app');
// ----------------------------------

// Config data
const env = process.env.NODE_ENV || 'development';
const pathToConfig = path.resolve('src', 'config', `mongoConfig.js`);
const config = require(pathToConfig)[env];

// Create server with HTTP module
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST_NAME || 'localhost';
const server = http.createServer(app);

// Check connection to DB
mongoose
    .connect(`mongodb://${config.host}:${config.port}/${config.dbName}`)
    .then(() => {
        console.log(
            `Connection to DB <<<${config.dbName.toUpperCase()}>>> has been established successfully`,
        );
    })
    .catch((error) => {
        console.error('Unable to connect to the database:', error.message);
    });

// Start server
server.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});
