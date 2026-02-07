const express = require('express')
const Joi = require("joi")
const validator = require('express-joi-validation').createValidator({})
const router = express.Router()
const {auth} = require('../middleware/auth')
const { addCustomer, getAllCustomers } = require('../controllers/customerController')

const customerSchema = Joi.object({
    firstName: Joi.string().required,
    lastName: Joi.string().required,
    phoneNumber: Joi.string().required
})
console.log("auth is function?", typeof auth)

router.post('/add', auth, validator.body(customerSchema), addCustomer)
router.get('/', auth, getAllCustomers)
module.exports = router