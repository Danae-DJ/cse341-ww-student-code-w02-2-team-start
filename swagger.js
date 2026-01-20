const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Temple API',
        description: 'API Documentation for Temples'
    },
    host: 'localhost:8080',
    schemes: ['http']
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/index.js'];

//generate swagger.json
swaggerAutogen(outputFile, endpointsFiles, doc);

//run server after it gets generated
//swaggerAutogen(outputFile, endpointsFiles, doc).then(async () => {
//    await import('./index.js');
//});