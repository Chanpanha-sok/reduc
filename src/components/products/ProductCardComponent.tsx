"use client";

import { addToCart, ItemType } from "@/redux/features/cart/cartSlice";
import { useAppDispatch } from "@/redux/hook";

type ProductCardProps = ItemType & {
  onRemove?: () => void;
  showAddButton?: boolean;
};

export default function ProductCardComponent({
  id,
  images,
  title,
  category,
  price,
  quantity,
  onRemove,
  showAddButton = true,
}: ProductCardProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="mx-4">
      <div className="px-4 py-4 flex bg-white rounded-lg drop-shadow overflow-hidden w-full transform transition-transform border-gray-200 border items-center">
        <img
          className="aspect-square h-20 md:h-40 object-cover rounded-lg"
          src={images[0]}
          alt="product image"
        />
        <div className="p-2 md:p-6 h-full flex flex-col md:justify-between">
          <h3 className="text-sm md:text-md font-bold md:mb-2 uppercase text-gray-700 leading-4">
            {title}
          </h3>
          <p className="pb-0 md:pb-4">
            <span className="text-lg md:text-3xl font-bold text-red-500">
              ${price}
            </span>
            <span className="text-xs md:text-sm text-slate-900 ml-2">
              {category}
            </span>
            {typeof quantity === "number" && (
              <span className="text-xs md:text-sm text-slate-700 ml-2">
                (Qty: {quantity})
              </span>
            )}
          </p>

          <div className="flex flex-wrap gap-2">
            {showAddButton && (
              <button
                type="button"
                className="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-xs md:text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                onClick={() =>
                  dispatch(
                    addToCart({
                      id,
                      title,
                      images,
                      category,
                      price,
                    })
                  )
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 w-4 md:w-6 aspect-square"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to cart
              </button>
            )}

          {onRemove && (
  <button
    type="button"
    onClick={onRemove}
    className="flex items-center justify-center rounded-md bg-red-600 px-5 py-2.5 text-center text-xs md:text-sm font-medium text-white hover:bg-red-700"
  >
    Remove
  </button>
)}
          </div>
        </div>
      </div>
    </div>
  );
}