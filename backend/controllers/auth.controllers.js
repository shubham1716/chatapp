import user from "../models/user.model.js"
import bcrypt from "bcrypt.js";


export const signUp = async (req, res) =>{

    try {
        const{UserName,email,password} = req.body;
        const checkuserbyuserName=await User.findone(userName)
        if(checkuserbyuserName){
            return res.status(400).json({message:"Username already exists"})
        }
       
        const checkuserbyemail=await User.findone(email)
        if(checkuserbyemail){
            return res.status(400).json({message:"email already exists"})
        }
        if(password.length<6){
            return res.status(400).json({message:"password must be at least 6 characters"})
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const user = await User.create({
            userName,email,password:hashedPassword
        })

        const token=await genToken(user._id);
        res.cookie("token",token,{
            httpOnly:true,
            sameSite:"none",
            maxAge:7*24*60*60*1000,
            secure:false,
        })
        return res.status(201).json(user)
} catch(error){
return res.status(500).json({message:`singup failed: ${error}`})
}
}