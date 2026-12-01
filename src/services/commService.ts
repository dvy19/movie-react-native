import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { AllSurveyResponse, PostReq, PostResponse } from "@/models/CommModels";
import { tokenStorage } from "./tokenStorage";


export const commService={

    getSurvey:async():Promise<AllSurveyResponse>=>{


        const token=await tokenStorage.getAccessToken()
        const res=await api.get(endpoints.GET_SURVEY ,

            {
                headers:{
                    Authorization: `Bearer ${token}`
                },
            }
        )

        return res.data
    },


    createPost:async(data:PostReq):Promise<PostResponse>=>{

        const req=new FormData();


        req.append("title" , data.title),
        req.append("content" , data.content),

        req.append("category" , data.category);

        if(data.image){
            req.append('image', {
                uri: data.image.uri,
                name: data.image.name,
                type: data.image.type,
                } as any);
        }


        const token=await tokenStorage.getAccessToken()

        const response=await api.post(endpoints.CREATE_POST , {

            headers:{ 
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "multipart/form-data", 
                        },
        })

        return response.data
    },


    getAllPosts:async():Promise<PostResponse>=>{

        const data=await api.get(endpoints.CREATE_POST)

        return data.data
    },
}