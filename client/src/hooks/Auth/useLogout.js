import { useMutation, useQueryClient} from "@tanstack/react-query";
import { logout } from "../../lib/api"

const useLogout = () => {

    const queryClient = useQueryClient();

    const {mutate, isPending, error} = useMutation({
        mutationFn: logout,
        onSuccess: () => {
            queryClient.setQueryData(["authUser"], null);
            console.log("SUCCESS! User logged out:"); 
            alert("Logout worked!");
        },
        onError: (error) => {
            const message = error.response?.data?.message || "logout failed";
            alert(message);
        }
    });

    return { logout: mutate, isPending, error };
}

export default useLogout