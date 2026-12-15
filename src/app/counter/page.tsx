import Link from "next/link";
import { AmountDisplay } from "@/components/counter/AmountDisplay";
import { DecrementButton } from "@/components/counter/DecrementButton";
import { IncrementButton } from "@/components/counter/IncrementButton";

export default function CounterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Counter</h1>
        <div className="flex flex-col items-center gap-4">
          <IncrementButton />
          <AmountDisplay />
          <DecrementButton />
        </div>
        <div className="mt-8 text-center">
          <Link href="/cart" className="text-blue-600 hover:underline">
            Go to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
