const jwt = require('jsonwebtoken')

const signToken = payload => {
    return jwt.sign(payload, 'userDetails', {expiresIn: '1d'})
}

const verifyToken = token => {
    return jwt.verify(token, 'userDetails')
}

module.exports = {signToken, verifyToken}