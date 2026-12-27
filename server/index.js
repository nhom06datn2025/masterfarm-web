import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { companyData } from './data/masterfarmData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const INQUIRIES_FILE = path.join(__dirname, 'data', 'inquiries.json');

app.use(cors());
app.use(express.json());

function readInquiries() {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) return [];
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveInquiries(list) {
  fs.mkdirSync(path.dirname(INQUIRIES_FILE), { recursive: true });
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'masterfarm-api', timestamp: new Date().toISOString() });
});

// Full company profile data
app.get('/api/company', (_req, res) => {
  res.json(companyData);
});

// Business fields
app.get('/api/fields', (_req, res) => {
  res.json(companyData.fields);
});

// Products with optional category & search filter
app.get('/api/products', (req, res) => {
  const { category, q } = req.query;
  let items = companyData.products;

  if (category && category !== 'all') {
    items = items.filter((p) => p.category === category);
  }

  if (q && typeof q === 'string' && q.trim()) {
    const keyword = q.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword) ||
        p.categoryLabel.toLowerCase().includes(keyword)
    );
  }

  res.json(items);
});

// Product detail by slug
app.get('/api/products/:slug', (req, res) => {
  const product = companyData.products.find((p) => p.slug === req.params.slug);
  if (!product) {
    return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
  }
  return res.json(product);
});

// List inquiries
app.get('/api/inquiries', (_req, res) => {
  res.json(readInquiries());
});

// Submit consultation / quote inquiry
app.post('/api/inquiries', (req, res) => {
  const { fullName, phone, email, organization, product, message } = req.body || {};

  if (!fullName || !fullName.trim()) {
    return res.status(400).json({ error: 'Vui lòng nhập họ và tên.' });
  }
  if (!phone || !phone.trim()) {
    return res.status(400).json({ error: 'Vui lòng nhập số điện thoại liên hệ.' });
  }

  const inquiry = {
    id: `MF-${Date.now()}`,
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: (email || '').trim(),
    organization: (organization || '').trim(),
    product: (product || 'Tư vấn giải pháp tổng thể').trim(),
    message: (message || '').trim(),
    createdAt: new Date().toISOString(),
  };

  const list = readInquiries();
  list.unshift(inquiry);
  saveInquiries(list);

  return res.status(201).json({
    success: true,
    message: 'Cảm ơn quý khách! Masterfarm đã tiếp nhận thông tin và sẽ liên hệ tư vấn sớm nhất.',
    inquiry,
  });
});

// Serve built React frontend in production if available
const clientDistDir = path.resolve(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistDir)) {
  app.use(express.static(clientDistDir, { dotfiles: 'allow' }));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api/')) {
      return res.sendFile(path.join(clientDistDir, 'index.html'), { dotfiles: 'allow' });
    }
    return next();
  });
}

app.listen(PORT, () => {
  console.log(`Masterfarm server listening on http://localhost:${PORT}`);
});
