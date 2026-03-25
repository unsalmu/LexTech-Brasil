import type { DocumentContent } from '@/types';

export const DOCUMENT_LAB_SAMPLES: DocumentContent[] = [
  {
    title: 'STJ Acórdão — Ementa',
    document_type: 'acordao',
    content: [
      {
        text: 'RECURSO ESPECIAL. ',
        annotation: 'REsp = Recurso Especial: appeal to the STJ on federal law issues',
      },
      {
        text: 'DIREITO CIVIL. RESPONSABILIDADE CIVIL. DANOS MORAIS. ',
        annotation: 'The subject matter area of the case',
      },
      {
        text: 'OFENSA À HONRA. QUANTUM INDENIZATÓRIO. REVISÃO. POSSIBILIDADE.',
        annotation: 'Quantum indenizatório = amount of compensation awarded',
      },
      {
        text: '\n\n1. O STJ pode rever o ',
      },
      {
        text: 'quantum indenizatório',
        vocab_id: undefined,
        annotation: 'The monetary amount of the awarded damages',
      },
      {
        text: ' quando a indenização se mostrar excessiva ou irrisória, em manifesta violação aos princípios da razoabilidade e da proporcionalidade.',
      },
      {
        text: '\n\n2. O ',
      },
      {
        text: 'dano moral',
        annotation: 'Dano moral = moral damages / non-economic harm (pain and suffering)',
      },
      {
        text: ' é in re ipsa, ou seja, não requer comprovação do prejuízo, sendo suficiente a demonstração do ato ilícito e do nexo causal.',
        annotation: 'In re ipsa = inherent in the thing itself; the damage is presumed from the act',
      },
      {
        text: '\n\n3. ',
      },
      {
        text: 'Recurso especial',
        annotation: 'REsp = Special Appeal filed with the STJ',
      },
      {
        text: ' ',
      },
      {
        text: 'parcialmente provido',
        annotation: 'Parcialmente provido = partially granted (appeal partially succeeded)',
      },
      {
        text: '.',
      },
    ],
  },
  {
    title: 'LGPD Compliance Checklist',
    document_type: 'compliance_checklist',
    content: [
      {
        text: 'CHECKLIST DE CONFORMIDADE — LGPD\n\n',
        annotation: 'Conformidade = compliance',
      },
      {
        text: '☐ Mapeamento de dados pessoais',
        annotation: 'Mapeamento de dados = data mapping / data inventory. Required under LGPD Art. 37.',
      },
      {
        text: '\n☐ Designação do Encarregado (DPO)',
        annotation: 'Encarregado / DPO: required for all data controllers, must be publicly identified',
      },
      {
        text: '\n☐ Bases legais documentadas para cada tratamento',
        annotation: 'Bases legais = legal bases: consent, contract, legal obligation, legitimate interest, etc.',
      },
      {
        text: '\n☐ Política de Privacidade atualizada',
        annotation: 'Política de Privacidade = Privacy Policy. Must be clear and accessible to data subjects.',
      },
      {
        text: '\n☐ Contratos com operadores (cláusulas LGPD)',
        annotation: 'Operadores = data processors. Contracts must include LGPD obligations.',
      },
      {
        text: '\n☐ Procedimento de resposta a incidentes de segurança',
        annotation: 'Incidentes de segurança = security incidents / data breaches. Must be reported to ANPD.',
      },
      {
        text: '\n☐ RIPD para tratamentos de alto risco',
        annotation: 'RIPD = Relatório de Impacto à Proteção de Dados (DPIA). Required for sensitive data processing.',
      },
      {
        text: '\n☐ Mecanismo para exercício dos direitos dos titulares',
        annotation: 'Titulares = data subjects. They have rights to access, correction, deletion, portability.',
      },
      {
        text: '\n☐ Treinamento de equipe sobre LGPD',
        annotation: 'Treinamento = training. Staff must understand their data protection obligations.',
      },
    ],
  },
];
