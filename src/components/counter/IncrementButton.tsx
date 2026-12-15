"use client";

import { increment } from "@/redux/features/counter/counterSlice";
import { useAppDispatch } from "@/redux/hook";

export function IncrementButton() {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(increment())}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
    >
      +
    </button>
  );
}
