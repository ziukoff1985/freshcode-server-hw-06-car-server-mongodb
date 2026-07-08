const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();
const http = require('http');
// ----------------------------------
const app = require('./src/app');
const dbMongo = require('./src/models/index');
const { cars, types } = require('./src/constants/index');
// ----------------------------------

// Config data
const env = process.env.NODE_ENV || 'development';
const pathToConfig = path.resolve('src', 'config', `mongoConfig.js`);
const config = require(pathToConfig)[env];

// Create server with HTTP module
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST_NAME || '127.0.0.1';
const server = http.createServer(app);

const { Car, Type } = dbMongo;

// Seed function for DB filling
const seedDatabase = async () => {
    try {
        // Clean DB if it already exists
        await Type.deleteMany({});
        await Car.deleteMany({});

        // Create Types collection
        const createdTypes = await Type.create(types);
        console.log('Collection Types have been created successfully');

        // Object for type names and their ObjectIds mapping
        const typeMapping = {};
        createdTypes.forEach((t) => {
            typeMapping[t.type] = t._id;
        });

        // Modify the cars array to include correct typeIds
        const carsWithCorrectIds = cars.map((car) => {
            const realTypeId = typeMapping[car.bodywork_type];

            return {
                ...car,
                typeId: realTypeId,
            };
        });

        // Create Cars collection
        await Car.create(carsWithCorrectIds);
        console.log(
            'Collection Cars have been created successfully with correct relationships!',
        );
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

// Connect to DB and seed it
mongoose
    .connect(`mongodb://${config.host}:${config.port}/${config.dbName}`)
    .then(async () => {
        console.log(
            `Connection to DB <<<${config.dbName.toUpperCase()}>>> has been established successfully`,
        );

        // ! Uncomment to seed DB
        // await seedDatabase();
    })
    .catch((error) => {
        console.error('Unable to connect to the database:', error.message);
    });

// Start server
server.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});
