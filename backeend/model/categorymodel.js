const mongoose=require("mongoose")

let sc=mongoose.Schema

const categoryschema=new sc({

    ccode:String,
    cname:String,
    status:String

});

var categorymodel=mongoose.model("categories",categoryschema)

module.exports=categorymodel;
