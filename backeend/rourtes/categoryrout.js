const app = require('express').Router()

const categorymodel = require('../model/categorymodel')


// for savig data

app.post('/categorynew', (request, response) => {
    console.log(request.body)
    new categorymodel(request.body).save();
    response.send("record saved succesfulllllly")
})


// for retreevingg the data 
app.get('/categoryview', async (request, response) => {

    var data = await categorymodel.find();
    response.send(data)

})
// for deleying tyhe data(modifing the status)
app.put('/updatestatus/:id', async (request, response) => {
    let id = request.params.id;
    await categorymodel.findByIdAndUpdate(id, { $set: { status: "Inactive" } })
    response.send("recorde deleted")




})

// for updating the data 
app.put('/categoryedit/:id', async (request, response) => {
    let id = request.params.id;
    await categorymodel.findByIdAndUpdate(id,request.body )
    response.send("recorde updated")




})




module.exports = app 