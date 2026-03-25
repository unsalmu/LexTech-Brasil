import type { ConversationContent } from '@/types';

export const CONVERSATION_SCENARIOS: ConversationContent[] = [
  {
    scenario: 'lgpd_client_meeting',
    title: 'LGPD Client Meeting',
    description: 'A client is asking about your company\'s LGPD compliance posture.',
    turns: [
      {
        speaker: 'client',
        text: 'Olá! Antes de assinarmos o contrato, preciso saber: vocês têm um encarregado de dados (DPO) designado conforme a LGPD?',
        choices: [
          {
            text: 'Sim, nosso Encarregado é responsável por receber comunicações da ANPD e dos titulares.',
            outcome: 'correct',
            xp: 15,
            feedback: 'Perfeito! O Encarregado (DPO) é o canal de comunicação com a ANPD e os titulares dos dados.',
          },
          {
            text: 'Sim, nosso CEO cuida de todas as questões de privacidade.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'O DPO deve ter independência funcional. O CEO geralmente não é adequado para esse papel.',
          },
          {
            text: 'Não precisamos de um DPO porque somos uma empresa pequena.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'A LGPD não tem isenção por tamanho para controladores. O Encarregado é obrigatório.',
          },
        ],
      },
      {
        speaker: 'client',
        text: 'Bom. E qual é a base legal que vocês usam para tratar os dados pessoais dos nossos funcionários no contexto deste contrato?',
        choices: [
          {
            text: 'Usamos o consentimento — pedimos que todos assinem um formulário.',
            outcome: 'partial',
            xp: 7,
            feedback: 'O consentimento funciona, mas para relações contratuais a "execução de contrato" (Art. 7, V) costuma ser mais adequada e não requer renovação.',
          },
          {
            text: 'A base legal é a execução do contrato, conforme o Art. 7º, V da LGPD.',
            outcome: 'correct',
            xp: 15,
            feedback: 'Correto! Para tratamento necessário à execução de um contrato, o Art. 7º, V é a base legal mais adequada.',
          },
          {
            text: 'Não precisamos de base legal para dados de funcionários.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'Todo tratamento de dados pessoais precisa de uma base legal prevista na LGPD, sem exceção.',
          },
        ],
      },
      {
        speaker: 'client',
        text: 'E se ocorrer um incidente de segurança com vazamento de dados? Qual é o prazo para comunicar à ANPD?',
        choices: [
          {
            text: 'Devemos comunicar em até 72 horas após tomar conhecimento do incidente.',
            outcome: 'correct',
            xp: 15,
            feedback: 'Correto! A LGPD exige comunicação à ANPD e aos titulares em prazo razoável, e a regulamentação da ANPD adotou o prazo de 72 horas para a comunicação preliminar.',
          },
          {
            text: 'Temos 30 dias para comunicar o incidente.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'O prazo de 30 dias está incorreto. A ANPD estabeleceu 72 horas para a comunicação preliminar de incidentes.',
          },
          {
            text: 'Só precisamos comunicar se houver mais de 1.000 titulares afetados.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'Não há limite mínimo de titulares afetados. O critério é o risco ou dano relevante aos titulares.',
          },
        ],
      },
    ],
  },
  {
    scenario: 'contract_negotiation',
    title: 'Negotiating a Service Agreement',
    description: 'Negotiate key clauses in a Contrato de Prestação de Serviços with a Brazilian partner.',
    turns: [
      {
        speaker: 'client',
        text: 'Sobre a cláusula de confidencialidade — vocês propõem que ela vigore por quanto tempo após o término do contrato?',
        choices: [
          {
            text: 'Propomos que a cláusula de confidencialidade vigore por 5 anos após o distrato.',
            outcome: 'correct',
            xp: 15,
            feedback: 'Boa resposta! 5 anos é padrão para contratos de prestação de serviços no Brasil. O termo "distrato" para o encerramento contratual está correto.',
          },
          {
            text: 'A confidencialidade termina quando o contrato terminar.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'Confidencialidade que cessa com o contrato não é comum nem recomendável. Informações sensíveis precisam de proteção mesmo após o término.',
          },
          {
            text: 'A cláusula de NDA deve ser perpétua para segredos industriais.',
            outcome: 'partial',
            xp: 7,
            feedback: 'Para segredos industriais, prazo indeterminado pode ser justificável, mas a maioria dos contratos prefere prazos específicos para maior segurança jurídica.',
          },
        ],
      },
      {
        speaker: 'client',
        text: 'Em caso de descumprimento contratual, qual multa vocês propõem na cláusula penal?',
        choices: [
          {
            text: 'Propomos uma multa de 10% sobre o valor total do contrato por descumprimento.',
            outcome: 'correct',
            xp: 15,
            feedback: 'Razoável! A cláusula penal no direito brasileiro pode ser compensatória (substitui perdas) ou moratória (por atraso). 10-20% do valor contratual é padrão.',
          },
          {
            text: 'Não precisamos de cláusula penal — o Código Civil já protege.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'A cláusula penal facilita a cobrança de danos sem necessidade de provar o prejuízo. Sem ela, a parte lesada precisa demonstrar os danos em juízo.',
          },
          {
            text: 'A multa deve ser de 100% do valor do contrato.',
            outcome: 'partial',
            xp: 5,
            feedback: 'O Código Civil (Art. 412) limita a cláusula penal compensatória ao valor da obrigação. Uma multa de 100% pode ser reduzida pelo juiz.',
          },
        ],
      },
      {
        speaker: 'client',
        text: 'Para dirimir eventuais conflitos, qual foro vocês preferem na cláusula de eleição de foro?',
        choices: [
          {
            text: 'Propomos eleger o foro da Comarca de São Paulo, onde nossa sede está localizada.',
            outcome: 'correct',
            xp: 15,
            feedback: 'Correto! A cláusula de eleição de foro é válida no Brasil (CPC, Art. 63). Eleger o foro da sede da empresa é prática padrão.',
          },
          {
            text: 'Preferimos arbitragem internacional em Londres.',
            outcome: 'partial',
            xp: 7,
            feedback: 'Arbitragem é válida para contratos comerciais no Brasil (Lei 9.307/96), mas arbitragem internacional pode complicar a execução no país.',
          },
          {
            text: 'Não precisamos de cláusula de foro — o juiz decide onde julgar.',
            outcome: 'wrong',
            xp: 0,
            feedback: 'Sem eleição de foro, aplica-se a regra geral do domicílio do réu (CPC, Art. 46). A cláusula de foro traz previsibilidade e conveniência.',
          },
        ],
      },
    ],
  },
];
