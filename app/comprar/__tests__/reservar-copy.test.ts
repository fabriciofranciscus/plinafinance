import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Norma (revisoes/2026-11-28-norma-reservar-lead-texto.md) + Consuelo: sem qualificação nem prazo de 24h; as 72 horas ficam.
const tela = readFileSync('app/comprar/reservar/page.tsx', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ');
const PROXIMAS = 'a Plina entra em contato com as próximas etapas. A transferência depende da aprovação da administradora.';

describe('/comprar/reservar: textos aprovados', () => {
  it('não promete qualificação, 24 horas nem cota "travada"', () => {
    expect(tela).not.toMatch(/qualific|\b24 ?(h\b|horas)|travad|Trave a cota/i);
  });
  it('antes de reservar', () => {
    expect(tela).toContain('Reserve a cota por 72 horas. </h1>');
    expect(tela).toContain(`Após reservar, ${PROXIMAS} </p>`);
    expect(tela).toContain('Confirmar reserva por 72h');
    expect(tela).toContain('Hash do consentimento + hash da reserva serão registrados na Stellar.');
  });
  it('depois de reservar: título, próximas etapas e a data de expiração', () => {
    expect(tela).toContain('Cota reservada pra você. </h1>');
    expect(tela).toContain(`A${PROXIMAS.slice(1)} Sua janela de reserva expira em{' '}`);
  });
});
