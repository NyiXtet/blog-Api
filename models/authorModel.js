const { DataTypes } = require("sequelize");

const authorModel = (sequelize) => {
    return sequelize.define("Author", {
        author_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    })
}

module.exports = authorModel;