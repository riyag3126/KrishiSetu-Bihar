// KrishiSetu Bihar — Sample Data, Land Unit Conversions & Simulated AI Clustering Engine
// Note: All listings, prices, requests, and discounts are simulated sample data for demonstration.

window.KrishiSetu = window.KrishiSetu || {};

(function (KS) {
const LAND_UNITS = {
  acre: { factorToAcre: 1, labelEn: 'Acre', labelHi: 'एकड़' },
  bigha: { factorToAcre: 0.625, labelEn: 'Bigha', labelHi: 'बीघा' }, // Bihar/Patna standard: 1 Bigha = 20 Katha ≈ 0.625 Acre
  katha: { factorToAcre: 0.03125, labelEn: 'Katha', labelHi: 'कट्ठा' } // 32 Katha ≈ 1 Acre
};

function toAcres(area, unit) {
  const num = parseFloat(area) || 0;
  const u = LAND_UNITS[unit] ? unit : 'acre';
  return Math.round(num * LAND_UNITS[u].factorToAcre * 100) / 100;
}

function formatDateDisplay(isoOrText, lang = 'en') {
  if (!isoOrText) return '';
  // Normalize known ISO dates like 2026-12-10 or strings like "10 December"
  const monthsEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthsHi = [
    'जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
  ];

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoOrText).trim());
  if (isoMatch) {
    const day = parseInt(isoMatch[3], 10);
    const mIdx = parseInt(isoMatch[2], 10) - 1;
    const monthName = lang === 'hi' ? monthsHi[mIdx] : monthsEn[mIdx];
    return `${day} ${monthName || ''}`.trim();
  }

  // Handle "10 December"
  const textMatch = /^(\d{1,2})\s+([A-Za-z]+)$/.exec(String(isoOrText).trim());
  if (textMatch) {
    const day = parseInt(textMatch[1], 10);
    const mIdx = monthsEn.findIndex(m => m.toLowerCase() === textMatch[2].toLowerCase());
    if (mIdx >= 0) {
      return `${day} ${lang === 'hi' ? monthsHi[mIdx] : monthsEn[mIdx]}`;
    }
  }
  return isoOrText;
}

function normalizeDateKey(isoOrText) {
  if (!isoOrText) return '';
  const trimmed = String(isoOrText).trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  const monthsEn = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];
  if (isoMatch) {
    const day = parseInt(isoMatch[3], 10);
    const mIdx = parseInt(isoMatch[2], 10) - 1;
    return `${day} ${monthsEn[mIdx] || ''}`.trim();
  }
  return trimmed.toLowerCase().replace(/\s+/g, ' ');
}

const EQUIPMENT_TYPES = [
  'Tractor',
  'Seed Drill',
  'Rotavator',
  'Sprayer',
  'Harvester'
];

const BIHAR_VILLAGES = [
  'Bihta',
  'Danapur',
  'Phulwari Sharif',
  'Maner',
  'Masaurhi',
  'Bakhtiyarpur',
  'Naubatpur',
  'Fatuha'
];

const BIHAR_CROPS = [
  'Wheat',
  'Paddy',
  'Maize',
  'Lentil (Masoor)',
  'Mustard',
  'Potato',
  'Sugarcane'
];

const DEFAULT_EQUIPMENT = [
  {
    id: 'EQ-101',
    name: 'Mahindra 575 DI Tractor (45 HP)',
    nameHi: 'महिंद्रा 575 डीआई ट्रैक्टर (45 एचपी)',
    type: 'Tractor',
    village: 'Danapur',
    owner: 'Rajeshwar Singh',
    price: 2400,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: '45 HP • Multi-purpose haulage & tillage'
  },
  {
    id: 'EQ-102',
    name: 'Zero-Till Wheat Seed Drill (9-Row)',
    nameHi: 'जीरो-टिल गेहूं सीड ड्रिल (9-पंक्ति)',
    type: 'Seed Drill',
    village: 'Bihta',
    owner: 'Mahendra Yadav',
    price: 2000,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: '9-Row • Precision fertilizer + seed sowing'
  },
  {
    id: 'EQ-103',
    name: 'Shaktiman 6ft Heavy Rotavator',
    nameHi: 'शक्तिमान 6 फीट हैवी रोटावेटर',
    type: 'Rotavator',
    village: 'Phulwari Sharif',
    owner: 'Suresh Prasad',
    price: 1800,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: '6 Feet • Fine seedbed preparation'
  },
  {
    id: 'EQ-104',
    name: 'Tractor-Mounted Boom Sprayer (400L)',
    nameHi: 'ट्रैक्टर-माउंटेड बूम स्प्रेयर (400L)',
    type: 'Sprayer',
    village: 'Bihta',
    owner: 'Vinod Kumar',
    price: 1200,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: '400L Tank • 12-Nozzle uniform spray'
  },
  {
    id: 'EQ-105',
    name: 'Mini Combine Harvester (Paddy & Wheat)',
    nameHi: 'मिनी कंबाइन हार्वेस्टर (धान एवं गेहूं)',
    type: 'Harvester',
    village: 'Masaurhi',
    owner: 'Alok Kumar',
    price: 3500,
    priceUnit: 'day',
    availability: 'Limited',
    hpOrSpec: '7-Foot Cutter • Fast grain threshing'
  },
  {
    id: 'EQ-106',
    name: 'Swaraj 744 FE Tractor (48 HP)',
    nameHi: 'स्वराज 744 एफई ट्रैक्टर (48 एचपी)',
    type: 'Tractor',
    village: 'Bihta',
    owner: 'Dinesh Sharma',
    price: 2300,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: '48 HP • Heavy duty field cultivation'
  },
  {
    id: 'EQ-107',
    name: 'Multi-Crop Seed Cum Fertilizer Drill',
    nameHi: 'मल्टी-क्रॉप सीड कम फर्टिलाइजर ड्रिल',
    type: 'Seed Drill',
    village: 'Maner',
    owner: 'Prakash Verma',
    price: 1900,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: '11-Row • Suitable for Wheat & Lentils'
  },
  {
    id: 'EQ-108',
    name: 'Battery Knapsack & Power Sprayer Kit',
    nameHi: 'बैटरी नैपसैक एवं पावर स्प्रेयर किट',
    type: 'Sprayer',
    village: 'Danapur',
    owner: 'Kamlesh Rai',
    price: 800,
    priceUnit: 'day',
    availability: 'Available',
    hpOrSpec: 'Dual 20L + Power Pump • Ideal for small plots'
  },
  {
    id: 'EQ-109',
    name: 'FieldKing 5ft Compact Rotavator',
    nameHi: 'फील्डकिंग 5 फीट कॉम्पैक्ट रोटावेटर',
    type: 'Rotavator',
    village: 'Naubatpur',
    owner: 'Brajesh Tiwari',
    price: 1650,
    priceUnit: 'day',
    availability: 'Booked',
    hpOrSpec: '5 Feet • Ideal for 35-45 HP tractors'
  }
];

// Exact 5 sample requests required by the specification
const DEFAULT_REQUESTS = [
  {
    id: 'REQ-1001',
    farmerName: 'Ramesh',
    village: 'Bihta',
    crop: 'Wheat',
    landArea: 1,
    landUnit: 'acre',
    acres: 1,
    equipmentType: 'Seed Drill',
    rentalDate: '2026-12-10',
    status: 'Grouped',
    isSample: true
  },
  {
    id: 'REQ-1002',
    farmerName: 'Sita',
    village: 'Bihta',
    crop: 'Wheat',
    landArea: 0.5,
    landUnit: 'acre',
    acres: 0.5,
    equipmentType: 'Seed Drill',
    rentalDate: '2026-12-10',
    status: 'Grouped',
    isSample: true
  },
  {
    id: 'REQ-1003',
    farmerName: 'Mohan',
    village: 'Bihta',
    crop: 'Wheat',
    landArea: 1.5,
    landUnit: 'acre',
    acres: 1.5,
    equipmentType: 'Seed Drill',
    rentalDate: '2026-12-10',
    status: 'Grouped',
    isSample: true
  },
  {
    id: 'REQ-1004',
    farmerName: 'Anita',
    village: 'Danapur',
    crop: 'Paddy',
    landArea: 1,
    landUnit: 'acre',
    acres: 1,
    equipmentType: 'Tractor',
    rentalDate: '2026-12-10',
    status: 'Pending',
    isSample: true
  },
  {
    id: 'REQ-1005',
    farmerName: 'Ravi',
    village: 'Bihta',
    crop: 'Wheat',
    landArea: 1,
    landUnit: 'acre',
    acres: 1,
    equipmentType: 'Sprayer',
    rentalDate: '2026-12-11',
    status: 'Pending',
    isSample: true
  }
];

const DEFAULT_BASE_PRICE_BY_TYPE = {
  'Seed Drill': 2000,
  'Tractor': 2400,
  'Rotavator': 1800,
  'Sprayer': 1200,
  'Harvester': 3500
};

/**
 * Simulated AI Clustering Engine
 * Groups requests when village, equipmentType, and rentalDate match.
 * Calculates 15% hypothetical group discount on sample rental price.
 */
function runAIClustering(requests, equipmentList = DEFAULT_EQUIPMENT) {
  const buckets = new Map();

  requests.forEach(req => {
    const villageKey = String(req.village || '').trim().toLowerCase();
    const equipKey = String(req.equipmentType || '').trim().toLowerCase();
    const dateKey = normalizeDateKey(req.rentalDate);
    if (!villageKey || !equipKey || !dateKey) return;

    const compositeKey = `${villageKey}||${equipKey}||${dateKey}`;
    if (!buckets.has(compositeKey)) {
      buckets.set(compositeKey, []);
    }
    buckets.get(compositeKey).push(req);
  });

  const clusters = [];
  const standalone = [];
  let clusterIndex = 1;

  buckets.forEach((groupReqs) => {
    if (groupReqs.length >= 2) {
      const sample = groupReqs[0];
      const combinedAcres = Math.round(
        groupReqs.reduce((sum, r) => sum + (Number(r.acres) || toAcres(r.landArea, r.landUnit)), 0) * 100
      ) / 100;

      // Find matching equipment price in the same village & type, or fallback to default type price
      const matchedEq = equipmentList.find(
        eq => eq.type.toLowerCase() === sample.equipmentType.toLowerCase() &&
              eq.village.toLowerCase() === sample.village.toLowerCase()
      ) || equipmentList.find(
        eq => eq.type.toLowerCase() === sample.equipmentType.toLowerCase()
      );

      const originalPrice = matchedEq ? matchedEq.price : (DEFAULT_BASE_PRICE_BY_TYPE[sample.equipmentType] || 2000);
      const discountRate = 0.15;
      const discountAmount = Math.round(originalPrice * discountRate);
      const discountedPrice = originalPrice - discountAmount;

      const villageCode = sample.village.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'BHR';
      const groupId = `CLU-${villageCode}-${String(clusterIndex).padStart(3, '0')}`;
      clusterIndex += 1;

      clusters.push({
        groupId,
        village: sample.village,
        equipmentType: sample.equipmentType,
        rentalDate: sample.rentalDate,
        farmers: groupReqs.map(r => r.farmerName),
        requests: groupReqs,
        combinedAcres,
        originalPrice,
        discountRate: 15,
        discountAmount,
        discountedPrice,
        matchedEquipmentName: matchedEq ? matchedEq.name : sample.equipmentType,
        perAcreDiscounted: combinedAcres > 0 ? Math.round(discountedPrice / combinedAcres) : discountedPrice
      });
    } else {
      standalone.push(groupReqs[0]);
    }
  });

  return { clusters, standalone };
}

  KS.data = {
    LAND_UNITS,
    toAcres,
    formatDateDisplay,
    normalizeDateKey,
    EQUIPMENT_TYPES,
    BIHAR_VILLAGES,
    BIHAR_CROPS,
    DEFAULT_EQUIPMENT,
    DEFAULT_REQUESTS,
    DEFAULT_BASE_PRICE_BY_TYPE,
    runAIClustering
  };
})(window.KrishiSetu);
