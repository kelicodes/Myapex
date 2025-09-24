import Usermodel from "../Models/Usermodel.js"
import bcrypt from "bcryptjs"
import JWT from "jsonwebtoken"


const createToken=(id)=>{
	token=JWT.sign({id},process.env.secretword)
}

export const Signup=async(req,res)=>{
	try{
		const {name,email,password}=req.body
		if(!name || !email || !password){
			return res.json({message:"all parametes are required",success:false})
		}
		const existingmail =await Usermodel.findOne({email})
		if(existingmail){
			return res.json({message:"user with email alteady exists",success:false})
		}

		const salt=await bcrypt.genSalt(10)
		const hashedpassword=await bcrypt.hash(password,salt)

		const user = new Usermodel({
			name:req.body.name,
			password:hashedpassword,
			email:req.body.email
		})


		await user.save()
		const token= JWT.sign({id:user._id},process.env.secretword)
		res.cookie("token",token)
		return res.json({success:true,message:"User signed up"})


	}catch(e){
		console.log(e)
			res.json({success:false,message:"error in d]sinup controller"})
		console.log(e)
	}
}


export const Login=async(req,res)=>{
	try{
		const {email,password}=req.body
		const user=await Usermodel.findOne({email})
		if(!user){
			return res.json({message:"Invalid credentials",success:true})
		}
		const pwordcompare=await bcrypt.compare(req.body.password,user.password)
		if(!pwordcompare){
			return res.json({message:"Invalid password",success:true})
		}
			const token= JWT.sign({id:user._id},process.env.secretword)
		
		res.cookie("token",token)
		return res.json({success:true,message:`welcome ${user.name}`})


	}catch(e){
		res.json({success:false,message:"error in login controller"})
		console.log(e)
	}
}



export const Logout=(req,res)=>{
	try{
		res.clearCookie('token')
		return res.json({success:true,message:"logged put"})
	}catch(e){
		
			res.json({success:false,message:"error in logout controller"})
		console.log(e)
	}
}


