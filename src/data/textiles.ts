const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const assetUrl = (path: string) => `${base}${path.replace(/^\/+/, '')}`;

export interface ProductItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'fabrics',
    title: 'Woven & Greige Fabrics',
    tag: 'Mill Direct',
    description: 'High-count combed cotton, poplin, and twill weaves engineered for export runs.',
    image: assetUrl('images/product-fabrics.png'),
  },
  {
    id: 'garments',
    title: 'Apparel & Garmenting',
    tag: 'B2B Production',
    description: 'Structured shirting, workwear, and seasonal collections cut and stitched to spec.',
    image: assetUrl('images/product-garments.png'),
  },
  {
    id: 'industrial',
    title: 'Industrial & Technical Textiles',
    tag: 'Heavy Duty',
    description: 'High-tensile canvas rolls and reinforced substrates for automotive and logistics.',
    image: assetUrl('images/product-industrial.png'),
  },
  {
    id: 'knitted',
    title: 'Circular Knits',
    tag: 'Soft Handfeel',
    description: 'Single jersey, interlock, and fleece rolls with consistent GSM and shrinkage control.',
    image: assetUrl('images/product-knitted.png'),
  },
  {
    id: 'denim',
    title: 'Indigo Denim Bolts',
    tag: 'Core Line',
    description: 'Ring-spun and stretch denim bolts ready for garment washing and retail labels.',
    image: assetUrl('images/product-denim.png'),
  },
];

export const ASSETS = {
  heroSpools: assetUrl('images/hero-spools-bg.png'),
  aboutYarn: assetUrl('images/about-yarn-cones.png'),
  whyCotton: assetUrl('images/why-cotton-bolls.png'),
  ctaSewing: assetUrl('images/cta-sewing-machine.png'),
  priyaAvatar: assetUrl('images/testimonial-priya-sharma.png'),
};