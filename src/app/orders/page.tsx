import Link from "next/link";

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-bh-ink">My Orders</h1>
      <p className="mt-2 text-sm text-bh-muted">
        Login to view your order history. Demo checkout orders show confirmation instantly.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/login" className="rounded-xl bg-bh-green px-5 py-3 text-sm font-bold text-white">
          Login
        </Link>
        <Link
          href="/track-order"
          className="rounded-xl border border-bh-green px-5 py-3 text-sm font-bold text-bh-green"
        >
          Track Order
        </Link>
      </div>
    </div>
  );
}
