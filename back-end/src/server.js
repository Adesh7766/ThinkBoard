import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";
import path from "path";

dotenv.config();

const port = process.env.PORT || 5001;
const __dirname = path.resolve()

const app = express();

// middleware
if(process.env.NODE_ENV !== "production")
{
    app.use(cors({
        origin: "http://localhost:5173",
    }));
};


app.use(express.json());
app.use(rateLimiter);

app.use("/api/notes", notesRoutes)

app.use(express.static(path.join(__dirname, "../front-end/dist")));

if(process.env.NODE_ENV === "production")
{
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../front-end","dist","index.html"))
    })
}

connectDB().then( () => {
    app.listen(5001, ()=>{
        console.log("Server started on port:", port);
    });
});



