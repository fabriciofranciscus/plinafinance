/**
 * Rotas que o BotID do CLIENTE protege — arquivo SEM dependência de servidor (`botid/server`), para o layout e o
 * `instrumentation-client.ts` poderem importá-lo. Só `/api/vender/lead` (exige login e KYC), e apenas quando a flag do cliente
 * `NEXT_PUBLIC_BOTID_ENFORCE`, lida no BUILD, não é a string exata 'false' (hotfix 14/11). Fail-closed: qualquer outro valor mantém
 * a proteção. Com 'false' a lista fica vazia e o cliente só repassa as requisições.
 */

export type RotaProtegidaBotId = { path: string; method: 'POST' };

export function botIdProtegidos(flagCliente: string | undefined): RotaProtegidaBotId[] {
  return flagCliente === 'false' ? [] : [{ path: '/api/vender/lead', method: 'POST' }];
}
