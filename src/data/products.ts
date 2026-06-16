export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  specs: Record<string, string>;
  reviews: Review[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  delivery: number;
  discount: number;
  status: 'Confirmed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  date: string;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  isAdmin: boolean;
}

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: '📱', color: 'from-blue-500 to-cyan-500' },
  { id: 'fashion', name: 'Fashion', icon: '👔', color: 'from-pink-500 to-rose-500' },
  { id: 'groceries', name: 'Groceries', icon: '🥬', color: 'from-green-500 to-emerald-500' },
  { id: 'home-essentials', name: 'Home Essentials', icon: '🏠', color: 'from-amber-500 to-orange-500' },
  { id: 'accessories', name: 'Accessories', icon: '⌚', color: 'from-purple-500 to-violet-500' },
];

const defaultReviews: Review[] = [
  { id: 'r1', userName: 'Rahul S.', rating: 5, comment: 'Excellent product! Very happy with the quality. Fast delivery to Varanasi.', date: '2025-12-15' },
  { id: 'r2', userName: 'Priya M.', rating: 4, comment: 'Good value for money. Packaging was neat and secure.', date: '2025-12-10' },
  { id: 'r3', userName: 'Amit K.', rating: 5, comment: 'Exceeded my expectations. Will definitely buy again from Varanasi Mart!', date: '2025-11-28' },
];

export const products: Product[] = [
  // ── Electronics ──
  {
    id: 'e1',
    name: 'Wireless Bluetooth Earbuds Pro',
    description: 'Premium wireless earbuds with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. IPX5 water resistant, perfect for workouts and daily use.',
    category: 'electronics',
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    rating: 4.5,
    reviewCount: 234,
    stock: 45,
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      'https://images.pexels.com/photos/3756985/pexels-photo-3756985.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    ],
    specs: { 'Battery Life': '30 hours', 'Connectivity': 'Bluetooth 5.3', 'Water Resistance': 'IPX5', 'Driver Size': '12mm' },
    reviews: defaultReviews,
  },
  {
    id: 'e2',
    name: 'Smart Watch Ultra Fitness',
    description: 'Advanced fitness smartwatch with AMOLED display, heart rate monitoring, SpO2 tracking, GPS, and 100+ workout modes. 14-day battery life.',
    category: 'electronics',
    price: 3999,
    originalPrice: 7999,
    discount: 50,
    rating: 4.3,
    reviewCount: 189,
    stock: 30,
    images: [
      'https://images.pexels.com/photos/31541678/pexels-photo-31541678.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      'https://images.pexels.com/photos/11677077/pexels-photo-11677077.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    ],
    specs: { 'Display': '1.43" AMOLED', 'Battery': '14 days', 'Water Resistance': '5ATM', 'Sensors': 'HR, SpO2, GPS' },
    reviews: defaultReviews,
  },
  {
    id: 'e3',
    name: 'Portable Bluetooth Speaker',
    description: 'Powerful 20W portable speaker with deep bass, 360° surround sound, waterproof design, and 12-hour playtime. Perfect for parties and outdoor adventures.',
    category: 'electronics',
    price: 1899,
    originalPrice: 3499,
    discount: 46,
    rating: 4.6,
    reviewCount: 312,
    stock: 60,
    images: [
      'https://images.pexels.com/photos/4917455/pexels-photo-4917455.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/374110/pexels-photo-374110.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Power': '20W', 'Battery': '12 hours', 'Water Resistance': 'IPX7', 'Connectivity': 'Bluetooth 5.0' },
    reviews: defaultReviews,
  },
  {
    id: 'e4',
    name: 'USB-C Fast Charging Power Bank',
    description: '20000mAh power bank with 65W fast charging, dual USB-C ports, LED display, and airline-safe design. Charge your laptop and phone simultaneously.',
    category: 'electronics',
    price: 1599,
    originalPrice: 2999,
    discount: 47,
    rating: 4.4,
    reviewCount: 156,
    stock: 80,
    images: [
      'https://images.pexels.com/photos/37475677/pexels-photo-37475677.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/14706040/pexels-photo-14706040.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Capacity': '20000mAh', 'Output': '65W PD', 'Ports': '2x USB-C, 1x USB-A', 'Weight': '350g' },
    reviews: defaultReviews,
  },
  {
    id: 'e5',
    name: 'Wireless Charging Pad',
    description: '15W fast wireless charging pad with LED indicator, anti-slip surface, and universal Qi compatibility. Sleek aluminum design.',
    category: 'electronics',
    price: 799,
    originalPrice: 1499,
    discount: 47,
    rating: 4.2,
    reviewCount: 98,
    stock: 100,
    images: [
      'https://images.pexels.com/photos/7742585/pexels-photo-7742585.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/5083490/pexels-photo-5083490.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Power': '15W Max', 'Compatibility': 'Qi Standard', 'Material': 'Aluminum + Silicone', 'LED': 'Status Indicator' },
    reviews: defaultReviews,
  },

  // ── Fashion ──
  {
    id: 'f1',
    name: 'Premium Cotton Kurta Set',
    description: 'Handcrafted Banarasi cotton kurta with intricate embroidery, comfortable fit, and premium fabric. Perfect for festivals and special occasions.',
    category: 'fashion',
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    rating: 4.7,
    reviewCount: 276,
    stock: 35,
    images: [
      'https://images.pexels.com/photos/35508907/pexels-photo-35508907.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8770944/pexels-photo-8770944.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Fabric': '100% Cotton', 'Pattern': 'Embroidered', 'Fit': 'Regular', 'Care': 'Hand Wash' },
    reviews: defaultReviews,
  },
  {
    id: 'f2',
    name: 'Designer Silk Saree',
    description: 'Authentic Banarasi silk saree with gold zari work, rich pallu design, and matching blouse piece. A masterpiece of Varanasi craftsmanship.',
    category: 'fashion',
    price: 4999,
    originalPrice: 8999,
    discount: 44,
    rating: 4.8,
    reviewCount: 189,
    stock: 15,
    images: [
      'https://images.pexels.com/photos/10317106/pexels-photo-10317106.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/10317113/pexels-photo-10317113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Fabric': 'Pure Silk', 'Work': 'Gold Zari', 'Length': '5.5m + Blouse', 'Origin': 'Varanasi' },
    reviews: defaultReviews,
  },
  {
    id: 'f3',
    name: "Men's Casual Denim Jacket",
    description: 'Stylish denim jacket with modern fit, multiple pockets, and premium wash finish. Versatile for all seasons.',
    category: 'fashion',
    price: 1799,
    originalPrice: 3299,
    discount: 45,
    rating: 4.4,
    reviewCount: 145,
    stock: 40,
    images: [
      'https://images.pexels.com/photos/3595231/pexels-photo-3595231.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/19456428/pexels-photo-19456428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Fabric': 'Denim', 'Fit': 'Slim', 'Pockets': '4', 'Season': 'All Season' },
    reviews: defaultReviews,
  },
  {
    id: 'f4',
    name: "Women's Embroidered Palazzo Set",
    description: 'Elegant palazzo set with beautiful embroidery, comfortable fabric, and modern design. Perfect for casual and semi-formal occasions.',
    category: 'fashion',
    price: 999,
    originalPrice: 1899,
    discount: 47,
    rating: 4.5,
    reviewCount: 210,
    stock: 50,
    images: [
      'https://images.pexels.com/photos/8886949/pexels-photo-8886949.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8887248/pexels-photo-8887248.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Fabric': 'Rayon', 'Pattern': 'Embroidered', 'Set': 'Top + Palazzo', 'Fit': 'Regular' },
    reviews: defaultReviews,
  },
  {
    id: 'f5',
    name: 'Unisex Running Shoes',
    description: 'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber sole. Perfect for daily runs.',
    category: 'fashion',
    price: 2199,
    originalPrice: 3999,
    discount: 45,
    rating: 4.3,
    reviewCount: 178,
    stock: 55,
    images: [
      'https://images.pexels.com/photos/8858122/pexels-photo-8858122.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8858124/pexels-photo-8858124.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Upper': 'Breathable Mesh', 'Sole': 'Rubber', 'Weight': '250g', 'Type': 'Running' },
    reviews: defaultReviews,
  },

  // ── Groceries ──
  {
    id: 'g1',
    name: 'Organic Basmati Rice — 5kg',
    description: 'Premium aged Basmati rice from the foothills of Himalayas. Extra long grain, aromatic, and perfect for biryani and pulao.',
    category: 'groceries',
    price: 499,
    originalPrice: 699,
    discount: 29,
    rating: 4.6,
    reviewCount: 456,
    stock: 200,
    images: [
      'https://images.pexels.com/photos/7421207/pexels-photo-7421207.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8108170/pexels-photo-8108170.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Weight': '5 kg', 'Type': 'Basmati', 'Origin': 'Himalayan', 'Organic': 'Yes' },
    reviews: defaultReviews,
  },
  {
    id: 'g2',
    name: 'Cold Pressed Mustard Oil — 1L',
    description: 'Pure cold-pressed mustard oil, traditionally processed to retain natural flavor and nutrients. Essential for authentic Indian cooking.',
    category: 'groceries',
    price: 249,
    originalPrice: 349,
    discount: 29,
    rating: 4.5,
    reviewCount: 312,
    stock: 150,
    images: [
      'https://images.pexels.com/photos/4910159/pexels-photo-4910159.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/4910164/pexels-photo-4910164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Volume': '1 Litre', 'Type': 'Cold Pressed', 'Origin': 'Varanasi', 'Organic': 'Yes' },
    reviews: defaultReviews,
  },
  {
    id: 'g3',
    name: 'Assorted Spice Box — 12 Spices',
    description: 'Complete Indian spice collection with turmeric, cumin, coriander, cardamom, and 8 more essential spices. Freshly ground and packed.',
    category: 'groceries',
    price: 399,
    originalPrice: 599,
    discount: 33,
    rating: 4.7,
    reviewCount: 267,
    stock: 120,
    images: [
      'https://images.pexels.com/photos/31280796/pexels-photo-31280796.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7956506/pexels-photo-7956506.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Items': '12 Spices', 'Weight': '600g total', 'Type': 'Ground', 'Shelf Life': '12 months' },
    reviews: defaultReviews,
  },
  {
    id: 'g4',
    name: 'Pure Desi Ghee — 1L',
    description: "Traditional pure desi ghee made from cow's milk using the bilona method. Rich aroma and golden color. Perfect for cooking and religious ceremonies.",
    category: 'groceries',
    price: 599,
    originalPrice: 799,
    discount: 25,
    rating: 4.8,
    reviewCount: 389,
    stock: 80,
    images: [
      'https://images.pexels.com/photos/33428723/pexels-photo-33428723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/20689436/pexels-photo-20689436.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Volume': '1 Litre', 'Type': 'Bilona Method', 'Source': 'Cow Milk', 'Organic': 'Yes' },
    reviews: defaultReviews,
  },
  {
    id: 'g5',
    name: 'Organic Honey — 500g',
    description: 'Raw, unprocessed organic honey sourced from forest beekeepers. Rich in antioxidants and natural enzymes. No added sugar or preservatives.',
    category: 'groceries',
    price: 349,
    originalPrice: 499,
    discount: 30,
    rating: 4.4,
    reviewCount: 198,
    stock: 90,
    images: [
      'https://images.pexels.com/photos/4921856/pexels-photo-4921856.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7990484/pexels-photo-7990484.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Weight': '500g', 'Type': 'Raw Forest', 'Organic': 'Certified', 'Additives': 'None' },
    reviews: defaultReviews,
  },

  // ── Home Essentials ──
  {
    id: 'h1',
    name: 'Premium Scented Candle Set',
    description: 'Set of 3 handcrafted soy wax candles with essential oils. Lavender, Vanilla, and Sandalwood fragrances. 40-hour burn time each.',
    category: 'home-essentials',
    price: 699,
    originalPrice: 1299,
    discount: 46,
    rating: 4.5,
    reviewCount: 167,
    stock: 70,
    images: [
      'https://images.pexels.com/photos/6798410/pexels-photo-6798410.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/32259042/pexels-photo-32259042.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Set': '3 Candles', 'Wax': 'Soy Wax', 'Burn Time': '40hrs each', 'Fragrance': 'Essential Oils' },
    reviews: defaultReviews,
  },
  {
    id: 'h2',
    name: 'Bamboo Bedsheet Set — King Size',
    description: 'Luxurious 300 thread count bamboo bedsheet set. Includes 1 bedsheet and 2 pillow covers. Hypoallergenic and temperature regulating.',
    category: 'home-essentials',
    price: 1499,
    originalPrice: 2799,
    discount: 46,
    rating: 4.6,
    reviewCount: 234,
    stock: 40,
    images: [
      'https://images.pexels.com/photos/4913754/pexels-photo-4913754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7546636/pexels-photo-7546636.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Size': 'King (108×108)', 'Material': 'Bamboo Fiber', 'Thread Count': '300', 'Set': '1 Sheet + 2 Covers' },
    reviews: defaultReviews,
  },
  {
    id: 'h3',
    name: 'Copper Water Bottle — 1L',
    description: 'Pure copper water bottle with Ayurvedic benefits. Leak-proof design, lacquer-coated interior, and traditional hammered finish.',
    category: 'home-essentials',
    price: 499,
    originalPrice: 899,
    discount: 44,
    rating: 4.3,
    reviewCount: 178,
    stock: 90,
    images: [
      'https://images.pexels.com/photos/8818670/pexels-photo-8818670.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/16424935/pexels-photo-16424935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Capacity': '1 Litre', 'Material': 'Pure Copper', 'Finish': 'Hammered', 'Leak Proof': 'Yes' },
    reviews: defaultReviews,
  },
  {
    id: 'h4',
    name: 'Indoor Plant Combo — Set of 3',
    description: 'Beautiful indoor plant combo with Money Plant, Snake Plant, and Peace Lily. Comes with decorative ceramic pots. Air purifying.',
    category: 'home-essentials',
    price: 899,
    originalPrice: 1599,
    discount: 44,
    rating: 4.4,
    reviewCount: 145,
    stock: 25,
    images: [
      'https://images.pexels.com/photos/12935672/pexels-photo-12935672.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/28196597/pexels-photo-28196597.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Plants': '3 (Money, Snake, Peace Lily)', 'Pots': 'Ceramic', 'Height': '12–18 inches', 'Air Purifying': 'Yes' },
    reviews: defaultReviews,
  },
  {
    id: 'h5',
    name: 'Handwoven Cotton Rug',
    description: 'Traditional handwoven cotton rug with geometric patterns. Made by Varanasi artisans using traditional techniques. Eco-friendly and durable.',
    category: 'home-essentials',
    price: 1199,
    originalPrice: 2199,
    discount: 45,
    rating: 4.7,
    reviewCount: 112,
    stock: 20,
    images: [
      'https://images.pexels.com/photos/28389979/pexels-photo-28389979.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/28389985/pexels-photo-28389985.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Size': '5×7 feet', 'Material': '100% Cotton', 'Pattern': 'Geometric', 'Made In': 'Varanasi' },
    reviews: defaultReviews,
  },

  // ── Accessories ──
  {
    id: 'a1',
    name: 'Leather Messenger Bag',
    description: 'Genuine leather messenger bag with laptop compartment, multiple pockets, and adjustable strap. Vintage brown finish with brass hardware.',
    category: 'accessories',
    price: 2499,
    originalPrice: 4499,
    discount: 44,
    rating: 4.5,
    reviewCount: 189,
    stock: 30,
    images: [
      'https://images.pexels.com/photos/5627259/pexels-photo-5627259.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/10194311/pexels-photo-10194311.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Material': 'Genuine Leather', 'Laptop': 'Up to 15"', 'Pockets': '6', 'Strap': 'Adjustable' },
    reviews: defaultReviews,
  },
  {
    id: 'a2',
    name: 'Polarized Aviator Sunglasses',
    description: 'Classic aviator sunglasses with polarized lenses, UV400 protection, and lightweight metal frame. Includes leather case and cleaning cloth.',
    category: 'accessories',
    price: 999,
    originalPrice: 1899,
    discount: 47,
    rating: 4.3,
    reviewCount: 234,
    stock: 65,
    images: [
      'https://images.pexels.com/photos/34978680/pexels-photo-34978680.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/229803/pexels-photo-229803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Lens': 'Polarized', 'UV': 'UV400', 'Frame': 'Metal', 'Includes': 'Case + Cloth' },
    reviews: defaultReviews,
  },
  {
    id: 'a3',
    name: 'Silver Oxidized Jewelry Set',
    description: 'Traditional Indian oxidized silver jewelry set with necklace, earrings, and bracelet. Handcrafted with intricate designs inspired by temple jewelry.',
    category: 'accessories',
    price: 799,
    originalPrice: 1499,
    discount: 47,
    rating: 4.6,
    reviewCount: 167,
    stock: 45,
    images: [
      'https://images.pexels.com/photos/20850030/pexels-photo-20850030.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/20306795/pexels-photo-20306795.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Material': 'Oxidized Silver', 'Set': 'Necklace + Earrings + Bracelet', 'Style': 'Temple Jewelry', 'Handcrafted': 'Yes' },
    reviews: defaultReviews,
  },
  {
    id: 'a4',
    name: 'Premium Leather Wallet',
    description: 'RFID blocking genuine leather wallet with multiple card slots, coin pocket, and ID window. Slim design with premium stitching.',
    category: 'accessories',
    price: 699,
    originalPrice: 1299,
    discount: 46,
    rating: 4.4,
    reviewCount: 298,
    stock: 75,
    images: [
      'https://images.pexels.com/photos/915917/pexels-photo-915917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/28028262/pexels-photo-28028262.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Material': 'Genuine Leather', 'Slots': '8 Card + 2 Bill', 'RFID': 'Blocking', 'Design': 'Slim Bifold' },
    reviews: defaultReviews,
  },
  {
    id: 'a5',
    name: 'Canvas Tote Bag — Artisan Print',
    description: 'Eco-friendly canvas tote bag with unique Varanasi artisan print. Sturdy construction, inner pocket, and magnetic closure. Reusable and sustainable.',
    category: 'accessories',
    price: 449,
    originalPrice: 799,
    discount: 44,
    rating: 4.2,
    reviewCount: 123,
    stock: 60,
    images: [
      'https://images.pexels.com/photos/9869067/pexels-photo-9869067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/30037027/pexels-photo-30037027.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    specs: { 'Material': 'Canvas', 'Print': 'Artisan', 'Closure': 'Magnetic', 'Eco-Friendly': 'Yes' },
    reviews: defaultReviews,
  },
];

export const faqs = [
  { q: 'What are the delivery charges?', a: 'Delivery is free for orders above ₹500. For orders below ₹500, a flat delivery charge of ₹40 is applicable.' },
  { q: 'How long does delivery take?', a: 'Within Varanasi: 1-2 days. Within UP: 3-5 days. Rest of India: 5-7 business days.' },
  { q: 'What is the return policy?', a: 'We offer a 7-day easy return policy. Products must be in original condition with tags intact.' },
  { q: 'Do you accept Cash on Delivery?', a: 'Yes, we accept COD for orders up to ₹5000. Online payment is available for all orders.' },
  { q: 'How can I track my order?', a: 'You can track your order from the Orders section in your account after logging in.' },
  { q: 'Are all products genuine?', a: 'Yes, we source directly from manufacturers and artisans. All products come with a quality guarantee.' },
  { q: 'Can I cancel my order?', a: 'Orders can be cancelled within 24 hours of placement, before they are packed.' },
  { q: 'Do you offer bulk discounts?', a: 'Yes! Contact us for bulk orders and we\'ll provide special pricing for your requirements.' },
];
