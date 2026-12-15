"use client";

import { useAppSelector } from "@/redux/hook";

export function AmountDisplay() {
  const amount = useAppSelector((state) => state.counter.amount);

  return <div className="text-6xl font-bold text-gray-900">{amount}</div>;
}
