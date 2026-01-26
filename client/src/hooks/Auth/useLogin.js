import { useMutation,useQueryClient } from "@tanstack/react-query";
import { login } from "../../lib/api"

const useLogin = () => {

    const queryClient = useQueryClient();

    const {mutate, isPending, error} = useMutation({
        mutationFn: login,
        onSuccess: (data) => {
            queryClient.setQueryData(["authUser"], data);
            console.log("SUCCESS! User logged in:"); 
            alert("Login worked!");
        },
        onError: (error) => {
            const message = error.response?.data?.message || "login failed";
            alert(message);
        }
    });

    return { login: mutate, isPending, error };
}

export default useLogin
