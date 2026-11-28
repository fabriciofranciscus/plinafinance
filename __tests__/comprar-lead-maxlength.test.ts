import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// I2 (achado BAIXO): limites do Zod de POST /api/comprar/lead. A tela /comprar/lead saiu (os casos de `maxLength` foram com ela),
// mas a rota continua viva e anônima: os limites do servidor seguem travados enquanto ela existir (gate da Vera no #172).
const rota = readFileSync('app/api/comprar/lead/route.ts', 'utf8');

const limiteDoServidor = (campo: string): number => {
  const m = new RegExp(`\\b${campo}: z[^\\n]*?\\.max\\((\\d+)\\)`).exec(rota);
  expect(m, `limite de "${campo}" na rota`).not.toBeNull();
  return Number(m![1]);
};

describe('/api/comprar/lead: limites do servidor', () => {
  it('os limites lidos são os esperados (se o servidor mudar, o teste avisa)', () => {
    expect([limiteDoServidor('nome'), limiteDoServidor('email'), limiteDoServidor('telefone'), limiteDoServidor('documento'), limiteDoServidor('intencaoBem')]).toEqual([200, 254, 40, 40, 500]);
  });
});
