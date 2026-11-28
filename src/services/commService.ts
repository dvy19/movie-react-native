import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { AllSurveyResponse } from "@/models/CommModels";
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
    }
}