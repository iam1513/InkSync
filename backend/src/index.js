const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const app = express();

const { PORT, DB_CONN } = require("./configs/index");
const router = require("./routes/v1/user-routes");

app.use(cors())
app.use(express.urlencoded())

app.use("/api", router)

const startServer = async () => {
    try {
        // connect DB first
        await mongoose.connect(DB_CONN);
        console.log("MongoDB connected");

        // then start server
        app.listen(PORT, () => {
            console.log(`running on server ${PORT}`);
        });

    } catch (err) {
        console.error("DB connection failed ", err);
        process.exit(1);
    }
};

startServer();