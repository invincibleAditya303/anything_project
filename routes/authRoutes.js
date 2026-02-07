const express = require('express')
const Joi = require('joi')
const { register, login } = require('../controllers/authController')
const validator = require('express-joi-validation').createValidator({})

const router = express.Router()

const registerSchema = Joi.object({
    username: Joi.string().alphanum().min(3).required,
    password: Joi.string().min(6).required,
    role: Joi.string().valid("admin", "user")
})

const loginSchema = Joi.object({
    username: Joi.string().required,
    password: Joi.string().required
})

router.post('/register', validator.body(registerSchema), register)

router.post('/login', validator.body(loginSchema), login)

module.exports = router