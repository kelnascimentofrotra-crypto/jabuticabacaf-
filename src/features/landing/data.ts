import beleza from '@/assets/images/cat-beleza.webp';
import estetica from '@/assets/images/cat-estetica.webp';
import barbearia from '@/assets/images/cat-barbearia.webp';
import bemEstar from '@/assets/images/cat-bem-estar.webp';
import pet from '@/assets/images/cat-pet.webp';
import automotivo from '@/assets/images/cat-automotivo.webp';

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  alt: string;
}

/** Categorias apresentadas na landing (aprovadas nas referências). */
export const CATEGORIES: Category[] = [
  { slug: 'beleza', name: 'Beleza', description: 'Salões e cuidados', image: beleza, alt: 'Cliente lavando o cabelo em salão' },
  { slug: 'estetica', name: 'Estética', description: 'Tratamentos e estética', image: estetica, alt: 'Aplicação de máscara facial' },
  { slug: 'barbearia', name: 'Barbearia', description: 'Cortes e barbearias', image: barbearia, alt: 'Homem fazendo a barba na barbearia' },
  { slug: 'bem-estar', name: 'Bem-estar', description: 'Massagem e relaxamento', image: bemEstar, alt: 'Mulher se alongando' },
  { slug: 'pet', name: 'Pet', description: 'Banho e tosa', image: pet, alt: 'Cachorro tomando banho' },
  { slug: 'automotivo', name: 'Automotivo', description: 'Lavagem e cuidados', image: automotivo, alt: 'Lavagem de carro com esponja' },
];

export interface FaqItem {
  q: string;
  a: string;
}

/** Respostas sem inventar políticas: regras específicas são exibidas no momento da reserva. */
export const FAQ: FaqItem[] = [
  {
    q: 'Como faço uma reserva?',
    a: 'Crie sua conta, encontre um serviço com horário disponível, confira as condições e conclua a reserva com o pagamento pela própria plataforma. A confirmação fica salva na sua conta.',
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: 'O pagamento é feito dentro da Vacancy. As formas de pagamento aceitas são exibidas na etapa de pagamento, antes de você confirmar a reserva.',
  },
  {
    q: 'É seguro usar a Vacancy?',
    a: 'As reservas e os pagamentos acontecem dentro da plataforma, e você recebe a confirmação com um código para apresentar no estabelecimento. Assim, as informações da sua reserva ficam reunidas em um só lugar.',
  },
  {
    q: 'Posso cancelar uma reserva?',
    a: 'As condições de cancelamento de cada serviço são informadas antes da confirmação da reserva. Leia-as com atenção antes de concluir o pagamento.',
  },
  {
    q: 'Como falar com o suporte?',
    a: 'Os canais oficiais de atendimento serão divulgados aqui e na sua conta assim que a plataforma for aberta ao público.',
  },
];
