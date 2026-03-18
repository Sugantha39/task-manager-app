import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

description:{
type:String
},

status:{
type:String,
default:"Pending"
}

});

export default mongoose.model("Task", taskSchema);