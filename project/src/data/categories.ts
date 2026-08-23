import type { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'sofas',
    name: 'Sofas',
    slug: 'sofas',
    shortDescription: 'Modern, classic and customized sofa designs.',
    description:
      'Discover stylish and comfortable sofas crafted for modern homes and customized according to your space.',
    image:
      'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'beds',
    name: 'Beds',
    slug: 'beds',
    shortDescription: 'Elegant beds designed for comfort and style.',
    description:
      'Explore beautifully crafted beds designed for restful nights and timeless bedroom aesthetics.',
    image:
      'https://images.pexels.com/photos/8135248/pexels-photo-8135248.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'curtains',
    name: 'Curtains',
    slug: 'curtains',
    shortDescription: 'Premium curtains and custom window solutions.',
    description:
      'Premium curtains and custom window solutions tailored to elevate every room in your home.',
    image:
      'https://images.pexels.com/photos/462197/pexels-photo-462197.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'custom-furniture',
    name: 'Custom Furniture',
    slug: 'custom-furniture',
    shortDescription: 'Furniture designed according to your space and requirements.',
    description:
      'Furniture designed and built around your space, dimensions and personal requirements.',
    image:
      'https://images.pexels.com/photos/6654031/pexels-photo-6654031.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'interior-solutions',
    name: 'Interior Solutions',
    slug: 'interior-solutions',
    shortDescription: 'Customized furniture and interior products for your home.',
    description:
      'Complete interior solutions — customized furniture and interior products designed to transform your home.',
    image:
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug);
