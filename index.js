const express = require('express')
const employees = require('./models/EmployeeModel.js')
const pool = require('./db.js')

const app = express()


app.get("/", async (req, res) => {
    const result = await employees
        .search()
        .where("full_name").like("Rachel%")
        .getAll()



    res.send(result)
})


app.listen(3000)