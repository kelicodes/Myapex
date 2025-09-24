import mongoose from "mongoose"


const Productschema=new mongoose.Schema({
	name:{
		type:String,
		required:true
	},
	price:{
		type:Number,
		required:true
	},
	description:{
		type:String,
		required:true
	},
	category:{
		type:String,
		required:true
	},
	offerprice:{
		type:Number,
		required:true
	},
	imagesurl:{
		type:[String],
		required:true
	}
})

const productModel = mongoose.models.Product || mongoose.model("Product", Productschema)

export default productModel