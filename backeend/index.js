const express = require("express");
const cors = require("cors")



const db = require('./connection/dbconnection')

const categoryrouter = require('./rourtes/categoryrout')




const app = new express();
app.use(express.urlencoded({ extended: true}))
app.use(express.json())
app.use(cors())


app.use("/category", categoryrouter);


app.listen(4000, (request, response) => {

    console.log("port running in 4000")
})



app.get('/', (request, response) => {
    response.send("hiiiiiiiiiiiiiiiiiiiiiiiii")

})
