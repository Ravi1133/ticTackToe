const mongoose = require("mongoose")
let url = "mongodb://localhost:27017/tickTact"

const connectionModule = async () => {
    try{
        let connec = await mongoose.connect(url)
        console.log( "connection established")
    }catch(err){
        console.log(err,"error in connection")
    }
}

module.exports=connectionModule