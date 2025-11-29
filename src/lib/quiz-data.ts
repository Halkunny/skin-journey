export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  category: 'experience' | 'pain' | 'goals' | 'behavior';
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Há quanto tempo você cuida da sua pele?",
    options: [
      "Estou começando agora",
      "Menos de 6 meses",
      "Entre 6 meses e 1 ano",
      "Mais de 1 ano"
    ],
    category: 'experience'
  },
  {
    id: 2,
    question: "Qual é a sua maior preocupação com a pele hoje?",
    options: [
      "Acne e espinhas",
      "Manchas e hiperpigmentação",
      "Oleosidade excessiva",
      "Textura irregular"
    ],
    category: 'pain'
  },
  {
    id: 3,
    question: "O que mais afeta sua autoestima em relação à pele?",
    options: [
      "Não ver resultados visíveis",
      "Comparar com outras pessoas",
      "Gastar dinheiro sem retorno",
      "Não saber se estou no caminho certo"
    ],
    category: 'pain'
  },
  {
    id: 4,
    question: "Você já investiu em produtos que não funcionaram?",
    options: [
      "Sim, várias vezes",
      "Sim, algumas vezes",
      "Raramente",
      "Nunca"
    ],
    category: 'behavior'
  },
  {
    id: 5,
    question: "Com que frequência você muda sua rotina de skincare?",
    options: [
      "Toda semana",
      "Todo mês",
      "A cada 3 meses",
      "Mantenho a mesma por muito tempo"
    ],
    category: 'behavior'
  },
  {
    id: 6,
    question: "Qual é o seu maior objetivo agora?",
    options: [
      "Clarear manchas",
      "Controlar acne",
      "Melhorar textura",
      "Ter uma pele equilibrada"
    ],
    category: 'goals'
  },
  {
    id: 7,
    question: "Você já tentou registrar a evolução da sua pele antes?",
    options: [
      "Sim, mas desisti",
      "Sim, mas foi difícil manter",
      "Tentei de forma desorganizada",
      "Nunca tentei"
    ],
    category: 'behavior'
  },
  {
    id: 8,
    question: "O que faz você desistir de uma rotina?",
    options: [
      "Não ver resultados rápidos",
      "Rotina muito complicada",
      "Falta de motivação",
      "Não saber se está funcionando"
    ],
    category: 'behavior'
  },
  {
    id: 9,
    question: "O que te motiva mais?",
    options: [
      "Ver fotos da evolução",
      "Dados e percentuais",
      "Comparações antes/depois",
      "Relatórios detalhados"
    ],
    category: 'goals'
  },
  {
    id: 10,
    question: "Você gostaria de compartilhar sua evolução nas redes sociais?",
    options: [
      "Sim, adoro compartilhar",
      "Talvez, se ficar bonito",
      "Prefiro manter privado",
      "Não sei ainda"
    ],
    category: 'goals'
  }
];

export interface QuizAnswers {
  [key: number]: string;
}

export function generatePersonalizedReading(answers: QuizAnswers): string[] {
  const messages: string[] = [];
  
  // Análise baseada nas respostas
  const mainPain = answers[2];
  const mainGoal = answers[6];
  const motivation = answers[9];
  
  // Mensagem sobre objetivo principal
  if (mainGoal?.includes("Clarear")) {
    messages.push("Seu maior objetivo é clarear manchas e finalmente ver progresso real.");
  } else if (mainGoal?.includes("acne")) {
    messages.push("Seu foco é controlar a acne e conquistar uma pele mais limpa.");
  } else if (mainGoal?.includes("textura")) {
    messages.push("Você busca melhorar a textura e ter uma pele mais uniforme.");
  } else {
    messages.push("Seu objetivo é alcançar uma pele equilibrada e saudável.");
  }
  
  // Mensagem sobre comportamento
  if (answers[5]?.includes("toda semana") || answers[5]?.includes("todo mês")) {
    messages.push("Você deseja consistência e uma rotina que realmente funcione.");
  } else {
    messages.push("Você valoriza estabilidade e resultados comprovados.");
  }
  
  // Mensagem sobre motivação
  if (motivation?.includes("fotos")) {
    messages.push("Você busca resultados visíveis e comprovação visual da sua jornada.");
  } else if (motivation?.includes("dados")) {
    messages.push("Você valoriza dados concretos e acompanhamento preciso.");
  } else {
    messages.push("Você quer ver transformações reais e documentadas.");
  }
  
  return messages;
}
