import { site } from '../config/site';

export const CATEGORIES = [
  'Educational Books', 'School Workbooks', "Children's Books", 'General Reading',
  'Exercise Books', 'Stationery', 'Art Supplies', 'Gifts',
] as const;
export type Category = (typeof CATEGORIES)[number];
export type Filter = 'All' | Category;

export interface Product { id: string; title: string; category: Category; description: string; price: number; hue: number }

export const AVAILABILITY = 'Sample listing – confirm with shop';
export const money = (n: number) => `${site.currency} ${n.toLocaleString('en-US')}`;

// ALL products and prices below are fictional demo content.
export const products: Product[] = [
  { id: 'p1', title: 'Science Explorer, Grade 8', category: 'Educational Books', description: 'Illustrated lessons and review questions for lower-secondary science.', price: 1450, hue: 160 },
  { id: 'p2', title: 'Mathematics Companion', category: 'Educational Books', description: 'Step-by-step worked examples from fractions to algebra.', price: 1280, hue: 205 },
  { id: 'p3', title: 'Atlas of the Indian Ocean', category: 'Educational Books', description: 'Clear maps and facts for geography students.', price: 1750, hue: 190 },
  { id: 'p4', title: 'Grade 5 Practice Workbook', category: 'School Workbooks', description: 'Weekly exercises across core primary subjects.', price: 690, hue: 35 },
  { id: 'p5', title: 'O/L Revision Workbook', category: 'School Workbooks', description: 'Topic-wise practice papers with answer hints.', price: 890, hue: 275 },
  { id: 'p6', title: 'English Grammar Drills', category: 'School Workbooks', description: 'Short daily drills for sentence building and vocabulary.', price: 640, hue: 340 },
  { id: 'p7', title: 'The Little Lantern', category: "Children's Books", description: 'A gentle bedtime story about a lantern that loves the night sky.', price: 780, hue: 45 },
  { id: 'p8', title: 'Counting with Cinnamon', category: "Children's Books", description: 'A playful picture book for early number skills.', price: 650, hue: 10 },
  { id: 'p9', title: 'Island Adventures', category: "Children's Books", description: 'Colourful tales of friends exploring a seaside town.', price: 850, hue: 180 },
  { id: 'p10', title: 'Monsoon Evenings', category: 'General Reading', description: 'A quiet, reflective novel set during the rainy season.', price: 1350, hue: 215 },
  { id: 'p11', title: 'Tea Trails: Travel Essays', category: 'General Reading', description: 'Short essays on hill-country journeys.', price: 1190, hue: 100 },
  { id: 'p12', title: '200-Page Exercise Book', category: 'Exercise Books', description: 'Single-ruled, sturdy cover, school-ready.', price: 240, hue: 150 },
  { id: 'p13', title: 'Squared Maths Book', category: 'Exercise Books', description: 'Square-ruled pages for graphs and geometry.', price: 260, hue: 250 },
  { id: 'p14', title: 'Gel Pen Set (10 colours)', category: 'Stationery', description: 'Smooth-writing pens for notes and journaling.', price: 420, hue: 28 },
  { id: 'p15', title: 'Watercolour Pencil Tin', category: 'Art Supplies', description: 'Twenty-four pencils that blend with a wet brush.', price: 1650, hue: 320 },
  { id: 'p16', title: 'Notebook & Pen Gift Set', category: 'Gifts', description: 'A boxed notebook and pen, ready to give.', price: 1250, hue: 15 },
];
