import { deleteProduct } from "../../apis";
import useMutation from "../common/useMutation";

const useDeleteProduct = () => {
  return useMutation({
    mutationFn: ({ id }: { id: number }) => deleteProduct(id),
  });
};

export default useDeleteProduct;
