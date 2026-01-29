const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models/index");

const authorRoutes = require("./routes/authorRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");

const PORT = 3000;
const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.status(200).send("<h1>API is working!</h1>")
});

app.use("/authors", authorRoutes);
app.use("/categories", categoryRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

sequelize.sync({ alter: true }).then(() => {
    app.listen(PORT, () => {
        console.log(`API is running on http://localhost:${PORT}`)
    });
})

