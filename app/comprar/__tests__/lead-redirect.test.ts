import { describe, expect, it, vi } from 'vitest';

const nav = vi.hoisted(() => ({ redirect: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: nav.redirect }));

import Pagina from '@/app/comprar/lead/page';

// Decisão do Atlas (Norma/Consuelo: qualificação não é etapa do produto): a página sai e o endereço antigo leva à vitrine.
describe('/comprar/lead', () => {
  it('redireciona para /cotas', () => {
    (Pagina as () => unknown)();
    expect(nav.redirect).toHaveBeenCalledExactlyOnceWith('/cotas');
  });
});
