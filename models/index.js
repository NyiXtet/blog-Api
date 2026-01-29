const { Sequelize } = require("sequelize");
const { db } = require("../config/db")

const sequelize = new Sequelize(
    db.database,
    db.username,
    db.password,
    {
        host: db.host,
        dialect: "postgres",
        port: 5432,
    }
);

const models = {
    Author: require("./authorModel")(sequelize),
    Category: require("./categoryModel")(sequelize),
    Post: require("./postModel")(sequelize),
    Comment: require("./commentModel")(sequelize),
    sequelize,
}

// Author-Post: One-to-Many
models.Author.hasMany(models.Post, {
    foreignKey: "author_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});
models.Post.belongsTo(models.Author, {
    foreignKey: "author_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

// Category-Post: One-to-Many
models.Category.hasMany(models.Post, {
    foreignKey: "category_id",
    onDelete: "SET NULL",
    onUpdate: "SET NULL",
});
models.Post.belongsTo(models.Category, {
    foreignKey: "category_id",
    onDelete: "SET NULL",
    onUpdate: "SET NULL",
});

// Post-Comment: One-to-Many
models.Post.hasMany(models.Comment, {
    foreignKey: "post_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});
models.Comment.belongsTo(models.Post, {
    foreignKey: "post_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

module.exports = models;