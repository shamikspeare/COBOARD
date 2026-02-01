import { useMutation} from "@tanstack/react-query";
import { createWhiteboard} from "../../lib/api";

const useCreateWhiteboard = () => {
    
    const{mutate, isPending, error} = useMutation({
        mutationFn:(title)=> createWhiteboard(title),
        onSuccess: (data) => {
            const url = `/whiteboard/${data.roomId}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        },
        onError:(error) =>{
            console.error("Error creating whiteboard:", error.response?.data?.message);
        }
    })

    return {createBoard: mutate, isPending, error};
}

export default useCreateWhiteboard