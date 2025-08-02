import express from "express";
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import jobRouter from "./routes/jobRouter.js";
import cors from "cors"
import jobApplicationRouter from "./routes/jobapplicatioRouter.js";
const app = express();

dotenv.config();
const port = process.env.PORT || 5000;

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "",
}))
app.get('/', (req, res) => {  res.send("hii asifya ck chu hai")});
app.use('/api', userRoutes);
app.use('/api',jobRouter);
app.use('/api',jobApplicationRouter)
app.listen(port, () => {
  connectDb();
  console.log("server started on port " + port);
})



// git remote add origin https://github.com/Akash-Biradar/JobPortal_mern.git
// git branch -M main
// git push -u origin main