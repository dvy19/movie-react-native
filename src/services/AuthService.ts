import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { AuthResponse, LoginReq, RegisterReq } from "@/models/AuthModels";


export const AuthService={

    register:async(req:RegisterReq) : Promise<AuthResponse> =>{

        try{
            const data=await api.post(endpoints.REGISTER , req)

            return data.data
        }
        catch(err){
            console.log(err)
            throw err
        }
    },

    login:async(req:LoginReq) : Promise<AuthResponse>=>{

        const data=await api.post(endpoints.LOGIN , req)

        return data.data
    }
}