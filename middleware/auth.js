const {verifyToken} = require('../utils/jwtUtils')

const auth = (request, response, next) => {
    let jwtToken
    const authHeader = request.headers['authorization']
  
    if (authHeader !== undefined) {
      jwtToken = authHeader.split(' ')[1]
    }
  
    if (jwtToken === undefined) {
      response.status(401)
      response.json('Authenctication error')
    } else {
      try {
        const payload = verifyToken(jwtToken)
        request.payload = payload
        next()
      } catch(error) {
        return response.status(401).json('Invalid JWT token')
      }
    }
}

module.exports = auth