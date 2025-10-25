import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'order/:cartId',
    renderMode: RenderMode.Server
  },
  {
    path: 'product-details/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'specific-category/:catId',
    renderMode: RenderMode.Server
  },
  {
    path: 'specific-brand/:brandId',
    renderMode: RenderMode.Server
  },
  {
    path: 'specific-order/:id',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  },
];
