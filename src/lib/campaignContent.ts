export type CampaignContent = {
  label: string;
  title: string;
  description: string;
  modality: string;
  cta: string;
  message: string;
  about: string;
  services: { title: string; intro: string; items: { title: string; description: string }[] };
  approach: { text: string; items: string[] };
  focus: { label: string; title: string; text: string; aside: string };
  assessment: string;
  contact: { title: string; text: string };
  faq: { question: string; answer: string }[];
};

export const adultCampaign: CampaignContent = {
  label: "Psicoterapia para adultos",
  title: "Um espaço para conversar sobre o que tem pesado.",
  description: "Entre trabalho, relações e responsabilidades, nem sempre sobra espaço para perceber como você está. Na terapia, podemos olhar para o que está acontecendo e pensar em formas de lidar com isso no seu dia a dia.",
  modality: "Presencial em Hortolândia e online",
  cta: "Conversar com a Fernanda",
  message: "Olá, Fernanda! Gostaria de saber como funciona a psicoterapia para adultos.",
  about: "Sou Fernanda Rodrigues, psicóloga, e trabalho com a Terapia Cognitivo-Comportamental (TCC). Quero conhecer sua história, entender o que trouxe você até aqui e construir com você um acompanhamento que faça sentido para o seu momento.",
  services: {
    title: "O que pode trazer você à terapia",
    intro: "Pode ser uma dificuldade que vem se repetindo ou algo que começou há pouco. Não é preciso ter tudo explicado para procurar atendimento.",
    items: [
      { title: "Ansiedade", description: "Preocupações que ocupam muito espaço, insegurança e dificuldade para desligar dos problemas." },
      { title: "Estresse e sobrecarga", description: "Quando as cobranças e os compromissos deixam pouco tempo para descansar e cuidar de você." },
      { title: "Depressão", description: "Acompanhamento psicológico com espaço para falar sobre o que você vive e sobre as dificuldades que aparecem na sua rotina." },
      { title: "Burnout e trabalho", description: "Conversas sobre esgotamento, cobranças e os limites entre o trabalho e a vida pessoal." },
      { title: "Relacionamentos", description: "Conflitos, separações ou dificuldade para dizer o que sente e estabelecer limites nas relações." },
      { title: "Mudanças e escolhas", description: "Momentos em que você precisa reorganizar a vida, atravessar uma perda ou entender o que faz sentido para você." },
    ],
  },
  approach: {
    text: "Na TCC, olhamos para a relação entre pensamentos, emoções e comportamentos. Partimos das situações que você vive para entender o que tem sido difícil e pensar em possibilidades de mudança que considerem a sua realidade.",
    items: [
      "Espaço para falar, inclusive quando é difícil explicar",
      "Objetivos conversados ao longo do acompanhamento",
      "Atenção às situações que se repetem no dia a dia",
      "Respeito à sua história, ao seu ritmo e às suas escolhas",
    ],
  },
  focus: {
    label: "Trabalho, descanso e vida pessoal",
    title: "Quando a rotina ocupa espaço demais",
    text: "Às vezes, você segue cumprindo tudo o que precisa fazer, mas termina o dia sem energia para mais nada. Em outros momentos, até tarefas conhecidas começam a pesar. Podemos conversar sobre as cobranças, as relações e o que você tem deixado para depois.",
    aside: "A terapia também pode ser um momento para perceber seus limites e pensar no que é possível ajustar. Essa conversa leva em conta as condições em que você vive e trabalha.",
  },
  assessment: "Também realizo avaliação neuropsicológica presencial em Hortolândia. Se você busca compreender questões de atenção, memória ou outras dificuldades, podemos conversar sobre sua demanda e sobre como funciona esse processo.",
  contact: {
    title: "Podemos começar pelo que está acontecendo agora",
    text: "Me conte um pouco sobre o que você procura. Sou eu quem responde pelo WhatsApp e explico como funciona o atendimento, os valores e a disponibilidade de horários.",
  },
  faq: [
    { question: "Preciso ter um diagnóstico para procurar terapia?", answer: "Não. Você pode me procurar para conversar sobre uma dificuldade específica, um período de mudança ou algo que ainda não consegue nomear." },
    { question: "O atendimento pode ser online?", answer: "Sim. O atendimento pode ser online ou presencial, em Hortolândia. Pelo WhatsApp, conversamos sobre a opção que você procura e os horários disponíveis." },
    { question: "Você atende por convênio?", answer: "Os atendimentos são particulares. Para saber sobre valores e disponibilidade, fale comigo pelo WhatsApp." },
    { question: "Como faço para começar?", answer: "Pode me chamar pelo WhatsApp. Conversamos sobre o que você está buscando e explico como funciona o atendimento antes de combinarmos um horário." },
  ],
};

export const childCampaign: CampaignContent = {
  label: "Psicoterapia infantil",
  title: "Vamos entender o que seu filho está vivendo.",
  description: "Quando algo muda no comportamento, na escola ou nas relações da criança, nem sempre é fácil entender o que está acontecendo. Podemos olhar para essas situações juntos, com atenção ao que ela vive e ao que vocês percebem em casa.",
  modality: "Atendimento infantil presencial em Hortolândia",
  cta: "Conversar sobre o atendimento infantil",
  message: "Olá, Fernanda! Gostaria de saber como funciona o atendimento infantil.",
  about: "Sou Fernanda Rodrigues, psicóloga, e trabalho com a Terapia Cognitivo-Comportamental (TCC). Meu foco é o cuidado de crianças e adolescentes, incluindo o acompanhamento de crianças autistas ou com TDAH. Procuro conhecer cada criança e manter uma conversa próxima com seus responsáveis.",
  services: {
    title: "O que pode trazer uma família ao consultório",
    intro: "Cada criança tem uma história. O acompanhamento parte do que ela vive, das suas necessidades e das dúvidas que a família traz.",
    items: [
      { title: "Autismo", description: "Acompanhamento atento às formas de comunicação, aos interesses e às necessidades de cada criança." },
      { title: "TDAH", description: "Espaço para compreender as dificuldades que aparecem na rotina e pensar em possibilidades de apoio." },
      { title: "Ansiedade e medos", description: "Situações que preocupam a criança ou tornam alguns momentos do dia mais difíceis." },
      { title: "Emoções e frustrações", description: "Quando é difícil expressar o que sente ou lidar com algo que não saiu como esperava." },
      { title: "Escola e amizades", description: "Dificuldades nas relações, na adaptação ou na experiência escolar, considerando o contexto da criança." },
      { title: "Mudanças na família", description: "Separações, perdas e outras mudanças que também fazem parte da vida da criança." },
    ],
  },
  approach: {
    text: "Meu trabalho tem como base a TCC, considerando a idade e as formas de expressão de cada criança. Procuro entender o que ela está vivendo e como isso aparece nas relações e na rotina. Os responsáveis participam desse cuidado.",
    items: [
      "Tempo para conhecer a criança, seus interesses e sua história",
      "Atenção ao que acontece em casa, na escola e nas relações",
      "Objetivos conversados com os responsáveis",
      "Encontros e devolutivas frequentes para acompanhar o processo",
    ],
  },
  focus: {
    label: "A criança e seus responsáveis",
    title: "Autismo, TDAH e o dia a dia da criança",
    text: "Um diagnóstico não conta toda a história de uma criança. Quero conhecer do que ela gosta, como se comunica, o que a incomoda e em quais situações precisa de apoio. O acompanhamento considera essas diferenças e o que é importante para ela e para a família.",
    aside: "Os responsáveis fazem parte desse cuidado. Em encontros próprios e devolutivas, conversamos sobre a rotina e pensamos juntos em ajustes possíveis para aquela família.",
  },
  assessment: "Também realizo avaliação neuropsicológica presencial em Hortolândia. Dúvidas sobre atenção, aprendizagem ou comportamento podem motivar essa procura. Conversamos sobre a demanda, o processo de avaliação e as orientações após a entrega do laudo.",
  contact: {
    title: "Me conte o que vocês têm percebido",
    text: "Podemos começar com uma conversa sobre a criança e as dúvidas da família. Sou eu quem responde pelo WhatsApp e explico como funciona o atendimento, os valores e os horários disponíveis.",
  },
  faq: [
    { question: "Meu filho precisa ter um diagnóstico?", answer: "Não. Você pode me procurar para conversar sobre dificuldades ou mudanças que percebe, mesmo sem saber exatamente o que está acontecendo." },
    { question: "Os responsáveis participam do acompanhamento?", answer: "Sim. Além dos encontros com a criança, realizo encontros com os responsáveis e devolutivas frequentes. Esse diálogo faz parte do cuidado." },
    { question: "O atendimento infantil pode ser online?", answer: "O atendimento de crianças é presencial, em Hortolândia. Pelo WhatsApp, explico como funciona e conversamos sobre os horários disponíveis." },
    { question: "Como funcionam valores e agendamento?", answer: "Os atendimentos são particulares. Me chame pelo WhatsApp para conversarmos sobre o que vocês procuram, valores e disponibilidade." },
  ],
};
