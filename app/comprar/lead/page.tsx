import { redirect } from 'next/navigation';

/**
 * /comprar/lead saiu: não existe etapa de qualificação no produto. O endereço antigo leva à vitrine de cotas.
 * A rota POST /api/comprar/lead continua existindo e é tratada em item separado.
 */
export default function CompradorLeadPage(): never {
  redirect('/cotas');
}
