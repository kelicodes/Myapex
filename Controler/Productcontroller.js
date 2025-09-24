import productModel from "../Models/Productmodel.js"
import cloudinary from "../Config/Cloudinaryconfig.js"


// import pkg from "cloudinary"
// const {v2: cloudinary} = pkg



export const addtoproducts=async(req,res)=>{
	try{
		const {name,price,offerprice,description,category}=req.body
		const image1=req.files?.image1?.[0];
		const image2=req.files?.image2?.[0]
		const image3=req.files?.image3?.[0]
		const image4=req.files?.image4?.[0]


		const images = [image1,image2,image3,image4].filter(
			(item)=>item !== undefined) 


		const imagesurl= await Promise.all(
			images.map(async(item)=>{
				let result= await cloudinary.uploader.upload(item.path,{
					resource_type:"image"
				})
				 console.log("Uploaded:", result.secure_url);
				return result.secure_url
			})
			)


		const produxt = new productModel({
			name:req.body.name,
			price:req.body.price,
			offerprice:req.body.offerprice,
			description:req.body.description,
			category:req.body.category,
			imagesurl:imagesurl
		})

		await produxt.save()
		console.log("Files received:", req.files);

		return res.json({message:"Product uploaded",success:true})
	}catch(e){
			res.json({success:false,message:"error in add products controller"})
		    console.log(e)
	}
}


export const getProducts=async(req,res)=>{
	try{
		const products= await productModel.find({})
		return res.json({success:true,message:"prodyucts fecthed",products})
	}catch(e){
			res.json({success:false,message:"error in getproducts controller"})
		console.log(e)
	}
}

export const getProduct=async(req,res)=>{
	try{
		const {productid}= req.params
		const product=await productModel.findById(productid)
		return res.json({success:true,message:"product feched",product})
	}catch(e){
			res.json({success:false,message:"error in getproduct controller"})
		console.log(e)
	}
}

export const removeproduct=async(req,res)=>{
	const {productid}=req.params
	try{
		await productModel.findByIdAndDelete(productid)
		return res.json({success:true,message:"Product deleted"})
	}catch(e){
			res.json({success:false,message:"error in removeproduct controller"})
		console.log(e)
	}}


