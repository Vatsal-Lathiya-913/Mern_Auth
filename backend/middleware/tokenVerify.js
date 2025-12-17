import jwt from "jsonwebtoken";
import config from "../config.js";

export function jwtVerify(req, res, next) {
    const autHeader = req.headers.authorization;

    //if no token provided
    if(!autHeader || !autHeader.startsWith("Bearer ")) {
        return res.status(403).json({
            error: "No Token Provided",
        })
    }

    //Get Token
    const token = autHeader.split(" ")[1];

    //Token Verification
    try{
        const decode = jwt.verify(token, config.jwtSecret);
        req.user = decode;
        next();
        res.status(200).json({
            user: req.user,
        })
    }catch(e){
        return res.status(403).json({
            error: "Invalid Token",
        })
    }


}
