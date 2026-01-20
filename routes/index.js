const routes = require('express').Router();
const router = require('./swagger');
//const router = require('./swagger');
const temple = require('./temple');

router.use('/', require('./swagger'))
routes.use('/temples', temple);
routes.use(
  '/',
  (docData = (req, res) => {
    let docData = {
      documentationURL: 'https://nathanbirch.github.io/nathan-byui-api-docs',
    };
    res.send(docData);
  })
);

module.exports = routes;
