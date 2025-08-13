const pool = require('../db.js')
const QueryBuilder = require('./QueryBuilder.js')


class BaseModel {
    constructor() {
        if (new.target == BaseModel) {
            throw new Error("BaseModel is abstract")
        }
    }
    table = null
    async findAll() {
        try {
            const result = await pool.query(`SELECT * FROM ${this.table}`)
            return { result: result.rows }

        } catch (e) {

            return { result: null, error: e.message }
        }
    }
    search(){
        return new QueryBuilder(this.table,pool)
    }

}
module.exports = { BaseModel }