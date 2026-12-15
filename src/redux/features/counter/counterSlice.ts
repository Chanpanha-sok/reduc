import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  amount: number;
  total: number;
}

const initialState: CounterState = {
  amount: 0,
  total: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.amount += 1;
    },
    decrement: (state) => {
      if (state.amount > 0) {
        state.amount -= 1;
      }
    },
    incrementByTotalAmount: (state, action: PayloadAction<number>) => {
      state.total += action.payload;
      state.amount += action.payload;
    },
  },
});

export const { increment, decrement, incrementByTotalAmount } =
  counterSlice.actions;
export default counterSlice.reducer;
