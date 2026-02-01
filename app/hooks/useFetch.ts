import { useEffect, useState } from "react";

const useFetch = (url: string) => {
    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        try{
        const fetchData = async () => {
            const response = await fetch(url);
            const data = await response.json();
            setData(data);
        }
        fetchData();
        } catch (error) {
            setError(error as unknown as Error);
        } finally {
            setIsLoading(false);
        }
    }, [url]);
    return { data, error, isLoading };
};
export default useFetch;