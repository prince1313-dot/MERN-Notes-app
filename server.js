const express=require("express");
const cors=require("cors");
const connectDB=require("./config/db");
const authRoutes=require("./routes/authRoutes");
const noteRoutes=require("./routes/noteRoutes");
const errorHandler=require("./middleware/errorMiddleware");

connectDB();

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/notes",noteRoutes);

app.use(errorHandler);

const PORT=3000;
app.get("/",(req,res) => {
    res.send("Api is working");
})
app.listen(PORT,()=>{console.log(`server running on ${PORT}`);
});