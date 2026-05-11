import { Customer, Order, Review, PromoCode } from '@/types';

export const promoCodes: PromoCode[] = [
  { id: 'promo-001', code: 'VELVRA10', type: 'percentage', value: 10, minOrderAmount: 3000, usageLimit: 1000, perCustomerLimit: 1, usageCount: 247, applicableTo: 'all', startDate: '2024-01-01T00:00:00Z', expiryDate: '2026-12-31T23:59:59Z', status: 'active' },
  { id: 'promo-002', code: 'EID20', type: 'percentage', value: 20, minOrderAmount: 5000, usageLimit: 500, perCustomerLimit: 1, usageCount: 189, applicableTo: 'all', startDate: '2024-03-01T00:00:00Z', expiryDate: '2026-12-31T23:59:59Z', status: 'active' },
  { id: 'promo-003', code: 'FREESHIP', type: 'free-shipping', value: 0, minOrderAmount: 0, usageLimit: 200, perCustomerLimit: 2, usageCount: 156, applicableTo: 'all', startDate: '2024-01-01T00:00:00Z', expiryDate: '2026-12-31T23:59:59Z', status: 'active' },
  { id: 'promo-004', code: 'WELCOME500', type: 'fixed', value: 500, minOrderAmount: 2000, usageLimit: 100, perCustomerLimit: 1, usageCount: 89, applicableTo: 'all', startDate: '2024-01-01T00:00:00Z', expiryDate: '2026-12-31T23:59:59Z', status: 'active' },
  { id: 'promo-005', code: 'SALE30', type: 'percentage', value: 30, minOrderAmount: 8000, usageLimit: 50, perCustomerLimit: 1, usageCount: 12, applicableTo: ['Women', 'Men'], startDate: '2024-06-01T00:00:00Z', expiryDate: '2026-12-31T23:59:59Z', status: 'active' },
];

const pakistaniNames = [
  'Ayesha Siddiqui', 'Fatima Khan', 'Zainab Ali', 'Mariam Hassan', 'Sara Ahmed',
  'Nadia Malik', 'Hina Baig', 'Rabia Qureshi', 'Amna Raza', 'Sana Sheikh',
  'Kiran Butt', 'Mehwish Hayat', 'Mahnoor Baloch', 'Iqra Aziz', 'Urwa Hocane',
  'Hassan Ali', 'Usman Mirza', 'Bilal Abbas', 'Fawad Khan', 'Hamza Ali',
  'Adnan Siddiqui', 'Ahad Raza', 'Danish Taimoor', 'Imran Abbas', 'Junaid Khan',
  'Zara Noor', 'Minal Khan', 'Saboor Ali', 'Yumna Zaidi', 'Hira Baig',
  'Saba Qamar', 'Mehreen Syed', 'Aiman Zaman', 'Neelam Muneer', 'Naimal Khawar',
  'Omar Shahzad', 'Ali Rehman', 'Sonya Hussain', 'Asim Azhar', 'Sadia Islam',
  'Faisal Qureshi', 'Agha Ali', 'Yasir Hussain', 'Raza Samo', 'Sunita Marshal',
  'Bushra Ansari', 'Sana Javed', 'Momal Sheikh', 'Maira Khan', 'Aiza Wajahat',
];

const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Hyderabad', 'Sialkot'];
const provinces = { Karachi: 'Sindh', Lahore: 'Punjab', Islamabad: 'Federal', Rawalpindi: 'Punjab', Faisalabad: 'Punjab', Multan: 'Punjab', Peshawar: 'KPK', Quetta: 'Balochistan', Hyderabad: 'Sindh', Sialkot: 'Punjab' };

export const customers: Customer[] = pakistaniNames.map((name, i) => {
  const city = cities[i % cities.length];
  const id = `VLV-CUST-${String(i + 1).padStart(5, '0')}`;
  return {
    id,
    fullName: name,
    email: `${name.split(' ')[0].toLowerCase()}.${name.split(' ')[1]?.toLowerCase() || 'user'}@gmail.com`,
    phone: `03${String(Math.floor(100000000 + Math.random() * 900000000)).slice(0,9)}`,
    password: 'hashed_password_here',
    gender: i % 3 === 2 ? 'Male' : 'Female',
    dateOfBirth: `${1985 + (i % 20)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    addresses: [{
      id: `addr-${id}-1`,
      label: 'Home',
      fullName: name,
      phone: `03${String(Math.floor(100000000 + Math.random() * 900000000)).slice(0,9)}`,
      address: `${(i + 1) * 12} ${['Garden', 'Block', 'Street', 'Avenue'][i % 4]} ${i + 1}, ${['Phase', 'Sector', 'Colony', 'Area'][i % 4]} ${String.fromCharCode(65 + (i % 10))}`,
      city,
      province: provinces[city as keyof typeof provinces],
      postalCode: String(75000 + i * 100),
      isDefault: true,
    }],
    rewardPoints: Math.floor(Math.random() * 5000),
    wishlist: [`PROD-00${(i % 9) + 1}`, `PROD-0${String((i % 20) + 1).padStart(2,'0')}`],
    savedForLater: [],
    followedBrands: [['khaadi', 'gul-ahmed', 'sana-safinaz', 'sapphire'][i % 4]],
    totalOrders: Math.floor(Math.random() * 15) + 1,
    totalSpent: Math.floor(Math.random() * 80000) + 5000,
    newsletterSubscribed: i % 3 !== 0,
    createdAt: new Date(Date.now() - (i * 5 + 30) * 24 * 60 * 60 * 1000).toISOString(),
  };
});

const productIds = Array.from({length: 120}, (_, i) => `PROD-${String(i + 1).padStart(3, '0')}`);
const productNames = [
  'Zara Embroidered Lawn Suit','Floral Chiffon Maxi Dress','Silk Kurta with Palazzo','Digital Print Shalwar Kameez','Embellished Formal Gown',
  'Amalfi Printed Lawn 3-Piece','Velvet Embroidered Abaya','Cotton Casual Top','Eid Festive Sharara Set','Linen Straight Trousers',
  'Premium Shalwar Kameez Set','Slim Fit Dress Shirt','Classic Wool Suit','Leather Tote Bag','Gold Chain Necklace',
];
const brands = ['Khaadi','Gul Ahmed','Sana Safinaz','Sapphire','Alkaram','Maria B','Limelight','Beechtree','Generation','Cross Stitch','Zara','H&M'];
const statuses: Order['status'][] = ['pending','processing','packed','shipped','out-for-delivery','delivered','delivered','delivered','cancelled','returned'];
const paymentMethods: Order['payment']['method'][] = ['cod','cod','cod','easypaisa','jazzcash','bank-transfer','card'];
const womenImg = 'https://images.unsplash.com/photo-1594938298603-c8148c4b4e36?w=200&h=200&fit=crop';

export const orders: Order[] = Array.from({length: 80}, (_, i) => {
  const status = statuses[i % statuses.length];
  const customer = customers[i % customers.length];
  const itemCount = (i % 3) + 1;
  const items = Array.from({length: itemCount}, (_, j) => {
    const price = 2000 + Math.floor(Math.random() * 15000);
    const qty = (j % 3) + 1;
    return {
      productId: productIds[(i + j) % productIds.length],
      productName: productNames[(i + j) % productNames.length],
      brand: brands[(i + j) % brands.length],
      image: womenImg,
      color: ['Midnight Black','Ivory White','Navy Blue','Soft Pink'][j % 4],
      size: ['S','M','L','XL'][j % 4],
      quantity: qty,
      unitPrice: price,
      subtotal: price * qty,
    };
  });
  const subtotal = items.reduce((s, it) => s + it.subtotal, 0);
  const shipping = subtotal >= 5000 ? 0 : 299;
  const discount = i % 7 === 0 ? Math.floor(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;
  const city = cities[i % cities.length];
  const deliveryDays = i % 3 === 0 ? 2 : 5;
  const createdDate = new Date(Date.now() - (80 - i) * 24 * 60 * 60 * 1000 * 1.1);
  const timeline: Order['timeline'] = [
    { status: 'Order Placed', timestamp: createdDate.toISOString(), note: 'Order confirmed' },
  ];
  if (['processing','packed','shipped','out-for-delivery','delivered'].includes(status)) timeline.push({ status: 'Processing', timestamp: new Date(createdDate.getTime() + 3600000).toISOString() });
  if (['packed','shipped','out-for-delivery','delivered'].includes(status)) timeline.push({ status: 'Packed', timestamp: new Date(createdDate.getTime() + 7200000).toISOString() });
  if (['shipped','out-for-delivery','delivered'].includes(status)) timeline.push({ status: 'Shipped', timestamp: new Date(createdDate.getTime() + 86400000).toISOString(), note: 'TCS Courier' });
  if (['out-for-delivery','delivered'].includes(status)) timeline.push({ status: 'Out for Delivery', timestamp: new Date(createdDate.getTime() + 172800000).toISOString() });
  if (status === 'delivered') timeline.push({ status: 'Delivered', timestamp: new Date(createdDate.getTime() + 259200000).toISOString() });
  return {
    id: `VLV-ORD-${String(i + 1).padStart(5, '0')}`,
    customerId: customer.id,
    items,
    pricing: { subtotal, discount, promoCode: discount > 0 ? 'VELVRA10' : undefined, shipping, total },
    delivery: {
      fullName: customer.fullName,
      phone: customer.phone,
      email: customer.email,
      address: customer.addresses[0]?.address || '123 Main Street',
      city,
      province: provinces[city as keyof typeof provinces],
      postalCode: String(75000 + i * 100),
      type: i % 5 === 0 ? 'express' : 'standard',
      estimatedDays: deliveryDays,
      trackingNumber: ['shipped','out-for-delivery','delivered'].includes(status) ? `TCS${String(Math.floor(Math.random()*1e10)).padStart(10,'0')}` : undefined,
      courier: ['shipped','out-for-delivery','delivered'].includes(status) ? 'TCS Courier' : undefined,
    },
    payment: { method: paymentMethods[i % paymentMethods.length], status: status === 'delivered' ? 'paid' : status === 'cancelled' ? 'refunded' : 'pending' },
    status,
    timeline,
    createdAt: createdDate.toISOString(),
    updatedAt: new Date().toISOString(),
  };
});

const reviewTexts = [
  { title: 'Absolutely stunning!', body: 'The quality exceeded my expectations. The fabric is so soft and the stitching is impeccable. Will definitely order again from Velvra!' },
  { title: 'Perfect for Eid', body: 'Wore this for Eid and received so many compliments. The embroidery detail is gorgeous and the fit was exactly as described.' },
  { title: 'Worth every rupee', body: 'I was hesitant at first given the price, but the quality is absolutely worth it. Looks even better in person than in photos.' },
  { title: 'Great quality', body: 'Fast delivery, excellent packaging, and the product quality is top notch. The color is exactly as shown on the website.' },
  { title: 'Love it!', body: 'This is my third purchase from Velvra and they never disappoint. The customer service is also excellent when I had a query.' },
  { title: 'Beautiful craftsmanship', body: 'The attention to detail in the embroidery is remarkable. This is true luxury fashion at its finest.' },
  { title: 'Slightly runs small', body: 'The product itself is beautiful, but I would suggest going one size up. Customer service was helpful in arranging an exchange.' },
  { title: 'Amazing product', body: 'Received within 3 days to Lahore. The packaging was gorgeous and the outfit is exactly what I was looking for.' },
  { title: 'Exceeded expectations', body: 'The photos don\'t do it justice! In person this is even more beautiful. The silk feels so premium.' },
  { title: 'Perfect gift', body: 'Bought this as a wedding gift and the recipient was absolutely delighted. The gift wrapping option is a lovely touch.' },
];
const fitOptions: Review['fit'][] = ['Runs Small', 'True to Size', 'True to Size', 'Runs Large', 'True to Size'];

export const reviews: Review[] = Array.from({length: 200}, (_, i) => ({
  id: `REV-${String(i + 1).padStart(5, '0')}`,
  productId: productIds[i % productIds.length],
  customerId: customers[i % customers.length].id,
  customerName: customers[i % customers.length].fullName,
  orderId: orders[i % orders.length].id,
  rating: [3, 4, 4, 4, 5, 5, 5, 5, 4, 3][i % 10],
  title: reviewTexts[i % reviewTexts.length].title,
  body: reviewTexts[i % reviewTexts.length].body,
  fit: fitOptions[i % fitOptions.length],
  helpfulCount: Math.floor(Math.random() * 50),
  status: 'published',
  createdAt: new Date(Date.now() - (200 - i) * 1.5 * 24 * 60 * 60 * 1000).toISOString(),
}));
