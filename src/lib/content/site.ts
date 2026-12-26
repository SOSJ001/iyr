export const whatsappNumber = '07535 406632';
export const whatsappLink = (message: string) =>
  `https://wa.me/447535406632?text=${encodeURIComponent(message)}`;
export const messages = {
  general: 'Hello IYR Limited, I would like to ask about your services.',
  care: 'Hello IYR Limited, I would like to book holistic care.',
  products: 'Hello IYR Limited, I would like to order body care roll ons.',
  fashion: 'Hello IYR Limited, I would like to order clothes made to order.'
};
export const nav = [
  { label: 'Care', href: '/care' }, { label: 'Products', href: '/products' },
  { label: 'Fashion', href: '/fashion' }, { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];
