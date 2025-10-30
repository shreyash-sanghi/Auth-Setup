import bcrypt from "bcrypt"
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true  
  },
  password: {
    type: String,
    required: true
  },
}, { timestamps: true });
userSchema.index({ email: 1 });

userSchema.statics.createUser = async function(data) {
   const password = data.password;
   const hashed = await bcrypt.hash(password, 10);
   const user = await this.create({ name:data.name, email:data.email, password: hashed });
   return user;
  }

userSchema.statics.checkUser = async function(email) {
  const response = await this.findOne({email});
  return response;
}

userSchema.statics.login = async function (email,password) {
  const response = await this.findOne({email});
  if(!response){
    throw new Error("Email is not being register...")
  }
  const pass = response.password;
  const match = await bcrypt.compare(password, pass);
  if(!match){
    throw new Error("Invalid Cradentials...");
  }
  return response;
}


const User = mongoose.model('UserModel', userSchema);

export default User;
