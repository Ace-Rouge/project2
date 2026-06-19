const mongoose=require("mongoose")

mongoose.connect("mongodb+srv://ace:123@cluster0.vccrjuj.mongodb.net/shop?appName=Cluster0")
.then(()=>{console.log("database connected succesfullllly")})
.catch((err)=>{console.log(err)})
