const express = require("express");
const http = require("http");

require("./db/mongoConnect");

const { routesInit } = require("./routes/configRoutes");
const app = express();

app.use(express.json());

routesInit(app);

const server = http.createServer(app);
server.listen(3001);

console.log("Express running at http://localhost:3001");
