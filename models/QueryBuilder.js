class QueryBuilder {


    constructor(table,db) {
        this.table = table
        this.db = db
        this.command = ''
    }
    where(key) {
        if(!this.command){
            this.command=`SELECT * FROM ${this.table} WHERE `
        }
        this.command+=`${key} `


        return this

    }
    andWhere(key,value){
        if(value===undefined){
             this.command+=` AND ${key} `
        }else if(typeof value==='string'){

            this.command+=` AND ${key} = '${value}' `
        }
        else{
            this.command+=` AND ${key} = ${value} `
        }
        return this
        
    }
    orWhere(key, value) {
        if (value === undefined) {
            this.command += `OR ${key} `
        } else if (typeof value === 'string') {
            this.command += `OR ${key} = '${value}' `
        } else {
            this.command += `OR ${key} = ${value} `
        }
        return this
    }
    like(pattern) {
        this.command += `LIKE '${pattern}' `
        return this;
    }

    join(table, rowName, type = 'INNER') {
        if (!this.command) {
            this.command = `SELECT * FROM ${this.table} `
        }
        this.command += `${type} JOIN ${table} ON ${rowName} `
        return this
    }
     orderBy(column, direction = 'ASC') {
        this.command += `ORDER BY ${column} ${direction.toUpperCase()} `
        return this
    }

    isGreaterThan(value) {

        this.command+=` > ${value}`
        return this
    }
    limit(count) {
        this.command += `LIMIT ${count} `
        return this
    }
    is(value) {
        if(typeof value==='string'){
             this.command+=` = '${value}' `
        }else{

        this.command+=` = ${value}`
        }
        return this
    }
     async getAll() {
        if (!this.command) {
            this.command = `SELECT * FROM ${this.table}`
        }
            console.log('SQL query:', this.command)

        const result = await this.db.query(this.command)
        return result.rows || result
    }


}
module.exports = QueryBuilder