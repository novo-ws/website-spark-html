import { store } from 'spark-html';
import { router } from 'spark-html-router';
import { theme } from 'spark-html-theme';
import { head } from 'spark-html-head';
import { motion } from 'spark-html-motion';
import { devtools } from 'spark-html-devtools';
import { ws } from 'spark-html-websocket';
import { fonts } from 'spark-html-font';
import { sri } from 'spark-html-sri';

fonts({
  fonts: [
    {
      family: 'JetBrains Mono',
      google: true,
      weights: [300, 400, 500, 700, 800],
    },
    { family: 'Bodoni Moda', google: true, weights: [400, 700, 900] },
  ],
});
sri();

const prices = ws('wss://ws-feed.exchange.coinbase.com', { name: 'prices' });
prices.send({
  type: 'subscribe',
  product_ids: ['BTC-USD'],
  channels: ['ticker'],
});

theme();

head({
  title: (path) => {
    const map = {
      '/': 'Novo · Latest',
      '/projects': 'Novo · Projects',
      '/services': 'Novo · Services',
      '/about': 'Novo · About',
      '*': 'Novo · 404',
    };
    return map[path] || 'Novo';
  },
  meta: {
      description: (path) => {
        const map = {
          '/': 'Latest work from a small web studio in Miami.',
          '/projects': 'Every reel in the Novo program.',
          '/services': 'Design and development out of Miami.',
          '/about': 'A small studio in Miami that builds for the web.',
        };
        return map[path] || 'Novo · Page not found';
      },
    'og:title': (path) => (path === '/' ? 'Novo · Design Studio' : 'Novo'),
    'og:description': () => 'A small web studio in Miami.',
    'og:image': () => 'https://novo.ws/og.jpg',
    'og:type': () => 'website',
  },
});

motion();

if (import.meta.env.DEV) devtools();

router();
