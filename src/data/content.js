// Edit the page copy, photography and product details here. The hero has its own hero.js.
// Paths point into public/. A heading can contain multiple lines.
export const story = {
  word: 'WORKOUT',
  topNote: 'Stay warm, stay fit. Our winter workout wear blends insulation with flexibility to keep you going in the toughest conditions.',
  bottomNote: 'Performance-driven gear for men—built for summer heat and winter cold.',
  images: [
    { src: 'images/workout-left.png', alt: 'Close-up of a grey hoodie and white numbered trousers' },
    { src: 'images/workout-center-hd.webp', alt: 'Model in sunglasses and a white patterned hood' },
    { src: 'images/workout-right.png', alt: 'Close-up of a white sweatshirt cuff and black shorts numbered 90' },
  ],
};

export const performance = {
  eyebrow: 'Our top picks',
  title: ['Top workout gear for', 'peak performance!'],
  accentWords: ['for', 'peak'],
  note: 'Discover the best of our collection, designed to power your workouts all year round.',
  cards: [
    {
      image: 'images/performance-left.png', alt: 'Model with braided hair in a charcoal utility jacket',
      issue: '01/Winter', year: '2025', title: ['Top', 'workout', 'gear for', 'peak', 'performance!'],
      link: 'Top selling gear', category: 'Trending',
    },
    {
      image: 'images/about-center-transparent.png', alt: 'Woman in a black hood and charcoal denim jacket',
      issue: '02/Summer', year: '2025', title: ['Latest', 'styles and', 'innovations', 'in workout', 'gear.'],
      link: 'New arrival', category: 'Seasonal',
    },
  ],
};

export const campaign = {
  logo: 'LUCIFER', kicker: 'Level up',
  headline: ['With the latest in', 'workout wear'],
  accentWords: ['workout'],
  image: 'images/campaign-group.png',
  alt: 'Four models in blue outfits posing together',
  marquee: ['Fresh fits for', 'your next workout'],
};

export const collection = {
  eyebrow: 'New arrival', heading: ['Fresh fits for your', 'next workout!'],
  accentWords: ['your', 'next'],
  brands: 'All brands', button: 'See all brands', reset: 'Show all',
  sizes: ['S', 'M', 'L', 'XL'],
  products: [
    {
      id: '01', name: 'Interval Layer Set', brand: 'ASRV', price: 116, season: 'Winter',
      categories: ['Men', 'Trending'],
      image: 'images/product-01.webp', alt: 'Black training hoodie and clay shorts',
    },
    {
      id: '02', name: 'Dune Training Set', brand: 'LUCIFER', price: 116, season: 'Winter',
      categories: ['Men', 'Women', 'Seasonal'],
      image: 'images/product-02.webp', alt: 'Sand-toned warm-up set',
    },
    {
      id: '03', name: 'Transit Utility Set', brand: 'ASRV', price: 128, season: 'Winter',
      categories: ['Men', 'Accessories'],
      image: 'images/product-03.webp', alt: 'Olive training layers with a crossbody bag',
    },
    {
      id: '04', name: 'Thermal Flex Set', brand: 'LUCIFER', price: 116, season: 'Winter',
      categories: ['Men', 'Women', 'Seasonal'],
      image: 'images/product-04.webp', alt: 'Pale grey hooded training outfit',
    },
    {
      id: '05', name: 'Core Training Tee', brand: 'ASRV', price: 64, season: 'Summer',
      categories: ['Men', 'Women', 'Trending'],
      image: 'images/product-05.webp', alt: 'Relaxed black tee and training shorts',
    },
    {
      id: '06', name: 'Field Camo Set', brand: 'LUCIFER', price: 124, season: 'Winter',
      categories: ['Men', 'Seasonal'],
      image: 'images/product-06.webp', alt: 'Camouflage training layers',
    },
    {
      id: '07', name: 'Terrain Warm-Up', brand: 'ASRV', price: 112, season: 'Summer',
      categories: ['Men', 'Women', 'Trending'],
      image: 'images/product-07.webp', alt: 'Sand warm-up and crossbody strap',
    },
    {
      id: '08', name: 'Shift Utility Bag', brand: 'LUCIFER', price: 58, season: 'Winter',
      categories: ['Men', 'Women', 'Accessories'],
      image: 'images/product-08.webp', alt: 'A black crossbody bag styled over grey training layers',
    },
  ],
};

export const lookbook = {
  label: 'Seasonal lookbook',
  marquee: ['Fresh fits for your next workout', 'your next workout'],
  season: ['Fall / Winter', '2024'],
  date: ['12/08/2024', 'Delivery'],
  looks: [
    { image: 'images/look-01.webp', mask: 'images/look-01-mask.webp', name: 'Shell & track pant', detail: 'Ridge runner' },
    { image: 'images/look-02.webp', mask: 'images/look-02-mask.webp', name: 'Hoodie & inner short thermal', detail: 'Shocks shoe' },
    { image: 'images/look-03.webp', mask: 'images/look-03-mask.webp', name: 'Base layer & balaclava', detail: 'Track shoe' },
    { image: 'images/look-04.webp', mask: 'images/look-04-mask.webp', name: 'Thermal outer shell', detail: 'Trail shoe' },
  ],
  intervalMs: 1450,
};

export const shop = {
  price: (value) => `USD ${value.toFixed(2)}`,
  close: 'Close', save: 'Save', unsave: 'Unsave', sizes: 'Select size', add: 'Add to bag',
  yourBag: 'Your bag', emptyBag: 'Your bag is empty.', total: 'Subtotal', browse: 'Explore the collection',
  accountTitle: 'Your profile', accountNote: 'Keep your name with this collection on this device.',
  nameLabel: 'Name', saveProfile: 'Save profile', removeProfile: 'Remove profile', done: 'Done',
  brandTitle: 'Browse by brand', allBrands: 'All brands',
};
