const { DataTypes } = require("sequelize");

const categoryModel = (sequelize) => {
    return sequelize.define("Category", {
        category_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    })
}

module.exports = categoryModel;