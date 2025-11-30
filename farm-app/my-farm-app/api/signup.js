// Vercel Serverless Function for signup
import fs from 'fs';

const DATA_FILE = '/tmp/data.json';

const initialData = {
  users: [
    { id: 'u_admin', role: 'admin', name: 'Admin', email: 'admin@farmvalue.com', password: 'admin123' },
    { id: 'u_farmer1', role: 'farmer', name: 'Farmer Ravi', email: 'ravi@farm.com', password: 'farmer123' },
    { id: 'u_buyer1', role: 'buyer', name: 'Buyer Asha', email: 'asha@buyer.com', password: 'buyer123' }
  ],
  products: [],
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
    return initialData;
  }
}

function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    return false;
  }
}

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'POST') {
    const { name, email, password, role } = req.body;
    const data = readData();
    
    // Check if email already exists
    if (data.users.find(u => u.email === email)) {
      return res.status(400).json({ success: false, error: 'Email already registered' });
    }
    
    // Create new user
    const newUser = {
      id: 'u_' + Date.now(),
      name,
      email,
      password,
      role
    };
    
    data.users.push(newUser);
    
    if (writeData(data)) {
      res.status(200).json({ success: true, user: newUser });
    } else {
      res.status(500).json({ success: false, error: 'Failed to create user' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
