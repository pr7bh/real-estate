import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/user.model.js';
import Listing from './models/listing.model.js';

dotenv.config();

await mongoose.connect(process.env.MONGO);
console.log('Connected to MongoDB');

// Create or reuse a demo user
let user = await User.findOne({ email: 'demo@singhestate.com' });
if (!user) {
  user = await User.create({
    username: 'singhestate_demo',
    email: 'demo@singhestate.com',
    password: bcryptjs.hashSync('demo1234', 10),
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  });
  console.log('Demo user created — email: demo@singhestate.com  password: demo1234');
} else {
  console.log('Using existing demo user');
}

const uid = user._id.toString();

const listings = [
  // ── FOR SALE ──────────────────────────────────────────────────
  {
    name: 'Luxury Modern Villa in Beverly Hills',
    description:
      'A stunning contemporary villa with floor-to-ceiling windows, an infinity pool, and breathtaking canyon views. Features an open-plan kitchen with Italian marble countertops, a home theatre, and a 4-car garage. Smart home technology throughout.',
    address: '1420 Bel Air Rd, Beverly Hills, CA 90077',
    regularPrice: 4500000,
    discountPrice: 4200000,
    bathrooms: 5,
    bedrooms: 6,
    furnished: true,
    parking: true,
    type: 'sale',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Classic English Bungalow with Garden',
    description:
      'Charming single-storey bungalow nestled in a leafy suburb. Features original hardwood floors, a wood-burning fireplace, a sunlit conservatory, and a beautifully landscaped cottage garden. Fully renovated kitchen and bathrooms.',
    address: '14 Meadow Lane, Kensington, London W8 4PL',
    regularPrice: 1850000,
    discountPrice: 1850000,
    bathrooms: 2,
    bedrooms: 3,
    furnished: false,
    parking: true,
    type: 'sale',
    offer: false,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Oceanfront Mediterranean Villa',
    description:
      'Exquisite Mediterranean-style villa perched on the cliffs above the Pacific. Terracotta roof tiles, arched doorways, and a wraparound terrace overlooking the ocean. Private beach access, heated pool, and wine cellar.',
    address: '789 Pacific Coast Hwy, Malibu, CA 90265',
    regularPrice: 7800000,
    discountPrice: 7500000,
    bathrooms: 6,
    bedrooms: 7,
    furnished: true,
    parking: true,
    type: 'sale',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Modern Minimalist Home in Scottsdale',
    description:
      'Architecturally designed desert home with clean lines, polished concrete floors, and walls of glass framing mountain views. Heated lap pool, outdoor kitchen, and a spa. Zero-maintenance desert landscaping.',
    address: '5204 E Camelback Rd, Scottsdale, AZ 85251',
    regularPrice: 2200000,
    discountPrice: 2200000,
    bathrooms: 3,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: 'sale',
    offer: false,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Georgian Manor House — Countryside Estate',
    description:
      'A magnificent Grade II listed Georgian manor set in 12 acres of parkland. Features grand reception rooms, a library, six en-suite bedrooms, a stable block, and a walled kitchen garden. Equestrian facilities included.',
    address: 'Ashford Manor, Chipping Norton, Oxfordshire OX7 5TL',
    regularPrice: 5600000,
    discountPrice: 5200000,
    bathrooms: 6,
    bedrooms: 8,
    furnished: false,
    parking: true,
    type: 'sale',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Contemporary Glass House — Seattle',
    description:
      'Stunning glass and steel residence on the shores of Lake Washington. Floor-to-ceiling glazing captures panoramic lake and mountain views. Rooftop deck, private dock, and a fully equipped chef\'s kitchen.',
    address: '4820 Lake Washington Blvd NE, Seattle, WA 98105',
    regularPrice: 3100000,
    discountPrice: 2950000,
    bathrooms: 4,
    bedrooms: 5,
    furnished: true,
    parking: true,
    type: 'sale',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486304873000-235643847519?w=1200&auto=format&fit=crop',
    ],
  },

  // ── FOR RENT ──────────────────────────────────────────────────
  {
    name: 'Tropical Pool Villa — Miami Beach',
    description:
      'Gorgeous tropical villa steps from Miami Beach. Features a private heated pool, lush palm gardens, a gourmet kitchen, and a master suite with a rain shower. Fully furnished with designer pieces. Perfect for long-term rental.',
    address: '211 Palm Ave, Miami Beach, FL 33139',
    regularPrice: 18000,
    discountPrice: 15000,
    bathrooms: 3,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: 'rent',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Zen Hillside Retreat — Los Angeles',
    description:
      'Serene hillside home with Japanese-inspired interiors, a koi pond, and sweeping views of the LA basin. Bamboo floors, shoji screen partitions, a Japanese soaking tub, and a meditation garden. 10-minute drive to West Hollywood.',
    address: '3870 Multiview Dr, Los Angeles, CA 90068',
    regularPrice: 12000,
    discountPrice: 12000,
    bathrooms: 2,
    bedrooms: 3,
    furnished: true,
    parking: true,
    type: 'rent',
    offer: false,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Luxury Penthouse — Manhattan, NYC',
    description:
      'Full-floor penthouse atop a boutique Central Park West building. 360° views of Manhattan and Central Park. Double-height ceilings, a wraparound terrace, chef\'s kitchen, private elevator, and 24-hour concierge.',
    address: '15 Central Park West, New York, NY 10023',
    regularPrice: 35000,
    discountPrice: 32000,
    bathrooms: 4,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: 'rent',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Tuscany-Style Country Home — Napa Valley',
    description:
      'Idyllic Tuscany-inspired farmhouse set among rolling vineyards in Napa Valley. Exposed stone walls, terracotta floors, a farmhouse kitchen, and a generous wraparound porch. Includes private vineyard access and wine cellar.',
    address: '1340 Atlas Peak Rd, Napa, CA 94558',
    regularPrice: 9500,
    discountPrice: 8500,
    bathrooms: 3,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: 'rent',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1543489822-c49534f3271f?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Scandinavian Cabin — Aspen, Colorado',
    description:
      'Cozy yet luxurious Scandinavian-style mountain cabin with ski-in/ski-out access. Vaulted timber ceilings, a stone fireplace, a private hot tub on the deck, and panoramic mountain views. 5 minutes from Aspen\'s restaurants and shops.',
    address: '400 Mountain View Dr, Aspen, CO 81611',
    regularPrice: 22000,
    discountPrice: 22000,
    bathrooms: 3,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: 'rent',
    offer: false,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1200&auto=format&fit=crop',
    ],
  },
  {
    name: 'Modern Beach House — Malibu',
    description:
      'Chic beachfront home with direct sand access and unobstructed Pacific Ocean views. Open-plan living with retractable glass walls that bring the outside in. Rooftop sundeck, outdoor shower, and a fully stocked surf shack.',
    address: '24000 Pacific Coast Hwy, Malibu, CA 90265',
    regularPrice: 25000,
    discountPrice: 22000,
    bathrooms: 3,
    bedrooms: 3,
    furnished: true,
    parking: true,
    type: 'rent',
    offer: true,
    userRef: uid,
    imageUrls: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1455587734955-081b22074882?w=1200&auto=format&fit=crop',
    ],
  },
];

await Listing.deleteMany({ userRef: uid });
const created = await Listing.insertMany(listings);
console.log(`✓ Seeded ${created.length} listings`);

await mongoose.disconnect();
console.log('Done.');
