const routes = require('express').Router();
const temples = require('../controllers/temple.js');

/**
 * @swagger
 * /temples:
 *   get:
 *     summary: Get all temples
 *     description: Retrieves a list of all temples from MongoDB
 *     responses:
 *       200:
 *         description: A list of temples
 */
routes.get('/', temples.findAll);

/**
 * @swagger
 * /temples/{temple_id}:
 *   get:
 *     summary: Get a single temple by ID
 *     parameters:
 *       - in: path
 *         name: temple_id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single temple
 */
routes.get('/:temple_id', temples.findOne);

/**
 * @swagger
 * /temples:
 *   post:
 *     summary: Create a new temple
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Temple created
 */
routes.post('/', temples.create);

/**
 * @swagger
 * /temples/{id}:
 *   put:
 *     summary: Update a temple by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Temple updated
 */
//routes.put('/:id', temples.update);

/**
 * @swagger
 * /temples/{id}:
 *   delete:
 *     summary: Delete a temple by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Temple deleted
 */
//routes.delete('/:id', temples.delete);

module.exports = routes;
