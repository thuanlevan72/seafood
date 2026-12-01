import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { cache } from 'react';
import { parseAndValidateProductsJson, PRODUCTS, type Product } from './store-logic';

const productsPath = resolve(process.cwd(), 'src/data/products.json');

export const loadProducts = cache(async () => {
  try {
    const result = parseAndValidateProductsJson(await readFile(productsPath, 'utf8'));
    return result.products ?? PRODUCTS;
  } catch {
    return PRODUCTS;
  }
});

export async function saveProducts(products: Product[]) {
  const temporaryPath = `${productsPath}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporaryPath, JSON.stringify(products, null, 2), 'utf8');
    await rename(temporaryPath, productsPath);
  } finally {
    await rm(temporaryPath, { force: true });
  }
}
