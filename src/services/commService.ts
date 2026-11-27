import api from "@/api/api";
import { endpoints } from "@/api/endpoints";
import { AllSurveyResponse } from "@/models/CommModels";


export const commService={

    getSurvey:async():Promise<AllSurveyResponse>=>{

        const res=await api.get(endpoints.GET_SURVEY)

        return res.data
    }
}