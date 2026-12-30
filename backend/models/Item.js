import {Schema,model} from 'mongoose'
const text = (maxlength,options={}) => ({type:String,required:true,trim:true,maxlength,...options})
const item = new Schema({
  reportType:text(5,{enum:['Lost','Found']}),
  itemName:text(90),
  description:text(1200),
  location:text(120),
  category:text(24,{enum:['Books','Bags','Electronics','ID Card','Accessories','Other']}),
  reportDate:{type:Date,required:true},
  contactEmail:text(254,{match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,lowercase:true}),
  studentName:text(80),
  rollNumber:text(30),
  status:text(10,{default:'Open',enum:['Open','Claimed','Returned']})
},{timestamps:true,collection:'items',versionKey:false})
export default model('Item',item)
