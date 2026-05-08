// Seed data for Fern & Field Market grocery inventory system

const CATEGORIES = [
  { id: 'produce',  label: 'Produce',       aisle: 'A1' },
  { id: 'dairy',    label: 'Dairy & Eggs',  aisle: 'B2' },
  { id: 'bakery',   label: 'Bakery',        aisle: 'A3' },
  { id: 'meat',     label: 'Meat & Seafood',aisle: 'B1' },
  { id: 'pantry',   label: 'Pantry',        aisle: 'C2' },
  { id: 'frozen',   label: 'Frozen',        aisle: 'D1' },
  { id: 'beverage', label: 'Beverages',     aisle: 'C4' },
  { id: 'snacks',   label: 'Snacks',        aisle: 'C1' },
  { id: 'household',label: 'Household',     aisle: 'D3' },
];

const SUPPLIERS = [
  { id: 'sp-01', name: 'Greenleaf Growers',    lead: '1–2 days' },
  { id: 'sp-02', name: 'Harborline Seafood',   lead: '1 day' },
  { id: 'sp-03', name: 'Meadowvale Dairy Co.', lead: '2 days' },
  { id: 'sp-04', name: 'Stoneoven Bakehouse',  lead: 'same day' },
  { id: 'sp-05', name: 'Northwind Distributors',lead: '3–4 days' },
  { id: 'sp-06', name: 'Prairie Pantry Foods', lead: '4 days' },
];

// Stock status derived from onHand vs reorderPoint/par
function stockStatus(p) {
  if (p.onHand === 0) return 'out';
  if (p.onHand <= p.reorderPoint) return 'low';
  if (p.onHand >= p.par * 1.1) return 'over';
  return 'ok';
}

const PRODUCTS = [
  { sku: '4011-ORG', name: 'Organic Bananas',        cat: 'produce',  unit: 'lb',  price: 0.79, cost: 0.42, onHand:  42, reorderPoint:  60, par: 180, supplier: 'sp-01', exp: '2026-04-29' },
  { sku: '4225-HAS', name: 'Hass Avocados',          cat: 'produce',  unit: 'ea',  price: 1.49, cost: 0.71, onHand: 118, reorderPoint:  50, par: 160, supplier: 'sp-01', exp: '2026-05-02' },
  { sku: '3283-STR', name: 'Strawberries, 1lb clam', cat: 'produce',  unit: 'pkg', price: 4.99, cost: 2.80, onHand:  14, reorderPoint:  18, par:  60, supplier: 'sp-01', exp: '2026-04-27' },
  { sku: '4069-ROM', name: 'Romaine Hearts, 3ct',    cat: 'produce',  unit: 'pkg', price: 3.79, cost: 1.95, onHand:  36, reorderPoint:  24, par:  80, supplier: 'sp-01', exp: '2026-05-01' },
  { sku: '4663-TOM', name: 'Vine Tomatoes',          cat: 'produce',  unit: 'lb',  price: 2.49, cost: 1.10, onHand:   0, reorderPoint:  20, par:  70, supplier: 'sp-01', exp: '2026-05-03' },
  { sku: '4082-LEM', name: 'Lemons',                 cat: 'produce',  unit: 'ea',  price: 0.69, cost: 0.28, onHand: 210, reorderPoint:  80, par: 200, supplier: 'sp-01', exp: '2026-05-12' },

  { sku: 'DA-2501',  name: 'Whole Milk, 1gal',       cat: 'dairy',    unit: 'ea',  price: 4.29, cost: 2.55, onHand:  22, reorderPoint:  30, par:  90, supplier: 'sp-03', exp: '2026-05-05' },
  { sku: 'DA-2518',  name: 'Unsalted Butter, 1lb',   cat: 'dairy',    unit: 'ea',  price: 6.49, cost: 3.80, onHand:  48, reorderPoint:  24, par:  72, supplier: 'sp-03', exp: '2026-06-14' },
  { sku: 'DA-2632',  name: 'Large Brown Eggs, dz',   cat: 'dairy',    unit: 'dz',  price: 5.79, cost: 3.10, onHand:   8, reorderPoint:  24, par:  80, supplier: 'sp-03', exp: '2026-05-09' },
  { sku: 'DA-2710',  name: 'Greek Yogurt, 32oz',     cat: 'dairy',    unit: 'ea',  price: 5.99, cost: 3.20, onHand:  31, reorderPoint:  20, par:  60, supplier: 'sp-03', exp: '2026-05-20' },
  { sku: 'DA-2811',  name: 'Sharp Cheddar Block',    cat: 'dairy',    unit: 'ea',  price: 7.49, cost: 4.25, onHand:  54, reorderPoint:  20, par:  60, supplier: 'sp-03', exp: '2026-07-02' },

  { sku: 'BK-0412',  name: 'Country Sourdough',      cat: 'bakery',   unit: 'ea',  price: 6.50, cost: 2.75, onHand:  12, reorderPoint:  10, par:  30, supplier: 'sp-04', exp: '2026-04-26' },
  { sku: 'BK-0418',  name: 'Seeded Rye Loaf',        cat: 'bakery',   unit: 'ea',  price: 7.25, cost: 3.10, onHand:   4, reorderPoint:   8, par:  24, supplier: 'sp-04', exp: '2026-04-27' },
  { sku: 'BK-0502',  name: 'Croissants, 4pk',        cat: 'bakery',   unit: 'pkg', price: 8.99, cost: 4.20, onHand:  18, reorderPoint:  12, par:  36, supplier: 'sp-04', exp: '2026-04-26' },

  { sku: 'MS-1021',  name: 'Atlantic Salmon Fillet', cat: 'meat',     unit: 'lb',  price:14.99, cost: 8.40, onHand:  28, reorderPoint:  18, par:  50, supplier: 'sp-02', exp: '2026-04-28' },
  { sku: 'MS-1144',  name: 'Boneless Chicken Breast',cat: 'meat',     unit: 'lb',  price: 6.99, cost: 3.85, onHand:  64, reorderPoint:  30, par: 100, supplier: 'sp-05', exp: '2026-04-30' },
  { sku: 'MS-1208',  name: 'Ground Beef, 85/15',     cat: 'meat',     unit: 'lb',  price: 8.49, cost: 4.90, onHand:  19, reorderPoint:  24, par:  70, supplier: 'sp-05', exp: '2026-04-29' },

  { sku: 'PT-3301',  name: 'Extra Virgin Olive Oil', cat: 'pantry',   unit: 'ea',  price:13.99, cost: 7.80, onHand:  47, reorderPoint:  20, par:  60, supplier: 'sp-06', exp: '2027-02-10' },
  { sku: 'PT-3405',  name: 'Bronze-cut Spaghetti',   cat: 'pantry',   unit: 'ea',  price: 3.49, cost: 1.60, onHand: 112, reorderPoint:  40, par: 120, supplier: 'sp-06', exp: '2027-08-20' },
  { sku: 'PT-3511',  name: 'Arborio Rice, 2lb',      cat: 'pantry',   unit: 'ea',  price: 7.99, cost: 4.10, onHand:  38, reorderPoint:  20, par:  50, supplier: 'sp-06', exp: '2027-06-01' },
  { sku: 'PT-3620',  name: 'Sea Salt, Fine',         cat: 'pantry',   unit: 'ea',  price: 4.49, cost: 1.90, onHand:  76, reorderPoint:  15, par:  40, supplier: 'sp-06', exp: '2028-01-01' },

  { sku: 'FZ-4102',  name: 'Frozen Blueberries 12oz',cat: 'frozen',   unit: 'pkg', price: 6.49, cost: 3.35, onHand:  29, reorderPoint:  18, par:  50, supplier: 'sp-05', exp: '2026-11-30' },
  { sku: 'FZ-4210',  name: 'Neapolitan Ice Cream',   cat: 'frozen',   unit: 'ea',  price: 7.99, cost: 4.10, onHand:  41, reorderPoint:  20, par:  60, supplier: 'sp-05', exp: '2026-10-12' },

  { sku: 'BV-5501',  name: 'Sparkling Water, 12pk',  cat: 'beverage', unit: 'pkg', price:12.99, cost: 7.20, onHand:  52, reorderPoint:  30, par:  80, supplier: 'sp-05', exp: '2027-03-04' },
  { sku: 'BV-5602',  name: 'Cold Brew, 32oz',        cat: 'beverage', unit: 'ea',  price: 8.99, cost: 4.60, onHand:  11, reorderPoint:  16, par:  40, supplier: 'sp-06', exp: '2026-06-22' },
  { sku: 'BV-5710',  name: 'Orange Juice, 52oz',     cat: 'beverage', unit: 'ea',  price: 5.99, cost: 3.00, onHand:  26, reorderPoint:  20, par:  60, supplier: 'sp-03', exp: '2026-05-18' },

  { sku: 'SN-6104',  name: 'Kettle Chips, Sea Salt', cat: 'snacks',   unit: 'ea',  price: 4.29, cost: 2.10, onHand:  88, reorderPoint:  30, par:  80, supplier: 'sp-06', exp: '2026-08-14' },
  { sku: 'SN-6220',  name: 'Dark Chocolate 70%',     cat: 'snacks',   unit: 'ea',  price: 4.99, cost: 2.25, onHand:  62, reorderPoint:  20, par:  50, supplier: 'sp-06', exp: '2026-12-01' },

  { sku: 'HH-7030',  name: 'Recycled Paper Towels',  cat: 'household',unit: 'pkg', price: 9.99, cost: 5.10, onHand:  34, reorderPoint:  18, par:  50, supplier: 'sp-06', exp: null },
  { sku: 'HH-7112',  name: 'Dish Soap, Lemon',       cat: 'household',unit: 'ea',  price: 4.49, cost: 2.00, onHand:  57, reorderPoint:  20, par:  50, supplier: 'sp-06', exp: null },
];

// Precompute trend sparkline data (14 days of on-hand values)
function seededNoise(seed, i) {
  const x = Math.sin(seed * 997 + i * 131) * 10000;
  return x - Math.floor(x);
}
PRODUCTS.forEach((p, idx) => {
  const base = p.onHand;
  const arr = [];
  let v = Math.max(0, Math.round(base * 1.35));
  for (let i = 0; i < 14; i++) {
    const drop = (seededNoise(idx + 1, i) * p.par * 0.08) - p.par * 0.01;
    v = Math.max(0, v - drop);
    if (i === 6) v += p.par * 0.3; // mid-cycle restock
    arr.push(Math.round(v));
  }
  arr.push(base);
  p.trend = arr;
});

const RECENT_ACTIVITY = [
  { t: '08:42', kind: 'receive',  text: 'Shipment PO-2046 received from Greenleaf Growers',  by: 'Marcus L.',  items: 22 },
  { t: '08:17', kind: 'adjust',   text: '3 units of Seeded Rye Loaf marked as damaged',      by: 'Priya S.',   items: 3 },
  { t: '07:55', kind: 'receive',  text: 'Shipment PO-2045 received from Stoneoven Bakehouse',by: 'Marcus L.',  items: 14 },
  { t: 'Yest.', kind: 'transfer', text: 'Transferred 6 cases of Sparkling Water to Aisle C4',by: 'Jordan K.',  items: 6 },
  { t: 'Yest.', kind: 'count',    text: 'Cycle count completed for Aisle A1 (Produce)',      by: 'Priya S.',   items: 42 },
  { t: 'Yest.', kind: 'adjust',   text: 'Waste log: 4 units Strawberries (expired)',         by: 'Jordan K.',  items: 4 },
];

const OPEN_POS = [
  { id: 'PO-2048', supplier: 'Greenleaf Growers',    items: 12, total: 842.50, eta: 'Apr 25', status: 'in-transit' },
  { id: 'PO-2047', supplier: 'Meadowvale Dairy Co.', items:  8, total: 612.00, eta: 'Apr 25', status: 'in-transit' },
  { id: 'PO-2049', supplier: 'Northwind Distributors',items: 24, total:2180.00, eta: 'Apr 27', status: 'confirmed' },
  { id: 'PO-2050', supplier: 'Prairie Pantry Foods', items: 18, total:1460.75, eta: 'Apr 28', status: 'draft' },
];

Object.assign(window, {
  CATEGORIES, SUPPLIERS, PRODUCTS, RECENT_ACTIVITY, OPEN_POS, stockStatus,
});
