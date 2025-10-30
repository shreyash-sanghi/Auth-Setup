import User from "../models/users.models.js";
import jwt from "jsonwebtoken"
import { serviceResponse } from "../utils/serviceresponse.utils.js";
import { StatusCode } from "../utils/statuscode.utils.js";

function createToken(user) {
return jwt.sign(
{ id: user._id, email: user.email },
process.env.JWT_SECRET,
{ expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
);
}
class userService {
    static async create(data) {
        const email = data.email;
        if(!email){
         return serviceResponse.failure(StatusCode.NOT_FOUND,"email not found...")
        }
        const checkUser = await User.checkUser(email);
        if(checkUser){
            return serviceResponse.failure(StatusCode.BAD_REQUEST,"Email allready register");
        }
       const result = await User.createUser(data);
       console.log(result);
        if(!result){
            return serviceResponse.failure(StatusCode.SERVER_ERROR, "Unable to create user");
        }
        const token = await createToken(result);
        if(!token){
            return serviceResponse.failure(StatusCode.SERVER_ERROR, "Unable to gernate token");

        }
        const response = {name: result.name,email:result.email};
        return serviceResponse.success(StatusCode.CREATED, "User created successfully", {result:response,token});
    }

    static async login(data){
        const {email,password} = data;
        const result = await User.login(email,password);
        if(!result){
          return serviceResponse.failure(StatusCode.BAD_REQUEST,"Invalid details...");
        }
        const token = await createToken(result);
                if(!token){
            return serviceResponse.failure(StatusCode.SERVER_ERROR, "Unable to gernate token");

        }
        const response = {name: result.name,email:result.email};
        return serviceResponse.success(StatusCode.OK, "User login successfully", {result:response,token});

    }
}
export default userService;