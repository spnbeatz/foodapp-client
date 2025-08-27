import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/app/api/user";

export const useProfile = () => {
    return useQuery({
        queryKey: ['user'],
        queryFn: getUser,
    })
}