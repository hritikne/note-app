import mongoose, { Schema }  from "mongoose";

const NodeSchema = mongoose.Schema({
    tittle: String,
    description :String,
})

const Node = mongoose.model("Node" , NodeSchema)

export default Node
