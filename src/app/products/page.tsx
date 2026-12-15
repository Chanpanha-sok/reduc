import ProductCardComponent from "@/components/products/ProductCardComponent";
import { ItemType } from "@/redux/features/cart/cartSlice";
import Link from "next/link";

async function getData(): Promise<ItemType[]> {
  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products`);
  const productData = await response.json(); // convert json -> js object
  return productData.products;
}

export default async function ProductPage() {

  const data = await getData();
  console.log(`===> Data from api: `, data)

  return (
    <section className='grid container mx-auto p-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 '>

      <Link href={'/cart'}> Cart </Link>

      {
        data?.map(({ images, title, price, category, id }) => (
          <ProductCardComponent
  id={id}
  title={title}
  category={category}
  price={price}
  images={images}
 
/>
        ))
      }
    </section>
  )
}
