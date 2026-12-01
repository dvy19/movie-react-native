import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { AuthResponse, LoginReq, RegisterReq, User, UserProfileReq, UserProfileRes } from "@/models/AuthModels";
import { tokenStorage } from "./tokenStorage";
import { Post } from "@/models/CommModels";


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
    },

    createProfile:async(req:UserProfileReq):Promise<UserProfileRes>=>{

        const token=await tokenStorage.getAccessToken()

        const data=new FormData()

        data.append('name' , req.name);
        data.append('gender' , req.gender);
        data.append('city' , req.city);
        data.append('country' , req.country);

        if(req.profile){
            data.append('profile' , req.profile.uri)
        }

        const res=await api.post(
            endpoints.CREATE_PROFILE , data, 
            {

                headers:{ 
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "multipart/form-data", 
                        },
            }
        )

        return res.data
    },

    getSelfProfile:async():Promise<User>=>{


        const token=await tokenStorage.getAccessToken()


        const data=await api.get(endpoints.GET_SELF_PROFILE , 

            {
                 headers:{ 
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "multipart/form-data", 
                        },
            }

        )

        return data.data
    },


    getMyPosts:async():Promise<Post[]>=>{
        
        const token=await tokenStorage.getAccessToken()


        const data=await api.get(endpoints.GET_MY_POST , 

             {
                 headers:{ 
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "multipart/form-data", 
                        },
            }

        )

        return data.data

    }
}