import express from "express";
import cors from "cors";
import { connectDatabase } from "./database.js";
import { jwtVerify } from "./middleware/tokenVerify.js";
import authRoutes from "./routes/auth.js";
import User from "./models/User.js";

const app = express();
const port = 3001;
app.use(cors());
app.use(express.json());

connectDatabase();


app.use('/api/auth',authRoutes);

app.get('/profile', jwtVerify, async (req, res) => {
    try{
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({
                error: "User not found!"
            })
        }
        res.send(user);
    }catch(e){
        return res.status(500).json({
            error: "Internal Server Error"
        })
    }
});



app.listen(port, () => {
    console.log(`Listening on http://192.168.1.9:${port}`);
})