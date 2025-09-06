const jwt=require("jsonwebtoken");
const {JWT_SECRET}=require("../config/secrets")
const auth=(req,res,next) => {
    try {
        const token=req.header("Authorization")?.replace("Bearer ", "");
        if(!token) return res.status(401).json({message:"No token provided"});

        const decoded=jwt.verify(token,JWT_SECRET);
        req.user=decoded.id;
        next();
    } catch (err){
        res.status(401).json({message: "Invalid Token"});
    }
};

module.exports = auth;