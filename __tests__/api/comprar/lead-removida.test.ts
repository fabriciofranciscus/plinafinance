/**
 * POST /api/comprar/lead foi REMOVIDA (parecer do Argus, 28/11): anônima, sobrescrevia lead alheio pelo e-mail e cada e-mail novo
 * assinava tx com a chave do emissor. Sem flag: a rota, o serviço que só ela usava, a entrada no BotID e a exceção no lint saem
 * juntos. A proteção de /api/vender/lead não muda. Dados já gravados ficam (nada aqui apaga banco).
 */
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { botIdProtegidos } from '@/lib/http/botid-rotas';
import * as realizacao from '@/lib/services/realizacao';

describe('POST /api/comprar/lead removida', () => {
  it('o arquivo da rota não existe', () => {
    expect(existsSync('app/api/comprar/lead/route.ts')).toBe(false);
  });
  it('o serviço que só a rota usava saiu; o do comprador logado continua', () => {
    expect(Object.keys(realizacao)).not.toContain('capturarLeadComprador');
    expect(typeof realizacao.resolverLeadCompradorPorPessoa).toBe('function');
  });
  it.each([undefined, '', 'true', 'FALSE', ' false'])('BotID no cliente (flag %j): só /api/vender/lead', (v) => {
    expect(botIdProtegidos(v)).toEqual([{ path: '/api/vender/lead', method: 'POST' }]);
  });
  it('BotID no cliente (flag "false" exata): lista vazia, como a flag já fazia com /vender', () => {
    expect(botIdProtegidos('false')).toEqual([]);
  });
  it('a exceção de rota pública no lint de auth-guard saiu (a de vender não foi tocada)', () => {
    const lint = readFileSync('scripts/lint/require-auth-guard.mjs', 'utf8');
    expect(lint).not.toMatch(/'comprar\/lead'/);
  });
  it('nenhum código de produção ou script aponta para a rota removida', () => {
    const grep = (args: string[]) => { try { return execFileSync('git', args, { encoding: 'utf8' }); } catch (e) { if ((e as { status?: number }).status === 1) return ''; throw e; } };
    const achados = grep(['grep', '-nE', 'api/comprar/lead|capturarLeadComprador', '--', 'app', 'lib', 'components', 'hooks', 'scripts/*.ts', 'scripts/lint', 'instrumentation-client.ts', ':!**/__tests__/**']);
    expect(achados).toBe('');
  });
});
