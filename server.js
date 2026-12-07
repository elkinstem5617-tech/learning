import express from "express";
import usersRouter from "./routes/users.js"

const app = express();
app.use(express.json());
app.use((req, res, next) => {
    console.log(`method: ${req.method}, url: ${req.url}`)
    next();
});
app.use("/users", usersRouter);

app.get("/", (req, res) => {
    res.send("Привет, это мой сервер!");
});

app.listen(3000, () => {
    console.log("Сервер запущен на http://localhost:3000");
});


