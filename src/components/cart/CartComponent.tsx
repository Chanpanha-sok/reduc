"use client";

import { removeFromCart } from "@/redux/features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import ProductCardComponent from "../products/ProductCardComponent";

export default function CartComponent() {
  const dispatch = useAppDispatch();
  const carts = useAppSelector((state) => state.cart);

  return (
    <div>
      <h1 className="text-2xl font-bold">Carts ({carts.totalQuantity})</h1>

      <h2>TotalAmount: {carts.totalAmount.toFixed(2)}</h2>
      <h3>TotalQuantity: {carts.totalQuantity}</h3>
      {carts.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        carts.items.map((item) => (
          <ProductCardComponent
            key={item.id}
            id={item.id}
            title={item.title}
            category={item.category}
            price={item.price}
            images={item.images}
            quantity={item.quantity}
            showAddButton={false}
            onRemove={() => dispatch(removeFromCart(item.id))}
          />
        ))
      )}
    </div>
  );
}