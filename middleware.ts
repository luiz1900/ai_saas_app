import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware();

export const config = {
  matcher: [
    /*
     * Aplica o middleware em todas as rotas
     * exceto arquivos estáticos e _next
     */
    '/((?!_next|.*\\..*).*)',
  ],
};
