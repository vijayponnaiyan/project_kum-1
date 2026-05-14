import Image from "next/image";
import ProductListPage from "@/src/components/product/ProductListPage";
import Banner from "@/src/components/shared/Banner/Banner";

export default function Home() {
  return (
    <div className="">
      <Banner />
      <ProductListPage />
    </div>
  );
}
