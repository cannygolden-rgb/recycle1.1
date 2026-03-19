export type ProductCategory = 'segregation' | 'shredding' | 'composting' | 'sanitation' | 'transport' | 'cleaning' | 'utility';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  description: string;
  capacity: string;
  image: string;
}

// Images extracted from shivoham_landing_with_images.html
import p01 from '@/assets/products/product_01.jpeg';
import p02 from '@/assets/products/product_02.jpeg';
import p03 from '@/assets/products/product_03.jpeg';
import p04 from '@/assets/products/product_04.jpeg';
import p05 from '@/assets/products/product_05.jpeg';
import p06 from '@/assets/products/product_06.jpeg';
import p07 from '@/assets/products/product_07.jpeg';
import p08 from '@/assets/products/product_08.jpeg';
import p09 from '@/assets/products/product_09.jpeg';
import p10 from '@/assets/products/product_10.jpeg';
import p11 from '@/assets/products/product_11.jpeg';
import p12 from '@/assets/products/product_12.jpeg';
import p13 from '@/assets/products/product_13.jpeg';
import p14 from '@/assets/products/product_14.jpeg';
import p15 from '@/assets/products/product_15.jpeg';
import p16 from '@/assets/products/product_16.jpeg';
import p17 from '@/assets/products/product_17.jpeg';
import p18 from '@/assets/products/product_18.jpeg';
import p19 from '@/assets/products/product_19.jpeg';
import p20 from '@/assets/products/product_20.jpeg';
import p21 from '@/assets/products/product_21.jpeg';
import p22 from '@/assets/products/product_22.jpeg';
import p23 from '@/assets/products/product_23.jpeg';
import p24 from '@/assets/products/product_24.jpeg';

export const PRODUCTS: Product[] = [
  { id: 1,  name: 'Trommel & Conveyors',               category: 'segregation', description: 'Rotary drum trommel coupled with sorting conveyors for automated multi-fraction separation of mixed solid waste.', capacity: '3–10 TPH', image: p01 },
  { id: 2,  name: 'Material Recovery Facility',         category: 'segregation', description: 'Complete MRF line integrating conveyor, trommel, eddy-current separator and manual picking stations for dry waste.', capacity: '5–20 TPD', image: p02 },
  { id: 3,  name: 'Sorting Conveyors',                  category: 'segregation', description: 'Custom-length flat-belt and inclined conveyors for manual and automated waste sorting at processing plants.', capacity: '2–8 TPH', image: p03 },
  { id: 4,  name: 'Bio Mining Plant',                   category: 'segregation', description: 'Integrated bio-mining system to rehabilitate legacy dumpsites — separating inert soil, compostable and recyclable fractions.', capacity: '10–50 TPD', image: p04 },
  { id: 5,  name: 'Single-Shaft Shredder',              category: 'shredding',   description: 'Industrial single-shaft shredder for organic, wood, plastic and municipal solid waste. Reduces volume by up to 70%.', capacity: '500–2000 kg/hr', image: p05 },
  { id: 6,  name: 'Multi-Cutter Shredder (Bahubali)',   category: 'shredding',   description: 'Heavy-duty quad-shaft shredder for tough mixed waste — tyres, construction debris, bulky industrial refuse.', capacity: '1–5 TPH', image: p06 },
  { id: 7,  name: 'Wood Chipper (Engine Operated)',     category: 'shredding',   description: 'Engine-driven drum wood chipper for branches, garden trimmings and agricultural biomass. Produces uniform chips.', capacity: '300–800 kg/hr', image: p07 },
  { id: 8,  name: 'Plastic Shredding Machine',         category: 'shredding',   description: 'Dual-shaft granulator for rigid and flexible plastic waste streams. Produces uniform chip size for recycling downstream.', capacity: '200–800 kg/hr', image: p08 },
  { id: 9,  name: 'In-Vessel Composting Unit',         category: 'composting',  description: 'Closed-vessel rotating-drum composter with forced aeration and temperature monitoring. Produces compost in 21 days.', capacity: '500 kg/day', image: p09 },
  { id: 10, name: 'Baling Machine',                    category: 'composting',  description: 'Horizontal hydraulic baler producing compact rectangular bales from paper, plastic, cardboard and textile waste for recyclers.', capacity: '2–8 bales/hr', image: p10 },
  { id: 11, name: 'Sanitary Pad Vending Machine',      category: 'sanitation',  description: 'Coin-operated or free-vend sanitary napkin dispenser for schools, institutions and public washrooms.', capacity: '100 pads/refill', image: p11 },
  { id: 12, name: 'Stand-alone Urinals',               category: 'sanitation',  description: 'Waterless or low-flush prefabricated urinal units for outdoor events, construction sites and public spaces.', capacity: 'Maintenance-free', image: p12 },
  { id: 13, name: 'Mobile Toilets',                    category: 'sanitation',  description: 'Self-contained portable toilet cabins for mass events, disaster relief and temporary construction site deployment.', capacity: '200 L tank', image: p13 },
  { id: 14, name: 'Auto Tipper (Garbage Collection)',  category: 'transport',   description: 'Tractor-mounted hydraulic tipper body for village and semi-urban door-to-door primary waste collection rounds.', capacity: '1–3 MT', image: p14 },
  { id: 15, name: 'Electric Garbage Vehicle',          category: 'transport',   description: 'Zero-emission battery electric open-body micro-truck for door-to-door waste collection in residential areas.', capacity: '500 kg payload', image: p15 },
  { id: 16, name: 'Electric Garbage Vehicle (Enclosed)', category: 'transport', description: 'Fully enclosed e-vehicle with odour-control body for hygienic wet waste collection in urban neighbourhoods.', capacity: '750 kg payload', image: p16 },
  { id: 17, name: 'Nala Cleaning Machine',             category: 'cleaning',    description: 'Mechanised drain and nala desilting machine with suction-excavation arm for urban stormwater channel maintenance.', capacity: '200 m/day', image: p17 },
  { id: 18, name: 'Sweeping Machine',                  category: 'cleaning',    description: 'Ride-on mechanical road sweeper with brush and conveyor for dry debris collection on urban roads and squares.', capacity: '15,000 m²/hr', image: p18 },
  { id: 19, name: 'Suction & Jetting Machine',         category: 'cleaning',    description: 'Combined vacuum suction and high-pressure jetting unit for sewer and drain cleaning, desludging and blockage removal.', capacity: '3500 L tank', image: p19 },
  { id: 20, name: 'Push Carts',                        category: 'utility',     description: 'Ergonomically designed steel push carts for primary waste collection by sanitation workers in narrow lanes.', capacity: '100–300 L', image: p20 },
  { id: 21, name: 'Wheelbarrow',                       category: 'utility',     description: 'Heavy-duty galvanised steel wheelbarrow for waste handling, construction debris and gardening applications.', capacity: '85 L', image: p21 },
  { id: 22, name: 'Dust Bins (Multi-Colour Set)',      category: 'utility',     description: 'Color-coded HDPE waste bins for source segregation — wet, dry, hazardous and e-waste streams at public locations.', capacity: '50–200 L', image: p22 },
  { id: 23, name: 'Gum Shoe (Safety Footwear)',        category: 'utility',     description: 'ISI-certified anti-static rubber gum boots for sanitation workers handling wet waste and operating cleaning machinery.', capacity: 'Sizes 6–12', image: p23 },
  { id: 24, name: 'Attendance System',                 category: 'utility',     description: 'GPS-enabled biometric or RFID attendance tracking system for field sanitation crews and waste collection routes.', capacity: '500 users', image: p24 },
];

export const CATEGORIES = [
  { key: 'all',         label: 'All Products' },
  { key: 'segregation', label: 'Segregation' },
  { key: 'shredding',   label: 'Shredding' },
  { key: 'composting',  label: 'Composting' },
  { key: 'sanitation',  label: 'Sanitation' },
  { key: 'transport',   label: 'Transport' },
  { key: 'cleaning',    label: 'Cleaning' },
  { key: 'utility',     label: 'Utility' },
] as const;
