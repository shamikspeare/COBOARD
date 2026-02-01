import { useQuery} from "@tanstack/react-query";
import { fetchAuthUser } from "../../lib/api";

const useAuth = () => {
    return useQuery({
        queryKey: ["authUser"],
        queryFn: fetchAuthUser,
        retry: false, 
        refetchOnWindowFocus: false, //prevents refetching on switching tabs
    });
}

export default useAuth