import { RegisterData } from "./auth";

export interface User extends Omit<RegisterData, "password" | "avatar"> {
    avatar?: string;
}