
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

/*

data class UserProfileReq(
    var name:String,
    var gender:String,
    var profile:String?,
    var city:String,
    var country:String
)

data class USerProfileRes(
    var message:String,
    var data:User
)

data class User(
    var name:String,
    var gender:String,
    var profile:String?,
    var city:String,
    var mail:String,
    var user:Int
)
*/
export interface UserProfileReq{
    name:string,
    gender:string,
    city:string,
    country:string,
    profile?: {
        uri: string;
        name: string;
        type: string;
    } | null
}

export interface UserProfileRes{

    message:string,
    data:User
}

export interface User{

    name:string,
    gender:string,
    city:string,
    country:string,
    profile?: {
        uri: string;
        name: string;
        type: string;
    } | null,
    mail:string,
    user:number

}
