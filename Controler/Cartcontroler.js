import Usermodel from "../Models/Usermodel.js"



export const addtocart=async(req,res)=>{
	try{
		const {itemId}=req.body
		const userId=req.userId
		let userdata = await Usermodel.findById(userId)
		
		let cartdata =await userdata.cartdata
		if(!cartdata[req.body.itemId]){
			cartdata[req.body.itemId] = 1
		}else{
			cartdata[req.body.itemId] += 1
		}
		await Usermodel.findByIdAndUpdate(req.userId,{cartdata})
		console.log(userdata)
		return res.json({success:true,message:"added to cart"})

	}catch(e){
	res.json({success:false,message:"error in addtocart controller"})
		console.log(e)
	}
}


export const removefromcart=async(req,res)=>{
	const {itemId}=req.body
	const userId=req.userId
	try{
		let userdata =await Usermodel.findById(userId)
		let cartdata = userdata.cartdata
		if(cartdata[itemId]>0){
			cartdata[itemId]= cartdata[itemId] - 1
		}

		if(cartdata[itemId] === 0){
			delete cartdata[itemid]
		}
		await Usermodel.findByIdAndUpdate(req.userId,{cartdata})

		return res.json({success:true,message:'removed from cart'})
	}catch(e){	res.json({success:false,message:"error in removefromcart controller"})
		console.log(e)}
}


export const getcartdata=async(req,res)=>{
	try{
		let userdata=await Usermodel.findById(req.userId)
		let mycart= userdata.cartdata
		return res.json({success:true,message:"cartdata fecthed",mycart})
	}catch(e){
		res.json({success:false,message:"error in getcartdata controller"})
		console.log(e)
	}
}


