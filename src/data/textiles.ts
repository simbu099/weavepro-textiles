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
    image: '/images/product-fabrics.png',
  },
  {
    id: 'garments',
    title: 'Apparel & Garmenting',
    tag: 'B2B Production',
    description: 'Structured shirting, workwear, and seasonal collections cut and stitched to spec.',
    image: '/images/product-garments.png',
  },
  {
    id: 'industrial',
    title: 'Industrial & Technical Textiles',
    tag: 'Heavy Duty',
    description: 'High-tensile canvas rolls and reinforced substrates for automotive and logistics.',
    image: '/images/product-industrial.png',
  },
  {
    id: 'knitted',
    title: 'Circular Knits',
    tag: 'Soft Handfeel',
    description: 'Single jersey, interlock, and fleece rolls with consistent GSM and shrinkage control.',
    image: '/images/product-knitted.png',
  },
  {
    id: 'denim',
    title: 'Indigo Denim Bolts',
    tag: 'Core Line',
    description: 'Ring-spun and stretch denim bolts ready for garment washing and retail labels.',
    image: '/images/product-denim.png',
  },
];

export const ASSETS = {
  heroSpools: '/images/hero-spools-bg.png',
  aboutYarn: '/images/about-yarn-cones.png',
  whyCotton: '/images/why-cotton-bolls.png',
  ctaSewing: '/images/cta-sewing-machine.png',
  priyaAvatar: '/images/testimonial-priya-sharma.png',
};