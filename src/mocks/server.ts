import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
// Tento server můžeme použít v testech k simulaci API odpovědí