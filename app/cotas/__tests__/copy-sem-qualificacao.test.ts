import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Norma (revisoes/2026-11-28-norma-cotas-qualificacao-texto.md, com a troca da Consuelo): a tela não diz que existe qualificação
// nem revelação condicionada a ela, e não afirma que "apenas" aqueles dados vão para a rede.
const ler = (f: string) => readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ');
const lista = ler('app/cotas/page.tsx');
const detalhe = ler('app/cotas/[id]/page.tsx');
const NA_REDE = 'On-chain ficam o hash da cessão, o NAV e os endereços públicos.';

describe('/cotas e /cotas/[id]: sem promessa por qualificação', () => {
  it('nenhuma das duas telas fala em qualificar, nem leva ao formulário de qualificação', () => {
    for (const t of [lista, detalhe]) expect(t).not.toMatch(/qualific|apenas hash|on-chain só|circula apenas|LGPD|whitepaper/i);
    expect(lista).not.toContain('/comprar/lead');
  });
  it('lista: estado vazio e rodapé com os textos aprovados', () => {
    expect(lista).toContain('tem {total} cotas ativas. Volte em breve. </p>');
    expect(lista).toContain(`titular original) não são exibidos nesta fase. ${NA_REDE}`);
  });
  it('detalhe: título e nota com os textos aprovados; os quatro itens ficam', () => {
    expect(detalhe).toContain('Dados que não são exibidos nesta fase </h2>');
    expect(detalhe).toContain(`Estas informações identificam o vendedor original e não são exibidas nesta tela. ${NA_REDE} </p>`);
    expect(detalhe.match(/<li>·/g)).toHaveLength(4);
  });
});
