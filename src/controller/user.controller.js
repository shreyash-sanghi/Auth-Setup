import userService from "../services/user.service.js";
import { APIError } from "../utils/error.utils.js";
import { Response } from "../utils/response.utils.js";
import { StatusCode } from "../utils/statuscode.utils.js";

export class userController {
    static async create(request, response, next) {
        const data = request.body;
        if(!data.email||!data.password||!data.name){
            throw new APIError(StatusCode.BAD_REQUEST,"Invalid cradentials...")
        }
        const result = await userService.create(data);
        if(!result.success){
            return  next(  new APIError(StatusCode.SERVER_ERROR, result.message));
        }
        return Response.Send(response, StatusCode.OK, "Success", result.data);
    }
    static async login(request, response, next) {
        const data = request.body;
        if(!data.email||!data.password){
            throw new APIError(StatusCode.BAD_REQUEST,"Invalid cradentials...")
        }
        const result = await userService.login(data);
        if(!result.success){
            return  next(  new APIError(StatusCode.SERVER_ERROR, result.message));
        }
        return Response.Send(response, StatusCode.OK, "Success", result.data);
    }
    static async checkToken(request,response,next){
        const data = request.user;
        if(!data){
             throw new APIError(StatusCode.BAD_REQUEST,"Invalid cradentials...")
            }
            if(!data.email || !data.id){
            throw new APIError(StatusCode.BAD_REQUEST,"Invalid cradentials...")
         }

         return Response.Send(response,StatusCode.OK,"valid token",data);
    }
}