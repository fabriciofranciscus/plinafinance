import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Norma (28/11): parágrafo do funil comprador no /admin, sem promessa de efeito no NAV nem prazo "travado". Versão curta: não cita
// /comprar/lead, então vale antes e depois da remoção da rota.
const secao = () => {
  const pagina = readFileSync('app/admin/page.tsx', 'utf8');
  const i = pagina.indexOf('<section id="compradores"');
  return pagina.slice(i, pagina.indexOf('<CompradorPipeline', i)).replace(/<\/?code[^>]*>/g, '').replace(/\{' '\}/g, ' ').replace(/\s+/g, ' ');
};

describe('/admin: funil comprador-usuário', () => {
  it('parágrafo aprovado', () => {
    expect(secao()).toContain(
      'Reservas de cotas em /comprar/reservar. Reservas ativas seguram a cota por 72 horas. Caminho A executa a realização: a cota passa a realizada na rede de testes. </p>',
    );
    expect(secao()).not.toMatch(/NAV|holders|travam|close-out|REALIZADA|comprar\/lead/);
  });
});
