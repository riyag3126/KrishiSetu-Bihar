// KrishiSetu Bihar — Complete English & Hindi (Devanagari) Localization

window.KrishiSetu = window.KrishiSetu || {};

(function (KS) {
const TRANSLATIONS = {
  en: {
    brandName: 'KrishiSetu Bihar',
    brandTagline: 'Smart Agricultural Equipment Sharing Platform',
    demoBanner: 'Hackathon Prototype — All equipment listings, prices, requests, and AI discounts are simulated sample data.',
    nav: {
      home: 'Home',
      farmer: 'Farmer Portal',
      marketplace: 'Marketplace',
      aiCluster: 'AI Cluster & Save',
      owner: 'Owner Dashboard'
    },
    langToggle: 'हिंदी में देखें',
    resetDemo: 'Reset Demo',
    resetSuccess: 'Demo data restored to original sample state.',
    home: {
      badge: 'AgriTech Hackathon Prototype • Bihar',
      heroTitle: 'Connecting Bihar’s Small Farmers with Shared Farm Machinery',
      heroSubtitle: 'Rent tractors, seed drills, rotavators, sprayers, and harvesters nearby. Our simulated AI groups farmers from the same village on the same date to cut transport costs and unlock a 15% group discount.',
      ctaFarmer: 'Open Farmer Portal',
      ctaOwner: 'Equipment Owner Portal',
      ctaCluster: 'Try AI Cluster & Save',
      stats: [
        { value: '5+', label: 'Machinery Categories (Sample)' },
        { value: '15%', label: 'Simulated Group Discount' },
        { value: '3 Units', label: 'Acre • Bigha • Katha' },
        { value: '1 Trip', label: 'Shared Village Transport' }
      ],
      benefitsTitle: 'Why KrishiSetu Bihar?',
      benefitsSubtitle: 'Designed for small and marginal landholdings across Bihar villages',
      benefits: [
        {
          title: 'Affordable Access Without Ownership',
          desc: 'Small farmers can rent high-cost machinery like zero-till seed drills and combine harvesters only when needed.'
        },
        {
          title: 'Extra Income for Machine Owners',
          desc: 'Local tractor and implement owners keep their machinery utilized across nearby farms instead of sitting idle.'
        },
        {
          title: 'Lower Transport & Fuel Waste',
          desc: 'Grouping nearby farms on the same date means one trip to the village instead of multiple costly dispatches.'
        },
        {
          title: 'Bilingual & Local Measurement Ready',
          desc: 'Switch effortlessly between English and Hindi, and enter land size in Acres, Bigha, or Katha.'
        }
      ],
      howTitle: 'How It Works',
      howSubtitle: 'Four simple steps from equipment request to shared field delivery',
      steps: [
        { num: '01', title: 'Submit Request', desc: 'Farmer selects village, crop, land size (Acre/Bigha/Katha), machinery, and date.' },
        { num: '02', title: 'AI Clusters Matches', desc: 'Our simulated AI detects farmers in the same village needing the same machine on the same date.' },
        { num: '03', title: '15% Group Savings', desc: 'Clustered farmers share mobilization costs and get a simulated 15% discount on base rental.' },
        { num: '04', title: 'Owner Dispatches Once', desc: 'Equipment owner reviews incoming requests & suggested clusters in one dashboard.' }
      ],
      aiSpotlightBadge: 'Featured Innovation',
      aiSpotlightTitle: 'AI Cluster & Save: 3 Farmers, 1 Machine, 15% Off',
      aiSpotlightDesc: 'Example from Bihta: Ramesh (1 acre), Sita (0.5 acre), and Mohan (1.5 acres) all need a Seed Drill for Wheat on 10 December. Instead of 3 separate trips, AI clusters them into 3 combined acres — cutting a ₹2,000 sample rental to ₹1,700.',
      aiSpotlightBtn: 'Launch AI Grouping Demo'
    },
    farmer: {
      title: 'Farmer Portal',
      subtitle: 'Request agricultural machinery in Acres, Bigha, or Katha and track your booking status.',
      formTitle: 'New Equipment Rental Request',
      farmerName: 'Farmer Name',
      farmerNamePh: 'e.g. Ramesh Kumar',
      village: 'Village',
      customVillagePh: 'Enter village name',
      crop: 'Crop',
      landArea: 'Land Area',
      landUnit: 'Unit',
      convertedHint: 'Equivalent area',
      requiredEquipment: 'Required Equipment',
      rentalDate: 'Rental Date',
      submitBtn: 'Submit Rental Request',
      submittedToast: 'Rental request submitted! Check your booking status below or run AI Cluster & Save.',
      quickAvailTitle: 'Available Equipment Near You (Sample)',
      quickAvailSub: 'Click any machine below to auto-fill the request form.',
      selectMachineBtn: 'Select',
      requestsTitle: 'Submitted Farmer Requests & Booking Status',
      requestsSub: 'Includes pre-loaded Bihar sample requests and any new requests you submit.',
      filterAll: 'All Requests',
      filterMine: 'My New Requests',
      cols: {
        id: 'Req ID',
        farmer: 'Farmer',
        village: 'Village',
        crop: 'Crop',
        land: 'Land Area',
        equipment: 'Equipment',
        date: 'Date',
        status: 'Status'
      },
      goToCluster: 'Run AI Grouping on Requests'
    },
    marketplace: {
      title: 'Equipment Marketplace',
      subtitle: 'Browse sample tractors, seed drills, rotavators, sprayers, and harvesters across Bihar villages.',
      searchPh: 'Search by equipment name, village, or owner...',
      allTypes: 'All Equipment',
      onlyAvailable: 'Available Only',
      ownerLabel: 'Owner',
      villageLabel: 'Village',
      perDay: '/ day (sample)',
      requestBtn: 'Request Equipment',
      noResults: 'No equipment matched your search or filter. Try clearing filters.'
    },
    ai: {
      title: 'AI Cluster & Save',
      subtitle: 'Simulated AI-powered farmer grouping that matches village, equipment type, and date to reduce transport cost.',
      disclaimerTitle: 'Simulated AI Recommendation Notice',
      disclaimerBody: 'This is a simulated AI recommendation using rule-based matching on sample data. Actual road distance, field boundaries, operator scheduling, and real-time equipment availability are not verified.',
      runBtn: 'Run AI Grouping Analysis',
      runningBtn: 'Analyzing Village Requests...',
      analyzedToast: 'AI Clustering complete! Found compatible farmer groups and calculated 15% simulated savings.',
      totalRequests: 'Total Requests Analyzed',
      clustersFound: 'Compatible Clusters Found',
      groupedFarmers: 'Farmers Grouped',
      sampleSavings: 'Simulated Group Savings',
      compatibleTitle: 'Compatible Farmer Clusters (15% Simulated Group Discount)',
      groupId: 'Group ID',
      farmersLabel: 'Farmers in Group',
      villageLabel: 'Village',
      equipmentLabel: 'Equipment',
      dateLabel: 'Date',
      combinedArea: 'Combined Land Area',
      pricingBreakdown: 'Sample Rental Price Breakdown',
      originalPrice: 'Original Sample Price',
      discountLabel: 'Group Discount (15%)',
      discountedPrice: 'Discounted Group Price',
      perAcreEst: 'Effective Rate / Acre',
      transportTitle: 'How Equipment Sharing Reduces Transportation Costs',
      transportPoints: [
        {
          title: 'Single Village Mobilization',
          desc: 'Instead of paying fuel and driver charges for 3 separate trips to Bihta, the tractor/seed drill travels once.'
        },
        {
          title: 'Adjacent Plot Sequencing',
          desc: 'Same-village farmers can schedule back-to-back hours on the same day, eliminating deadhead travel between distant blocks.'
        },
        {
          title: 'Higher Tractor Utilization',
          desc: 'Combining 1 + 0.5 + 1.5 acres into a 3-acre block makes small-plot bookings viable for equipment owners.'
        }
      ],
      standaloneTitle: 'Unclustered Requests (Waiting for Village + Equipment + Date Match)',
      standaloneSub: 'These requests did not match another farmer on all three criteria yet. Try adding a matching request in the Farmer Portal!',
      noClusters: 'No compatible groups found yet. Submit two requests with the same village, equipment, and date.'
    },
    owner: {
      title: 'Equipment Owner Dashboard',
      subtitle: 'Manage your machinery inventory, toggle availability, review incoming requests, and inspect AI-suggested clusters.',
      addTitle: 'Add New Equipment Listing',
      eqName: 'Equipment Name',
      eqNamePh: 'e.g. Sonalika DI 35 Tractor',
      eqType: 'Equipment Type',
      village: 'Village',
      price: 'Rental Price (₹ / day)',
      availability: 'Availability',
      addBtn: 'Add Equipment',
      addedToast: 'New equipment added and synced to the Marketplace!',
      listingsTitle: 'Your Equipment Listings (Sample + Added)',
      listingsSub: 'Change availability below — Marketplace updates automatically.',
      incomingTitle: 'Incoming Sample Rental Requests',
      clustersTitle: 'Suggested Farmer Clusters for Dispatch',
      clustersSub: 'High-efficiency grouped bookings recommended by AI Cluster & Save.',
      acceptBtn: 'Confirm',
      declineBtn: 'Hold',
      combinedLabel: 'Combined Area',
      groupPayLabel: 'Est. Group Payout (after 15% off)'
    },
    units: {
      acre: 'Acres',
      bigha: 'Bigha',
      katha: 'Katha'
    },
    statuses: {
      Available: 'Available',
      Limited: 'Limited',
      Booked: 'Booked',
      Unavailable: 'Unavailable',
      Grouped: 'AI Grouped',
      Pending: 'Pending',
      Confirmed: 'Confirmed',
      'On Hold': 'On Hold'
    },
    equipTypes: {
      Tractor: 'Tractor',
      'Seed Drill': 'Seed Drill',
      Rotavator: 'Rotavator',
      Sprayer: 'Sprayer',
      Harvester: 'Harvester'
    },
    crops: {
      Wheat: 'Wheat',
      Paddy: 'Paddy',
      Maize: 'Maize',
      'Lentil (Masoor)': 'Lentil (Masoor)',
      Mustard: 'Mustard',
      Potato: 'Potato',
      Sugarcane: 'Sugarcane'
    },
    footer: {
      note: 'KrishiSetu Bihar • Built for Agricultural Technology Hackathon Demonstration. Sample figures & discounts are illustrative only.'
    }
  },
  hi: {
    brandName: 'कृषिसेतु बिहार',
    brandTagline: 'स्मार्ट कृषि यंत्र साझाकरण मंच',
    demoBanner: 'हैकथॉन प्रोटोटाइप — सभी यंत्र सूची, किराया मूल्य, अनुरोध और AI छूट केवल प्रदर्शन हेतु नमूना डेटा हैं।',
    nav: {
      home: 'होम',
      farmer: 'किसान पोर्टल',
      marketplace: 'यंत्र बाज़ार',
      aiCluster: 'AI क्लस्टर और बचत',
      owner: 'मालिक डैशबोर्ड'
    },
    langToggle: 'Switch to English',
    resetDemo: 'डेमो रीसेट करें',
    resetSuccess: 'डेमो डेटा प्रारंभिक नमूना स्थिति में बहाल हो गया।',
    home: {
      badge: 'एग्रीटेक हैकथॉन प्रोटोटाइप • बिहार',
      heroTitle: 'बिहार के छोटे किसानों को साझा कृषि यंत्रों से जोड़ता स्मार्ट मंच',
      heroSubtitle: 'अपने गाँव के पास ट्रैक्टर, सीड ड्रिल, रोटावेटर, स्प्रेयर और हार्वेस्टर किराए पर लें। हमारा सिमुलेटेड AI एक ही गाँव और एक ही तारीख के किसानों का समूह बनाकर परिवहन खर्च कम करता है और 15% की समूह छूट दिलाता है।',
      ctaFarmer: 'किसान पोर्टल खोलें',
      ctaOwner: 'यंत्र मालिक पोर्टल',
      ctaCluster: 'AI क्लस्टर और बचत देखें',
      stats: [
        { value: '5+', label: 'यंत्र श्रेणियाँ (नमूना)' },
        { value: '15%', label: 'सिमुलेटेड समूह छूट' },
        { value: '3 इकाइयाँ', label: 'एकड़ • बीघा • कट्ठा' },
        { value: '1 यात्रा', label: 'साझा गाँव परिवहन' }
      ],
      benefitsTitle: 'कृषिसेतु बिहार क्यों चुनें?',
      benefitsSubtitle: 'बिहार के छोटे और सीमांत किसानों की खेती को आसान और किफायती बनाने के लिए डिज़ाइन किया गया',
      benefits: [
        {
          title: 'बिना खरीदे किफायती यंत्र किराया',
          desc: 'छोटे किसान जीरो-टिल सीड ड्रिल और कंबाइन हार्वेस्टर जैसे महंगे यंत्र केवल ज़रूरत के समय किराए पर ले सकते हैं।'
        },
        {
          title: 'यंत्र मालिकों के लिए अतिरिक्त आय',
          desc: 'स्थानीय ट्रैक्टर और कृषि यंत्र मालिक खाली समय में आसपास के खेतों में बुकिंग पाकर अतिरिक्त कमाई कर सकते हैं।'
        },
        {
          title: 'कम परिवहन और ईंधन खर्च',
          desc: 'एक ही तारीख में एक गाँव के किसानों का समूह बनने से बार-बार आने-जाने का खर्च बचता है।'
        },
        {
          title: 'हिंदी भाषा और स्थानीय भूमि माप',
          desc: 'अंग्रेज़ी और हिंदी के बीच आसानी से बदलें, और खेत का रकबा एकड़, बीघा या कट्ठा में दर्ज करें।'
        }
      ],
      howTitle: 'यह कैसे काम करता है',
      howSubtitle: 'यंत्र अनुरोध से लेकर साझा खेत डिलीवरी तक चार आसान चरण',
      steps: [
        { num: '01', title: 'अनुरोध दर्ज करें', desc: 'किसान गाँव, फसल, भूमि क्षेत्र (एकड़/बीघा/कट्ठा), यंत्र और तारीख चुनते हैं।' },
        { num: '02', title: 'AI समूह पहचान', desc: 'सिमुलेटेड AI एक ही गाँव, एक ही यंत्र और एक ही तारीख वाले किसानों को जोड़ता है।' },
        { num: '03', title: '15% समूह बचत', desc: 'समूह के किसान परिवहन खर्च साझा करते हैं और नमूना किराए पर 15% छूट पाते हैं।' },
        { num: '04', title: 'मालिक द्वारा एक ट्रिप', desc: 'यंत्र मालिक डैशबोर्ड पर अनुरोध और सुझाए गए किसान क्लस्टर एक साथ देखते हैं।' }
      ],
      aiSpotlightBadge: 'मुख्य नवाचार',
      aiSpotlightTitle: 'AI क्लस्टर और बचत: 3 किसान, 1 यंत्र, 15% की बचत',
      aiSpotlightDesc: 'बिहटा का उदाहरण: रमेश (1 एकड़), सीता (0.5 एकड़) और मोहन (1.5 एकड़) सभी को 10 दिसंबर को गेहूं के लिए सीड ड्रिल चाहिए। 3 अलग ट्रिप के बजाय AI उन्हें 3 संयुक्त एकड़ में जोड़ता है — ₹2,000 का नमूना किराया घटकर ₹1,700 हो जाता है।',
      aiSpotlightBtn: 'AI ग्रुपिंग डेमो चलाएं'
    },
    farmer: {
      title: 'किसान पोर्टल',
      subtitle: 'एकड़, बीघा या कट्ठा में कृषि यंत्र का अनुरोध दर्ज करें और बुकिंग स्थिति देखें।',
      formTitle: 'नया यंत्र किराया अनुरोध',
      farmerName: 'किसान का नाम',
      farmerNamePh: 'जैसे: रमेश कुमार',
      village: 'गाँव',
      customVillagePh: 'गाँव का नाम लिखें',
      crop: 'फसल',
      landArea: 'भूमि क्षेत्रफल',
      landUnit: 'इकाई',
      convertedHint: 'अनुमानित एकड़ में',
      requiredEquipment: 'आवश्यक यंत्र',
      rentalDate: 'किराए की तारीख',
      submitBtn: 'अनुरोध सबमिट करें',
      submittedToast: 'किराया अनुरोध दर्ज हो गया! नीचे स्थिति देखें या AI क्लस्टर विश्लेषण चलाएं।',
      quickAvailTitle: 'आसपास उपलब्ध यंत्र (नमूना)',
      quickAvailSub: 'फॉर्म में स्वतः भरने के लिए किसी भी यंत्र पर क्लिक करें।',
      selectMachineBtn: 'चुनें',
      requestsTitle: 'दर्ज किसान अनुरोध एवं बुकिंग स्थिति',
      requestsSub: 'इसमें बिहार के नमूना अनुरोध और आपके द्वारा जोड़े गए नए अनुरोध शामिल हैं।',
      filterAll: 'सभी अनुरोध',
      filterMine: 'मेरे नए अनुरोध',
      cols: {
        id: 'अनुरोध ID',
        farmer: 'किसान',
        village: 'गाँव',
        crop: 'फसल',
        land: 'भूमि क्षेत्र',
        equipment: 'यंत्र',
        date: 'तारीख',
        status: 'स्थिति'
      },
      goToCluster: 'अनुरोधों पर AI ग्रुपिंग चलाएं'
    },
    marketplace: {
      title: 'कृषि यंत्र बाज़ार',
      subtitle: 'बिहार के विभिन्न गाँवों में ट्रैक्टर, सीड ड्रिल, रोटावेटर, स्प्रेयर और हार्वेस्टर देखें।',
      searchPh: 'यंत्र का नाम, गाँव या मालिक खोजें...',
      allTypes: 'सभी यंत्र',
      onlyAvailable: 'केवल उपलब्ध',
      ownerLabel: 'मालिक',
      villageLabel: 'गाँव',
      perDay: '/ दिन (नमूना)',
      requestBtn: 'यंत्र का अनुरोध करें',
      noResults: 'आपकी खोज से कोई यंत्र नहीं मिला। फ़िल्टर हटाकर पुनः प्रयास करें।'
    },
    ai: {
      title: 'AI क्लस्टर और बचत',
      subtitle: 'सिमुलेटेड AI आधारित किसान समूहन जो परिवहन लागत घटाने के लिए गाँव, यंत्र और तारीख का मिलान करता है।',
      disclaimerTitle: 'सिमुलेटेड AI सुझाव सूचना',
      disclaimerBody: 'यह नमूना डेटा पर आधारित एक सिमुलेटेड (काल्पनिक) AI सिफारिश है। वास्तविक सड़क दूरी, खेत की सीमाएँ और वास्तविक समय की उपलब्धता सत्यापित नहीं हैं।',
      runBtn: 'AI ग्रुपिंग विश्लेषण चलाएं',
      runningBtn: 'गाँव के अनुरोधों का विश्लेषण हो रहा है...',
      analyzedToast: 'AI क्लस्टरिंग पूर्ण! संगत किसान समूह मिले और 15% सिमुलेटेड बचत की गणना हुई।',
      totalRequests: 'विश्लेषित कुल अनुरोध',
      clustersFound: 'संगत समूह मिले',
      groupedFarmers: 'समूह में शामिल किसान',
      sampleSavings: 'सिमुलेटेड समूह बचत',
      compatibleTitle: 'संगत किसान क्लस्टर (15% सिमुलेटेड समूह छूट)',
      groupId: 'समूह ID',
      farmersLabel: 'समूह के किसान',
      villageLabel: 'गाँव',
      equipmentLabel: 'यंत्र',
      dateLabel: 'तारीख',
      combinedArea: 'संयुक्त भूमि क्षेत्रफल',
      pricingBreakdown: 'नमूना किराया मूल्य विवरण',
      originalPrice: 'मूल नमूना किराया',
      discountLabel: 'समूह छूट (15%)',
      discountedPrice: 'छूट के बाद समूह मूल्य',
      perAcreEst: 'प्रभावी दर / एकड़',
      transportTitle: 'यंत्र साझा करने से परिवहन खर्च कैसे कम होता है',
      transportPoints: [
        {
          title: 'गाँव में केवल एक बार आवाजाही',
          desc: 'बिहटा के लिए 3 अलग-अलग ईंधन और ड्राइवर खर्च के बजाय ट्रैक्टर/सीड ड्रिल केवल एक बार जाता है।'
        },
        {
          title: 'पास-पास के खेतों का क्रमबद्ध उपयोग',
          desc: 'एक ही गाँव के किसान उसी दिन लगातार समय तय कर सकते हैं, जिससे अनावश्यक दूरी नहीं चलनी पड़ती।'
        },
        {
          title: 'यंत्र की बेहतर उपयोगिता',
          desc: '1 + 0.5 + 1.5 एकड़ को मिलाकर 3 एकड़ का ब्लॉक बनने से छोटे खेतों की बुकिंग भी मालिकों के लिए लाभकारी बनती है।'
        }
      ],
      standaloneTitle: 'असमूहीकृत अनुरोध (समान गाँव + यंत्र + तारीख की प्रतीक्षा में)',
      standaloneSub: 'इन अनुरोधों के लिए अभी तीनों मानदंडों से मेल खाने वाला दूसरा अनुरोध नहीं है। किसान पोर्टल से एक मेल खाता अनुरोध जोड़कर देखें!',
      noClusters: 'अभी कोई संगत समूह नहीं मिला। समान गाँव, यंत्र और तारीख वाले दो अनुरोध जोड़ें।'
    },
    owner: {
      title: 'यंत्र मालिक डैशबोर्ड',
      subtitle: 'अपने यंत्रों की सूची प्रबंधित करें, उपलब्धता बदलें, आने वाले अनुरोध देखें और AI द्वारा सुझाए गए किसान क्लस्टर देखें।',
      addTitle: 'नया कृषि यंत्र जोड़ें',
      eqName: 'यंत्र का नाम',
      eqNamePh: 'जैसे: सोनालिका डीआई 35 ट्रैक्टर',
      eqType: 'यंत्र का प्रकार',
      village: 'गाँव',
      price: 'किराया मूल्य (₹ / दिन)',
      availability: 'उपलब्धता',
      addBtn: 'यंत्र जोड़ें',
      addedToast: 'नया यंत्र जुड़ गया और बाज़ार में अपडेट हो गया!',
      listingsTitle: 'आपके सूचीबद्ध यंत्र (नमूना + नए)',
      listingsSub: 'नीचे उपलब्धता बदलें — यंत्र बाज़ार में तुरंत अपडेट दिखेगा।',
      incomingTitle: 'आने वाले नमूना किराया अनुरोध',
      clustersTitle: 'डिस्पैच के लिए सुझाए गए किसान क्लस्टर',
      clustersSub: 'AI क्लस्टर और बचत द्वारा अनुशंसित उच्च-दक्षता समूह बुकिंग।',
      acceptBtn: 'पुष्टि करें',
      declineBtn: 'रोकें',
      combinedLabel: 'संयुक्त क्षेत्रफल',
      groupPayLabel: 'अनुमानित समूह भुगतान (15% छूट के बाद)'
    },
    units: {
      acre: 'एकड़',
      bigha: 'बीघा',
      katha: 'कट्ठा'
    },
    statuses: {
      Available: 'उपलब्ध',
      Limited: 'सीमित',
      Booked: 'बुक किया गया',
      Unavailable: 'अनुपलब्ध',
      Grouped: 'AI समूहीकृत',
      Pending: 'लंबित',
      Confirmed: 'पुष्ट',
      'On Hold': 'रोका गया'
    },
    equipTypes: {
      Tractor: 'ट्रैक्टर',
      'Seed Drill': 'सीड ड्रिल',
      Rotavator: 'रोटावेटर',
      Sprayer: 'स्प्रेयर',
      Harvester: 'हार्वेस्टर'
    },
    crops: {
      Wheat: 'गेहूं',
      Paddy: 'धान',
      Maize: 'मक्का',
      'Lentil (Masoor)': 'मसूर',
      Mustard: 'सरसों',
      Potato: 'आलू',
      Sugarcane: 'गन्ना'
    },
    footer: {
      note: 'कृषिसेतु बिहार • एग्रीटेक हैकथॉन प्रदर्शन हेतु निर्मित। सभी नमूना आँकड़े और छूट केवल उदाहरण हैं।'
    }
  }
};

function tUnit(unit, lang) {
  return (TRANSLATIONS[lang]?.units?.[unit]) || unit;
}

function tEquip(type, lang) {
  return (TRANSLATIONS[lang]?.equipTypes?.[type]) || type;
}

function tCrop(crop, lang) {
  return (TRANSLATIONS[lang]?.crops?.[crop]) || crop;
}

function tStatus(status, lang) {
  return (TRANSLATIONS[lang]?.statuses?.[status]) || status;
}

  KS.i18n = {
    TRANSLATIONS,
    tUnit,
    tEquip,
    tCrop,
    tStatus
  };
})(window.KrishiSetu);
