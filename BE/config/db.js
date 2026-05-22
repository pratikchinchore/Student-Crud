const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'pratik_test',
    password: 'Pass@1248',
    port: 5432
});

pool.connect((err) => {

    if(err){
        console.log(err.message);
    } else {
        console.log('PostgreSQL Connected');
    }
});
console.log("test",pool);



module.exports = pool;
 