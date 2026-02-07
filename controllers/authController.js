const bcrypt = require('bcryptjs')
const {getDB} = require("../config/db")
const {signToken} = require("../utils/jwtUtils")

const register = async (request, response, next) => {
    try {
        const db = getDB()

        const {username, name, password, gender} = request.body
    
        const hashedPassword = await bcrypt.hash(password, 10)
    
        const selectUserQuery = `
        SELECT 
        * 
        FROM
        user
        WHERE
        username = "${username}";`
    
        const dbUser = await db.get(selectUserQuery)
    
        if (dbUser === undefined) {
        if (password.length >= 5) {
            const createUserQuery = `
            INSERT INTO
            user (username, name, password, gender)
            VALUES ("${username}", "${name}", "${hashedPassword}", "${gender}");
            `
    
            await db.run(createUserQuery)
            response.json('User created successfully')
        } else {
            response.status(400)
            response.json('Password is too short')
        }
        } else {
        response.status(400)
        response.json('User already exists')
        }
    } catch (error) {
        next(error)
    }
}

const login = async (request, response, next) => {
    try {
        const db = getDB()
        const {username, password} = request.body
    
        const getUserQuery = `
        SELECT
            *
        FROM
            user
        WHERE
            username = "${username}";
        ` 
        const dbUser = await db.get(getUserQuery)
    
        if (dbUser === undefined) {
        response.status(400)
        response.json('Invalid user')
        } else {
            const isPasswordMatched = await bcrypt.compare(password, dbUser.password)
    
            if (isPasswordMatched === true) {
                const payload = {
                    id: dbUser.id,
                    username: dbUser.username,
                    name: dbUser.name,
                    gender: dbUser.gender,
                }
                const jwtToken = signToken(payload, 'userDetails')
                response.json(jwtToken)
            } else {
                response.status(400)
                response.json('Invalid password')
            }
        }
    } catch(error) {
        next(error)
    }
}

module.exports = {register, login}