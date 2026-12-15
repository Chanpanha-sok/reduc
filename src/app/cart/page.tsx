import Link from "next/link";

export default function CartPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Cart</h1>
        <p className="text-center text-gray-600 mb-6">Your cart is empty.</p>
        <div className="text-center">
          <Link href="/counter" className="text-blue-600 hover:underline">
            Back to Counter
          </Link>
        </div>
      </div>
    </div>
  );
}
