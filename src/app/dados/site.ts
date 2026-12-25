/** Conteúdo do site em um só lugar. Mude aqui, não nos templates. */

const WHATSAPP = 'https://wa.me/5521969179900';

/** Link do WhatsApp com a mensagem já escrita. */
export const whatsapp = (mensagem: string): string =>
  `${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

export const CONTATO = {
  telefone: '(21) 96917-9900',
  email: 'thiagoporrozzi@gmail.com',
  instagram: 'https://www.instagram.com/circuitodapraia/',
  nextfit: 'https://venda.nextfit.com.br/53594357-9c56-416a-8afa-d2ed717ebd87/contratos',
  endereco: 'Praia do Flamengo, 200, Rio de Janeiro',
  cnpj: '23.180.168/0001-21',
  rota: 'https://www.google.com/maps/dir/?api=1&destination=Praia+do+Flamengo+200+Rio+de+Janeiro',
};

export const LINK_AULA = whatsapp('Olá! Quero agendar uma aula experimental no Circuito da Praia.');

export type Grupo = 'Areia' | 'Bola' | 'Mar' | 'Corrida';
export type Gradiente = 'orla' | 'mare' | 'calor' | 'por-do-sol';

export interface Modalidade {
  nome: string;
  texto: string;
  grupo: Grupo;
  icone: string;
  gradiente: Gradiente;
  foto?: string;
  alt?: string;
  post?: string;
}

export const MODALIDADES: Modalidade[] = [
  {
    nome: 'Funcional na areia',
    texto: 'Força, equilíbrio e mobilidade em turma, com a areia fazendo parte da carga.',
    grupo: 'Areia', icone: 'intensidade', gradiente: 'por-do-sol',
    foto: 'images/funcional.webp', alt: 'Turma treinando na areia sobre tapetes coloridos',
    post: 'https://www.instagram.com/p/Dd2kK5CFHtl/',
  },
  {
    nome: 'HIIT',
    texto: 'Blocos curtos e intensos, com pausas entre eles. A corda naval entra no treino.',
    grupo: 'Areia', icone: 'cronometro', gradiente: 'calor',
    foto: 'images/hiit.webp', alt: 'Aluno treinando com cordas navais na areia',
    post: 'https://www.instagram.com/p/DfVfoqsoRZB/',
  },
  {
    nome: 'Altinha e Futetreino',
    texto: 'Controle de bola, reflexo e jogo em roda, do jeito que a praia carioca gosta.',
    grupo: 'Bola', icone: 'sol', gradiente: 'orla',
    foto: 'images/altinha.webp', alt: 'Grupo de alunos reunido sob a tenda laranja',
    post: 'https://www.instagram.com/p/DRkxHLZkkS2/',
  },
  {
    nome: 'Natação no mar',
    texto: 'Travessia em grupo, com saída e chegada na areia.',
    grupo: 'Mar', icone: 'mar', gradiente: 'mare',
    foto: 'images/natacao-mar.webp', alt: 'Grupo na areia depois da travessia no mar',
    post: 'https://www.instagram.com/p/DWrcnWQD1sE/',
  },
  {
    nome: 'Futebol funcional',
    texto: 'Deslocamento, arranque e bola no pé dentro do treino funcional.',
    grupo: 'Bola', icone: 'comunidade', gradiente: 'orla',
  },
  {
    nome: 'Biathlon',
    texto: 'Treino combinado, com corrida, para quem gosta de desafio em grupo.',
    grupo: 'Corrida', icone: 'percurso', gradiente: 'orla',
    foto: 'images/biathlon.webp', alt: 'Grupo grande de alunos reunido na areia',
    post: 'https://www.instagram.com/p/DfVfoqsoRZB/',
  },
  {
    nome: 'CorreCP',
    texto: 'A corrida noturna do Circuito, em grupo, toda quarta, às 19h.',
    grupo: 'Corrida', icone: 'corrida', gradiente: 'por-do-sol',
    foto: 'images/correcp.webp', alt: 'Mulheres correndo descalças na areia',
    post: 'https://www.instagram.com/p/DUWCYM0kb9U/',
  },
  {
    nome: 'Cross Training',
    texto: 'Movimentos variados de força e fôlego no mesmo treino.',
    grupo: 'Areia', icone: 'frequencia', gradiente: 'calor',
  },
];

export interface Plano {
  nome: string;
  /** Valor em destaque, por mês. */
  valor: string;
  /** Total do plano, para não confundir o dono. */
  total: string;
  cobranca: string;
  itens: string[];
  selo?: string;
}

export const PLANOS: Plano[] = [
  {
    nome: 'Mensal', valor: '200', total: '200', cobranca: 'Renovado a cada mês',
    itens: ['1 mês de treino', 'Adesão de R$ 50', 'Cobrança recorrente'],
  },
  {
    nome: 'Trimestral', valor: '175', total: '525', cobranca: 'R$ 525 em parcelas de R$ 175',
    itens: ['3 meses de treino', 'Adesão gratuita', 'Cobrança recorrente'],
  },
  {
    nome: 'Semestral', valor: '150', total: '900', cobranca: 'R$ 900 em parcelas de R$ 150',
    itens: ['6 meses de treino', 'Adesão gratuita', 'Cobrança recorrente'],
    selo: 'Menor valor por mês',
  },
];

/*
 * Fora do site até o dono confirmar se ainda valem:
 * Trimestral Black Friday: R$ 495, 3 meses, bônus de 1 mês de consultoria online.
 * Consultoria online Black Friday, 50% off: R$ 60, 1 mês.
 */

export const DUVIDAS = [
  {
    pergunta: 'A aula experimental é gratuita?',
    resposta: 'Não. Ela é a aula avulsa: custa R$ 50 e vale para 1 dia de treino.',
  },
  {
    pergunta: 'Quais são os dias e horários?',
    resposta: 'De segunda a sexta, das 06:30 às 08:30. O CorreCP é toda quarta, às 19h. Sábado e domingo, fechado.',
  },
  {
    pergunta: 'Onde encontro a turma?',
    resposta: 'Na areia, na altura da Praia do Flamengo, 200. Procure a tenda laranja.',
  },
  {
    pergunta: 'Todo treino tem corrida?',
    resposta: 'Não. A corrida faz parte só do CorreCP e do Biathlon.',
  },
  {
    pergunta: 'Tem taxa de adesão?',
    resposta: 'No plano mensal, sim, de R$ 50. Nos planos trimestral e semestral, a adesão é gratuita.',
  },
  {
    pergunta: 'Posso usar Wellhub, TotalPass ou ClassPass?',
    resposta: 'Sim, os três são aceitos. Chame no WhatsApp antes da primeira aula para combinar o check-in.',
  },
  {
    pergunta: 'Como contrato um plano?',
    resposta: 'Pelo NextFit, direto no botão de cada plano. Se preferir conversar antes, chame no WhatsApp.',
  },
];
