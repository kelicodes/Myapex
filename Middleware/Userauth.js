import jet from "jsonwebtoken"

const Userauth=(req,res,next)=>{
	try{
		const {token}=req.cookies;
		if(!token){
			return res.json({success:false,message:"login"})
		}
		const decode=jet.verify(token,process.env.secretword)
		if(decode.id){
			 req.userId=decode.id
		}else{
			return({
				success:false,
				message:"token decode failed"
			})
		}
		next()
	}catch(e){
		console.log(e)
			res.json({success:false,message:"error in middleware"})
		console.log(e)
	}
}


export default Userauth
