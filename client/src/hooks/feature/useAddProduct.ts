import { addProduct } from "../../apis";
import useMutation from "../common/useMutation";

const useAddProduct = () => {
  return useMutation({
    mutationFn: addProduct,
  });
};

export default useAddProduct;
