import express from "express";
import apiRouter from "./routers/apiRouter.js";

const app = express();
const port = 3000;

app.use("/api", apiRouter);

app.get("/", (req, res) => {
    res.send("Welcome to Camper Bot's homepage!");
});

app.get("/hobbies", (req, res) => {
    res.send("I cycle, go boating, and play guitar.");
});

app.get("/skills", (req, res) => {
    res.send("JavaScript, Node.js, and Express.js!");
});

app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
});
