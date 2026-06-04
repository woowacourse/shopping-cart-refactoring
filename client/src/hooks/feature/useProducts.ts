import { getProducts } from "../../apis";
import useQuery from "../common/useQuery";

// 상품 목록을 가져온다
// 로딩, 에러, 데이터 상태를 관리한다

const useProducts = () => {
  return useQuery({
    queryKey: "products",
    queryFn: () => getProducts(),
  });
};

export default useProducts;
