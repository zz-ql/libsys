const {Pool}=require('pg')
const express = require('express');
const app = express();
app.use(express.json());
const pool = new Pool({

    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "glowific12",
    database: "testDB"

})

module.exports = {
  query: (text, params) => pool.query(text, params),
};

pool.connect().then(() => console.log("Connected to PostgreSQL database"))

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});