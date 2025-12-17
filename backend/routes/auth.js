import express from "express";
const router = express.Router();
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config.js";
import User from "../models/User.js";

router.post("/register", async (req, res) => {
    const {username,email,password,date} = req.body;
    let user = await User.findOne({email})
    //If User Exist then raise this
    if(user){
        return res.status(400).json({message:`User already exists!`});
    }
    //Register new User
    user = new User({username,email,password,date});

    //Secure Password Method//
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    //Saved User
    await user.save();

    //Get Unique Id for User
    const payload = {
        user:{
            id: user.id,
        }
    }

    // ⚙️ Common Expiry Times JWT Token
    // Expiry	Meaning
    // "10m"	10 minutes (short session)
    // "1h"	1 hour
    // "7d"	7 days
    // "30d"	30 days (long session, often used for "Remember Me")

    jwt.sign(payload,config.jwtSecret, { expiresIn: "7d" },
        (err,jwtToken)=>{
            try{
                if(err){
                    return res.status(500).json({success:false,message:`Error while attempting to Sign Up!`});
                }
                return res.status(200).json({success:true,token: jwtToken});
            }catch(e){
                res.status(500).json({
                    success:false,
                    message:`Internal Server Error!`
                })
            }
        })
});

router.post("/login", async (req, res) => {
    const {email,password} = req.body;
    let user = await User.findOne({email})
    if(!email){
        return res.status(400).json({message:`Account not Registered!`});
    }

    //Password Validation
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:`Invalid Credentials!`});
    }

    //Generate a JWT token
    const payload = {
        user:{
            id: user.id,
        }
    }

    jwt.sign(payload,config.jwtSecret, { expiresIn: "7d" },
        (err,jwtToken)=>{
            try{
                if(err){
                    res.status(500).json({message:`Error while attempting to Login!`});
                }else {
                    res.status(200).json({token: jwtToken});
                }
            }catch(e){
                res.status(500).json({message:`Internal Server Error!`});
            }
        })
})

export default router;