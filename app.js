const bodyParser = require("body-parser");
const cors = require("cors");
const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv/config");
const authJwt = require("./middlewares/jwt");
const errorHandler = require("./middlewares/error_handler");

const app = express();
const env = process.env;
const API = env.API_URL;

const dnsServers = env.DNS_SERVERS
  ? env.DNS_SERVERS.split(",")
      .map((server) => server.trim())
      .filter(Boolean)
  : ["8.8.8.8", "1.1.1.1"];

dns.setServers(dnsServers);

app.use(bodyParser.json());
app.use(morgan("tiny"));
app.use(cors());
app.use(authJwt());
app.use(errorHandler);

const authRouter = require("./routes/auth");
const usersRouter = require("./routes/users");
const adminRouter = require("./routes/admin");

app.use(`${API}/`, authRouter);
app.use(`${API}/users`, usersRouter);
app.use(`${API}/admin`, adminRouter);
app.use("/public", express.static(__dirname + "/public"));

// Start the server
const hostname = env.HOST;
const port = env.PORT;

async function startServer() {
  try {
    await mongoose.connect(env.MONGODB_CONNECTION_STRING);
    console.log("Connected to Database.");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }

  app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
  });
}

startServer();
