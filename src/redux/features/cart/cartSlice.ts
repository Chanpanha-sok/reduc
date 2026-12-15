import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ItemType = {
  id: number;
  title: string;
  category: string;
  price: number;
  images: string[];
  quantity?: number;
};

interface CartInfer {
  items: ItemType[];
  totalAmount: number;
  totalQuantity: number;
}

const initialState: CartInfer = {
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
};

function roundMoney(value: number): number {
  return Number(value.toFixed(2));
}

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ItemType>) => {
      const existingItem = state.items.find(
        (proId) => proId.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity = (existingItem.quantity ?? 1) + 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.totalAmount = roundMoney(state.totalAmount + action.payload.price);
      state.totalQuantity += 1;
    },

  removeFromCart: (state, action: PayloadAction<number>) => {
  const index = state.items.findIndex((item) => item.id === action.payload);
  if (index === -1) return;

  const target = state.items[index];
  const currentQty = target.quantity ?? 1;

  state.totalQuantity = Math.max(0, state.totalQuantity - 1);
  state.totalAmount = Math.max(
    0,
    Number((state.totalAmount - target.price).toFixed(2))
  );

  if (currentQty > 1) {
    target.quantity = currentQty - 1;
  } else {
    state.items.splice(index, 1);
  }
},
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;