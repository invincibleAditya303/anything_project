const { getDB } = require("../config/db")

const addCustomer = async (request, response, next) => {
    try {
        const db = getDB()

        const {firstName, lastName, phoneNumber} = request.body

    const addCustomerQuery = `
        INSERT INTO customers
        (first_name, last_name, phone_number)

        VALUES
        ('${firstName}', '${lastName}', '${phoneNumber}');
    `
        await db.run(addCustomerQuery)

        response.status(200)
        response.json('Added customer successfully')
    
    } catch(error) {
        next(error)
    }
}

const getAllCustomers = async (request, response, next) => {
    try {
        const db = getDB()
        const getAllCustomersQuery = `
        SELECT
            *
        FROM
            customers;
        `

        const allCustomers = await db.all(getAllCustomersQuery)

        response.status(200)
        response.json({'data': allCustomers})
    } catch (error) {
        next(error)
    }
}

module.exports = {addCustomer, getAllCustomers}