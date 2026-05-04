import express from "express";
import bodyParser from "body-parser";
import initWebRoutes from "./route/web";
import connectDB from "./config/configdb";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "./src/views");

initWebRoutes(app);

connectDB();

let port = 8080;
app.listen(port, () => {
    console.log("Backend Nodejs is running on the port : " + port);
});
