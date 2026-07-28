// Sample bread & bakery items. Products without a real `image` yet fall
// back to their CSS gradient `swatch` in ProductCard. `images` holds one or
// more photos for the gallery on the product detail page; `image` (first
// entry) is what shows on cards.

import sourdoughImg from '../assets/products/sourdough.webp'
import sourdoughImg2 from '../assets/products/sourdough-2.jpg'
import briocheImg from '../assets/products/brioche.jpg'
import briocheImg2 from '../assets/products/brioche-2.jpg'
import ryeImg from '../assets/products/rye.jpg'
import ryeImg2 from '../assets/products/rye-2.jpg'
import baguetteImg from '../assets/products/baguette.jpg'
import baguetteImg2 from '../assets/products/baguette-2.jpg'
import croissantImg from '../assets/products/croissant.jpg'
import croissantImg2 from '../assets/products/croissant-2.jpg'
import cinnamonRollImg from '../assets/products/cinnamon-roll.jpg'
import cinnamonRollImg2 from '../assets/products/cinnamon-roll-2.jpg'
import oliveFocacciaImg from '../assets/products/olive-focaccia.jpg'
import oliveFocacciaImg2 from '../assets/products/olive-focaccia-2.jpg'
import walnutFigImg from '../assets/products/walnut-fig.jpg'
import walnutFigImg2 from '../assets/products/walnut-fig-2.jpg'

export const products = [
  {
    id: 'sourdough-classic',
    name: 'Classic Sourdough',
    category: 'Bread',
    price: 7.5,
    tagline: 'Slow-fermented, 36 hours, crackling crust',
    description:
      "Our house loaf. The starter is over four years old and gets fed every morning before sunrise. We let the dough ferment slowly for 36 hours, which is what gives the crumb its open, chewy texture and the crust its deep, crackling color. No commercial yeast, no shortcuts — just flour, water, salt, and time.",
    ingredients: ['Wheat flour', 'Water', 'Sourdough starter', 'Sea salt'],
    image: sourdoughImg,
    images: [sourdoughImg, sourdoughImg2],
    swatch: 'from-[#c8862a] to-[#8b4225]',
    bestSeller: true,
  },
  {
    id: 'brioche-loaf',
    name: 'Golden Brioche',
    category: 'Bread',
    price: 8.0,
    tagline: 'Butter-rich, pillowy crumb, egg-washed top',
    description:
      "A rich, tender loaf built on French tradition — heavy on butter and eggs, light on everything else. We proof it slowly overnight in the walk-in so the gluten relaxes fully, which is why it pulls apart in soft, buttery layers instead of crumbling. Excellent on its own, better toasted.",
    ingredients: ['Wheat flour', 'Butter', 'Eggs', 'Milk', 'Sugar', 'Yeast', 'Sea salt'],
    image: briocheImg,
    images: [briocheImg, briocheImg2],
    swatch: 'from-[#f2c14e] to-[#c8862a]',
    bestSeller: true,
  },
  {
    id: 'rye-seed',
    name: 'Seeded Rye',
    category: 'Bread',
    price: 6.75,
    tagline: 'Dark rye with toasted sunflower and flax',
    description:
      "A dense, earthy rye built for sandwiches that need to hold their weight. We toast the sunflower and flax seeds before folding them in, which brings out a nuttier flavor than raw seeds ever could. Keeps well for days and gets better toasted on day three.",
    ingredients: ['Rye flour', 'Wheat flour', 'Water', 'Sunflower seeds', 'Flax seeds', 'Molasses', 'Sea salt'],
    image: ryeImg,
    images: [ryeImg, ryeImg2],
    swatch: 'from-[#5a3a1e] to-[#3d2817]',
    bestSeller: true,
  },
  {
    id: 'baguette',
    name: 'Traditional Baguette',
    category: 'Bread',
    price: 4.5,
    tagline: 'Thin crust, open crumb, baked twice daily',
    description:
      "Made the old way — just four ingredients, a long cold ferment, and a very hot oven. We bake these twice a day so there's always one within a couple hours of coming out, since a baguette is really only at its best the same day. Thin, shattering crust, open irregular crumb.",
    ingredients: ['Wheat flour', 'Water', 'Yeast', 'Sea salt'],
    image: baguetteImg,
    images: [baguetteImg, baguetteImg2],
    swatch: 'from-[#ead9bd] to-[#c8862a]',
    bestSeller: true,
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    category: 'Pastry',
    price: 3.75,
    tagline: 'Laminated 27 times for maximum flake',
    description:
      "Laminated by hand over three days — the dough is folded and rested, folded and rested, twenty-seven times in total, building the paper-thin layers of butter that puff apart when you tear into it. We use a high-fat European-style butter, since regular butter has too much water and won't laminate cleanly.",
    ingredients: ['Wheat flour', 'European-style butter', 'Milk', 'Sugar', 'Yeast', 'Sea salt'],
    image: croissantImg,
    images: [croissantImg, croissantImg2],
    swatch: 'from-[#f2c14e] to-[#ead9bd]',
    bestSeller: false,
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    category: 'Pastry',
    price: 4.25,
    tagline: 'Brown sugar swirl, cream cheese glaze',
    description:
      "A soft, enriched dough rolled thin, brushed with butter, and packed with a brown sugar and cinnamon filling before it's coiled up and baked until the edges caramelize. Finished warm with a tangy cream cheese glaze that melts into every layer.",
    ingredients: ['Wheat flour', 'Butter', 'Brown sugar', 'Cinnamon', 'Cream cheese', 'Milk', 'Yeast'],
    image: cinnamonRollImg,
    images: [cinnamonRollImg, cinnamonRollImg2],
    swatch: 'from-[#8b4225] to-[#c8862a]',
    bestSeller: false,
  },
  {
    id: 'olive-focaccia',
    name: 'Olive Focaccia',
    category: 'Bread',
    price: 6.0,
    tagline: 'Rosemary, sea salt, cured olives',
    description:
      "A wet, high-hydration dough dimpled by hand and drenched in olive oil before it goes in the oven, which is what gives focaccia its craggy top and tender, almost custardy crumb. We press whole cured olives and fresh rosemary right into the dough so every bite gets a little of both.",
    ingredients: ['Wheat flour', 'Olive oil', 'Cured olives', 'Rosemary', 'Water', 'Yeast', 'Sea salt'],
    image: oliveFocacciaImg,
    images: [oliveFocacciaImg, oliveFocacciaImg2],
    swatch: 'from-[#6b7a3a] to-[#3d2817]',
    bestSeller: false,
  },
  {
    id: 'walnut-fig',
    name: 'Walnut & Fig Loaf',
    category: 'Bread',
    price: 8.5,
    tagline: 'Toasted walnuts, dried fig, whole wheat base',
    description:
      "A whole wheat loaf studded with toasted walnuts and chopped dried figs, built to go with cheese. The fig's natural sugars caramelize slightly in the crust, and the walnuts add a bitterness that balances it out. Slices best the day after baking, once it's had time to set.",
    ingredients: ['Whole wheat flour', 'Wheat flour', 'Walnuts', 'Dried figs', 'Water', 'Honey', 'Yeast', 'Sea salt'],
    image: walnutFigImg,
    images: [walnutFigImg, walnutFigImg2],
    swatch: 'from-[#5a3a1e] to-[#c8862a]',
    bestSeller: false,
  },
]

export const bestSellers = products.filter((p) => p.bestSeller)
