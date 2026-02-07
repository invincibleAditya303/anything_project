const Joi = require('joi')

const joiValidate = (schema, property = 'body') => (request, response, next) => {
    const {error, value} = schema.validate(request[property], {
        abortEarly: false,
        stripUnknown: true
    })

    if (error) {
        return response.status(400).json({
            errors: error.details.map(d => ({
                field: d.path.join("."),
                message: d.message
            }))
        })
    }

    request[property] = value
    next()
}

module.exports = joiValidate