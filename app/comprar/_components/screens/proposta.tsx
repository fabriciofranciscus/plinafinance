'use client';

import { useState } from 'react';
import type { CotaResumo } from '../../_types';
import { BRL, TIPO_LABEL, valorRevenda } from '../../_lib/glossary';
import { FaixaContexto } from '../shell/faixa-contexto';

export function PropostaScreen({
  cota,
  loading,
  onAceitar,
  erro,
}: {
  cota: CotaResumo | null;
  loading: boolean;
  onAceitar: () => void;
  erro?: React.ReactNode;
}) {
  const [aceito, setAceito] = useState(false);
  if (!cota) return null;

  const paga = valorRevenda(cota.valorCarta, cota.desagioRevenda);
  const desconto = cota.valorCarta - paga;
  const descontoPct = ((cota.desagioRevenda ?? 0) * 100).toFixed(1);

  return (
    <div>
      <p className="font-details text-[10px] tracking-[0.3em] uppercase text-primary-deep">
        03 // Proposta &amp; negociação
      </p>
      <h1 className="font-title text-3xl md:text-4xl font-semibold mt-3 tracking-tight leading-tight text-base">
        Revise os termos antes de reservar.
      </h1>
      <p className="font-text text-base mt-4 text-base/80 leading-relaxed max-w-prose">
        Ao aceitar a proposta, você solicita a reserva desta cota.
        Se a reserva for registrada, a próxima etapa mostra a data de validade.
        A reserva é registrada na rede de testes.
      </p>

      <FaixaContexto cota={cota} reserva={null} soCota />

      <div className="mt-8 border border-light-hairline">
        <Row k="Cota" v={`${TIPO_LABEL[cota.tipoBem] ?? cota.tipoBem}${cota.localizacaoAprox ? ` · ${cota.localizacaoAprox}` : ''}`} />
        <Row k="Valor de face" v={BRL.format(cota.valorCarta)} />
        <Row k="Desconto Plina" v={`− ${BRL.format(desconto)} (${descontoPct}%)`} accent />
        <Row k="Valor a pagar" v={BRL.format(paga)} big />
      </div>

      <p className="mt-4 font-text text-sm text-base/80 max-w-prose leading-relaxed">
        Na rede de testes, o pagamento é simulado.
      </p>

      <p className="mt-4 font-mono text-xs text-base/65 max-w-prose leading-relaxed">
        O desconto reflete o deságio original pago ao cotista mais a margem
        operacional da Plina. Você adquire uma cota com carta de crédito já
        disponível na administradora.
      </p>

      <label className="mt-6 flex items-start gap-3 font-text text-sm text-base/85 cursor-pointer">
        <input
          type="checkbox"
          checked={aceito}
          onChange={(e) => setAceito(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[var(--color-primary-deep)]"
        />
        Li e compreendi as condições da cessão de direitos creditórios.
      </label>

      <button
        onClick={onAceitar}
        disabled={!aceito || loading}
        className="mt-8 bg-base text-white px-8 py-4 font-details text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-primary-deep transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Reservando…' : 'Aceitar proposta e reservar →'}
      </button>
      {erro}
    </div>
  );
}

function Row({
  k,
  v,
  accent,
  big,
}: {
  k: string;
  v: string;
  accent?: boolean;
  big?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-light-hairline last:border-b-0">
      <span className="font-details text-[10px] tracking-[0.2em] uppercase text-base/65">
        {k}
      </span>
      <span
        className={
          big
            ? 'font-mono text-2xl font-bold text-primary-deep'
            : accent
              ? 'font-mono text-sm text-primary-deep'
              : 'font-text text-sm text-base'
        }
      >
        {v}
      </span>
    </div>
  );
}
