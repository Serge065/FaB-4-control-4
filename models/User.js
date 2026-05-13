const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    first_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    created_at: {
        type: DataTypes.BIGINT,
        defaultValue: () => Date.now()
    },
    updated_at: {
        type: DataTypes.BIGINT,
        defaultValue: () => Date.now()
    }
}, {
    tableName: 'users',
    timestamps: false
});

module.exports = User;