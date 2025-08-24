import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // path: 'products/:id',
    path: '**',
    renderMode: RenderMode.Prerender,
    // async getPrerenderParams(){
    //   const _productService = inject()
    // }
  },
  {
    path:"/login",
    renderMode:RenderMode.Server
  },
  {
    path:"/user",
    renderMode:RenderMode.Client
  }
];
