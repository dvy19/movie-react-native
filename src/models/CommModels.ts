export interface AllSurveyResponse {
  data: Survey[];
}

export interface Survey {
  id: number;
  title: string;
  movie: string;
  rating: number;
  movie_image: string | null;
  description: string;
  start_date: string;
  end_date: string;
  status: string;
  created_by: number;
  created_at: string;
  survey_questions: SurveyQuestion[];
}


export interface SurveyQuestion{
    id:number,
    question_text:string,
    choice_1:string,
    choice_2:string,
    choice_3:string,
    choice_4:string,
    order:number

}