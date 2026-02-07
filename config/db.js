const path = require('path')
const dbPath = path.join(__dirname, 'custimerUsersData.db')

const {open} = require('sqlite')
const sqlite3 = require('sqlite3')

let db = null

const PORT = process.env.PORT || 5000

const intializeDbAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })

    console.log('Connected to SQlite DB')
  } catch (e) {
    console.log(`DB Error: ${e.messsage}`)
  }
}

const getDB = () => {
    if (!db) {
        throw new Error("DB not intialized")
    }

    return db
}

module.exports = {intializeDbAndServer, getDB}