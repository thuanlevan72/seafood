'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-8" aria-live="polite">
      <h2 className="text-xl font-semibold">Không thể tải trang</h2>
      <button type="button" className="mt-3 rounded-md bg-primary px-4 py-2 text-white" onClick={reset}>
        Thử lại
      </button>
    </section>
  );
}
