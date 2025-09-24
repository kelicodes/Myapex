import {getcartdata,addtocart,removefromcart} from "../Controler/Cartcontroler.js"
import Userauth from "../Middleware/Userauth.js"

import express from "express"
const cartRouter=express.Router()


cartRouter.post('/addtocart',Userauth,addtocart)
cartRouter.get("/getcartdata",Userauth,getcartdata)
cartRouter.delete('/delecart',Userauth,removefromcart)


export default cartRouter