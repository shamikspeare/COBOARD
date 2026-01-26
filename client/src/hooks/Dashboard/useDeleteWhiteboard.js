import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteWhiteboard} from "../../lib/api"

const useDeleteWhiteboard = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (roomId) => deleteWhiteboard(roomId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["userWhiteboards"]});
            console.log("Whiteboard deleted successfully.");
        },
        onError: (error) => {
            const message = error.response?.data?.message || "Delete whiteboard failed";
            alert(message);
        }
    });
    }

export default useDeleteWhiteboard;