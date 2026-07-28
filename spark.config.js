import prerender from 'spark-prerender/bun';
import image from 'spark-html-image/bun';
import font from 'spark-html-font/bun';
import theme from 'spark-html-theme/bun';
import sri from 'spark-html-sri/bun';
import { projects } from './public/lib/data.js';

export default {
  pipeline: [
    prerender({
      site: 'https://novo.ws',
      extraRoutes: projects.all.map((p) => `/projects/${p.slug}`),
    }),
    image(),
    font({
      fonts: [
        { family: "JetBrains Mono", google: true, weights: [300, 400, 500, 700, 800] },
        { family: "Bodoni Moda", google: true, weights: [400, 700, 900] },
      ],
    }),
    theme(),
    sri(),
  ],
};
