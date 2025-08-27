import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login, register } from "@/app/api/auth";



export const useLogin = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: login,
        onSuccess: (token: string) => {
            console.log(token, "token from mutation")
            localStorage.setItem('token', token);
            queryClient.invalidateQueries({ queryKey: ["user"]})
            // dodatkowo można ustawić stan użytkownika w kontekście lub globalnym stanie
        },
        onError: (error: any) => {
            console.error("Login failed", error)
        }
    })
}

export const useRegister = () => {
    return useMutation({
        mutationFn: register,
        onSuccess: (data) => {
            
        }
    })
}