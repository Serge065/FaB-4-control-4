const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('practice19_db', 'postgres', '', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
});

module.exports = sequelize;