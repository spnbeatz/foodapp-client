import api from "./client";
import {User} from "@/types/user";

export const getUser = async (): Promise<User | null> => {
    const token = localStorage.getItem("token");
    console.log(token, "from userrr")
    if(token){
        const response = await api.get("/users");
        return response.data;
    } else {
        console.log("Please log in")
        return null;
    }
    
    
}
