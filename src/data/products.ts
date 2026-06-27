export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'dresses' | 'co-ords' | 'tops' | 'oversized-tees' | 'bottoms' | 'new-arrivals';
  description: string;
  images: [string, string]; // [primary, hover]
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isSale?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "d1",
    name: "Aurelia Satin Backless Dress",
    price: 189,
    originalPrice: 240,
    category: "dresses",
    description: "An elegant, floor-length slip dress crafted from fluid satin. Featuring a delicate cowl neckline, adjustable crossover back straps, and a thigh-high side slit. Perfect for evening soirées and elegant gatherings.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Wine", hex: "#7C213A" },
      { name: "Champagne", hex: "#E8D8C8" },
      { name: "Midnight Black", hex: "#1C1C1C" }
    ],
    rating: 4.9,
    reviewsCount: 42,
    isBestSeller: true,
    isSale: true
  },
  {
    id: "c1",
    name: "Seraphina Linen Co-ord Set",
    price: 145,
    category: "co-ords",
    description: "A relaxed-fit linen blend set featuring a button-down utility vest and high-waisted, wide-leg trousers. Designed with comfort and minimal sophistication in mind.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Soft Nude", hex: "#DCCDBE" },
      { name: "Olive Green", hex: "#5C6B5E" },
      { name: "Classic Off-White", hex: "#F3F1EC" }
    ],
    rating: 4.8,
    reviewsCount: 29,
    isNew: true
  },
  {
    id: "t1",
    name: "Ribbed Knit Halter Top",
    price: 59,
    category: "tops",
    description: "Form-fitting, lightweight knit halter top with an open back and a high crew neckline. Made from a premium, stretchy modal blend that flatters every curve.",
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Wine Red", hex: "#7C213A" },
      { name: "Sand", hex: "#E3D3C4" },
      { name: "Onyx Black", hex: "#111111" }
    ],
    rating: 4.7,
    reviewsCount: 56,
    isBestSeller: true
  },
  {
    id: "o1",
    name: "Downtown Vintage Oversized Tee",
    price: 65,
    category: "oversized-tees",
    description: "Crafted from 100% premium heavy-weight cotton, this oversized graphic tee features a washed, vintage aesthetic, drop shoulders, and a relaxed crewneck collar. Style with biker shorts or denim.",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Charcoal Gray", hex: "#3E3E3E" },
      { name: "Vintage Cream", hex: "#F5F2EB" }
    ],
    rating: 4.6,
    reviewsCount: 88,
    isNew: false
  },
  {
    id: "b1",
    name: "Sloane High-Waist Trousers",
    price: 110,
    category: "bottoms",
    description: "Tailored wide-leg trousers featuring a high rise, double pleats, side pockets, and a belt-looped waistband. The perfect bridge between office elegance and street style.",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Coffee Brown", hex: "#4A3B32" },
      { name: "Camel", hex: "#C5A880" },
      { name: "Ivory", hex: "#FDFDFD" }
    ],
    rating: 4.9,
    reviewsCount: 15,
    isNew: true
  },
  {
    id: "n1",
    name: "Monaco Puff Sleeve Midi",
    price: 195,
    category: "new-arrivals",
    description: "An elegant, lightweight linen-blend midi dress detailed with structural puff sleeves, a corset-style sweetheart bodice, and a flowing tiered skirt. Exudes European summer romance.",
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Limone Print", hex: "#F9E4B7" },
      { name: "Emerald Floral", hex: "#415C49" },
      { name: "Ivory", hex: "#FCFAF8" }
    ],
    rating: 5.0,
    reviewsCount: 12,
    isNew: true
  },
  {
    id: "d2",
    name: "Siren Knit Blazer Dress",
    price: 210,
    originalPrice: 280,
    category: "dresses",
    description: "Make a powerful statement in this structured blazer dress. Crafted with peak lapels, double-breasted gold button closures, and a cinched waistline. Fits like a dream.",
    images: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Midnight Black", hex: "#1C1C1C" },
      { name: "Snow White", hex: "#F9F9F9" }
    ],
    rating: 4.8,
    reviewsCount: 34,
    isSale: true
  },
  {
    id: "c2",
    name: "Loungewear Cashmere Co-ord",
    price: 160,
    category: "co-ords",
    description: "An ultra-soft cashmere knit duo containing a cropped boat-neck sweater and matching drawstring shorts. Perfect for cozy yet upscale off-duty days.",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Oatmeal", hex: "#E3DAC9" },
      { name: "Slate Grey", hex: "#708090" }
    ],
    rating: 4.7,
    reviewsCount: 22,
    isBestSeller: true
  }
];
