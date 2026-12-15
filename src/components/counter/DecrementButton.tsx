"use client";

import { decrement } from "@/redux/features/counter/counterSlice";
import { useAppDispatch } from "@/redux/hook";

export function DecrementButton() {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(decrement())}
      className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
    >
      -
    </button>
  );
}
