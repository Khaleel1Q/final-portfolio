const mongoose=require('mongoose');
const ExperienceSchema=new mongoose.Schema({title:String,company:String,period:String,location:String,bullets:[String]},{_id:false});
const EducationSchema=new mongoose.Schema({qualification:String,institution:String,period:String},{_id:false});
const PortfolioSchema=new mongoose.Schema({
 name:String,title:String,tagline:String,
 contact:{location:String,phone:String,email:String,linkedin:String},summary:String,
 skills:{frontend:[String],architecture:[String],performance:[String],apiData:[String],softSkills:[String],tools:[String]},
 experience:[ExperienceSchema],highlights:[String],education:[EducationSchema],recognition:[String]
},{timestamps:true});
module.exports=mongoose.model('Portfolio',PortfolioSchema);