import {removeproduct,addtoproducts,getProduct,getProducts} from "../Controler/Productcontroller.js"
import upload from "../Middleware/Mymulter.js"


import express from "express"

const productRouter=express.Router()

productRouter.post('/upload',upload.fields([
	{name : "image1",maxCount: 1},{name:"image2",maxCount:1},{name:"image3",maxCount:1},{name:"image4",maxCount:1}
]),addtoproducts)
productRouter.delete('/deletepro/:productid',removeproduct)
productRouter.get('/product/:productid',getProduct)
productRouter.get('/products',getProducts)


export default productRouter