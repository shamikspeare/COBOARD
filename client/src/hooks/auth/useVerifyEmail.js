import { useMutation, useQueryClient } from "@tanstack/react-query";
import { verifyEmail } from "../../lib/api"

const useVerifyEmail = () => {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: verifyEmail,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['authUser'] });
            console.log("SUCCESS! Email verified:");
            alert("Email verified successfully!");
        },
        onError: (error) => {
            const message = error.response?.data?.message || "Email Verification failed";
            alert(message);
        }
    });

    return { verifyEmail: mutate, isPending, error };
}

export default useVerifyEmail