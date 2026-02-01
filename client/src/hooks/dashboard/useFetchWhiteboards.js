import { fetchWhiteboards } from "../../lib/api";
import { useQuery} from "@tanstack/react-query";

const useFetchWhiteboards = () => {
    return useQuery({
        queryKey: ["userWhiteboards"],
        queryFn: fetchWhiteboards,
        retry: false, 
        refetchOnWindowFocus: false, //prevents refetching on switching tabs
    });
}

export default useFetchWhiteboards;