import { api } from '$lib/helpers/api';
import type { PageServerLoad } from './$types';
import type { Document, Product } from '$lib/types';

export const load: PageServerLoad = async ({ parent, fetch }) => {
  await parent();

  console.log('⛵️ /documents');

  const [documents, products] = await Promise.all([
    api(fetch).get<Document[]>(`/v1/public/documents`),
    api(fetch).get<Product[]>(`/v1/public/products`)
  ]);

  console.log('✅ /documents', documents.length, products.length);

  return {
    documents,
    products,
    page: { id: 'documents' },
    header: { theme: 'blue overlap' }
  };
};
