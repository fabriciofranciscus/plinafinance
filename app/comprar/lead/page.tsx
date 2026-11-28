import { redirect } from 'next/navigation';

/**
 * /comprar/lead saiu: não existe etapa de qualificação no produto. O endereço antigo leva à vitrine de cotas.
 * A rota de captação anônima que a página usava foi removida junto (parecer do Argus, 28/11).
 */
export default function CompradorLeadPage(): never {
  redirect('/cotas');
}
