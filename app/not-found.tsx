import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-2xl font-semibold">Không tìm thấy trang</h1>
      <p className="mt-3">Quay về trang chủ để xem các mặt hàng của Hải Sản Yến Hải.</p>
      <Link className="mt-6 inline-block text-accent underline" href="/">Về trang chủ</Link>
    </main>
  );
}
