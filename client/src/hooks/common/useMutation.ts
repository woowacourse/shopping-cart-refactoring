import { useState } from "react";

interface UseMutationParams {
  mutationFn: (variables: unknown) => Promise<unknown>;
}

interface MutationOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
}

interface MutationParams {
  arg: object;
  options?: MutationOptions;
}

const useMutation = ({ mutationFn }: UseMutationParams) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const mutate = ({ arg, options }: MutationParams) => {
    setIsLoading(true);
    mutationFn(arg)
      .then((data) => {
        if (options?.onSuccess) {
          options.onSuccess(data);
        }
      })
      .catch((error) => {
        setError(error);
        if (options?.onError) {
          options.onError(error);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return { mutate, isLoading, error };
};

export default useMutation;
