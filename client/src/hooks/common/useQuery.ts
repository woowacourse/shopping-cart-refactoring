import { useEffect, useState } from "react";

interface UseQueryParams {
  queryKey: string;
  queryFn: () => Promise<unknown>; // fetch 로직을 주입 like D.I.
}

const useQuery = ({ queryKey, queryFn }: UseQueryParams) => {
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // race condition 방지

    queryFn()
      .then((result) => {
        if (isMounted) {
          setData(result);
          setError(null);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err);
          setData(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [queryKey, queryFn]); // => 비워놓을 수 있게 수정 ㄱㄱ. ref useEventEffect ....

  return { data, error, isLoading };
};

export default useQuery;
