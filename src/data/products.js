// The only list of products. Add or remove one here and the page follows.
const products = [
  {
    id: 1,
    name: 'Money Plant',
    price: 850,
    stock: 12,
    category: 'Leafy plants',
    description: 'A marbled vine that trails off a shelf or climbs a pole, in soil or in plain water.',
    care: { light: ['low', 'bright'], water: 'Once the top of the soil is dry' },
    image: 'https://images.unsplash.com/photo-1723471357782-671840e3edd9?auto=format&fit=crop&w=1100&h=1375&q=75',
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 1200,
    stock: 3,
    category: 'Leafy plants',
    description: 'Tall, banded leaves that put up with a dark corner and a forgetful owner.',
    care: { light: ['low', 'bright'], water: 'Every two to three weeks' },
    image: 'https://images.unsplash.com/photo-1696508902069-c4bf13d19701?auto=format&fit=crop&w=1100&h=1375&q=75',
  },
  {
    id: 3,
    name: 'Aloe Vera',
    price: 600,
    stock: 20,
    category: 'Succulents',
    description: 'A sun-loving plant with thick leaves that store their own water. At its best on a kitchen window sill.',
    care: { light: ['bright', 'sunny'], water: 'Every two to three weeks' },
    image: 'https://images.unsplash.com/photo-1694285617977-ead764864b12?auto=format&fit=crop&w=1100&h=1375&q=75',
  },
  {
    id: 4,
    name: 'Ceramic Pot',
    price: 700,
    stock: 0,
    category: 'Pots',
    description: 'A round, two-tone pot with a speckled mint glaze. Has room for roots to grow.',
    image: 'https://images.unsplash.com/photo-1706612526933-7b0ffd7c27da?auto=format&fit=crop&w=1100&h=1375&q=75',
  },
  {
    id: 5,
    name: 'Cactus Set',
    price: 950,
    stock: 8,
    category: 'Succulents',
    description: 'Two upright desert plants sharing one patterned pot. Happy on a hot window sill, year after year.',
    care: { light: ['sunny'], water: 'Once a month, less in winter' },
    image: 'https://images.unsplash.com/photo-1551888419-7b7a520fe0ca?auto=format&fit=crop&w=1100&h=1375&q=75&blend=DDD8C8&blend-mode=multiply',
  },
]

export default products
