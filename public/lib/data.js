const data = [
  {
    slug: 'spark-html',
    name: 'Spark HTML',
    url: 'https://spark-html.dev',
    tag: 'GitHub',
  },
  { slug: 'dat-3', name: 'Dat.taxi', url: 'https://www.dat.taxi', tag: 'Live' },
  {
    slug: 'redpill',
    name: 'Redpill',
    url: 'https://github.com/wilkinnovo/redpill',
    tag: 'GitHub',
  },
  { slug: 'dat', name: 'Dat', url: 'https://dat.taxi', tag: 'Live' },
  {
    slug: 'quesurance',
    name: 'Quesurance',
    url: 'https://quesuranceflood.com',
    tag: 'Live',
  },
  { slug: 'wxyz', name: 'Wxyz', url: null, tag: null },
  { slug: 'dat-old', name: 'Dat old', url: null, tag: null },
  { slug: 'next-gen', name: 'Next Gen', url: null, tag: null },
  { slug: 'unicar', name: 'Unicar', url: null, tag: null },
  { slug: 'bandtz', name: 'Bandtz', url: null, tag: null },
  { slug: 'clf-foundation', name: 'CLF Foundation', url: null, tag: null },
  { slug: 'cw-about', name: 'CW - About', url: null, tag: null },
  { slug: 'palmrecords', name: 'Palmrecords', url: null, tag: null },
  { slug: 'bike-shop', name: 'Bike Shop', url: null, tag: null },
];

export const projects = {
  all: data,
  featured: data.slice(0, 2),
};
