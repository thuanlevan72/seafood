import { loadProducts, saveProducts } from '@/src/lib/products.server';
import { parseAndValidateProductsJson } from '@/src/lib/store-logic';

export async function GET() {
  return Response.json({ products: await loadProducts() });
}

export async function POST(request: Request) {
  let data: unknown;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 2 * 1024 * 1024) {
      return Response.json({ error: 'Payload Too Large' }, { status: 413 });
    }
    data = JSON.parse(body);
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const list = data && typeof data === 'object' && 'products' in data
    ? data.products ?? data
    : data;
  const result = parseAndValidateProductsJson(typeof list === 'string' ? list : JSON.stringify(list));
  if (!result.valid || !result.products) {
    return Response.json({ error: result.error || 'Invalid JSON' }, { status: 400 });
  }

  try {
    await saveProducts(result.products);
    return Response.json({ ok: true, count: result.products.length });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}
