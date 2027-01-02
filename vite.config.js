import { resolve } from 'node:path';
const dir = resolve('examples/motion-lab');
export default {
  build: {
    rollupOptions: {
      input: {
        mechanics: resolve(dir, 'mechanics.html'),
        lab: resolve(dir, 'index.html'),
        studio: resolve(dir, 'studio.html'),
      },
    },
  },
};
