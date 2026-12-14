import { api } from '$lib/helpers/api';
import type { PageServerLoad } from './$types';
import type { Product } from '$lib/types';

export const load: PageServerLoad = async ({ parent, fetch, params }) => {
  await parent();

  const id = params.productId;

  console.log(`⛵️ /product/${id}`);

  const includes = [
    'documents',
    'qualities',
    'uses',
    'product_qualities',
    'product_uses',
    'main_family',
    'sub_family',
    'product_images',
    'product_images.image',
    'product_videos',
    'product_videos.video',
    'product_documents'
  ].join(',');

  const [product] = await Promise.all([
    api(fetch).get<Product>(`/v1/public/products/${id}?include=${includes}`)
  ]);

  console.log(`✅ /product/${id}`, product.name);

  return {
    product,
    page: { id: 'product', theme: 'grey' },
    header: { theme: 'blue' }
  };
};

// TODO: mobile nav

// afterModel(model) {
//   super.activate();
//   const { product } = model;
//   this.headData.update(this.seo.product(product));
//   this.page.update({
//     id: 'product',
//     title: product.name,
//     mainClasses: product.status,
//     backRoute: 'products.family',
//     backModel: product.mainFamily.get('id'),
//     crumbs: [
//       { label: 'Interflux', route: 'index' },
//       { label: 'Products', route: 'products' },
//       { label: product.name }
//     ]
//   });
// }
