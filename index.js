const express =require("express")
const dotenv= require("dotenv")
const connectionModule = require("./db/connect")
const routes =require("./routes/user.routes")

dotenv.config()
connectionModule()
const app =express()
app.use(routes)

let port =process.env.PORT

app.get("/healthCheck",(req,res)=>{res.send({message:"runinng"})})
app.listen(port,()=>{
    console.log(`Server is running at ${port}`)
})