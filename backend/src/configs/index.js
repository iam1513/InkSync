const dotenv = require("dotenv")
dotenv.config();

module.exports = {
    PORT: process.env.PORT,
    DB_CONN: process.env.DB_CONN
}