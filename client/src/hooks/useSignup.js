import { useMutation} from "@tanstack/react-query";
import { signup } from "../lib/api"


const useSignup = () => {
    //const queryClient = useQueryClient();
    //const navigate = useNavigate();

    const {mutate, isPending, error} = useMutation({
        mutationFn: signup,
        onSuccess: () => {
            // Invalidate or refetch queries if needed
            //queryClient.invalidateQueries({ queryKey: ['authUser'] });
            //navigate('/dashboard')
            console.log("SUCCESS! User created:"); 
            alert("Signup worked! Check your Database.");; 
        },
        onError: (error) => {
            const message = error.response?.data?.message || "Signup failed";
            alert(message);
        }
    });

    return { signup: mutate, isPending, error };
}

export default useSignup