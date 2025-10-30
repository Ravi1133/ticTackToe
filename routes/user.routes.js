const routes =require("express").Router()

routes.post("/api/game",(req,res)=>{
    res.send({messsage:"hi ravikant"})
})
routes.post("/api/history",(req,res)=>{
    res.send({messsage:"hi ravikant"})
})

module.exports =routes