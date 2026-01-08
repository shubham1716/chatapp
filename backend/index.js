import  express  from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";

dotenv.config();

const port  = process.env.PORT || 3000;

const app = express();
// app.get("/", (req, res) => {
//     res.send("hello world")
// })
app.use("/api/auth",authRouter);

app.listen(port, () => {
    connectDb()
    console.log(`Server is running on port ${port}`);

})