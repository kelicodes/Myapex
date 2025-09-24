import express from 'express'
import cors from "cors"
import "dotenv/config"
import Db from "./Config/Dbconfig.js"
import cartRouter from "./Routes/Cartrouter.js"
import productRouter from "./Routes/Produttrouter.js"
import userRouter from "./Routes/Userroutes.js"
import cookieParser from "cookie-parser";



const app=express()
app.use(express.json())
app.use(cors())
app.use(cookieParser());

const allowedorigins=[
	"https://myapex.onrender.com",
	"https:localhost:5174",
]
app.use(cors({
	Origin:allowedorigins
	credentials:true
}))
Db()



app.listen(process.env.port,()=>{
	console.log(`listening on ${process.env.port}`)
})


app.get("/",(req,res)=>{
	console.log("tuko on")
})


app.use('/user',userRouter)
app.use('/cart',cartRouter)
app.use('/product',productRouter)