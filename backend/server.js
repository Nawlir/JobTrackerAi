const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const applicationRoutes = require("./routes/applications");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/auth", authRoutes);
app.use("/applications", applicationRoutes);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
