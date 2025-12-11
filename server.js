const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config(); //This loads environment vaibles from.env

const app = express();

//middleware
app.use(express.json());

//test route
app.get("/", (req, res) => {
    res.send("Mini slack clone API running and connected");

});

//connecting to mongo
mongoose
    .connect(process.env.Mongo_URI)
    .then(() => console.log("MongoDB CONNECTED"))
    .catch((err) => console.error("MongoDB Connection Error:" , err));

//starting the server
const PORT = process.env.PORT || 3000;
app.listen (PORT, () => console.log (`Server running on port ${PORT}`));


