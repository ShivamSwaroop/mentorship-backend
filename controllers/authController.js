import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const register = async (req, res)=> {
    try{
        const { name, email, password, role } = req.body;

        const userExists = await User.findOne({ email });
        if(userExists){
            return res.status(400).json({ message: "user already exists "});
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
        });

        res.status(201).json({message: "User registered successfully"});
    }catch(error){
        res.status(500).json({message : error.message});
    }
};
export const login = async (req, res)=>{
    try{
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({message: "Invalid Credentials"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid password"});
        }
        const token = jwt.sign( {userId : user._id, role : user.role },process.env.JWT_SECRET,{expiresIn: "4h"}
        );
        res.json({
            token,
            user: {
                id : user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    }catch(error){
        return res.status(500).json({ message: error.message});
    }
}