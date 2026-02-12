const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
 
  first_name:{
    type : String,
  },
  last_name:{
    type : String,
  },
  email : {
    type : String,
    required : true,
    unique : true,
  },
  phone: {
    type : String,
    // required : true,
    // unique : true,
  },
  // 1 -> user,2->admin
  role : {
    type : Number,
    default : 1,    

  },
  password : {
    type : String,
  },
  photo : {
    type : String,
  },
  address:[
    {
      country: {
        type : String
      },
      state : {
        type : String,
      },
      city : {
        type : String,
      },
      address : { 
        type : String,
      },
      pincode : Number,

    }
   
  ]
 
}, {
  timestamps:true,
});

userSchema.pre('save', async function(){
this.password = await bcrypt.hash(this.password,12);
});

userSchema.methods.comparePassword = async function (inputPassword){
  console.log("compare password");
  console.log(inputPassword,this.password);
  return await bcrypt.compare(inputPassword,this.password);
};
const User = mongoose.model('User',userSchema);
module.exports = User;