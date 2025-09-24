import {Login,Logout,Signup} from "../Controler/Usercontroler.js"
import express from "express"

const userRouter=express.Router()


userRouter.post('/signup',Signup)
userRouter.post('/login',Login)
userRouter.post('/logout',Logout)


export default userRouter