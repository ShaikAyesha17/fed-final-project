// Vercel Serverless Function for data management
import fs from 'fs';
import path from 'path';

const DATA_FILE = '/tmp/data.json';

// Initialize data
const initialData = {
  users: [
    { id: 'u_admin', role: 'admin', name: 'Admin', email: 'admin@farmvalue.com', password: 'admin123' },
    { id: 'u_farmer1', role: 'farmer', name: 'Farmer Ravi', email: 'ravi@farm.com', password: 'farmer123' },
    { id: 'u_buyer1', role: 'buyer', name: 'Buyer Asha', email: 'asha@buyer.com', password: 'buyer123' }
  ],
  products: [
    {
      id: 'p1',
      farmerId: 'u_farmer1',
      title: 'Homemade Mango Pickle (250g)',
      description: 'Traditionally fermented mango pickle. No preservatives.',
      price: 150,
      inventory: 30,
      images: ['/images/mango.jpg'],
      categories: ['Processed Food']
    },
    {
      id: 'p2',
      farmerId: 'u_farmer1',
      title: 'Chicken Pickle (350g)',
      description: 'Spicy chicken pickle made in small batches.',
      price: 500,
      inventory: 20,
      images: ['https://nirmalashomekitchen.com/wp-content/uploads/2025/06/chicken-pickle-6.jpg'],
      categories: ['Processed Food']
    },
    {
      id: 'p3',
      farmerId: 'u_farmer1',
      title: 'Handwoven Jute Basket',
      description: 'Durable handwoven jute basket — perfect for storage or decor.',
      price: 850,
      inventory: 12,
      images: ['https://artycraftz.com/cdn/shop/files/Handmade_Jute_Basket_for_Accessories_-_ArtyCraftz.com-1820114.jpg?v=1730903277'],
      categories: ['Handmade', 'Home']
    },
    {
      id: 'p4',
      farmerId: 'u_farmer1',
      title: 'Terracotta Pottery Mug',
      description: 'Hand-thrown terracotta mug with a natural glaze — dishwasher safe.',
      price: 420,
      inventory: 18,
      images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop'],
      categories: ['Handmade', 'Kitchen']
    },
    {
      id: 'p5',
      farmerId: 'u_farmer1',
      title: 'Embroidered Cotton Scarf',
      description: 'Soft cotton scarf hand-embroidered with traditional patterns.',
      price: 650,
      inventory: 25,
      images: ['https://koraindia.com/cdn/shop/products/BH-10-KORA11915_1024x.jpg?v=1628332578'],
      categories: ['Handmade', 'Textiles']
    },
    {
      id: 'p6',
      farmerId: 'u_farmer1',
      title: 'Raw Wild Honey (500g)',
      description: 'Cold-extracted wild honey — unfiltered and 100% natural.',
      price: 420,
      inventory: 15,
      images: ['https://artycraftz.com/cdn/shop/files/Handmade_Jute_Basket_for_Accessories_-_ArtyCraftz.com-1820114.jpg?v=1730903277'],
      categories: ['Food', 'Honey']
    },
    {
      id: 'p7',
      farmerId: 'u_farmer1',
      title: 'Mixed Fruit Jam (250g)',
      description: 'Seasonal fruit jam made from local orchard fruits.',
      price: 220,
      inventory: 40,
      images: ['https://static.toiimg.com/thumb/54444128.cms?imgsize=83706&width=800&height=800'],
      categories: ['Processed Food']
    }
  ],
  orders: []
};

function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
    return initialData;
  } catch (error) {
    console.error('Error reading data:', error);
    return initialData;
  }
}

function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
}

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    const data = readData();
    res.status(200).json(data);
  } else if (req.method === 'POST') {
    const success = writeData(req.body);
    if (success) {
      res.status(200).json({ success: true });
    } else {
      res.status(500).json({ error: 'Failed to save data' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
