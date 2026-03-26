export type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    rating: number;
    reviewCount: number;
    inStock: boolean;
    category: string;
};

export const SAMPLE_SAILING_PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Offshore Sailing Jacket',
        description: 'Waterproof sailing jacket with sealed seams and reflective details for rough-weather passages.',
        price: 289.9,
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        rating: 4.8,
        reviewCount: 124,
        inStock: true,
        category: 'Sailing',
    },
    {
        id: 2,
        name: 'Deck Grip Boat Shoes',
        description: 'Non-marking rubber sole boat shoes built for wet decks and all-day comfort at the marina.',
        price: 119.5,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        rating: 4.6,
        reviewCount: 87,
        inStock: true,
        category: 'Sailing',
    },
    {
        id: 3,
        name: 'Compact Marine Binoculars',
        description: 'Fog-resistant binoculars with a marine compass for coastal navigation and race-day spotting.',
        price: 164.0,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
        rating: 4.7,
        reviewCount: 59,
        inStock: true,
        category: 'Sailing',
    },
    {
        id: 4,
        name: 'Automatic Inflatable Life Vest',
        description: 'Lightweight inflatable PFD designed for sailors who want safety without bulky movement restriction.',
        price: 219.99,
        imageUrl: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80',
        rating: 4.9,
        reviewCount: 203,
        inStock: true,
        category: 'Sailing',
    },
    {
        id: 5,
        name: 'Racing Sailing Gloves',
        description: 'Reinforced fingerless gloves for line handling, winch work, and improved grip under load.',
        price: 44.9,
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
        rating: 4.5,
        reviewCount: 71,
        inStock: false,
        category: 'Sailing',
    },
    {
        id: 6,
        name: 'Waterproof Dry Bag 20L',
        description: 'Roll-top dry bag that keeps spare layers, electronics, and charts protected from spray.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        rating: 4.6,
        reviewCount: 112,
        inStock: true,
        category: 'Sailing',
    },
];
