import mongoose from "mongoose"

const Db=async()=>{
	try{
		await mongoose.connect(process.env.mongourl)
		console.log("databaseconnected")
	}catch(error){
console.error("mongodb connection failed",error.message)
    process.exit(1)
	}
}

export default Db