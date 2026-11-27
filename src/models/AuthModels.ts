
export interface RegisterReq{
    email:string,
    password:string,
    role:string | "user"
}

export interface LoginReq{
    email:string,
    password:string
}

export interface AuthResponse{

    email:string,
    password:string,
    role:string,

    tokens:{
        access:string,
        refresh:string
    }
}