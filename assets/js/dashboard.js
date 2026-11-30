(() => {
  'use strict';

  const app = document.querySelector('[data-admin-dashboard]');
  const clientApp = document.querySelector('[data-client-dashboard]');
  if (!app && !clientApp) return;

  const root = document.documentElement;
  const workspace = app?.querySelector('[data-admin-workspace]');
  const dialog = app?.querySelector('[data-admin-dialog]');
  const dialogBody = dialog?.querySelector('[data-admin-dialog-body]');
  const drawer = app?.querySelector('[data-admin-drawer]');
  const searchDialog = app?.querySelector('[data-admin-search-dialog]');
  const storageKey = 'evera-admin-demo-v1';
  const clientKey = 'evera-client-demo-v1';
  const clientScope = { client:'CL-001', wedding:'W-001' };
  const desktop = matchMedia('(min-width: 1024px)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 });

  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/><circle cx="9" cy="7" r="4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    vendors: '<path d="M2 14h2m16 0h2M7 11l4 4a2 2 0 0 0 3 0l3-3M6 7l3-2 3 1 3-1 3 2 3 7-3 4-2 1-4 1-5-2-4-4Z"/>',
    services: '<path d="M10 9h4m-4 4h4m-8-8h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 0V3h6v2"/>',
    box: '<path d="m12 2 9 5-9 5-9-5 9-5Zm9 5v10l-9 5-9-5V7m9 5v10m4.5-12.5-9-5"/>',
    flower: '<path d="M9 8a3 3 0 1 1 6 0v1l.7-.7a3 3 0 1 1 4.2 4.2l-1 .7a3 3 0 1 1-2.2 5.6l-1.7-1.1v1a3 3 0 0 1-6 0v-1l-1.7 1.1a3 3 0 1 1-2.2-5.6l-1-.7a3 3 0 0 1 4.2-4.2L9 9Z"/><circle cx="12" cy="13" r="2"/>',
    receipt: '<path d="M4 3v18l2-1.5L8 21l2-1.5 2 1.5 2-1.5 2 1.5 2-1.5 2 1.5V3l-2 1.5L16 3l-2 1.5L12 3l-2 1.5L8 3 6 4.5 4 3Zm4 6h8m-8 4h8m-8 4h4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Zm2.5 5h6m-6 4h6"/>',
    message: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-3.5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8m-8 4h4"/>',
    report: '<path d="M3 3v18h18M8 16v-3m4 3V8m4 8v-5m4 5V6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.1 1.8v.1a2 2 0 1 1-4 0v-.1A2 2 0 0 0 8 17.4a2 2 0 0 0-2.2.4l-.1.1A2 2 0 1 1 2.9 15l.1-.1a2 2 0 0 0 .4-2.2 2 2 0 0 0-1.8-1H1.5a2 2 0 1 1 0-4h.1A2 2 0 0 0 3.4 6a2 2 0 0 0-.4-2.2l-.1-.1A2 2 0 1 1 5.7.9l.1.1A2 2 0 0 0 8 1.4h.1A2 2 0 0 0 9.3 0"/><path d="M13.3 4.2A2 2 0 0 0 14.5 6a2 2 0 0 0 2.2-.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a2 2 0 0 0-.4 2.2 2 2 0 0 0 1.8 1h.1a2 2 0 1 1 0 4h-.1a2 2 0 0 0-1.5-.6"/>',
    logout: '<path d="M10 17l5-5-5-5m5 5H3m9-9h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    moon: '<path d="M20.9 13.2A9 9 0 1 1 10.8 3.1a7.5 7.5 0 0 0 10.1 10.1Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    direction: '<path d="M8 3 4 7l4 4M4 7h16m-4 6 4 4-4 4m4-4H4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    prev: '<path d="m15 18-6-6 6-6"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4m-12 6v4h16v-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clip: '<path d="m21 11-8.5 8.5a5 5 0 0 1-7-7l9-9a3 3 0 0 1 4.2 4.2l-9 9a1 1 0 0 1-1.4-1.4l8-8"/>',
  };
  icons.settings = '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="7"/>';

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  function icon(name, directional = false) {
    return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${directional ? ' data-directional' : ''}>${icons[name] || icons.grid}</svg>`;
  }

  function day(date = new Date()) {
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
  }

  const fromDay = (value) => new Date(`${value}T12:00:00`);
  const shift = (value, days) => {
    const date = fromDay(value);
    date.setDate(date.getDate() + days);
    return day(date);
  };
  const clockDate = () => day();
  const id = (prefix, index) => `${prefix}-${String(index + 1).padStart(3, '0')}`;
  const round = (value) => Math.round((value + Number.EPSILON) * 100) / 100;
  const sum = (list, value) => round(list.reduce((total, item) => total + Number(value(item) || 0), 0));
  const percent = (part, total) => total ? Math.round(part / total * 1000) / 10 : 0;
  const initials = (name) => (name || 'Studio').split(/[\s&]+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');
  const planners = ['Clara Beaumont', 'Iris Bellamy', 'Maren Vale', 'Anika Sen'];
  const weddingStatuses = ['Inquiry', 'Confirmed', 'In Planning', 'Upcoming', 'Completed', 'Cancelled'];
  const bookingStatuses = ['Inquiry', 'Consultation', 'Proposal Sent', 'Confirmed', 'Completed', 'Cancelled'];
  const taskStatuses = ['To Do', 'In Progress', 'Awaiting Approval', 'Completed'];
  const eventTypes = ['Wedding Ceremony', 'Consultation', 'Venue Visit', 'Vendor Meeting', 'Payment Deadline', 'Decoration Installation', 'Rehearsal'];
  const vendorCategories = ['Florists', 'Caterers', 'Photographers', 'Decorators', 'Entertainment', 'Venue Partners'];
  const expenseCategories = ['Venue', 'Decoration', 'Catering', 'Photography', 'Entertainment', 'Logistics', 'Staffing', 'Other'];
  const sources = ['Website', 'Social Media', 'Referrals', 'Wedding Exhibitions', 'Vendor Partners', 'Other'];
  const priorities = ['Low', 'Normal', 'High'];
  const venues = ['The Linden Conservatory', 'Arden Courtyard', 'Palazzo della Sera', 'The Ivory House', 'Cypress Terrace', 'Maison du Jardin'];
  const images = {
    'journal-masthead-reception.webp': 'Candlelit conservatory reception',
    'packages-essential.webp': 'Intimate garden ceremony',
    'packages-signature.webp': 'Floral orangery reception',
    'packages-prestige.webp': 'Coastal palace wedding',
    'home-gallery-grand.webp': 'Ceremony aisle framed by stone arches',
    'home-gallery-florals.webp': 'Garden roses in a stone urn',
    'services-destination-coast.webp': 'Floral altar overlooking the coast',
    'services-catalogue-planning.webp': 'Bespoke wedding design materials',
    'services-catalogue-styling.webp': 'Artfully styled wedding table',
    'services-catalogue-venue.webp': 'Luxury wedding venue',
    'services-catalogue-destination.webp': 'Destination wedding setting',
    'services-catalogue-coordination.webp': 'Wedding day coordination detail',
    'services-catalogue-photography.webp': 'Wedding photography detail',
    'services-catalogue-catering.webp': 'Curated catering setting',
    'services-catalogue-entertainment.webp': 'Wedding entertainment detail',
    'atelier-theme-royal.webp': 'Ornate royal celebration',
    'atelier-theme-botanical.webp': 'Botanical wedding florals',
    'atelier-theme-coastal.webp': 'Coastal wedding styling',
    'atelier-theme-modern.webp': 'Modern wedding design',
    'atelier-theme-candlelit.webp': 'Candlelit wedding table',
    'atelier-theme-tradition.webp': 'Traditional wedding mandap',
    'contact-letter-portrait.webp': 'Wedding invitation and ivory roses',
  };

  const navGroups = [
    ['Workspace', [['overview', 'Overview', 'grid'], ['weddings', 'Wedding Management', 'heart'], ['clients', 'Client Management', 'users'], ['bookings', 'Bookings', 'calendar']]],
    ['Business Management', [['vendors', 'Vendor Management', 'vendors'], ['services', 'Services', 'services'], ['packages', 'Packages', 'box'], ['decor', 'Decor Management', 'flower']]],
    ['Finance & Content', [['invoices', 'Payments & Invoices', 'receipt'], ['gallery', 'Gallery Management', 'image'], ['articles', 'Blog Management', 'book']]],
    ['Communication & Insights', [['messages', 'Messages', 'message'], ['reports', 'Reports & Analytics', 'report']]],
    ['Account', [['settings', 'Settings', 'settings'], ['logout', 'Logout', 'logout']]],
  ];
  const viewLabels = Object.fromEntries(navGroups.flatMap(([, items]) => items.map(([key, label]) => [key, label])));

  function seed() {
    const today = clockDate();
    const first = ['Amelia', 'Meera', 'Isabella', 'Ananya', 'Eleanor', 'Leena', 'Sofia', 'Nandini', 'Maya', 'Audrey', 'Priya', 'Olivia', 'Isha', 'Sienna', 'Tara', 'Grace'];
    const second = ['Julian', 'Arjun', 'Theo', 'Vikram', 'Hugo', 'Dev', 'Jasper', 'Rohan', 'Miles', 'Leon', 'Nikhil', 'James', 'Kiran', 'Rowan', 'Aarav', 'Haris'];
    const families = ['Alder', 'Sen', 'Laurent', 'Rao', 'Vale', 'Mehta', 'Bennett', 'Iyer'];
    const clients = Array.from({ length: 128 }, (_, i) => ({
      id: id('CL', i), name: `${first[i % 16]} ${families[Math.floor(i / 16)]}`,
      email: `client${i + 1}@atelier.example`, phone: `+1 202 555 ${String(100 + i % 100).padStart(4, '0')}`,
      since: shift(today, -(i * 13 % 365)), status: i < 86 ? 'Active' : i % 4 ? 'Completed' : 'New',
      notes: ['An intimate evening surrounded by family.', 'A garden ceremony and a long dinner.', 'A weekend celebration with thoughtful guest hospitality.'][i % 3],
    }));
    const packages = [
      ['The Essential', 'Personal planning support for intimate celebrations.', 48000],
      ['The Signature', 'Full planning and a bespoke design concept.', 96000],
      ['The Prestige', 'Dedicated planning for immersive multi-day celebrations.', 160000],
      ['Bespoke Experience', 'A privately tailored destination or atelier experience.', 220000],
    ].map(([name, description, price], i) => ({ id: id('PK', i), name, description, price,
      included: ['Planning consultation, design direction', 'Full planning, styling, coordination', 'Design, hospitality, production', 'Custom creative direction and production'][i],
      extras: 'Cinematic photography, stationery, entertainment', status: 'Active', featured: i === 1,
      image: ['packages-essential.webp', 'packages-signature.webp', 'packages-prestige.webp', 'journal-masthead-reception.webp'][i],
    }));
    const serviceNames = ['Full Wedding Planning', 'Wedding Decoration & Styling', 'Destination Weddings', 'Venue & Vendor Curation', 'Wedding Day Coordination', 'Photography & Videography', 'Catering & Hospitality', 'Entertainment & Guest Experiences'];
    const services = serviceNames.map((name, i) => ({ id: id('SV', i), name, price: 16000 + i * 6500,
      status: 'Active', image: `services-catalogue-${['planning', 'styling', 'destination', 'venue', 'coordination', 'photography', 'catering', 'entertainment'][i]}.webp`,
      description: ['Creative direction, supplier sourcing, planning, and on-site coordination.', 'Floral installations, textiles, lighting, and an editorial approach to details.', 'Venue sourcing, travel logistics, and celebrations across multiple days.', 'Thoughtful introductions to venues and specialist suppliers.', 'A shared timeline and an on-site lead for the celebration.', 'Fine-art photography and unobtrusive documentary filmmaking.', 'Seasonal menus, table service, and guest welcome arrangements.', 'Music, conversation, and experiences throughout the celebration.'][i],
    }));
    const decor = ['Royal Affair', 'Botanical Romance', 'Coastal Escape', 'Modern Muse', 'Candlelit Celebration', 'Timeless Tradition']
      .map((name, i) => ({ id: id('DC', i), name, image: `atelier-theme-${['royal', 'botanical', 'coastal', 'modern', 'candlelit', 'tradition'][i]}.webp`,
        palette: ['Burgundy, ivory, champagne', 'Fern, cream, olive', 'Sand, pearl, slate', 'Stone, plum, ivory', 'Amber, claret, ivory', 'Jasmine, bronze, burgundy'][i],
        elements: ['Ceremony installation, table florals, warm lighting', 'Garden stems, natural linens, branches', 'Soft silk canopies, candleholders, sea-glass props', 'Architectural florals, stone tableware', 'Glass votives, tapered candles, claret accents', 'Ceremony garlands, textiles, bronze vessels'][i],
        description: `An editorial decor direction for the ${name.toLowerCase()} collection.`, price: 26000 + i * 7200, status: 'Active',
      }));
    const vendors = ['Orchid & Stem', 'Juniper Table', 'Morrow Photography', 'Studio Salt & Silk', 'The Vesper Quartet', 'Linden Estate', 'Ivy House Florals', 'Saffron & Oak Catering', 'Mira Lens Studio', 'Candle & Cloth', 'Nocturne Ensemble', 'Arden Courtyard'].map((name, i) => ({
      id: id('VN', i), name, category: vendorCategories[i % 6], email: `vendor${i + 1}@atelier.example`, phone: 'Demo studio number', price: 18000 + i * 2850,
      rating: [4.9, 4.7, 4.8, 4.6, 4.9, 4.8][i % 6], status: i % 5 ? 'Available' : 'Limited', paymentStatus: i % 3 ? 'Settled' : 'Pending',
      notes: `Sample services for ${vendorCategories[i % 6].toLowerCase()} and wedding production.`,
    }));
    const weddings = clients.map((client, i) => {
      const status = i < 24 ? 'Upcoming' : i < 48 ? 'Confirmed' : i < 76 ? 'In Planning' : i < 112 ? 'Completed' : i < 121 ? 'Inquiry' : 'Cancelled';
      const offset = i < 24 ? 2 + i : status === 'Completed' ? -(i - 75) * 5 : status === 'Cancelled' ? -(i - 120) * 9 : 31 + (i * 13 % 200);
      return { id: id('W', i), name: `${first[i % 16]} & ${second[(i + Math.floor(i / 16)) % 16]}`, client: client.id,
        date: shift(today, offset), venue: venues[i % 6], package: packages[[1, 0, 1, 2, 0, 3, 1, 2][i % 8]].id,
        planner: planners[i % 4], progress: status === 'Completed' ? 100 : status === 'Upcoming' ? 75 + i % 23 : i * 7 % 74,
        budget: 62000 + i * 2635, guests: 55 + i % 8 * 31, status, decor: decor[i % 6].id,
        vendorIds: [vendors[i % vendors.length].id, vendors[(i + 5) % vendors.length].id],
        notes: 'Review the ceremony setting and keep the dinner schedule flexible.',
      };
    });
    const bookings = weddings.map((wedding, i) => {
      const status = ({ Upcoming:'Confirmed', Confirmed:'Confirmed', 'In Planning': i % 3 ? 'Confirmed' : 'Proposal Sent',
        Completed:'Completed', Inquiry:['Inquiry','Consultation','Proposal Sent'][i % 3], Cancelled:'Cancelled' })[wedding.status];
      const latest = wedding.status === 'Completed' ? shift(wedding.date,-10) : shift(today,-4);
      const proposed = shift(today,-(i*17%352));
      const created = proposed > latest ? latest : proposed;
      const stage = bookingStatuses.indexOf(status);
      return { id: id('BK', i), name: wedding.name, wedding: wedding.id, client: wedding.client, package: wedding.package, planner: wedding.planner,
        created, date: wedding.date, status, source: sources[[0, 1, 0, 2, 1, 3, 4, 2, 0, 5][i % 10]], notes: 'Discuss the venue and guest itinerary.',
        consultation: stage >= 1 && stage <= 4 ? shift(created,1) : '',
        proposal: stage >= 2 && stage <= 4 ? shift(created,2) : '',
        confirmed: stage >= 3 && stage <= 4 ? shift(created,3) : '',
        completed: status === 'Completed' ? wedding.date : '',
      };
    });
    const calendar = Array.from({ length: 36 }, (_, i) => {
      const wedding = weddings[i];
      const type = eventTypes[i % 7];
      return { id: id('EV', i), name: type === 'Wedding Ceremony' ? wedding.name : `${type} · ${wedding.name}`,
        wedding: wedding.id, date: type === 'Wedding Ceremony' ? wedding.date : shift(today, i - 3), time: ['10:00', '11:30', '15:00', '17:00'][i % 4],
        venue: wedding.venue, type, status: i % 4 ? 'Scheduled' : 'Confirmed', notes: 'Sample studio calendar event.',
      };
    });
    const tasks = ['Finalize floral concept', 'Confirm wedding venue', 'Review guest seating arrangement', 'Approve catering menu', 'Confirm photography schedule', 'Collect second payment installment', 'Approve reception lighting', 'Finalize wedding day timeline'].map((name, i) => ({
      id: id('TK', i), name, wedding: weddings[i % 4].id, owner: planners[i % 4],
      due: shift(today, 2 + i * 3), priority: priorities[i % 3], status: taskStatuses[i % 4], notes: 'Review during the next planning check-in.',
    }));
    const invoices = Array.from({ length: 52 }, (_, i) => {
      const issued = shift(today,-(i*9%352));
      const expected = shift(today,i%6<2 ? 7+i%20 : -(i*7%80+1));
      return { id:id('INV',i),client:clients[i].id,wedding:weddings[i].id,issued,
        due:expected<issued ? issued : expected,discount:i%3 ? 2500 : 0,tax:0,
        lines:[{ name:packages.find((item)=>item.id===weddings[i].package).name,quantity:1,unit:52000+i*1740 },
          { name:'Design coordination',quantity:2,unit:4500+i*95 }],
      };
    });
    const payments = invoices.flatMap((invoice, i) => {
      const total = invoice.lines.reduce((value, line) => value + line.quantity * line.unit, 0) - invoice.discount;
      if (i % 4 >= 2) return [];
      return [{ id: id('PAY', i), invoice: invoice.id, date: shift(invoice.issued, i === 0 ? 0 : 2), amount: i === 0 || i % 4 ? round(total * .45) : total, method: i % 2 ? 'Bank transfer' : 'Demo cheque' }];
    });
    const expenses = Array.from({ length: 80 }, (_, i) => ({ id: id('EX', i), name: `${expenseCategories[i % 8]} production`,
      category: expenseCategories[i % 8], wedding: weddings[i].id, date: shift(today, -(i * 13 % 350)),
      amount: 3500 + i % 11 * 2150, notes: 'Sample recorded operating expense.',
    }));
    const conversations = ['Wedding planning discussion', 'Floral decoration approval', 'Venue confirmation', 'Catering proposal', 'Photography schedule', 'Payment installment inquiry'].map((subject, i) => {
      const type = i === 0 || i === 5 ? 'Client' : 'Vendor';
      const contact = type === 'Client' ? clients[i] : vendors[i - 1];
      return { id: id('CV', i), contact: contact.id, type, wedding: weddings[i].id, subject, unread: [2, 1, 0, 2, 0, 1][i] };
    });
    const messages = conversations.flatMap((conversation, i) => [
      { id: id('MSG', i * 3), conversation: conversation.id, from: 'contact', date: shift(today, -i - 1), time: '10:15',
        text: ['Could we walk through the ceremony schedule together?', 'The revised ivory floral study is ready to review.', 'The conservatory floor plan has been updated.', 'We have prepared the revised sample dinner menu.', 'The late-afternoon portrait window looks lovely.', 'Could you confirm the next installment date?'][i] },
      { id: id('MSG', i * 3 + 1), conversation: conversation.id, from: 'studio', date: shift(today, -i - 1), time: '14:30', text: 'Thank you for the update. I’ll review the details before our next studio check-in.' },
      { id: id('MSG', i * 3 + 2), conversation: conversation.id, from: 'contact', date: shift(today, -i), time: '09:40',
        text: ['We’d love an unhurried moment for family portraits.', 'Please let us know which arrangement you prefer for the entrance.', 'The terrace is available as the weather alternative.', 'The kitchen can prepare the dietary choices we discussed.', 'I can share an updated shot list before the site visit.', 'Thank you. We have the proposal to hand.'][i] },
    ]);
    const notifications = [
      ['Celebrations', 'Review the upcoming ceremony agenda.', 'weddings', weddings[0].id],
      ['Approvals', 'A guest seating arrangement is awaiting approval.', 'tasks', tasks[2].id],
      ['Finance', 'Review an overdue demo invoice.', 'invoices', invoices[2].id],
      ['Meetings', 'A vendor meeting is on the studio calendar.', 'calendar', calendar[3].id],
      ['Messages', 'A planning conversation has unread messages.', 'messages', conversations[0].id],
      ['Consultations', 'A sample consultation is awaiting follow-up.', 'bookings', bookings.find((booking)=>booking.status==='Consultation').id],
    ].map(([category, text, collection, record], i) => ({ id: id('NOT', i), category, text, collection, record, date: shift(today, -Math.floor(i / 2)), read: i > 3 }));
    const activities = [
      ['New wedding inquiry received', 'bookings', bookings[114].id, 'calendar'],
      ['Wedding package updated', 'packages', packages[1].id, 'box'],
      ['Vendor assigned to a project', 'vendors', vendors[0].id, 'vendors'],
      ['Guest seating plan submitted for approval', 'tasks', tasks[2].id, 'flower'],
      ['Payment installment recorded', 'invoices', invoices[1].id, 'receipt'],
      ['New client registered', 'clients', clients[126].id, 'users'],
      ['Journal article published in demo', 'articles', id('AR', 0), 'book'],
      ['Wedding planning task completed', 'tasks', tasks[3].id, 'check'],
    ].map(([text, collection, record, glyph], i) => ({ id: id('ACT', i), text, collection, record, icon: glyph, date: shift(today, -Math.floor(i / 2)), time: ['17:20','12:45','09:15'][i % 3] }));
    const articles = [
      ['The Art of Planning a Timeless Wedding', 'Wedding Planning', 'Published', 'services-catalogue-planning.webp'],
      ['Creating Magic Through Floral Artistry', 'Decoration & Styling', 'Published', 'home-gallery-florals.webp'],
      ['An Intimate Evening at the Conservatory', 'Real Weddings', 'Draft', 'journal-masthead-reception.webp'],
      ['Beautiful Places to Say I Do', 'Destination Weddings', 'Draft', 'services-destination-coast.webp'],
    ].map(([name, category, status, image], i) => ({ id: id('AR', i), name, category, status, image, author: planners[i % 4], date: shift(today, -i * 5),
      excerpt: 'An editorial look at the details that make a wedding feel personal.',
      body: 'Begin with the moments you want your guests to remember. Give the creative team a clear brief, let the venue inform the design, and leave enough room in the schedule for an unhurried celebration.',
    }));
    const gallery = ['packages-essential.webp', 'atelier-theme-botanical.webp', 'packages-prestige.webp', 'home-gallery-florals.webp', 'home-gallery-grand.webp', 'atelier-theme-candlelit.webp'].map((image, i) => ({ id: id('IMG', i), name: images[image], image,
      category: ['Weddings', 'Decor', 'Venues', 'Florals'][i % 4], alt: images[image], caption: 'ÉVERA demonstration editorial photography.', featured: i === 0,
    }));
    return { version: 1, counter: 1, clients, weddings, vendors, services, packages, decor, bookings, calendar, tasks,
      invoices, payments, expenses, conversations, messages, notifications, activities, articles, gallery,
      settings: { admin: 'Studio Admin', role: 'Studio Administrator', studio: 'ÉVERA Wedding Atelier', email: 'admin@atelier.example', phone: 'Demo studio number', currency: 'INR', dateFormat: 'long', notifications: true },
    };
  }

  const collections = ['clients','weddings','vendors','services','packages','decor','bookings','calendar','tasks','invoices','payments','expenses','conversations','messages','notifications','activities','articles','gallery'];
  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.version === 1 && saved.settings && Number.isInteger(saved.counter) &&
          collections.every((key) => Array.isArray(saved[key]))) return saved;
    } catch {
      // The workspace can operate in memory if storage is unavailable.
    }
    return seed();
  }

  function readClientDemo() {
    try {
      const saved=JSON.parse(localStorage.getItem(clientKey));
      if(saved?.version===1 && saved.scope?.client===clientScope.client && saved.scope?.wedding===clientScope.wedding &&
          saved.settings && saved.profile && saved.favorites && saved.seen && saved.approvals && saved.vendorStates &&
          ['guests','tasks','reminders','expenses','messages','requests','updates','notices'].every((key)=>Array.isArray(saved[key]))) return saved;
    } catch {
      // The client workspace also works without browser storage.
    }
    return null;
  }

  if (clientApp) {
    initializeClient(clientApp);
    return;
  }

  let data = loadData();
  let clientBridge = readClientDemo();
  let view = 'overview';
  let tableFilters = {};
  let chartFilter = { range: 'year', start: '', end: '', package: '', group: 'all' };
  let calendarState = { date: clockDate(), mode: 'month', type: '' };
  let chatState = { selected: '', filter: 'all', query: '', info: false };
  let taskFilters = { wedding: '', owner: '', priority: '' };
  let notificationFilter = 'all';
  let toastTimer;
  let returnFocus;
  const previews = new Map();
  const attachmentNames = new Map();
  const record = (key, value) => data[key]?.find((item) => item.id === value);
  const nameOf = (key, value) => record(key, value)?.name || 'Unassigned';
  const nextId = (key) => `D-${key.slice(0, 3).toUpperCase()}-${String(data.counter++).padStart(4, '0')}`;

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      notify('Changes are available for this browser session.');
    }
  }

  function currency(value) {
    const unit = ['INR','USD','EUR','GBP','AED'].includes(data.settings.currency) ? data.settings.currency : 'INR';
    return new Intl.NumberFormat(unit === 'INR' ? 'en-IN' : 'en-GB', { style: 'currency', currency: unit,
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value || 0);
  }

  function displayDate(value, style = data.settings.dateFormat) {
    if (!value || Number.isNaN(fromDay(value).getTime())) return '—';
    return style === 'iso' ? value : new Intl.DateTimeFormat('en-GB', {
      day: 'numeric', month: style === 'short' ? 'short' : 'long', year: 'numeric',
    }).format(fromDay(value));
  }

  const money = (value) => `<bdi dir="ltr">${esc(currency(value))}</bdi>`;
  const dateText = (value, style = data.settings.dateFormat) => `<bdi dir="ltr">${esc(displayDate(value, style))}</bdi>`;

  function computeInvoiceTotals(invoice, payments) {
    const subtotal = sum(invoice.lines, (line) => line.quantity * line.unit);
    const discount = Math.min(subtotal, Number(invoice.discount) || 0);
    const tax = round((subtotal - discount) * (Number(invoice.tax) || 0) / 100);
    const total = round(subtotal - discount + tax);
    const paid = sum(payments.filter((payment) => payment.invoice === invoice.id), (payment) => payment.amount);
    const balance = Math.max(0, round(total - paid));
    const status = !balance ? 'Fully Paid' : invoice.due < clockDate() ? 'Overdue' : paid ? 'Partially Paid' : 'Pending';
    return { subtotal, discount, tax, total, paid, balance, status };
  }

  function invoiceTotals(invoice) {
    return computeInvoiceTotals(invoice,data.payments);
  }

  function planningProgress(wedding) {
    const tasks = data.tasks.filter((task) => task.wedding === wedding.id);
    return tasks.length ? percent(tasks.filter((task) => task.status === 'Completed').length, tasks.length) : wedding.progress;
  }

  function syncWeddingDate(wedding) {
    const existing=data.calendar.find((event)=>event.wedding===wedding.id&&event.type==='Wedding Ceremony');
    if(!existing&&['Inquiry','Cancelled'].includes(wedding.status))return;
    const payload={name:wedding.name,wedding:wedding.id,date:wedding.date,venue:wedding.venue,type:'Wedding Ceremony',
      status:wedding.status==='Cancelled'?'Cancelled':wedding.status==='Completed'?'Completed':
        ['Confirmed','Upcoming'].includes(wedding.status)?'Confirmed':'Scheduled'};
    if(existing)Object.assign(existing,payload);
    else data.calendar.unshift({id:nextId('calendar'),time:'15:00',notes:'Ceremony date from the linked wedding project.',automatic:true,...payload});
  }

  function thumb(item, classes = '', lazy = true) {
    const source = previews.get(item.id) || (Object.hasOwn(images, item.image) ? `../assets/images/${item.image}` : '../assets/images/packages-essential.webp');
    return `<img class="${esc(classes)}" src="${esc(source)}" alt="${esc(item.alt || images[item.image] || item.name)}" width="640" height="480"${lazy ? ' loading="lazy" decoding="async"' : ''}>`;
  }

  const field = (key, label, type = 'text', settings = {}) => ({ key, label, type, ...settings });
  const relation = (key, label, target, required = false) => field(key, label, 'relation', { target, required });
  const options = (key, label, values, required = true) => field(key, label, 'select', { values, required });
  const notes = field('notes', 'Notes', 'textarea');
  const imageField = field('image', 'Studio image', 'image');
  const dateField = (key, label) => field(key, label, 'date', { required: true });
  const nameField = (label) => field('name', label, 'text', { required: true });
  const priceField = (key, label) => field(key, label, 'number', { min: 0, step: '.01', format: 'money' });
  const demoEmail = field('email', 'Fictional email address', 'email');
  const demoPhone = field('phone', 'Demo phone');
  const enabled = options('status', 'Availability', ['Active', 'Inactive']);
  const contentCategories = ['Wedding Planning', 'Decoration & Styling', 'Destination Weddings', 'Real Weddings', 'Bridal Inspiration', 'Wedding Trends', 'Guest Experiences'];
  const models = {
    weddings: {
      title: 'Wedding Projects', singular: 'Wedding', description: 'Manage celebration details, assignments, and planning progress.',
      icon: 'heart', fields: [
        nameField('Couple name'), relation('client','Client','clients'), dateField('date','Wedding date'), field('venue','Venue'),
        relation('package','Package','packages'), options('planner','Assigned planner',planners), field('progress','Manual planning progress (%)','number',{min:0,max:100,step:'1'}),
        priceField('budget','Budget'), field('guests','Estimated guests','number',{min:0,step:'1'}), options('status','Wedding status',weddingStatuses),
        relation('decor','Decor theme','decor'), notes,
      ],
      columns: ['id','name','date','venue','package','planner','progress','budget','status'], filters: ['status','package','date'],
    },
    clients: {
      title: 'Client Directory', singular: 'Client', description: 'Keep demo contact details, requirements, and wedding histories together.',
      icon: 'users', fields: [nameField('Client name'),demoEmail,demoPhone,dateField('since','Enquiry date'),options('status','Status',['Active','New','Completed']),field('notes','Wedding requirements','textarea')],
      columns: ['id','name','email','phone','since','status'], filters: ['status','since'],
    },
    bookings: {
      title: 'Booking Register', singular: 'Booking', description: 'Follow inquiries from the first consultation through confirmation.',
      icon: 'calendar', fields: [nameField('Couple or booking name'),relation('wedding','Wedding project','weddings'),relation('client','Client','clients',true),
        relation('package','Preferred package','packages'),options('planner','Assigned planner',planners),dateField('date','Scheduled date'),
        dateField('created','Inquiry date'),options('status','Booking stage',bookingStatuses),options('source','Inquiry source',sources),notes],
      columns: ['id','name','client','date','package','planner','source','status'], filters: ['status','package','date'],
    },
    vendors: {
      title: 'Vendor Directory', singular: 'Vendor', description: 'Review vendor services, assignments, pricing, and availability.',
      icon: 'vendors', fields: [nameField('Vendor name'),options('category','Service category',vendorCategories),demoEmail,demoPhone,priceField('price','Demo rate'),
        field('rating','Demo performance rating','number',{min:0,max:5,step:'.1'}),options('status','Availability',['Available','Limited','Unavailable']),
        options('paymentStatus','Payment status',['Settled','Pending']),field('notes','Service offerings','textarea')],
      columns: ['name','category','assigned','completed','rating','price','status'], filters: ['category','status'],
    },
    services: {
      title: 'Wedding Services', singular: 'Service', icon: 'services', cards: true,
      description: 'Edit the studio’s demonstration service catalogue.',
      fields: [nameField('Service name'),field('description','Description','textarea'),imageField,priceField('price','Demo price'),enabled],
      columns: ['name','description','price','status'], filters: ['status'],
    },
    packages: {
      title: 'Wedding Packages', singular: 'Package', icon: 'box', cards: true,
      description: 'Configure sample prices, inclusions, and optional enhancements for the studio catalogue.',
      fields: [nameField('Package name'),field('description','Description','textarea'),field('included','Included services','textarea'),field('extras','Optional enhancements','textarea'),
        imageField,priceField('price','Demo price'),enabled,field('featured','Featured package','checkbox')],
      columns: ['name','description','price','bookings','status'], filters: ['status'],
    },
    decor: {
      title: 'Decor Collections', singular: 'Decor Theme', icon: 'flower', cards: true,
      description: 'Manage styling concepts, palettes, imagery, and wedding assignments.',
      fields: [nameField('Theme name'),imageField,field('palette','Color palette'),field('description','Description','textarea'),field('elements','Included decor elements','textarea'),
        priceField('price','Demo cost'),enabled],
      columns: ['name','palette','price','status'], filters: ['status'],
    },
    calendar: {
      title: 'Studio Calendar', singular: 'Event', icon: 'calendar',
      fields: [nameField('Event name'),relation('wedding','Wedding project','weddings'),dateField('date','Event date'),field('time','Scheduled time','time',{required:true}),
        field('venue','Venue'),options('type','Event type',eventTypes),options('status','Status',['Scheduled','Confirmed','Completed','Cancelled']),notes],
      columns: ['name','date','time','venue','type','status'],
    },
    tasks: {
      title: 'Planning Milestones', singular: 'Task', icon: 'check',
      fields: [nameField('Task title'),relation('wedding','Wedding project','weddings'),options('owner','Assigned to',planners),dateField('due','Due date'),
        options('priority','Priority',priorities),options('status','Status',taskStatuses),notes],
      columns: ['name','wedding','owner','due','priority','status'],
    },
    invoices: {
      title: 'Invoices', singular: 'Invoice', icon: 'receipt',
      fields: [relation('client','Client','clients',true),relation('wedding','Wedding project','weddings'),dateField('issued','Issue date'),dateField('due','Payment due date'),
        priceField('discount','Fixed discount'),field('tax','Tax rate (%)','number',{min:0,max:100,step:'.01'})],
      columns: ['id','client','wedding','issued','due','total','paid','balance','status'], filters: ['status','client','issued'],
    },
    expenses: {
      title: 'Recorded Expenses', singular: 'Expense', icon: 'receipt',
      fields: [nameField('Description'),options('category','Expense category',expenseCategories),relation('wedding','Wedding project','weddings'),dateField('date','Date'),
        {...priceField('amount','Amount'),min:.01,required:true}, notes],
      columns: ['id','name','category','wedding','date','amount'], filters: ['category','date'],
    },
    articles: {
      title: 'Editorial Desk', singular: 'Article', icon: 'book',
      description: 'Draft, preview, and simulate publishing articles in this workspace.',
      fields: [nameField('Article title'),options('category','Category',contentCategories),field('author','Fictional author','text',{required:true}),dateField('date','Publication date'),
        imageField,field('excerpt','Excerpt','textarea'),field('body','Article content','textarea',{required:true,maxLength:8000})],
      columns: ['name','category','author','date','status'], filters: ['category','status','date'],
    },
    gallery: {
      title: 'Gallery Collection', singular: 'Image', icon: 'image', cards: true,
      description: 'Organize demo image metadata, preview a local file, and select featured photography.',
      fields: [nameField('Image title'),options('category','Category',['Weddings','Decor','Venues','Florals']),imageField,
        field('alt','Alternative text','text',{required:true}),field('caption','Caption','textarea'),field('featured','Featured gallery image','checkbox')],
      columns: ['name','category','alt','featured'], filters: ['category'],
    },
  };

  function button(action, label, values = {}, classes = 'btn btn-outline', glyph = '') {
    const attributes = Object.entries(values).map(([key, value]) => ` data-${key}="${esc(value)}"`).join('');
    return `<button type="button" class="${classes}" data-action="${action}"${attributes}>${glyph ? icon(glyph, ['prev','next','arrow'].includes(glyph)) : ''}<span>${esc(label)}</span></button>`;
  }

  function iconButton(action, label, glyph, values = {}) {
    const attributes = Object.entries(values).map(([key, value]) => ` data-${key}="${esc(value)}"`).join('');
    return `<button class="btn btn-icon" type="button" data-action="${action}" aria-label="${esc(label)}" title="${esc(label)}"${attributes}>${icon(glyph, ['prev','next','arrow'].includes(glyph))}</button>`;
  }

  function status(value) {
    const tone = ['Completed','Confirmed','Active','Available','Fully Paid','Published','Settled','Low'].includes(value) ? 'good'
      : ['Cancelled','Overdue','Unavailable','High'].includes(value) ? 'alert'
      : ['In Planning','Awaiting Approval','Pending','Limited','Partially Paid','Proposal Sent','In Progress'].includes(value) ? 'warm' : 'quiet';
    return `<span class="admin-status" data-tone="${tone}">${esc(value || 'Unassigned')}</span>`;
  }

  function optionList(choices, current, blank) {
    return (blank ? `<option value="">${esc(blank)}</option>` : '') + choices.map((entry) => {
      const [value, label] = Array.isArray(entry) ? entry : [entry, entry];
      return `<option value="${esc(value)}"${String(current ?? '') === String(value) ? ' selected' : ''}>${esc(label)}</option>`;
    }).join('');
  }

  const choicesFor = (descriptor) => descriptor.type === 'relation' ? data[descriptor.target].map((item) => [item.id, item.name || item.id])
    : descriptor.type === 'image' ? Object.entries(images).map(([key, alt]) => [key, alt]) : descriptor.values || [];

  function labelFor(key, column) {
    const standard = { id: key === 'weddings' ? 'Wedding ID' : key === 'invoices' ? 'Invoice ID' : 'ID',
      assigned: 'Assigned Weddings', completed: 'Completed Assignments', total: 'Total', paid: 'Paid', balance: 'Balance', bookings: 'Confirmed Bookings', status: 'Status' };
    return models[key].fields.find((descriptor) => descriptor.key === column)?.label || standard[column] || column;
  }

  function columnValue(key, item, column) {
    if (key === 'invoices' && ['total','paid','balance','status'].includes(column)) return invoiceTotals(item)[column];
    if (key === 'weddings' && column === 'progress') return planningProgress(item);
    if (key === 'packages' && column === 'bookings') return data.bookings.filter((booking) => booking.package === item.id && bookingStage(booking) >= 3).length;
    if (key === 'vendors' && ['assigned','completed'].includes(column)) return data.weddings.filter((wedding) => wedding.vendorIds.includes(item.id) && (column === 'assigned' || wedding.status === 'Completed')).length;
    const spec = models[key].fields.find((entry) => entry.key === column);
    return spec?.type === 'relation' ? nameOf(spec.target, item[column]) : item[column];
  }

  function formatCell(key, item, column) {
    const value = columnValue(key, item, column);
    const definition = models[key].fields.find((entry) => entry.key === column);
    if (column === 'status') return status(value);
    if (column === 'progress') return `<span class="admin-progress"><progress max="100" value="${Number(value)}" aria-label="Planning progress"></progress><bdi>${number.format(value)}%</bdi></span>`;
    if (definition?.format === 'money' || ['total','paid','balance'].includes(column)) return money(value);
    if (definition?.type === 'date') return dateText(value, data.settings.dateFormat);
    if (['email','phone','time','id'].includes(column)) return `<bdi dir="ltr">${esc(value || '—')}</bdi>`;
    return esc(typeof value === 'boolean' ? value ? 'Yes' : 'No' : value ?? '—');
  }

  function head(title, description, actions = '', level = 'h2') {
    return `<div class="admin-section-head"><div><${level}>${esc(title)}</${level}>${description ? `<p>${esc(description)}</p>` : ''}</div>${actions ? `<div class="admin-actions">${actions}</div>` : ''}</div>`;
  }

  function empty(title, description = '') {
    return `<div class="admin-empty"><strong>${esc(title)}</strong>${description ? `<p>${esc(description)}</p>` : ''}</div>`;
  }

  function notify(message) {
    const toast = app.querySelector('[data-admin-toast]');
    toast.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 3800);
  }

  function activity(text, collection, item) {
    const now = new Date();
    data.activities.unshift({ id: nextId('activities'), text, collection, record: item?.id || '',
      icon: models[collection]?.icon || 'message', date: day(now), time: now.toTimeString().slice(0, 5) });
    data.activities = data.activities.slice(0, 80);
  }

  function saveChange(text, collection, item) {
    activity(text, collection, item);
    persist();
    refresh();
    notify(text);
  }

  function filtersFor(key) {
    if (!tableFilters[key]) tableFilters[key] = { query: '', status: '', package: '', client: '', category: '', start: '', end: '', sort: '', asc: true, page: 1, size: 8 };
    return tableFilters[key];
  }

  function filteredRecords(key) {
    const state = filtersFor(key);
    const model = models[key];
    const dateKey = model.filters?.find((column) => ['date','since','issued'].includes(column));
    const terms = state.query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = data[key].filter((item) => {
      if (state.status && columnValue(key,item,'status') !== state.status) return false;
      if (['package','client','category'].some((column) => state[column] && item[column] !== state[column])) return false;
      if (dateKey && ((state.start && item[dateKey] < state.start) || (state.end && item[dateKey] > state.end))) return false;
      const text = ['id', ...model.columns, 'description', 'notes'].map((column) => columnValue(key,item,column)).join(' ').toLocaleLowerCase();
      return terms.every((term) => text.includes(term));
    });
    if (state.sort) matches.sort((left, right) => {
      const a = columnValue(key, left, state.sort);
      const b = columnValue(key, right, state.sort);
      const result = typeof a === 'number' && typeof b === 'number' ? a - b : String(a ?? '').localeCompare(String(b ?? ''), 'en', { numeric: true });
      return state.asc ? result : -result;
    });
    return matches;
  }

  function tableMarkup(key, entries, simplified = false) {
    if (!entries.length) return empty('No matching records.', 'Try adjusting the filters or add a demo record.');
    const columns = simplified && key === 'vendors' ? ['name','category','assigned','completed','rating','status'] : models[key].columns;
    const filters = filtersFor(key);
    return `<div class="admin-table-wrap" tabindex="0" role="region" aria-label="${esc(models[key].title)} table"><table class="admin-table">
      <thead><tr>${columns.map((column) => `<th scope="col"${filters.sort === column && !simplified ? ` aria-sort="${filters.asc ? 'ascending' : 'descending'}"` : ''}>${simplified ? esc(labelFor(key,column)) : button('sort',labelFor(key,column),{collection:key,column},'admin-table__sort')}</th>`).join('')}<th scope="col">Actions</th></tr></thead>
      <tbody>${entries.map((item) => `<tr>${columns.map((column) => column === 'name' || column === columns[0] ?
        `<th scope="row">${formatCell(key,item,column)}</th>` : `<td>${formatCell(key,item,column)}</td>`).join('')}
        <td><div class="admin-row-actions">${button('detail','View',{collection:key,id:item.id},'admin-text-button')}${simplified ? '' : button('edit','Edit',{collection:key,id:item.id},'admin-text-button')}</div></td></tr>`).join('')}</tbody>
      </table></div>`;
  }

  function recordCards(key, entries) {
    if (!entries.length) return empty('No matching records.', 'Try another search or category.');
    return `<div class="admin-record-grid">${entries.map((item) => `<article class="admin-record">
      ${thumb(item)}
      <div class="admin-record__copy"><p class="admin-record__meta">${esc(item.category || item.palette || models[key].singular)} ${item.featured ? '· Featured' : ''}</p>
      <h3>${esc(item.name)}</h3><p>${esc(item.description || item.caption)}</p>
      ${key === 'packages' ? `<p>${columnValue('packages',item,'bookings')} confirmed bookings</p>` : ''}
      ${key === 'decor' ? `<p>${data.weddings.filter((wedding) => wedding.decor === item.id).length} connected weddings</p>` : ''}
      <div class="admin-record__facts">${item.price != null ? money(item.price) : ''}${item.status ? status(item.status) : ''}</div>
      <div class="admin-row-actions">${button('detail','View Details',{collection:key,id:item.id},'admin-text-button')}${button('edit','Edit',{collection:key,id:item.id},'admin-text-button')}</div></div>
    </article>`).join('')}</div>`;
  }

  function tableResults(key) {
    const state = filtersFor(key);
    const rows = filteredRecords(key);
    const pages = Math.max(1, Math.ceil(rows.length / state.size));
    state.page = Math.min(state.page, pages);
    const first = (state.page - 1) * state.size;
    const entries = rows.slice(first, first + state.size);
    const start = Math.max(1, Math.min(state.page - 1, pages - 2));
    const pagination = pages > 1 ? `<div class="admin-pagination__buttons" aria-label="Pages">
      ${state.page > 1 ? iconButton('page','Previous page','prev',{collection:key,page:state.page - 1}) : ''}
      ${Array.from({length: Math.min(3,pages)},(_,i)=>start+i).map((page)=>`<button class="btn btn-icon" type="button" data-action="page" data-collection="${key}" data-page="${page}" aria-label="Page ${page}"${page === state.page ? ' aria-current="page"' : ''}>${page}</button>`).join('')}
      ${state.page < pages ? iconButton('page','Next page','next',{collection:key,page:state.page + 1}) : ''}</div>` : '';
    return `${models[key].cards ? recordCards(key,entries) : tableMarkup(key,entries)}
      <div class="admin-pagination"><p role="status">${rows.length ? `${first + 1}–${first + entries.length} of ${number.format(rows.length)}` : '0 records'}</p>
      ${pagination}<label>Per page <select class="form-control" data-table-size data-collection="${key}">${optionList(['8','16','32'],state.size)}</select></label></div>`;
  }

  function tableSection(key, options = {}) {
    const config = models[key];
    const state = filtersFor(key);
    const title = options.title || config.title;
    const selectors = (config.filters || []).filter((column) => !['date','since','issued'].includes(column)).map((column)=>{
      const spec = config.fields.find((item) => item.key === column);
      const values = spec ? choicesFor(spec) : ['Fully Paid','Partially Paid','Pending','Overdue'];
      return `<label class="admin-filter-field">${esc(labelFor(key,column))}<select class="form-control" name="${column}">${optionList(values,state[column],`All ${column === 'status' ? 'statuses' : column === 'category' ? 'categories' : column+'s'}`)}</select></label>`;
    }).join('');
    const dates = (config.filters || []).some((column) => ['date','since','issued'].includes(column))
      ? `<label class="admin-filter-field">From<input class="form-control" name="start" type="date" value="${esc(state.start)}"></label><label class="admin-filter-field">Through<input class="form-control" name="end" type="date" value="${esc(state.end)}"></label>` : '';
    const actions = (options.actions || '') + button('export', 'Export CSV', {collection:key}, 'btn btn-outline', 'download')
      + button('edit', key === 'invoices' || key === 'bookings' || key === 'articles' || key === 'packages' ? `Create ${config.singular}` : `Add ${config.singular}`, {collection:key}, 'btn btn-primary', 'plus');
    return `<section class="admin-panel admin-table-section" id="admin-table-${key}" aria-label="${esc(title)}">
      ${head(title, options.compact ? '' : config.description, actions)}
      <form class="admin-filter" data-table-filter="${key}">
        <label class="admin-filter-field admin-filter-search">Search <input class="form-control" name="query" type="search" placeholder="Search records" value="${esc(state.query)}"></label>
        ${selectors}${dates}
        ${button('clear-table','Clear Filters',{collection:key},'admin-text-button')}
      </form>
      <div data-table-results="${key}">${tableResults(key)}</div>
    </section>`;
  }

  function statistic(label, value, description = '') {
    return `<div class="admin-stat"><span>${esc(label)}</span><strong>${value}</strong>${description ? `<small>${esc(description)}</small>` : ''}</div>`;
  }

  function statistics(items) {
    return `<div class="admin-stats">${items.map((item)=>statistic(...item)).join('')}</div>`;
  }

  function titleBlock(title, description) {
    return `<div class="admin-view-heading"><p class="section-label">Studio Management</p><h1>${esc(title)}</h1><p>${esc(description || 'Fictional records for this studio workspace.')}</p></div>`;
  }

  // Finance and chart values share the same recorded invoices, payments, and expenses.
  function finance(invoices = data.invoices, payments = data.payments, expenses = data.expenses) {
    const bills = invoices.map(invoiceTotals);
    const revenue = sum(bills, (bill) => bill.total);
    const costs = sum(expenses, (item) => item.amount);
    return {
      revenue, costs, profit: round(revenue - costs), received: sum(payments, (item) => item.amount),
      outstanding: sum(bills, (bill) => bill.balance),
      upcoming: sum(invoices.filter((bill) => bill.due >= clockDate()), (bill) => invoiceTotals(bill).balance),
      overdue: bills.filter((bill) => bill.status === 'Overdue').length,
    };
  }

  function bookingStage(booking) {
    return booking.status === 'Cancelled' ? 0 : bookingStatuses.indexOf(booking.status);
  }

  const monthStart = (value) => value.slice(0,7)+'-01';
  function shiftMonth(value, months) {
    const date = fromDay(value.slice(0,7)+'-01');
    date.setMonth(date.getMonth() + months);
    return day(date);
  }

  function reportPeriod(filter = chartFilter) {
    const today = clockDate();
    const ranges = { week: shift(today,-6), month:monthStart(today), half:shiftMonth(today,-5), year:`${today.slice(0,4)}-01-01` };
    return filter.range === 'custom' ? [filter.start || ranges.year, filter.end || today] : [ranges[filter.range] || ranges.year, today];
  }

  const between = (value, [start,end]) => Boolean(value && value >= start && value <= end);
  const forPackage = (key,wedding) => !key || record('weddings',wedding)?.package === key;

  function reportData(period = reportPeriod(), packageId = chartFilter.package) {
    const inPackage = (item) => forPackage(packageId,item.wedding);
    const invoices = data.invoices.filter((item) => between(item.issued,period) && inPackage(item));
    const expenses = data.expenses.filter((item) => between(item.date,period) && inPackage(item));
    const payments = data.payments.filter((item) => between(item.date,period) && inPackage(record('invoices',item.invoice) || {}));
    const bookings = data.bookings.filter((item) => (!packageId || item.package === packageId) && between(item.created,period));
    const weddings = data.weddings.filter((item) => (!packageId || item.package === packageId) && between(item.date,period));
    return { invoices, expenses, payments, bookings, weddings, totals:finance(invoices,payments,expenses) };
  }

  function dateBins(period) {
    const [start,end] = period;
    const days = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
    if (days < 1) return [];
    const bins = [];
    if (days <= 31) {
      const span = days <= 7 ? 1 : 5;
      for (let first = start; first <= end; first = shift(first,span)) {
        const last = [shift(first,span-1),end].sort()[0];
        const label = span === 1 ? first.slice(8) + ' ' + new Intl.DateTimeFormat('en',{month:'short'}).format(fromDay(first))
          : `${first.slice(8)}–${last.slice(8)} ${new Intl.DateTimeFormat('en',{month:'short'}).format(fromDay(last))}`;
        bins.push({ start:first, end:last, label });
      }
      return bins;
    }
    const groups = days > 370 ? Math.ceil(days / 370) : 1;
    for (let first = monthStart(start); first <= end; first = shiftMonth(first,groups)) {
      const last = [shift(shiftMonth(first,groups),-1),end].sort()[0];
      const label = new Intl.DateTimeFormat('en',{month:'short', ...(days > 370 ? {year:'2-digit'} : {})}).format(fromDay(first));
      bins.push({ start: first < start ? start : first, end:last,label });
    }
    return bins;
  }

  const rangeOptions = [['week','Last 7 Days'],['month','This Month'],['half','Last 6 Months'],['year','This Year'],['custom','Custom Date Range']];
  function reportFilters(advanced = false) {
    const [start,end] = reportPeriod();
    const custom = chartFilter.range === 'custom';
    return `<form class="admin-filter admin-report-filter" data-report-filter>
      <label class="admin-filter-field">Period<select class="form-control" name="range">${optionList(rangeOptions,chartFilter.range)}</select></label>
      ${custom ? `<label class="admin-filter-field">From<input class="form-control" type="date" name="start" value="${esc(start)}" required></label><label class="admin-filter-field">Through<input class="form-control" type="date" name="end" value="${esc(end)}" required></label>` : ''}
      ${advanced ? `<label class="admin-filter-field">Package<select class="form-control" name="package">${optionList(data.packages.map(p=>[p.id,p.name]),chartFilter.package,'All packages')}</select></label><label class="admin-filter-field">Report category<select class="form-control" name="group">${optionList([['all','All Categories'],['finance','Finance'],['operations','Operations'],['growth','Growth']],chartFilter.group)}</select></label>` : ''}
      ${custom || advanced ? '<button class="btn btn-primary" type="submit">Apply Filters</button>' : ''}
      ${advanced ? button('reset-report','Reset Filters',{},'admin-text-button') : ''}
      <p class="admin-filter-note" data-filter-error role="status"></p>
    </form>`;
  }

  const chartSpecs = new Map();
  const chartInstances = new Map();
  let chartObserver;

  function plot(key,title,description, type, labels, sets, config = {}) {
    const definition = { type, labels, sets, ...config };
    chartSpecs.set(key, definition);
    const count = sum(sets[0]?.values || [], (item) => item);
    const metric = config.money ? currency : number.format;
    const any = sets.some((set) => set.values.some((value) => value !== 0));
    const compactLegend = type === 'doughnut' || config.percent;
    const legend = compactLegend ? labels.map((label,i) => [label,sets[0].values[i],i])
      : sets.map((set,i) => [set.label,null,i]);
    return `<article class="admin-panel admin-chart" data-plot-card="${key}">
      ${head(title,description,'','h3')}${config.summary || ''}
      ${any ? `<div class="admin-chart__stage${type === 'doughnut' ? ' admin-chart__stage--ring' : ''}"><canvas data-chart="${key}" role="img" aria-label="${esc(title)}. Data table follows."></canvas>${type === 'doughnut' ? `<div class="admin-chart__center" aria-hidden="true"><strong>${esc(number.format(count))}</strong><span>${esc(config.center || 'Total')}</span></div>` : ''}</div>` : empty('No records for this range.')}
      ${any && !config.horizontal ? `<div class="admin-chart__legend">${legend.map(([label,value,i])=>`<button type="button" data-action="chart-series" data-plot="${key}" data-series="${i}" aria-pressed="true"><span class="admin-chart__swatch" data-series-color="${i % 6}" aria-hidden="true"></span><span>${esc(label)}</span>${value != null ? `<bdi dir="ltr">${esc(metric(value))} · ${percent(value,count)}%</bdi>` : ''}</button>`).join('')}</div>` : ''}
      <details class="admin-chart__values"><summary>View Chart Data</summary><div class="admin-table-wrap" tabindex="0" role="region" aria-label="${esc(title)} data"><table class="admin-table admin-table--compact"><thead><tr><th scope="col">Category</th>${sets.map((set)=>`<th scope="col">${esc(set.label)}</th>`).join('')}${compactLegend ? '<th scope="col">Share</th>' : ''}</tr></thead><tbody>${labels.map((label,i)=>`<tr><th scope="row">${esc(label)}</th>${sets.map((set)=>`<td><bdi>${esc(metric(set.values[i]))}</bdi></td>`).join('')}${compactLegend ? `<td>${percent(sets[0].values[i],count)}%</td>` : ''}</tr>`).join('')}</tbody></table></div></details>
    </article>`;
  }

  function spark(key, label, values) {
    chartSpecs.set(key,{ type:'line', labels:values.map((_,i)=>String(i + 1)), sets:[{label,values}], spark:true });
    return `<canvas data-chart="${key}" aria-hidden="true"></canvas>`;
  }

  function chartColors() {
    const style = getComputedStyle(app);
    const value = (key) => style.getPropertyValue(key).trim();
    return {
      palette:['--admin-chart-one','--admin-chart-two','--admin-chart-three','--admin-chart-four','--admin-chart-five','--admin-chart-six'].map(value),
      text:value('--color-text'), muted:value('--color-muted'), grid:value('--color-border'), surface:value('--color-surface'),
    };
  }

  function initializeChart(canvas) {
    const key = canvas.dataset.chart;
    const spec = chartSpecs.get(key);
    if (!spec || chartInstances.has(key) || !window.Chart) return;
    const colors = chartColors();
    const isRing = spec.type === 'doughnut';
    const horizontal = Boolean(spec.horizontal);
    const rtl = root.dir === 'rtl';
    const format = (value) => spec.money ? currency(value) : number.format(value);
    const axisNumber=(value)=>spec.money?compactMoney(value):number.format(value);
    function axisLabel(value){return this.getLabelForValue(value);}
    const axis = { ticks: { color:colors.muted, autoSkip:true, maxTicksLimit:5, font:{family:'Jost',size:14} }, grid:{ color:colors.grid }, border:{ display:false } };
    const scales = spec.spark || isRing ? { x:{display:false}, y:{display:false} } : {
      x:{...axis, reverse:rtl, grid:{display:horizontal}, ticks:{...axis.ticks, maxRotation:0, callback:horizontal?axisNumber:axisLabel}},
      y:{...axis, position:rtl?'right':'left', grid:{display:!horizontal}, ticks:{...axis.ticks, autoSkip:!horizontal,
        maxTicksLimit:horizontal?spec.labels.length:5, callback:horizontal?axisLabel:axisNumber}},
    };
    const chart = new Chart(canvas, {
      type: spec.type,
      data:{ labels:spec.labels, datasets:spec.sets.map((set,i)=>({
        label:set.label, data:set.values,
        backgroundColor:isRing || horizontal ? spec.labels.map((_,j)=>colors.palette[j % colors.palette.length]) : colors.palette[i],
        borderColor:isRing ? colors.surface : colors.palette[i],
        borderWidth:isRing ? 2 : spec.type === 'line' ? (spec.spark ? 1.5 : 2.5) : 0,
        borderRadius:spec.type === 'bar' ? 3 : 0,
        tension:.32, pointRadius:spec.spark ? 0 : spec.labels.length > 18 ? 1 : 2,
        pointHoverRadius:4, maxBarThickness: horizontal ? 16 : 23,
      })) },
      options:{
        animation:false, responsive:true, maintainAspectRatio:false, indexAxis:horizontal ? 'y' : 'x',
        cutout:isRing ? '72%' : undefined, scales,
        interaction:{ mode:spec.type === 'line' ? 'index' : 'nearest', intersect:false },
        plugins:{
          legend:{display:false},
          tooltip:{enabled:!spec.spark, rtl, backgroundColor:root.dataset.theme === 'dark' ? '#fcf9f5' : '#2b2027',
            titleColor:root.dataset.theme === 'dark' ? '#241c20' : '#fff', bodyColor:root.dataset.theme === 'dark' ? '#241c20' : '#fff',
            titleFont:{size:14,family:'Jost'},bodyFont:{size:14,family:'Jost'},
            callbacks:{label:(context)=>`${isRing ? context.label : context.dataset.label}: ${format(context.raw)}`}},
        },
      },
    });
    chartInstances.set(key,chart);
    const muted=canvas.closest('[data-plot-card]')?.querySelectorAll('[data-series][aria-pressed="false"]');
    for(const control of muted || []){
      const index=Number(control.dataset.series);
      if(isRing)chart.toggleDataVisibility(index);
      else chart.setDatasetVisibility(index,false);
    }
    if(muted?.length)chart.update('none');
  }

  function compactMoney(value) {
    return new Intl.NumberFormat(data.settings.currency === 'INR' ? 'en-IN' : 'en-GB',{
      style:'currency',currency:data.settings.currency,notation:'compact',maximumFractionDigits:1,
    }).format(value);
  }

  function mountCharts() {
    chartObserver?.disconnect();
    if (!window.Chart) return;
    const observer = new IntersectionObserver((entries)=>{
      if(observer!==chartObserver)return;
      for (const entry of entries) if (entry.isIntersecting && workspace.contains(entry.target)) {
        initializeChart(entry.target);
        observer.unobserve(entry.target);
      }
    },{rootMargin:'260px 0px'});
    chartObserver=observer;
    workspace.querySelectorAll('canvas[data-chart]').forEach((canvas)=>observer.observe(canvas));
  }

  function clearCharts() {
    chartObserver?.disconnect();
    chartObserver=null;
    for (const chart of chartInstances.values()) chart.destroy();
    chartInstances.clear();
    chartSpecs.clear();
  }

  function themeCharts() {
    for (const [key,chart] of [...chartInstances]) {
      const canvas = chart.canvas;
      chart.destroy();
      chartInstances.delete(key);
      initializeChart(canvas);
    }
  }

  function revenueChart(scope,period) {
    const bins = dateBins(period);
    const revenue = bins.map((bin) => sum(scope.invoices.filter((item)=>between(item.issued,[bin.start,bin.end])),(item)=>invoiceTotals(item).total));
    const costs = bins.map((bin) => sum(scope.expenses.filter((item)=>between(item.date,[bin.start,bin.end])),(item)=>item.amount));
    return plot('revenue','Revenue Performance','Invoiced revenue and recorded expenses over the selected period.','line',bins.map((bin)=>bin.label),[
      {label:'Revenue',values:revenue},{label:'Expenses',values:costs},{label:'Net profit',values:revenue.map((value,i)=>round(value-costs[i]))},
    ],{money:true,summary:statistics([['Revenue',money(scope.totals.revenue)],['Expenses',money(scope.totals.costs)],['Net Profit',money(scope.totals.profit)]])});
  }

  function weddingStatusChart(weddings) {
    const categories = ['Completed','In Planning','Confirmed','Upcoming','Cancelled','Inquiry'];
    return plot('wedding-status','Wedding Status','Each project has one current status.','doughnut',categories,
      [{label:'Weddings',values:categories.map((status)=>weddings.filter((item)=>item.status===status).length)}],{center:'Weddings'});
  }

  function bookingChart(period) {
    const bins = dateBins(period);
    const lines = [['New inquiries','created',0],['Confirmed bookings','confirmed',3],['Completed weddings','completed',4]];
    return plot('booking-trends','Monthly Wedding Bookings','Inquiry, confirmation, and completion dates.','bar',bins.map((bin)=>bin.label),
      lines.map(([label,key,stage])=>({label,values:bins.map((bin)=>data.bookings.filter((item)=>
        (!chartFilter.package || item.package === chartFilter.package) && bookingStage(item)>=stage && between(item[key],[bin.start,bin.end])).length)})));
  }

  function packageChart(bookings) {
    const packages = data.packages.filter((item)=>!chartFilter.package || item.id===chartFilter.package);
    const confirmed = bookings.filter((booking)=>bookingStage(booking)>=3);
    return plot('package-performance','Package Performance','Confirmed bookings in the selected inquiry cohort.','bar',packages.map((item)=>item.name),
      [{label:'Bookings',values:packages.map((item)=>confirmed.filter((booking)=>booking.package===item.id).length)}],{ horizontal:true,percent:true });
  }

  function conversionChart(bookings,period) {
    const values = [0,1,2,3].map((stage)=>bookings.filter((booking)=>bookingStage(booking)>=stage).length);
    const days = Math.round((Date.parse(period[1])-Date.parse(period[0]))/86400000)+1;
    const prior = reportData([shift(period[0],-days),shift(period[0],-1)]).bookings;
    const current = percent(values[3],values[0]);
    const delta = current - percent(prior.filter((item)=>bookingStage(item)>=3).length,prior.length);
    return plot('conversion','Lead Conversion','Progress through the same inquiry cohort.','bar',['New inquiries','Consultations','Proposals sent','Confirmed bookings'],
      [{label:'Leads',values}],{horizontal:true,summary:statistic('Inquiry to booking',`<bdi>${current}%</bdi>`,
        values[0] && prior.length ? `${delta >= 0 ? '+' : '−'}${number.format(Math.abs(delta))} points vs previous period` : '')});
  }

  function collectionChart(invoices) {
    const categories = ['Fully Paid','Partially Paid','Pending','Overdue'];
    const totals = invoices.map(invoiceTotals);
    return plot('payment-status','Payment Collection','Invoice counts by current payment status.','doughnut',categories,
      [{label:'Invoices',values:categories.map((status)=>totals.filter((item)=>item.status===status).length)}],{center:'Invoices'});
  }

  function expensesChart(expenses) {
    return plot('expense-analysis','Expense Breakdown','Recorded operating expenses by category.','bar',expenseCategories,
      [{label:'Expenses',values:expenseCategories.map((category)=>sum(expenses.filter((item)=>item.category===category),(item)=>item.amount))}],{horizontal:true,money:true,percent:true});
  }

  function vendorChart(weddings) {
    return plot('vendor-allocation','Vendor Allocation','Assignments across vendor specialties.','bar',vendorCategories,
      [{label:'Assignments',values:vendorCategories.map((category)=>sum(weddings,(wedding)=>wedding.vendorIds.filter((id)=>record('vendors',id)?.category===category).length))}],
      {horizontal:true,percent:true});
  }

  function acquisitionChart(bookings) {
    return plot('client-acquisition','Client Acquisition','New inquiries by their recorded source.','bar',sources,
      [{label:'Inquiries',values:sources.map((source)=>bookings.filter((item)=>item.source===source).length)}],{horizontal:true,percent:true});
  }

  function calendarMarkup() {
    const selected = calendarState.date;
    const start = calendarState.mode === 'week' ? selected : monthStart(selected);
    const monday = shift(start, -((fromDay(start).getDay()+6)%7));
    const days = calendarState.mode === 'week' ? 7 : Math.ceil(((fromDay(start).getDay()+6)%7 +
      fromDay(shift(shiftMonth(start,1),-1)).getDate())/7)*7;
    const events = data.calendar.filter((item)=>!calendarState.type || item.type===calendarState.type)
      .sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    const current = events.filter((item)=>item.date===selected);
    const future = events.filter((item)=>item.date>selected && item.status!=='Cancelled').slice(0,4);
    const period = new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric'}).format(fromDay(selected));
    const exact = current.length ? eventList(current) : empty('No events on this date.');
    return `<section class="admin-panel admin-calendar" id="admin-calendar" tabindex="-1" aria-label="Wedding Calendar and Upcoming Celebrations" data-calendar-section>
      ${head('Wedding Calendar', 'Studio events and upcoming celebrations.', button('edit','Add Event',{collection:'calendar'},'btn btn-primary','plus'))}
      <div class="admin-calendar__layout">
        <div class="admin-calendar__month">
          <div class="admin-calendar__controls">
            <div class="admin-row-actions">${iconButton('calendar-step','Previous '+calendarState.mode,'prev',{step:-1})}<strong>${esc(period)}</strong>${iconButton('calendar-step','Next '+calendarState.mode,'next',{step:1})}</div>
            <div class="admin-row-actions">${button('calendar-today','Today',{},'admin-text-button')}<label class="visually-hidden" for="admin-calendar-mode">Calendar view</label><select class="form-control" id="admin-calendar-mode" data-calendar-mode>${optionList([['month','Month'],['week','Week']],calendarState.mode)}</select></div>
          </div>
          <div class="admin-calendar__days" aria-label="${esc(period)}" role="group">
            ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((label)=>`<span class="admin-calendar__weekday">${label}</span>`).join('')}
            ${Array.from({length:days},(_,i)=>shift(monday,i)).map((date)=>{
              const items=events.filter((item)=>item.date===date);
              const text=`${displayDate(date,'long')}${items.length ? `, ${items.length} ${items.length===1?'event':'events'}` : ''}`;
              return `<button type="button" class="admin-calendar__day${date.slice(0,7)!==selected.slice(0,7)?' admin-calendar__day--outside':''}" data-action="calendar-date" data-date="${date}" aria-label="${esc(text)}" aria-pressed="${date===selected}"${date===clockDate()?' aria-current="date"':''}><bdi>${Number(date.slice(-2))}</bdi>${items.length?`<small aria-hidden="true">${items.length}</small>`:''}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="admin-calendar__agenda">
          <label class="admin-filter-field">Event type<select class="form-control" data-calendar-type>${optionList(eventTypes,calendarState.type,'All events')}</select></label>
          <h3>${dateText(selected,'long')}</h3>${exact}
          ${future.length?`<h3>Upcoming</h3>${eventList(future)}`:''}
        </div>
      </div></section>`;
  }

  function eventList(events) {
    return `<ul class="admin-agenda" role="list">${events.map((event)=>`<li><div>
      <span class="admin-agenda__type">${esc(event.type)}</span><h4>${esc(event.name)}</h4>
      <p>${dateText(event.date)} · <bdi dir="ltr">${esc(event.time)}</bdi>${event.venue?` · ${esc(event.venue)}`:''}</p>
      </div><div>${status(event.status)}${button('detail','View Details',{collection:'calendar',id:event.id},'admin-text-button')}</div></li>`).join('')}</ul>`;
  }

  function taskBoard() {
    const tasks = data.tasks.filter((task)=>Object.entries(taskFilters).every(([key,value])=>!value||task[key]===value));
    const filterChoices = [['wedding','Wedding',data.weddings.map((item)=>[item.id,item.name])],['owner','Team member',planners],['priority','Priority',priorities]];
    return `<section class="admin-panel admin-milestones" aria-label="Wedding Planning Progress" id="admin-milestones" data-task-section>
      ${head('Planning Milestones','Move tasks through the checklist as each celebration takes shape.',button('edit','Add Task',{collection:'tasks'},'btn btn-primary','plus'))}
      <form class="admin-filter" data-task-filter>${filterChoices.map(([key,label,values])=>`<label class="admin-filter-field">${label}<select class="form-control" name="${key}">${optionList(values,taskFilters[key],`All ${label.toLowerCase()}s`)}</select></label>`).join('')}</form>
      <div class="admin-kanban" role="region" aria-label="Task status columns">${taskStatuses.map((state)=>{
        const entries=tasks.filter((task)=>task.status===state);
        return `<div class="admin-kanban__lane" data-drop-status="${state}"><h3>${state} <bdi>${entries.length}</bdi></h3>
          ${entries.length ? entries.map((task)=>`<article class="admin-task" draggable="true" data-task-id="${esc(task.id)}">
            ${status(task.priority)}<h4>${esc(task.name)}</h4><p>${esc(nameOf('weddings',task.wedding))} · ${esc(task.owner)}</p><p>Due ${dateText(task.due)}</p>
            <label class="visually-hidden" for="admin-task-${esc(task.id)}">Status for ${esc(task.name)}</label>
            <select id="admin-task-${esc(task.id)}" class="form-control" data-task-move="${esc(task.id)}">${optionList(taskStatuses,task.status)}</select>
            ${button('edit','Edit Task',{collection:'tasks',id:task.id},'admin-text-button')}
          </article>`).join('') : '<p class="admin-kanban__empty">No tasks here.</p>'}
        </div>`;
      }).join('')}</div></section>`;
  }

  function conversationName(item) {
    return nameOf(item.type==='Client'?'clients':'vendors',item.contact);
  }

  function clientMessages(item) {
    if(!clientBridge||item.type!=='Client'||item.contact!==clientScope.client||item.wedding!==clientScope.wedding||
      record('weddings',clientScope.wedding)?.client!==clientScope.client)return [];
    return clientBridge.messages.filter((message)=>message.thread==='planner').map((message)=>({
      id:message.id,conversation:item.id,from:'contact',text:message.message,date:message.date,time:message.time,
    }));
  }

  const conversationUnread=(item)=>item.unread+clientMessages(item).filter((message)=>!(item.clientRead||[]).includes(message.id)).length;
  const thread = (item) => [...data.messages.filter((message)=>message.conversation===item.id),...clientMessages(item)]
    .sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));

  function getConversations(query='', filter='all') {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return data.conversations.filter((item)=>{
      if (filter==='unread' && !conversationUnread(item)) return false;
      if (['client','vendor'].includes(filter) && item.type.toLowerCase()!==filter) return false;
      const text = [conversationName(item),item.subject,nameOf('weddings',item.wedding),...thread(item).map((message)=>message.text)].join(' ').toLowerCase();
      return terms.every((term)=>text.includes(term));
    }).sort((a,b)=>{
      const lastA=thread(a).at(-1), lastB=thread(b).at(-1);
      return `${lastB?.date||''}${lastB?.time||''}`.localeCompare(`${lastA?.date||''}${lastA?.time||''}`);
    });
  }

  function conversationsList(items) {
    return items.length ? `<ul class="admin-conversations" role="list">${items.map((item)=>{
      const person=conversationName(item);
      const latest=thread(item).at(-1), unread=conversationUnread(item);
      return `<li><button type="button" data-action="conversation" data-id="${esc(item.id)}"${chatState.selected===item.id && view==='messages'?' aria-current="true"':''}>
        <span class="admin-avatar" aria-hidden="true">${esc(initials(person))}</span>
        <span class="admin-conversation__copy"><strong>${esc(person)}</strong><span>${esc(item.type)} · ${esc(item.subject)}</span><small>${esc(latest?.text||'Start a demo conversation.')}</small></span>
        <span class="admin-conversation__time">${latest?dateText(latest.date):''}${unread?`<bdi class="admin-conversation__unread" aria-label="${unread} unread">${unread}</bdi>`:''}</span></button></li>`;
    }).join('')}</ul>` : empty('No matching conversations.');
  }

  function communicationPreview() {
    return `<section class="admin-panel" aria-label="Client and Vendor Communication">
      ${head('Client & Vendor Communication','Recent conversations from the demo inbox.',button('module','Open Messages',{view:'messages'},'btn btn-outline','arrow'))}
      <label class="admin-filter-field admin-preview-search">Search conversations <input type="search" class="form-control" data-overview-chat-search placeholder="Search recent conversations"></label>
      <div data-overview-conversations>${conversationsList(getConversations().slice(0,6))}</div></section>`;
  }

  function chatPanel() {
    const active=record('conversations',chatState.selected);
    if (!active) return `<div class="admin-chat__empty">${icon('message')}${empty('Choose a conversation.', 'Open a client or vendor thread to review messages.')}</div>`;
    const person=conversationName(active);
    const history=thread(active);
    let date;
    const messages = history.map((item)=>{
      const separator = item.date!==date ? `<p class="admin-chat__date">${dateText(item.date,'long')}</p>` : '';
      date=item.date;
      return `${separator}<article class="admin-bubble" data-from="${item.from==='studio'?'studio':'contact'}">
        <p>${esc(item.text)}</p>${attachmentNames.has(item.id)?`<p class="admin-bubble__attachment">${icon('clip')} ${esc(attachmentNames.get(item.id))}</p>`:''}
        <small><span>${item.from==='studio'?'Studio · Demo':'Contact'}</span> <bdi dir="ltr">${esc(item.time)}</bdi></small>
      </article>`;
    }).join('');
    return `<div class="admin-chat__active">
      <header class="admin-chat__head">${iconButton('chat-back','Back to conversations','prev')}<span class="admin-avatar" aria-hidden="true">${esc(initials(person))}</span><div><h2>${esc(person)}</h2><p>${esc(active.type)} · ${esc(nameOf('weddings',active.wedding))}</p></div>${button('chat-info','Conversation Info',{},'admin-text-button')}</header>
      <div class="admin-chat__history" role="log" aria-label="Conversation history" tabindex="0" data-chat-history>${messages||empty('Start the conversation.')}</div>
      <form class="admin-chat__composer" data-chat-compose>
        <label class="visually-hidden" for="admin-chat-message">Message for ${esc(person)}</label>
        <textarea class="form-control" id="admin-chat-message" name="text" maxlength="2000" rows="2" placeholder="Write a demo message…"></textarea>
        <label class="btn btn-icon admin-file-button" aria-label="Attach a local file" title="Attach a local file"><input type="file" data-chat-file accept="image/*,.pdf,.txt" aria-label="Attach a local file">${icon('clip')}</label>
        <button type="submit" class="btn btn-primary">Send</button>
        <p class="admin-chat__file" data-chat-file-label role="status"></p>
      </form></div>`;
  }

  function renderMessages() {
    const item=record('conversations',chatState.selected);
    const contact = item && record(item.type==='Client'?'clients':'vendors',item.contact);
    return titleBlock('Messages','Demo inbox. Messages are saved in this browser.')+`
      <div class="admin-panel admin-chat${item?' admin-chat--active':''}${item&&chatState.info?' admin-chat--info':''}">
        <div class="admin-chat__inbox">
          <h2>Conversations</h2>
          <form class="admin-chat__filters" data-chat-filter>
            <label class="admin-filter-field">Search<input class="form-control" type="search" name="query" value="${esc(chatState.query)}" placeholder="Names or messages"></label>
            <label class="admin-filter-field">Inbox<select class="form-control" name="filter">${optionList([['all','All Conversations'],['client','Clients'],['vendor','Vendors'],['unread','Unread']],chatState.filter)}</select></label>
          </form>
          <div data-chat-list>${conversationsList(getConversations(chatState.query,chatState.filter))}</div>
        </div>
        ${chatPanel()}
        ${item&&chatState.info?`<aside class="admin-chat__info"><h3>Conversation Details</h3><p>${esc(item.subject)}</p><p>${esc(contact?.name||'Contact')} · ${esc(item.type)}</p><p>${esc(contact?.email||'')}</p>
          ${item.wedding?button('detail','View Wedding',{collection:'weddings',id:item.wedding},'admin-text-button'):''}
          ${button('chat-info','Close Details',{},'admin-text-button')}</aside>`:''}
      </div>`;
  }

  function financeStats(totals = finance()) {
    return statistics([['Total Revenue',money(totals.revenue),'Invoiced'],
      ['Payments Received',money(totals.received),'Recorded installments'],['Outstanding',money(totals.outstanding),`${totals.overdue} overdue invoices`],
      ['Upcoming Installments',money(totals.upcoming),'Open balances due from today']]);
  }

  function transactions(count = 5, filters = {}) {
    const payments = data.payments.filter((item)=>{
      const invoice = record('invoices',item.invoice);
      return invoice && (!filters.invoice || filters.invoice===invoice.id) && (!filters.client || filters.client===invoice.client)
        && (!filters.status || filters.status===invoiceTotals(invoice).status)
        && (!filters.start || item.date>=filters.start) && (!filters.end || item.date<=filters.end);
    }).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,count);
    return payments.length ? `<div class="admin-table-wrap" tabindex="0" role="region" aria-label="Transactions"><table class="admin-table"><thead><tr><th scope="col">Invoice ID</th><th scope="col">Client</th><th scope="col">Transaction Date</th><th scope="col">Amount</th><th scope="col">Payment Method</th><th scope="col">Invoice Status</th></tr></thead>
      <tbody>${payments.map((item)=>{
        const invoice=record('invoices',item.invoice);
        return `<tr><th scope="row">${button('detail',invoice.id,{collection:'invoices',id:invoice.id},'admin-text-button')}</th><td>${esc(nameOf('clients',invoice.client))}</td><td>${dateText(item.date)}</td><td>${money(item.amount)}</td><td>${esc(item.method)}</td><td>${status(invoiceTotals(invoice).status)}</td></tr>`;
      }).join('')}</tbody></table></div>` : empty('No recorded transactions match.');
  }

  function notificationList() {
    const notices = data.notifications.filter((item)=>notificationFilter==='all' || (notificationFilter==='unread'?!item.read:item.category===notificationFilter));
    return notices.length ? `<ul class="admin-notifications" role="list">${notices.map((item)=>`<li${item.read?'':' data-unread'}>
      <div class="admin-notification__heading">${icon('bell')}<strong>${esc(item.category)}</strong><span>${item.read?'Read':'Unread'}</span></div>
      <p>${esc(item.text)}</p><div class="admin-notification__foot">${dateText(item.date)}<div class="admin-row-actions">
        ${button('open-related','Open Record',{collection:item.collection,id:item.record},'admin-text-button')}${!item.read?button('read-notice','Mark as Read',{id:item.id},'admin-text-button'):''}
      </div></div></li>`).join('')}</ul>` : empty('No notifications in this view.');
  }

  function notificationsMarkup() {
    const groups=[...new Set(data.notifications.map((item)=>item.category))];
    return `<div class="admin-filter"><label class="admin-filter-field">Show<select class="form-control" data-notification-filter>${optionList([['all','All Notifications'],['unread','Unread'],...groups],notificationFilter)}</select></label>
      ${button('read-all','Mark All as Read',{},'admin-text-button')}</div><div data-notice-list>${notificationList()}</div>`;
  }

  function activityMarkup() {
    return `<ol class="admin-timeline" role="list">${data.activities.slice(0,8).map((item)=>`<li><span class="admin-timeline__icon">${icon(item.icon)}</span><div>
      <strong>${esc(item.text)}</strong><p>${dateText(item.date)} · <bdi dir="ltr">${esc(item.time)}</bdi>${item.record?` · ${esc(item.record)}`:''}</p>
      ${item.record&&record(item.collection,item.record)?button('open-related','View Record',{collection:item.collection,id:item.record},'admin-text-button'):''}
    </div></li>`).join('')}</ol>`;
  }

  const quickActions = [
    ['edit','Create Wedding',{collection:'weddings'},'heart'],['edit','Add Client',{collection:'clients'},'users'],
    ['edit','Add Vendor',{collection:'vendors'},'vendors'],['edit','Create Invoice',{collection:'invoices'},'receipt'],
    ['edit','Schedule Consultation',{collection:'calendar',type:'Consultation'},'calendar'],['module','Send Message',{view:'messages'},'message'],
    ['edit','Add Blog Article',{collection:'articles'},'book'],['module','Generate Report',{view:'reports'},'report'],
  ];

  function overviewKpis() {
    const today=clockDate();
    const active=data.clients.filter((client)=>client.status==='Active');
    const upcoming=data.weddings.filter((item)=>['Upcoming','Confirmed'].includes(item.status)&&between(item.date,[today,shift(today,30)]));
    const months=Array.from({length:6},(_,i)=>shiftMonth(today,i-5));
    const buckets=(items,dateKey,value=()=>1)=>months.map((month)=>sum(items.filter((item)=>item[dateKey]?.startsWith(month.slice(0,7))),value));
    const revenue=buckets(data.invoices,'issued',(item)=>invoiceTotals(item).total);
    const change = (points, description) => points.at(-2) ? `${points.at(-1)>=points.at(-2)?'+':'−'}${percent(Math.abs(points.at(-1)-points.at(-2)),points.at(-2))}% ${description}` : description;
    const inquiries=buckets(data.bookings,'created');
    const clients=buckets(active,'since');
    const celebrations=Array.from({length:6},(_,i)=>upcoming.filter((item)=>between(item.date,[shift(today,i*5),shift(today,i*5+4+(i===5?1:0))])).length);
    const items=[
      ['Total Weddings',number.format(data.weddings.length),'heart',inquiries,change(inquiries,'inquiries vs prior month')],
      ['Active Clients',number.format(active.length),'users',clients,change(clients,'new active clients vs prior month')],
      ['Total Revenue',currency(finance().revenue),'receipt',revenue,change(revenue,'billed vs prior month')],
      ['Upcoming Celebrations',number.format(upcoming.length),'calendar',celebrations,'Confirmed dates in the next 30 days'],
    ];
    return `<section class="admin-performance" aria-label="Business Performance Overview"><div class="admin-kpis">${items.map(([label,value,glyph,points,copy],i)=>`
      <article class="admin-kpi"><div class="admin-kpi__heading"><h2>${label}</h2><span>${icon(glyph)}</span></div>
      <strong><bdi dir="ltr">${esc(value)}</bdi></strong><p>${esc(copy)}</p><div class="admin-spark">${spark('kpi-'+i,label,points)}</div></article>`).join('')}</div></section>`;
  }

  function overview() {
    const period=reportPeriod();
    const scope=reportData(period,'');
    return `<section class="admin-welcome" aria-label="Welcome to Your Wedding Studio">
      <div class="admin-welcome__copy"><p class="section-label">Your Business at a Glance</p><h1>Welcome Back, <em>Admin.</em></h1>
      <p>Manage extraordinary celebrations, meaningful client relationships, and every beautiful detail from one thoughtfully designed workspace.</p>
      <div class="admin-welcome__date">${icon('calendar')} <time datetime="${clockDate()}">${dateText(clockDate(),'long')}</time><span>Demo workspace</span></div>
      <div class="admin-actions">${button('edit','Create New Wedding',{collection:'weddings'},'btn btn-primary','plus')}${button('go-calendar','View Calendar',{},'btn btn-outline')}</div></div>
      <div class="admin-welcome__art"><img src="../assets/images/journal-masthead-reception.webp" width="1120" height="560" alt="Candlelit wedding reception in a garden conservatory" fetchpriority="high"><span class="admin-welcome__mark"><img src="../assets/images/evera-logo.svg#monogram" width="48" height="48" alt=""></span></div>
    </section>
    ${overviewKpis()}
    <section class="admin-overview__analytics" aria-label="Revenue Performance and Wedding Status">
      ${head('Business Performance','Track billed revenue, operating expenses, and wedding status.')}${reportFilters()}
      <div class="admin-grid admin-grid--weighted">${revenueChart(scope,period)}${weddingStatusChart(data.weddings)}</div>
    </section>
    <section aria-label="Bookings and Package Performance"><div class="admin-grid admin-grid--three">
      ${bookingChart(period)}${packageChart(scope.bookings)}${conversionChart(scope.bookings,period)}
    </div></section>
    ${calendarMarkup()}
    ${tableSection('weddings',{compact:true})}
    ${communicationPreview()}
    <section class="admin-finance" aria-label="Financial Management and Payment Analytics">
      ${head('Financial Overview','Invoice totals and operating expenses.',button('module','Payments & Invoices',{view:'invoices'},'btn btn-outline','arrow'))}${financeStats()}
      <div class="admin-grid admin-grid--two">${collectionChart(scope.invoices)}${expensesChart(scope.expenses)}</div>
      <article class="admin-panel">${head('Recent Transactions','',button('all-transactions','View All Transactions',{},'btn btn-outline'))}${transactions()}</article>
    </section>
    <section aria-label="Vendor Performance">
      <div class="admin-grid admin-grid--weighted"><article class="admin-panel">
        ${head('Vendor Performance','Fictional ratings and current assignments.',button('module','View Vendors',{view:'vendors'},'btn btn-outline'))}
        ${tableMarkup('vendors',data.vendors.slice(0,5),true)}
      </article>${vendorChart(data.weddings)}</div>
    </section>
    ${taskBoard()}
    <section aria-label="Recent Activity and Notifications"><div class="admin-grid admin-grid--two">
      <article class="admin-panel">${head('Recent Activity','')}${activityMarkup()}</article>
      <article class="admin-panel">${head('Important Notifications','')}${notificationsMarkup()}</article></div>
    </section>
    <section aria-label="Business Insights and Quick Actions"><div class="admin-grid admin-grid--weighted">
      ${acquisitionChart(scope.bookings)}<article class="admin-panel">${head('Quick Actions','')}<div class="admin-quick">${quickActions.map(([action,label,values,glyph])=>button(action,label,values,'btn btn-outline',glyph)).join('')}</div></article>
    </div></section>`;
  }

  function reportView() {
    const period=reportPeriod();
    const scope=reportData(period);
    const year=reportData(reportPeriod({...chartFilter,range:'year'}));
    const month=reportData(reportPeriod({...chartFilter,range:'month'}));
    const finish=scope.weddings.filter((item)=>item.status==='Completed').length;
    const today=clockDate();
    const yearStart=today.slice(0,4)+'-01-01';
    const earlier=reportData([shiftMonth(today,-1),shift(monthStart(today),-1)]);
    const priorYear=reportData([shiftMonth(yearStart,-12),shift(yearStart,-1)]);
    const comparison=(current,prior)=>prior ? `${current>=prior?'+':'−'}${percent(Math.abs(current-prior),prior)}%`:'No prior-period data';
    return titleBlock('Reports & Analytics','Use one date range and package filter across the studio’s demo reports.')+
      `<section class="admin-panel">${head('Report Filters','',button('export-report','Export CSV',{},'btn btn-outline','download')+
      button('print','Print Report',{},'btn btn-outline'))}${reportFilters(true)}
      ${statistics([['Invoiced This Month',money(month.totals.revenue),comparison(month.totals.revenue,earlier.totals.revenue)+' vs previous month'],['Invoiced This Year',money(year.totals.revenue),comparison(year.totals.revenue,priorYear.totals.revenue)+' vs previous year'],
      ['Wedding Completion Rate',`<bdi>${percent(finish,scope.weddings.length)}%</bdi>`,`${finish} of ${scope.weddings.length} scheduled projects in range`]])}</section>
      ${['all','finance'].includes(chartFilter.group)?`<section aria-label="Finance Reports" class="admin-grid admin-grid--weighted">${revenueChart(scope,period)}${collectionChart(scope.invoices)}${expensesChart(scope.expenses)}</section>`:''}
      ${['all','operations'].includes(chartFilter.group)?`<section aria-label="Operations Reports" class="admin-grid admin-grid--three">${bookingChart(period)}${weddingStatusChart(scope.weddings)}${vendorChart(scope.weddings)}</section>`:''}
      ${['all','growth'].includes(chartFilter.group)?`<section aria-label="Growth Reports" class="admin-grid admin-grid--three">${packageChart(scope.bookings)}${conversionChart(scope.bookings,period)}${acquisitionChart(scope.bookings)}</section>`:''}`;
  }

  function invoiceView() {
    const scope=reportData(reportPeriod(),'');
    const upcoming=data.invoices.filter((invoice)=>invoice.due>=clockDate()&&invoiceTotals(invoice).balance>0)
      .sort((a,b)=>a.due.localeCompare(b.due)).slice(0,6);
    return titleBlock('Payments & Invoices','Review fictional invoices, installments, and operating expenses.')+
      financeStats()+tableSection('invoices')+
      `<div class="admin-grid admin-grid--two">${collectionChart(scope.invoices)}${expensesChart(scope.expenses)}</div>
      <section class="admin-panel" id="admin-transactions">${head('Transaction History','Payments recorded in the demo workspace.')}<div data-transactions>${transactions(data.payments.length,filtersFor('invoices'))}</div></section>
      <section class="admin-panel">${head('Upcoming Installment Schedule','Open balances ordered by payment due date.')}${upcoming.length?tableMarkup('invoices',upcoming,true):empty('No upcoming installments.')}</section>`+
      tableSection('expenses');
  }

  function summaryFor(key) {
    const source=data[key];
    const count=(status)=>number.format(source.filter((item)=>item.status===status).length);
    if(key==='weddings') return statistics([['Total Weddings',number.format(source.length)],['In Planning',count('In Planning')],['Confirmed',count('Confirmed')],['Completed',count('Completed')]]);
    if(key==='clients') return statistics([['Total Clients',number.format(source.length)],['Active Clients',count('Active')],['New Clients',count('New')],['Completed Projects',number.format(data.weddings.filter((item)=>item.client&&item.status==='Completed').length)]]);
    if(key==='bookings') return statistics([['New Inquiries',count('Inquiry')],['Pending Consultations',count('Consultation')],['Confirmed Bookings',count('Confirmed')],['Cancelled Bookings',count('Cancelled')]]);
    if(key==='vendors') return statistics([['Total Vendors',number.format(source.length)],['Available',count('Available')],['Limited',count('Limited')],['Vendor Categories',number.format(new Set(source.map((item)=>item.category)).size)]]);
    return '';
  }

  function formField(spec,value, prefix = 'admin-input') {
    const inputId = `${prefix}-${spec.key}`;
    const common = `id="${inputId}" name="${spec.key}"${spec.required?' required':''}`;
    if (spec.type==='checkbox') return `<label class="admin-check" for="${inputId}"><input ${common} type="checkbox"${value?' checked':''}> ${esc(spec.label)}</label>`;
    let input;
    if (['select','relation','image'].includes(spec.type)) {
      input=`<select class="form-control" ${common}>${optionList(choicesFor(spec),value,spec.required?'Choose an option':'None selected')}</select>`;
    } else if (spec.type==='textarea') {
      input=`<textarea class="form-control" ${common} rows="4" maxlength="${spec.maxLength||2400}">${esc(value)}</textarea>`;
    } else {
      const limits=spec.type==='number' ? ` min="${spec.min??0}" max="${spec.max??999999999}" step="${spec.step||'1'}"` : '';
      input=`<input class="form-control" ${common} type="${spec.type}" value="${esc(value)}"${limits} maxlength="200"${['number','email','date','time'].includes(spec.type)||spec.key==='phone'?' dir="ltr"':''}>`;
    }
    return `<label class="admin-editor__field${spec.type==='textarea'?' admin-editor__field--wide':''}" for="${inputId}"><span>${esc(spec.label)}${spec.required?' <span aria-hidden="true">*</span>':''}</span>${input}</label>`;
  }

  function editorForm(fields, values, extras = '', submitLabel = 'Save Record') {
    return `<form class="admin-editor" data-dialog-form>
      <div class="admin-editor__grid">${fields.map((spec)=>formField(spec,values[spec.key])).join('')}</div>
      ${extras}<p class="admin-form-feedback" data-editor-error aria-live="polite"></p>
      <div class="admin-actions admin-dialog__actions">${button('close-dialog','Cancel')}<button type="submit" class="btn btn-primary">${esc(submitLabel)}</button></div>
    </form>`;
  }

  let dialogSubmit;
  let editorState;

  function openDialog(title, content, onSubmit = null) {
    if (!dialog.open) returnFocus=document.activeElement;
    dialog.querySelector('h2').textContent=title;
    dialogBody.innerHTML=content;
    dialogSubmit=onSubmit;
    if (!dialog.open) dialog.showModal();
    dialogBody.querySelector('[data-initial-focus], .admin-editor input:not([type="checkbox"]), .admin-editor select, .admin-editor textarea, .admin-actions button')?.focus();
  }

  function dialogError(message, fieldName) {
    const error=dialogBody.querySelector('[data-editor-error]');
    if (error) error.textContent=message;
    if (fieldName) dialogBody.querySelector(`[name="${CSS.escape(fieldName)}"]`)?.focus();
  }

  function readEditor(form, fields, report = dialogError) {
    const input = new FormData(form);
    const values = {};
    for (const spec of fields) {
      const raw=String(input.get(spec.key)||'').trim();
      if (spec.required && !raw) {
        report(`Enter a value for ${spec.label.toLowerCase()}.`,spec.key);
        return null;
      }
      if (raw && ['select','relation','image'].includes(spec.type) && !choicesFor(spec).some((choice)=>(Array.isArray(choice)?choice[0]:choice)===raw)) {
        report(`Choose an available ${spec.label.toLowerCase()}.`,spec.key);
        return null;
      }
      if (spec.type==='email' && raw && !/@(?:(?:[a-z0-9-]+\.)+(?:example|test|invalid)|(?:[a-z0-9-]+\.)*example\.(?:com|org|net))$/i.test(raw)) {
        report('Use a fictional address such as name@atelier.example.',spec.key);
        return null;
      }
      values[spec.key]=spec.type==='checkbox'?input.has(spec.key) : spec.type==='number'?Number(raw||0):raw;
    }
    return values;
  }

  function invoiceLine(line = {}) {
    const include = (label,name,type,value,attributes='')=>`<label class="admin-editor__field"><span>${label}</span><input class="form-control" type="${type}" name="${name}" value="${esc(value)}" ${attributes} required></label>`;
    return `<div class="admin-invoice__line">${include('Service or item','line-name','text',line.name,'maxlength="180"')}
      ${include('Quantity','line-quantity','number',line.quantity??1,'min="1" max="10000" step="1"')}
      ${include('Unit price','line-unit','number',line.unit??'','min="0" max="999999999" step=".01"')}
      ${iconButton('remove-line','Remove item','x')}</div>`;
  }

  function invoiceLines(form) {
    return [...form.querySelectorAll('.admin-invoice__line')].map((row)=>({
      name:row.querySelector('[name="line-name"]').value.trim(),
      quantity:Number(row.querySelector('[name="line-quantity"]').value),
      unit:Number(row.querySelector('[name="line-unit"]').value),
    }));
  }

  function renderLiveInvoice(form) {
    const total=form.querySelector('[data-live-invoice]');
    if (!total) return;
    const info=invoiceTotals({ id:editorState?.id||'',lines:invoiceLines(form),discount:form.elements.discount.value,tax:form.elements.tax.value,due:form.elements.due.value });
    total.innerHTML=statistics([['Subtotal',money(info.subtotal)],['Tax',money(info.tax)],['Invoice Total',money(info.total)],['Balance',money(info.balance)]]);
    const rows=form.querySelectorAll('.admin-invoice__line');
    rows.forEach((row)=>{row.querySelector('[data-action="remove-line"]').disabled=rows.length<2;});
  }

  function editRecord(key,idValue, parameters = {}) {
    const config=models[key];
    if (!config) return;
    const existing=record(key,idValue);
    const values=existing||Object.fromEntries(config.fields.map((spec)=>[spec.key,
      spec.type==='date'?key==='invoices'&&spec.key==='due'?shift(clockDate(),14):key==='calendar'?calendarState.date:clockDate()
        :spec.type==='time'?'10:00':spec.type==='select'?spec.values[0]:'']));
    if (!existing && key==='calendar' && eventTypes.includes(parameters.type)) values.type=parameters.type;
    if (!existing && key==='bookings') values.status='Inquiry';
    editorState={ key,id:existing?.id };
    let extras='';
    if(key==='invoices') extras=`<fieldset class="admin-invoice-items"><legend>Service Line Items</legend>
      <div data-invoice-lines>${(existing?.lines||[{}]).map(invoiceLine).join('')}</div>${button('add-line','Add Line Item',{},'btn btn-outline','plus')}<div data-live-invoice></div></fieldset>`;
    if(key==='gallery'||key==='decor') extras=`<label class="admin-editor__field">Preview a local photograph <input class="form-control" type="file" name="local-image" accept="image/jpeg,image/png,image/webp" data-local-image></label>
      <img class="admin-editor__preview" alt="Local photo preview" width="640" height="400" hidden data-local-preview><p class="admin-editor__hint">Local file previews last for this visit. The selected studio image is saved with the demo metadata.</p>`;
    if(['services','packages','articles'].includes(key)) extras+='<p class="admin-editor__hint">Changes apply to this demo workspace.</p>';
    const action=key==='articles'?'Save Draft':existing?'Save Changes':`Save ${config.singular}`;
    openDialog(existing?`Edit ${config.singular}`:`${['bookings','invoices','articles','packages'].includes(key)?'Create':'Add'} ${config.singular}`,
      editorForm(config.fields,values,extras,action),(form)=>saveRecord(key,existing,form));
    if(key==='invoices') renderLiveInvoice(dialogBody.querySelector('form'));
  }

  function saveRecord(key,existing,form) {
    const config=models[key];
    const values=readEditor(form,config.fields);
    if (!values) return;
    if ((key==='invoices'||key==='bookings') && values.wedding) {
      const linked=record('weddings',values.wedding);
      if (linked?.client && linked.client!==values.client) {
        dialogError('Choose the client associated with this wedding.','client');
        return;
      }
    }
    if (key==='invoices') {
      values.lines=invoiceLines(form);
      if (!values.lines.every((line)=>line.name&&line.quantity>=1&&line.unit>=0)) {
        dialogError('Enter a name, quantity, and unit price for each item.','line-name');
        return;
      }
      if (values.due<values.issued) { dialogError('The payment due date must be on or after the issue date.','due');return; }
      const amounts=invoiceTotals({...values,id:existing?.id});
      if (values.discount>amounts.subtotal) { dialogError('The discount must be within the line item subtotal.','discount');return; }
      if (amounts.total<amounts.paid) { dialogError('The invoice total must cover payments already recorded.','discount');return; }
    }
    if (key==='bookings') {
      const stage=bookingStatuses.indexOf(values.status);
      const today=clockDate();
      if (values.created>today) { dialogError('Use today or an earlier date for the inquiry.','created');return; }
      ['consultation','proposal','confirmed','completed'].forEach((step,i)=>{
        if (stage>=i+1 && values.status!=='Cancelled') values[step]=existing?.[step]||today;
      });
    }
    const item=existing||{id:nextId(key)};
    if (key==='weddings' && !existing) item.vendorIds=[];
    if (key==='articles') values.status='Draft';
    if ((key==='gallery'||key==='decor') && form.elements['local-image']?.files[0]) {
      const file=form.elements['local-image'].files[0];
      if (!['image/png','image/jpeg','image/webp'].includes(file.type)) { dialogError('Select a JPEG, PNG, or WebP photo.');return; }
      if (previews.has(item.id)) URL.revokeObjectURL(previews.get(item.id));
      previews.set(item.id,URL.createObjectURL(file));
    }
    if ((key==='packages'||key==='gallery') && values.featured) data[key].forEach((other)=>{other.featured=false;});
    Object.assign(item,values);
    if (!existing) data[key].unshift(item);
    if (key==='weddings') syncWeddingDate(item);
    dialog.close();
    saveChange(existing?`${config.singular} updated in the demo.`:`Demo ${config.singular.toLowerCase()} created.`,key,item);
  }

  function recordDetails(key,item, excluded = []) {
    return `<dl class="admin-detail-list">${models[key].fields.filter((spec)=>!excluded.includes(spec.key)&&!['image','body'].includes(spec.key)).map((spec)=>
      `<div><dt>${esc(spec.label)}</dt><dd>${formatCell(key,item,spec.key)}</dd></div>`).join('')}</dl>`;
  }

  function recordLinks(items, key, emptyCopy) {
    return items.length ? `<ul class="admin-linked" role="list">${items.slice(0,10).map((item)=>`<li>${button('detail',item.name||item.id,{collection:key,id:item.id},'admin-text-button')}${item.date?dateText(item.date):item.due?dateText(item.due):''}</li>`).join('')}</ul>`
      : `<p class="admin-editor__hint">${esc(emptyCopy)}</p>`;
  }

  function invoiceDetail(invoice) {
    const amounts=invoiceTotals(invoice);
    return `<article class="admin-print-invoice"><p class="section-label">ÉVERA · Demo Invoice</p><h3>${esc(invoice.id)}</h3>${recordDetails('invoices',invoice,['discount','tax'])}
      <div class="admin-table-wrap" tabindex="0" role="region" aria-label="Invoice items"><table class="admin-table"><thead><tr><th scope="col">Service</th><th scope="col">Quantity</th><th scope="col">Unit Price</th><th scope="col">Total</th></tr></thead>
      <tbody>${invoice.lines.map((line)=>`<tr><th scope="row">${esc(line.name)}</th><td>${Number(line.quantity)}</td><td>${money(line.unit)}</td><td>${money(line.quantity*line.unit)}</td></tr>`).join('')}</tbody></table></div>
      ${statistics([['Subtotal',money(amounts.subtotal)],['Discount',money(amounts.discount)],['Tax',money(amounts.tax)],['Invoice Total',money(amounts.total)],['Paid',money(amounts.paid)],['Remaining',money(amounts.balance)]])}
      <div>${status(amounts.status)}</div><h3>Installment History</h3>
      ${transactions(data.payments.length,{invoice:invoice.id})}</article>`;
  }

  function detailRecord(key,idValue) {
    const item=record(key,idValue);
    const config=models[key];
    if (!item||!config) return;
    const actions=[button('edit','Edit '+config.singular,{collection:key,id:item.id},'btn btn-primary')];
    let content=recordDetails(key,item);
    if (item.image) content=thumb(item,'admin-detail-photo')+content;
    if (key==='weddings') {
      content+=`<div class="admin-detail-groups">
        <section><h3>Planning Checklist</h3>${recordLinks(data.tasks.filter((task)=>task.wedding===item.id),'tasks','No tasks assigned yet.')}</section>
        <section><h3>Wedding Timeline</h3>${recordLinks(data.calendar.filter((event)=>event.wedding===item.id),'calendar','No events scheduled yet.')}</section>
        <section><h3>Vendor Assignments</h3>${recordLinks(data.vendors.filter((vendor)=>item.vendorIds.includes(vendor.id)),'vendors','No vendors assigned yet.')}</section>
        <section><h3>Payment Schedule</h3>${recordLinks(data.invoices.filter((bill)=>bill.wedding===item.id),'invoices','No invoices assigned yet.')}</section></div>`;
      actions.push(button('assign-planner','Assign Planner',{id:item.id}),button('record-status','Update Status',{collection:key,id:item.id}));
      if (item.id===clientScope.wedding && item.client===clientScope.client && clientBridge) {
        const shared=clientBridge;
        content+=`<section class="admin-detail-groups" aria-label="Client demo updates"><h3>Client Demo Updates</h3>
          <p>${shared.guests.filter((guest)=>guest.invitation==='Invited').length} invited · ${shared.tasks.filter((task)=>task.done).length} personal tasks complete</p>
          ${shared.requests.length?`<ul class="admin-linked" role="list">${shared.requests.slice(0,10).map((request)=>`<li>
            <strong>${esc(request.kind)}${request.subject?` · ${esc(request.subject)}`:''}</strong><span>${esc(request.note)}</span>${dateText(request.date)}
          </li>`).join('')}</ul>`:'<p>No client requests yet.</p>'}</section>`;
      }
    }
    if (key==='clients') {
      content+=`<div class="admin-detail-groups">
        <section><h3>Wedding Projects</h3>${recordLinks(data.weddings.filter((wedding)=>wedding.client===item.id),'weddings','No related projects yet.')}</section>
        <section><h3>Consultation History</h3>${recordLinks(data.bookings.filter((booking)=>booking.client===item.id),'bookings','No consultations yet.')}</section>
        <section><h3>Payment Summary</h3>${recordLinks(data.invoices.filter((bill)=>bill.client===item.id),'invoices','No invoices recorded.')}</section>
        <section><h3>Communication History</h3>${conversationsList(data.conversations.filter((thread)=>thread.type==='Client'&&thread.contact===item.id))}</section></div>`;
      actions.push(button('message-contact','Message Client',{collection:key,id:item.id}));
    }
    if (key==='vendors') {
      content+=`<h3>Assignment History</h3>${recordLinks(data.weddings.filter((wedding)=>wedding.vendorIds.includes(item.id)),'weddings','No assignments recorded.')}`;
      actions.push(button('assign-resource','Manage Wedding Assignment',{collection:key,id:item.id}),button('message-contact','Message Vendor',{collection:key,id:item.id}));
    }
    if(key==='bookings') actions.push(button('booking-confirm','Confirm Booking',{id:item.id}),button('reschedule','Reschedule',{id:item.id}),button('booking-cancel','Cancel Booking',{id:item.id}));
    if(key==='decor') {
      content+=`<h3>Associated Wedding Projects</h3>${recordLinks(data.weddings.filter((wedding)=>wedding.decor===item.id),'weddings','No weddings use this theme yet.')}`;
      actions.push(button('assign-resource','Assign to Wedding',{collection:key,id:item.id}));
    }
    if(['services','packages','decor'].includes(key)) actions.push(button('toggle-availability',item.status==='Inactive'?'Enable':'Disable',{collection:key,id:item.id}));
    if(key==='packages'||key==='gallery') actions.push(button('feature',item.featured?'Remove Featured Selection':'Set as Featured',{collection:key,id:item.id}));
    if(key==='invoices') {
      content=invoiceDetail(item);
      if(invoiceTotals(item).balance>0) actions.push(button('record-payment','Record Demo Payment',{id:item.id}));
      actions.push(button('print-invoice','Print Invoice',{id:item.id}));
    }
    if(key==='articles') {
      content=`<article class="admin-editorial-preview">${thumb(item,'admin-detail-photo')}<p class="section-label">${esc(item.category)}</p><h3>${esc(item.name)}</h3>
        <p>${esc(item.author)} · ${dateText(item.date)} · ${esc(item.status)}</p><p>${esc(item.excerpt)}</p><div class="admin-article-body">${esc(item.body)}</div></article>`;
      if(item.status==='Draft') actions.push(button('publish','Simulate Publish',{id:item.id}));
    }
    actions.push(button('delete','Delete '+config.singular,{collection:key,id:item.id},'btn btn-outline admin-danger'));
    openDialog(key==='invoices'?item.id:item.name||config.singular,`${content}<div class="admin-actions admin-dialog__actions">${actions.join('')}</div>`);
  }

  function smallEditor(title,fields,values,commit, submitLabel = 'Save Changes') {
    openDialog(title,editorForm(fields,values,'',submitLabel),(form)=>{
      const result=readEditor(form,fields);
      if(result) commit(result);
    });
  }

  function confirm(title,copy,label,commit) {
    openDialog(title,`<p>${esc(copy)}</p><form data-dialog-form><div class="admin-actions admin-dialog__actions">
      <button class="btn btn-outline" type="button" data-action="close-dialog" data-initial-focus>Cancel</button>
      <button class="btn btn-primary" type="submit">${esc(label)}</button></div></form>`,commit);
  }

  function deleteRecord(key,item) {
    confirm(`Delete ${models[key].singular}?`, `${item.name||item.id} will be removed from the demo. Related records will be updated.`,'Delete Record',()=>{
      data[key]=data[key].filter((entry)=>entry.id!==item.id);
      if(key==='weddings') data.calendar=data.calendar.filter((event)=>event.wedding!==item.id||!event.automatic);
      const unlink={ weddings:'wedding',clients:'client',packages:'package',decor:'decor' }[key];
      if(unlink) collections.forEach((collection)=>data[collection].forEach((entry)=>{if(entry[unlink]===item.id) entry[unlink]='';}));
      if(key==='vendors') data.weddings.forEach((wedding)=>{wedding.vendorIds=wedding.vendorIds.filter((vendor)=>vendor!==item.id);});
      if(key==='invoices') data.payments=data.payments.filter((payment)=>payment.invoice!==item.id);
      if(key==='clients'||key==='vendors') {
        const type=key==='clients'?'Client':'Vendor';
        const removed = new Set(data.conversations.filter((conversation)=>conversation.type===type&&conversation.contact===item.id).map((conversation)=>conversation.id));
        data.conversations=data.conversations.filter((conversation)=>!removed.has(conversation.id));
        data.messages=data.messages.filter((message)=>!removed.has(message.conversation));
      }
      data.notifications=data.notifications.filter((notice)=>notice.collection!==key||notice.record!==item.id);
      if(previews.has(item.id)) URL.revokeObjectURL(previews.get(item.id));
      previews.delete(item.id);
      dialog.close();
      saveChange(`Demo ${models[key].singular.toLowerCase()} deleted.`,key);
    });
  }

  function assignResource(key,item) {
    const fields=[relation('wedding','Wedding project','weddings',true)];
    if(key==='vendors') fields.push(options('assignment','Assignment action',['Assign Vendor','Remove Vendor']));
    smallEditor(key==='vendors'?'Manage Vendor Assignment':'Assign Decor Theme',fields,{assignment:'Assign Vendor'},(values)=>{
      const wedding=record('weddings',values.wedding);
      if(!wedding) return;
      if (key==='vendors') wedding.vendorIds=values.assignment==='Remove Vendor'?wedding.vendorIds.filter((vendor)=>vendor!==item.id):[...new Set([...wedding.vendorIds,item.id])];
      else wedding.decor=item.id;
      dialog.close();
      saveChange(key==='vendors'?'Demo vendor assignment updated.':'Demo decor assignment updated.','weddings',wedding);
    });
  }

  function recordPayment(invoice) {
    const {balance}=invoiceTotals(invoice);
    if (balance<=0) return;
    const fields=[field('amount','Installment amount','number',{min:.01,max:balance,step:'.01',required:true}),dateField('date','Payment date'),
      options('method','Recorded payment method',['Bank transfer','Demo cheque','Cash','Other'])];
    smallEditor('Record Demo Payment',fields,{amount:balance,date:clockDate(),method:'Bank transfer'},(values)=>{
      if(values.date>clockDate()) {dialogError('Use today or an earlier payment date.','date');return;}
      if(values.amount<=0||values.amount>invoiceTotals(invoice).balance) {dialogError('Enter an amount within the remaining balance.','amount');return;}
      data.payments.push({id:nextId('payments'),invoice:invoice.id,...values});
      dialog.close();
      saveChange('Demo installment recorded.','invoices',invoice);
    },'Record Payment');
  }

  const account=[field('admin','Administrator name','text',{required:true}),field('role','Role label'),field('studio','Studio name','text',{required:true}),demoEmail,demoPhone,
      options('currency','Demo currency',['INR','USD','EUR','GBP','AED']),options('dateFormat','Date format',[['long','25 November 2026'],['short','25 Nov 2026'],['iso','2026-11-25']]),
      field('notifications','Show notification count in header','checkbox')];

  function settingsView() {
    return titleBlock('Settings','Manage the studio profile, display preferences, and fictional workspace data.')+
      `<div class="admin-grid admin-grid--weighted"><section class="admin-panel" id="admin-profile-settings">
        ${head('Studio Profile','Use fictional contact details for the demo.')}<form class="admin-editor" data-settings-form>
        <div class="admin-editor__grid">${account.map((spec)=>formField(spec,data.settings[spec.key],'admin-settings')).join('')}</div>
        <p class="admin-editor__hint">Currency changes the display denomination for the demo amounts. Date formatting applies throughout the workspace.</p>
        <p class="admin-form-feedback" data-settings-error role="status"></p><button class="btn btn-primary" type="submit">Save Settings</button></form></section>
        <div class="admin-stack"><section class="admin-panel">${head('Appearance','Changes apply to the site and dashboard.')}
          <div class="admin-appearance">${button('appearance','Light Mode',{option:'light'},'btn btn-outline','sun')}${button('appearance','Dark Mode',{option:'dark'},'btn btn-outline','moon')}
          ${button('appearance','Left to Right',{option:'ltr'},'btn btn-outline','direction')}${button('appearance','Right to Left',{option:'rtl'},'btn btn-outline','direction')}</div></section>
          <section class="admin-panel">${head('Demonstration Data','Restore the sample records and studio settings.')}${button('reset-demo','Reset Demo Data',{},'btn btn-outline admin-danger')}</section></div></div>`;
  }

  function navigation() {
    const markup=navGroups.map(([title,items])=>`<div class="admin-nav-group"><p>${esc(title)}</p><ul role="list">${items.map(([key,label,glyph])=>
      `<li>${key==='logout'? `<button class="admin-nav__link" type="button" data-action="logout" title="${esc(label)}">${icon(glyph)}<span>${esc(label)}</span></button>`
        : `<a class="admin-nav__link" href="#${key}" data-action="module" data-view="${key}" title="${esc(label)}">${icon(glyph)}<span>${esc(label)}</span>${key==='messages'?'<bdi class="admin-nav__unread" data-admin-unread hidden></bdi>':''}</a>`}</li>`).join('')}</ul></div>`).join('');
    app.querySelector('[data-admin-nav]').innerHTML=markup;
    app.querySelector('[data-admin-mobile-nav]').innerHTML=markup;
  }

  function updateNavigation() {
    app.querySelector('[data-admin-current]').textContent=viewLabels[view];
    app.querySelectorAll('.admin-nav__link[data-view]').forEach((link)=>{
      if(link.dataset.view===view) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    const mail=sum(data.conversations,conversationUnread);
    const alerts=data.notifications.filter((item)=>!item.read).length;
    app.querySelectorAll('[data-admin-unread],[data-admin-alerts]').forEach((badge)=>{
      const isAlert=badge.hasAttribute('data-admin-alerts');
      const count=isAlert?alerts:mail;
      badge.textContent=number.format(count);
      badge.hidden=!count || (isAlert&&!data.settings.notifications);
      const control=badge.closest('button');
      if(control) control.setAttribute('aria-label',`${isAlert?'Notifications':'Messages'}${count&&(!isAlert||data.settings.notifications)?`, ${count} unread`:''}`);
    });
    app.querySelector('.admin-profile .admin-avatar').textContent=initials(data.settings.admin);
  }

  function applyAppearance() {
    workspace.querySelectorAll('[data-action="appearance"]').forEach((button)=>{
      button.setAttribute('aria-pressed',String([root.dataset.theme,root.dir].includes(button.dataset.option)));
    });
  }

  function refresh() {
    clearCharts();
    let content;
    if (view==='overview') content=overview();
    else if (view==='messages') content=renderMessages();
    else if (view==='reports') content=reportView();
    else if (view==='settings') content=settingsView();
    else if (view==='invoices') content=invoiceView();
    else if (models[view]) {
      content=titleBlock(viewLabels[view],models[view].description)+summaryFor(view)+tableSection(view);
      if(view==='bookings') content+=calendarMarkup();
    }
    workspace.innerHTML=content||'';
    workspace.dataset.view=view;
    updateNavigation();
    applyAppearance();
    mountCharts();
    const chat=workspace.querySelector('[data-chat-history]');
    if(chat) chat.scrollTop=chat.scrollHeight;
  }

  function navigate(next, push = true, focus = true) {
    if(!Object.hasOwn(viewLabels,next)||next==='logout') next='overview';
    if(drawer.open) drawer.close();
    if(searchDialog.open) searchDialog.close();
    if(dialog.open) dialog.close();
    app.querySelector('[data-admin-profile]').open=false;
    if(next===view && workspace.dataset.view) return;
    view=next;
    if(push && window.location.hash!==`#${next}`) history.pushState(null,'',`#${next}`);
    refresh();
    if(focus) workspace.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }

  function focusSection(selector) {
    const target=workspace.querySelector(selector);
    if(!target)return;
    if(!target.hasAttribute('tabindex')) target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
  }

  function renderTable(key) {
    const mount=workspace.querySelector(`[data-table-results="${CSS.escape(key)}"]`);
    if(mount) mount.innerHTML=tableResults(key);
    const history=view==='invoices'&&key==='invoices'?workspace.querySelector('[data-transactions]'):null;
    if(history) history.innerHTML=transactions(data.payments.length,filtersFor('invoices'));
  }

  function replaceCalendar(focus = '') {
    const mount=workspace.querySelector('[data-calendar-section]');
    if(!mount)return;
    mount.outerHTML=calendarMarkup();
    const control=focus&&workspace.querySelector(focus);
    if(control){
      control.focus({preventScroll:true});
      if(control.matches('.admin-calendar__day'))control.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    }
  }

  function replaceTaskBoard(focus = '') {
    const mount=workspace.querySelector('[data-task-section]');
    if(!mount)return;
    mount.outerHTML=taskBoard();
    if(focus) workspace.querySelector(focus)?.focus({preventScroll:true});
  }

  function moveTask(item,next) {
    if(!item||!taskStatuses.includes(next)||item.status===next)return;
    item.status=next;
    activity('Demo task status updated.','tasks',item);
    persist();
    refresh();
    workspace.querySelector(`[data-task-move="${CSS.escape(item.id)}"]`)?.focus({preventScroll:true});
    notify('Demo task status updated.');
  }

  function selectConversation(item) {
    if(!item)return;
    item.unread=0;
    item.clientRead=clientMessages(item).map((message)=>message.id);
    chatState.selected=item.id;
    chatState.info=false;
    persist();
    if(view==='messages') refresh();
    else navigate('messages');
    workspace.querySelector('.admin-chat__head h2')?.setAttribute('tabindex','-1');
    workspace.querySelector('.admin-chat__head h2')?.focus({preventScroll:true});
  }

  function messageContact(key,item) {
    const type=key==='clients'?'Client':'Vendor';
    let conversation=data.conversations.find((entry)=>entry.contact===item.id&&entry.type===type);
    if(!conversation) {
      const wedding=data.weddings.find((wedding)=>type==='Client'?wedding.client===item.id:wedding.vendorIds.includes(item.id));
      conversation={id:nextId('conversations'),contact:item.id,type,wedding:wedding?.id||'',subject:'Studio correspondence',unread:0};
      data.conversations.unshift(conversation);
    }
    dialog.close();
    selectConversation(conversation);
  }

  function sendMessage(form) {
    const active=record('conversations',chatState.selected);
    if(!active)return;
    const text=form.elements.text.value.trim();
    const file=form.querySelector('[data-chat-file]').files[0];
    if(!text&&!file) {
      form.querySelector('[data-chat-file-label]').textContent='Write a message or attach a local file.';
      form.elements.text.focus();
      return;
    }
    const now=new Date();
    const item={id:nextId('messages'),conversation:active.id,from:'studio',date:day(now),time:now.toTimeString().slice(0,5),text:text||'Demo attachment'};
    if(file) attachmentNames.set(item.id,file.name);
    data.messages.push(item);
    saveChange('Message added to the demo conversation.','messages',active);
    workspace.querySelector('#admin-chat-message')?.focus({preventScroll:true});
  }

  function showNotifications() {
    openDialog('Studio Notifications',notificationsMarkup());
  }

  function refreshNotices() {
    app.querySelectorAll('[data-notice-list]').forEach((list)=>{list.innerHTML=notificationList();});
    app.querySelectorAll('[data-notification-filter]').forEach((select)=>{select.value=notificationFilter;});
    updateNavigation();
  }

  function openRelated(key,idValue) {
    if(key==='messages') { if(dialog.open)dialog.close();selectConversation(record('conversations',idValue));return; }
    if(!models[key]||!record(key,idValue)) {notify('This demo record is unavailable.');return;}
    detailRecord(key,idValue);
  }

  function searchableRecords(query) {
    const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if(!terms.length)return [];
    const match=(values)=>terms.every((needle)=>values.join(' ').toLowerCase().includes(needle));
    const keys=['weddings','clients','vendors','bookings','invoices'];
    const results=keys.flatMap((key)=>data[key].filter((item)=>match([item.id,item.name,item.venue,item.category,item.email,item.notes,item.status,
      item.client?nameOf('clients',item.client):'',item.wedding?nameOf('weddings',item.wedding):''])).slice(0,4)
      .map((item)=>({key,id:item.id,label:item.name||`${item.id} · ${nameOf('clients',item.client)}`,group:models[key].singular})));
    results.push(...getConversations(query).slice(0,4).map((item)=>({key:'messages',id:item.id,label:`${conversationName(item)} · ${item.subject}`,group:'Message'})));
    return results.slice(0,14);
  }

  function showSearch(area) {
    const input=area.querySelector('input');
    const results=area.querySelector('[data-admin-search-results]');
    const value=input.value.trim();
    if(!value){
      results.hidden=area.classList.contains('admin-topbar__search');
      results.innerHTML=results.hidden?'':'<p class="admin-search__hint">Search projects, clients, vendors, bookings, invoices, or conversations.</p>';
      return;
    }
    const found=searchableRecords(value);
    results.hidden=false;
    results.innerHTML=`<p class="admin-search__hint" role="status">${found.length? `${found.length} matching ${found.length===1?'record':'records'}`:'No matching records.'}</p>
      ${found.length?`<ul role="list">${found.map((item)=>`<li><button type="button" data-action="search-result" data-collection="${item.key}" data-id="${esc(item.id)}"><strong>${esc(item.label)}</strong><span>${esc(item.group)}</span></button></li>`).join('')}</ul>`:''}`;
  }

  function exportCsv(filename, header, rows) {
    function encode(value) {
      let entry=String(value??'');
      if(typeof value==='string'&&/^\s*[=+\-@\t\r\n]/.test(entry)) entry="'"+entry;
      return '"'+entry.replaceAll('"','""')+'"';
    }
    const content=[header,...rows].map((row)=>row.map(encode).join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');
    link.href=url;
    link.download=filename;
    link.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    notify('Demo CSV exported.');
  }

  function exportReport() {
    const period=reportPeriod();
    const scope=reportData(period);
    const headers=['Category','Metric','Value','From','Through','Currency'];
    const values=[
      ['Finance','Total revenue',scope.totals.revenue], ['Finance','Expenses',scope.totals.costs], ['Finance','Net profit',scope.totals.profit],
      ['Finance','Payments received',scope.totals.received],['Finance','Outstanding',scope.totals.outstanding],
      ...expenseCategories.map((category)=>['Finance',`${category} expenses`,sum(scope.expenses.filter((item)=>item.category===category),(item)=>item.amount)]),
      ...weddingStatuses.map((status)=>['Operations',status,scope.weddings.filter((item)=>item.status===status).length]),
      ...['Fully Paid','Partially Paid','Pending','Overdue'].map((status)=>['Finance',`${status} invoices`,scope.invoices.filter((item)=>invoiceTotals(item).status===status).length]),
      ...vendorCategories.map((category)=>['Operations',`${category} assignments`,sum(scope.weddings,(item)=>item.vendorIds.filter((id)=>record('vendors',id)?.category===category).length)]),
      ...data.packages.filter((item)=>!chartFilter.package||item.id===chartFilter.package).map((item)=>['Growth',`${item.name} confirmed bookings`,scope.bookings.filter((booking)=>booking.package===item.id&&bookingStage(booking)>=3).length]),
      ...sources.map((source)=>['Growth',source,scope.bookings.filter((item)=>item.source===source).length]),
      ['Growth','Inquiry conversion (%)',percent(scope.bookings.filter((item)=>bookingStage(item)>=3).length,scope.bookings.length)],
    ];
    const selection=chartFilter.group==='all'?values:values.filter(([group])=>group.toLowerCase()===chartFilter.group);
    exportCsv('evera-demo-report.csv',headers,selection.map((item)=>[...item,...period,item[0]==='Finance'&&!item[1].endsWith(' invoices')?data.settings.currency:'']));
  }

  let sidebarCollapsed=false;
  try{
    sidebarCollapsed=localStorage.getItem('evera-admin-sidebar')==='collapsed';
    sessionStorage.setItem('evera-admin-demo-session','active');
  }catch{}

  function syncSidebar() {
    const toggle=app.querySelector('[data-action="toggle-sidebar"]');
    app.toggleAttribute('data-sidebar-collapsed',sidebarCollapsed);
    toggle.setAttribute('aria-expanded',String(desktop.matches?!sidebarCollapsed:drawer.open));
    toggle.setAttribute('aria-controls',desktop.matches?'admin-sidebar':'admin-mobile-drawer');
    toggle.setAttribute('aria-label',desktop.matches?(sidebarCollapsed?'Expand navigation':'Collapse navigation'):'Open navigation');
  }

  function printView(kind) {
    let printSurface;
    if(kind==='invoice'){
      const invoice=dialogBody.querySelector('.admin-print-invoice');
      if(!invoice)return;
      printSurface=document.createElement('div');
      printSurface.className='admin-print-surface';
      const copy=invoice.cloneNode(true);
      copy.querySelectorAll('button').forEach((button)=>button.replaceWith(document.createTextNode(button.textContent)));
      printSurface.append(copy);
      app.append(printSurface);
    }
    const opened=[...workspace.querySelectorAll('.admin-chart__values:not([open])')];
    app.dataset.print=kind;
    if(kind==='report') opened.forEach((details)=>{details.open=true;});
    window.addEventListener('afterprint',()=>{
      printSurface?.remove();
      if(kind==='report')opened.forEach((details)=>{details.open=false;});
      delete app.dataset.print;
    },{once:true});
    window.print();
  }

  function applyReportFilters(form) {
    const values=new FormData(form);
    const range=values.get('range');
    const start=String(values.get('start')||'');
    const end=String(values.get('end')||'');
    if(range==='custom'&&(!start||!end||start>end)){
      form.querySelector('[data-filter-error]').textContent='Choose a start date on or before the end date.';
      return;
    }
    chartFilter={range,start,end,package:values.get('package')??chartFilter.package,group:values.get('group')??chartFilter.group};
    refresh();
    workspace.querySelector('[data-report-filter] select')?.focus({preventScroll:true});
  }

  function clickAction(event,control) {
    const {action,collection,id,view:target}=control.dataset;
    const item=record(collection,id);
    if(action!=='module'&&action!=='toggle-sidebar') app.querySelector('[data-admin-profile]').open=false;
    switch(action){
      case 'module': event.preventDefault();navigate(target);break;
      case 'toggle-sidebar':
        if(desktop.matches){
          sidebarCollapsed=!sidebarCollapsed;
          try{localStorage.setItem('evera-admin-sidebar',sidebarCollapsed?'collapsed':'expanded');}catch{}
        }else{drawer.showModal();drawer.querySelector('[data-action="close-drawer"]').focus();}
        syncSidebar();break;
      case 'close-drawer': drawer.close();break;
      case 'open-search': searchDialog.showModal();showSearch(searchDialog.querySelector('[data-admin-search]'));searchDialog.querySelector('input').focus();break;
      case 'close-search': searchDialog.close();break;
      case 'search-result':
        if(searchDialog.open)searchDialog.close();
        app.querySelector('#admin-search-results').hidden=true;
        if(collection==='messages')selectConversation(record('conversations',id));
        else {navigate(collection);detailRecord(collection,id);}
        break;
      case 'open-notifications': showNotifications();break;
      case 'read-notice': {
        const notice=record('notifications',id);
        if(notice){notice.read=true;persist();refreshNotices();notify('Demo notification marked as read.');}
        break;
      }
      case 'read-all': data.notifications.forEach((notice)=>{notice.read=true;});persist();refreshNotices();notify('All demo notifications marked as read.');break;
      case 'open-related': openRelated(collection,id);break;
      case 'close-dialog': dialog.close();break;
      case 'detail': detailRecord(collection,id);break;
      case 'edit': editRecord(collection,id,control.dataset);break;
      case 'delete': if(item)deleteRecord(collection,item);break;
      case 'assign-resource': if(item)assignResource(collection,item);break;
      case 'message-contact': if(item)messageContact(collection,item);break;
      case 'assign-planner': {
        const wedding=record('weddings',id);
        if(wedding)smallEditor('Assign Wedding Planner',[options('planner','Planner',planners)],wedding,({planner})=>{
          wedding.planner=planner;dialog.close();saveChange('Demo planner assignment updated.','weddings',wedding);});
        break;
      }
      case 'record-status': if(item)smallEditor('Update Status',[options('status','Status',weddingStatuses)],item,({status})=>{
        item.status=status;syncWeddingDate(item);dialog.close();saveChange('Demo wedding status updated.',collection,item);});break;
      case 'booking-confirm': {
        const booking=record('bookings',id);
        if(booking)confirm('Confirm Demo Booking?','This updates the booking stage in your demo workspace.','Confirm Booking',()=>{
          booking.status='Confirmed';['consultation','proposal','confirmed'].forEach((key)=>{if(!booking[key])booking[key]=clockDate();});
          dialog.close();saveChange('Demo booking confirmed.','bookings',booking);});
        break;
      }
      case 'booking-cancel': {
        const booking=record('bookings',id);
        if(booking)confirm('Cancel Demo Booking?','This preserves the record with a cancelled status.','Cancel Booking',()=>{
          booking.status='Cancelled';dialog.close();saveChange('Demo booking cancelled.','bookings',booking);});
        break;
      }
      case 'reschedule': {
        const booking=record('bookings',id);
        if(booking)smallEditor('Reschedule Booking',[dateField('date','New scheduled date')],booking,({date})=>{
          booking.date=date;dialog.close();saveChange('Demo booking rescheduled.','bookings',booking);});
        break;
      }
      case 'toggle-availability': if(item){item.status=item.status==='Active'?'Inactive':'Active';saveChange('Demo availability updated.',collection,item);detailRecord(collection,id);}break;
      case 'feature': if(item){
        const selected=!item.featured;data[collection].forEach((entry)=>{entry.featured=false;});item.featured=selected;
        saveChange('Demo featured selection updated.',collection,item);detailRecord(collection,id);
      }break;
      case 'publish': {
        const article=record('articles',id);
        if(article)confirm('Simulate Article Publishing?','The status changes in this demo editorial workspace.','Simulate Publish',()=>{
          article.status='Published';dialog.close();saveChange('Article marked published in the demo.','articles',article);});
        break;
      }
      case 'add-line': {
        const form=control.closest('form');const lines=form.querySelector('[data-invoice-lines]');
        lines.insertAdjacentHTML('beforeend',invoiceLine());renderLiveInvoice(form);lines.lastElementChild.querySelector('input').focus();break;
      }
      case 'remove-line': {
        const form=control.closest('form');control.closest('.admin-invoice__line').remove();renderLiveInvoice(form);form.querySelector('[data-action="add-line"]').focus();break;
      }
      case 'record-payment': {const invoice=record('invoices',id);if(invoice)recordPayment(invoice);break;}
      case 'print-invoice': printView('invoice');break;
      case 'print': printView('report');break;
      case 'all-transactions': navigate('invoices');focusSection('#admin-transactions');break;
      case 'go-calendar': focusSection('#admin-calendar');break;
      case 'calendar-date': calendarState.date=control.dataset.date;replaceCalendar(`[data-date="${calendarState.date}"]`);break;
      case 'calendar-step': calendarState.date=calendarState.mode==='week'?shift(calendarState.date,7*Number(control.dataset.step)):shiftMonth(calendarState.date,Number(control.dataset.step));replaceCalendar(`[data-step="${control.dataset.step}"]`);break;
      case 'calendar-today': calendarState.date=clockDate();replaceCalendar('[data-action="calendar-today"]');break;
      case 'conversation': selectConversation(record('conversations',id));break;
      case 'chat-back': chatState.selected='';chatState.info=false;refresh();workspace.querySelector('[data-chat-filter] input')?.focus();break;
      case 'chat-info': chatState.info=!chatState.info;refresh();workspace.querySelector('.admin-chat__head [data-action="chat-info"]')?.focus({preventScroll:true});break;
      case 'sort': {
        const state=filtersFor(collection);state.asc=state.sort===control.dataset.column?!state.asc:true;state.sort=control.dataset.column;state.page=1;
        renderTable(collection);workspace.querySelector(`[data-action="sort"][data-column="${CSS.escape(state.sort)}"]`)?.focus({preventScroll:true});break;
      }
      case 'page': {
        filtersFor(collection).page=Number(control.dataset.page);renderTable(collection);
        workspace.querySelector(`[data-collection="${collection}"][aria-current="page"]`)?.focus({preventScroll:true});break;
      }
      case 'clear-table': delete tableFilters[collection];refresh();workspace.querySelector(`[data-table-filter="${collection}"] input`)?.focus({preventScroll:true});break;
      case 'export': if(models[collection]){
        const columns=models[collection].columns;exportCsv(`evera-demo-${collection}.csv`,columns.map((column)=>labelFor(collection,column)),
          filteredRecords(collection).map((entry)=>columns.map((column)=>columnValue(collection,entry,column))));
      }break;
      case 'chart-series': {
        const key=control.dataset.plot;const index=Number(control.dataset.series);const canvas=workspace.querySelector(`[data-chart="${key}"]`);
        if(canvas)initializeChart(canvas);
        const chart=chartInstances.get(key);
        if(chart){
          const show=control.getAttribute('aria-pressed')==='false';
          if(chart.config.type==='doughnut')chart.toggleDataVisibility(index);else chart.setDatasetVisibility(index,show);
          control.setAttribute('aria-pressed',String(show));chart.update('none');
        }break;
      }
      case 'reset-report': chartFilter={range:'year',start:'',end:'',package:'',group:'all'};refresh();workspace.querySelector('[data-report-filter] select')?.focus();break;
      case 'export-report': exportReport();break;
      case 'profile': navigate('settings');focusSection('#admin-profile-settings');break;
      case 'appearance': {
        const choice=control.dataset.option;
        if(['light','dark'].includes(choice)&&root.dataset.theme!==choice)app.querySelector('[data-theme-toggle]').click();
        if(['ltr','rtl'].includes(choice)&&root.dir!==choice)app.querySelector('[data-direction-toggle]').click();
        break;
      }
      case 'reset-demo': confirm('Reset Demonstration Data?','This restores the sample records and studio settings.','Reset Data',()=>{
        for(const url of previews.values())URL.revokeObjectURL(url);
        previews.clear();attachmentNames.clear();data=seed();tableFilters={};taskFilters={wedding:'',owner:'',priority:''};
        chatState={selected:'',filter:'all',query:'',info:false};calendarState={date:clockDate(),mode:'month',type:''};
        chartFilter={range:'year',start:'',end:'',package:'',group:'all'};notificationFilter='all';
        persist();dialog.close();refresh();notify('Demonstration data restored.');
      });break;
      case 'logout': confirm('Log Out of the Demo?', 'You’ll return to the login page. Studio demo records and appearance preferences stay in this browser.','Confirm Logout',()=>{
        try{sessionStorage.removeItem('evera-admin-demo-session');}catch{}
        window.location.assign('login.html');
      });break;
    }
  }

  app.querySelectorAll('[data-admin-icon]').forEach((item)=>{item.innerHTML=icon(item.dataset.adminIcon);});
  drawer.id='admin-mobile-drawer';
  navigation();
  const route=()=>navigate(window.location.hash.slice(1),false,false);
  route();
  syncSidebar();
  window.addEventListener('hashchange',route);
  window.addEventListener('popstate',route);
  desktop.addEventListener('change',()=>{
    if(desktop.matches&&drawer.open)drawer.close();
    syncSidebar();
  });
  drawer.addEventListener('close',()=>{
    syncSidebar();
    if(!desktop.matches&&document.activeElement===document.body)app.querySelector('[data-action="toggle-sidebar"]').focus();
  });
  drawer.addEventListener('click',(event)=>{if(event.target===drawer)drawer.close();});
  searchDialog.addEventListener('close',()=>{
    searchDialog.querySelector('input').value='';
    if(document.activeElement===document.body)app.querySelector('[data-action="open-search"]').focus();
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    const preview=dialogBody.querySelector('[data-local-preview]');
    if(preview?.src.startsWith('blob:'))URL.revokeObjectURL(preview.src);
    dialogSubmit=null;
    editorState=null;
    if(document.activeElement===document.body||dialog.contains(document.activeElement)){
      if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
      else workspace.focus({preventScroll:true});
    }
  });
  const appearance=new MutationObserver(()=>{themeCharts();applyAppearance();});
  appearance.observe(root,{attributes:true,attributeFilter:['dir','data-theme']});
  document.fonts?.ready.then(themeCharts);

  app.addEventListener('click',(event)=>{
    const profile=app.querySelector('[data-admin-profile]');
    if(!profile.contains(event.target))profile.open=false;
    if(!event.target.closest('.admin-topbar__search'))app.querySelector('#admin-search-results').hidden=true;
    const control=event.target.closest('[data-action]');
    if(control&&app.contains(control))clickAction(event,control);
  });

  function updateTableFilter(form) {
    const key=form.dataset.tableFilter;
    const state=filtersFor(key);
    for (const [name,value] of new FormData(form)) state[name]=value;
    state.page=1;
    renderTable(key);
  }

  app.addEventListener('input',({target})=>{
    const search=target.closest('[data-admin-search]');
    if(search&&target.matches('input[type="search"]')) showSearch(search);
    const table=target.closest('[data-table-filter]');
    if(table&&target.name==='query')updateTableFilter(table);
    const form=target.closest('[data-dialog-form]');
    if(form)renderLiveInvoice(form);
    if(target.matches('[data-overview-chat-search]')){
      workspace.querySelector('[data-overview-conversations]').innerHTML=conversationsList(getConversations(target.value).slice(0,6));
    }
    if(target.matches('[data-chat-filter] input')){
      chatState.query=target.value;workspace.querySelector('[data-chat-list]').innerHTML=conversationsList(getConversations(chatState.query,chatState.filter));
    }
  });

  app.addEventListener('change',({target})=>{
    const table=target.closest('[data-table-filter]');
    if(table&&target.name!=='query')updateTableFilter(table);
    if(target.matches('[data-table-size]')&&[8,16,32].includes(Number(target.value))){
      const state=filtersFor(target.dataset.collection);
      state.size=Number(target.value);state.page=1;renderTable(target.dataset.collection);
      workspace.querySelector(`[data-table-size][data-collection="${target.dataset.collection}"]`)?.focus({preventScroll:true});
    }
    if(target.matches('[data-report-filter] select')){
      const form=target.form;
      if(target.name==='range'&&target.value==='custom'){
        chartFilter.range='custom';refresh();workspace.querySelector('[data-report-filter] input[name="start"]')?.focus({preventScroll:true});
      }else if(form.elements.range.value!=='custom')applyReportFilters(form);
    }
    if(target.matches('[data-calendar-mode]')){
      calendarState.mode=target.value==='week'?'week':'month';replaceCalendar('[data-calendar-mode]');
    }
    if(target.matches('[data-calendar-type]')){
      calendarState.type=target.value;replaceCalendar('[data-calendar-type]');
    }
    if(target.matches('[data-task-filter] select')){
      taskFilters[target.name]=target.value;replaceTaskBoard(`[data-task-filter] select[name="${target.name}"]`);
    }
    if(target.matches('[data-task-move]'))moveTask(record('tasks',target.dataset.taskMove),target.value);
    if(target.matches('[data-chat-filter] select')){
      chatState.filter=target.value;workspace.querySelector('[data-chat-list]').innerHTML=conversationsList(getConversations(chatState.query,chatState.filter));
    }
    if(target.matches('[data-notification-filter]')){
      notificationFilter=target.value;refreshNotices();
    }
    if(target.matches('[data-chat-file]')){
      const file=target.files[0];
      target.form.querySelector('[data-chat-file-label]').textContent=file?`Local attachment: ${file.name}`:'';
    }
    if(target.matches('[data-local-image]')){
      const preview=target.form.querySelector('[data-local-preview]');
      if(preview.src.startsWith('blob:'))URL.revokeObjectURL(preview.src);
      const file=target.files[0];
      preview.hidden=!file||!['image/png','image/jpeg','image/webp'].includes(file.type);
      if(!preview.hidden)preview.src=URL.createObjectURL(file);
      else preview.removeAttribute('src');
    }
  });

  app.addEventListener('submit',(event)=>{
    const form=event.target;
    event.preventDefault();
    if(form.matches('[data-dialog-form]')) dialogSubmit?.(form);
    else if(form.matches('[data-table-filter]')) updateTableFilter(form);
    else if(form.matches('[data-report-filter]')) applyReportFilters(form);
    else if(form.matches('[data-admin-search-form]')){
      const area=form.closest('[data-admin-search]');
      showSearch(area);
      area.querySelector('[data-action="search-result"]')?.click();
    }else if(form.matches('[data-chat-compose]'))sendMessage(form);
    else if(form.matches('[data-settings-form]')){
      const settings=readEditor(form,account,(text,key)=>{
        form.querySelector('[data-settings-error]').textContent=text;
        form.elements[key]?.focus();
      });
      if(settings){
        Object.assign(data.settings,settings);persist();refresh();notify('Demo settings saved.');
        workspace.querySelector('[data-settings-form] button[type="submit"]')?.focus({preventScroll:true});
      }
    }
  });

  app.addEventListener('keydown',(event)=>{
    if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&event.target.matches('#admin-chat-message')){
      event.preventDefault();event.target.form.requestSubmit();return;
    }
    if(event.key==='Escape'&&!dialog.open&&!drawer.open&&!searchDialog.open){
      const profile=app.querySelector('[data-admin-profile]');
      if(profile.open){profile.open=false;profile.querySelector('summary').focus();}
      app.querySelector('#admin-search-results').hidden=true;
    }
    if(event.target.matches('[data-admin-search] input')&&event.key==='ArrowDown'){
      const result=event.target.closest('[data-admin-search]').querySelector('[data-action="search-result"]');
      if(result){event.preventDefault();result.focus();}
    }
    if(event.target.matches('.admin-calendar__day')){
      const steps={ArrowLeft:root.dir==='rtl'?1:-1,ArrowRight:root.dir==='rtl'?-1:1,ArrowUp:-7,ArrowDown:7};
      const step=steps[event.key];
      if(step){
        event.preventDefault();
        calendarState.date=shift(event.target.dataset.date,step);
        replaceCalendar(`[data-date="${calendarState.date}"]`);
      }
    }
  });

  app.addEventListener('dragstart',(event)=>{
    const task=event.target.closest('[data-task-id]');
    if(task&&event.dataTransfer){event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/x-evera-task',task.dataset.taskId);}
  });
  app.addEventListener('dragover',(event)=>{
    if(event.target.closest('[data-drop-status]')&&event.dataTransfer?.types.includes('text/x-evera-task')){
      event.preventDefault();event.dataTransfer.dropEffect='move';
    }
  });
  app.addEventListener('drop',(event)=>{
    const lane=event.target.closest('[data-drop-status]');
    if(!lane||!event.dataTransfer?.types.includes('text/x-evera-task'))return;
    event.preventDefault();
    moveTask(record('tasks',event.dataTransfer.getData('text/x-evera-task')),lane.dataset.dropStatus);
  });
  window.addEventListener('beforeprint',()=>{
    if(app.dataset.print==='invoice')return;
    for(const canvas of workspace.querySelectorAll('canvas[data-chart]'))initializeChart(canvas);
    for(const chart of chartInstances.values())chart.resize();
  });
  window.addEventListener('afterprint',()=>{for(const chart of chartInstances.values())chart.resize();});
  window.addEventListener('storage',({key})=>{
    if(key!==clientKey)return;
    clientBridge=readClientDemo();
    if(!dialog.open&&view==='messages'&&!document.activeElement?.matches('#admin-chat-message'))refresh();
    else updateNavigation();
  });

  function initializeClient(suite) {
    const page=suite.querySelector('[data-client-workspace]');
    const modal=suite.querySelector('[data-client-dialog]');
    const modalBody=modal.querySelector('[data-client-dialog-body]');
    const mobileNav=suite.querySelector('[data-client-drawer]');
    const searchBox=suite.querySelector('[data-client-search-dialog]');
    const groups=[
      ['Your Wedding',[['overview','Overview','grid'],['wedding','My Wedding','heart'],['checklist','Planning Checklist','check'],['timeline','Wedding Timeline','calendar']]],
      ['Wedding Arrangements',[['vendors','Vendors','vendors'],['decor','Decor & Themes','flower'],['guests','Guest List','users']]],
      ['Financial Planning',[['budget','Budget Tracker','report'],['payments','Payments','receipt'],['documents','Documents','book']]],
      ['Communication',[['messages','Messages','message'],['notifications','Notifications','bell']]],
      ['Your Account',[['profile','My Profile','users'],['settings','Settings','settings'],['logout','Logout','logout']]],
    ];
    const labels=Object.fromEntries(groups.flatMap(([,entries])=>entries.map(([key,label])=>[key,label])));
    const taskCategories=['Venue & Date','Wedding Budget','Guest Arrangements','Decoration & Styling','Vendor Selection','Catering','Photography','Wedding Attire','Wedding Invitations','Final Wedding Coordination'];
    const expenseGroups=['Venue','Decoration','Catering','Photography','Entertainment','Wedding Attire','Transportation','Invitations','Accommodation','Miscellaneous'];
    const guestGroups=['Family','Friends','Colleagues','Other Guests'];
    const rsvpStates=['Confirmed','Pending','Declined'];
    const themes=['Royal Wedding','Garden Wedding','Destination Wedding','Modern Luxury','Intimate Celebration','Traditional Wedding'];
    const themeIds=['DC-001','DC-002','DC-003','DC-004','DC-005','DC-006'];
    const eventGroups=['Wedding Consultation','Venue Visit','Decor Approval','Menu Tasting','Photography Meeting','Dress Fitting','Payment Deadline','Wedding Rehearsal','Wedding Ceremony','Personal Reminder'];
    const docGroups=['Wedding Proposal','Service Agreement','Wedding Package Details','Vendor Proposal','Decoration Moodboard','Wedding Schedule','Invoices','Payment Receipts'];
    const noticeGroups=['Wedding Updates','Payment Reminders','Vendor Approvals','Decoration Approvals','Appointments','Planning Deadlines','Messages'];
    const zones=[['Asia/Kolkata','India Standard Time'],['Europe/London','London'],['Europe/Paris','Paris'],['Asia/Dubai','Dubai'],['America/New_York','New York'],['America/Los_Angeles','Los Angeles'],['UTC','UTC']];
    const weddingPhoto={ image:'packages-essential.webp', alt:'Sunlit garden wedding ceremony with white flowers and a limestone courtyard' };
    const plannerPortrait={image:'about-team-sophia.webp',alt:'Illustrative wedding planner portrait'};
    const thumbs=['packages-essential.webp','home-gallery-florals.webp','services-catalogue-photography.webp','services-catalogue-catering.webp','services-catalogue-entertainment.webp','services-catalogue-venue.webp'];
    const shortlist=['VN-002','VN-003','VN-004','VN-005'];
    const normalizeVendor={'Florists':'Florist','Caterers':'Caterer','Photographers':'Photographer','Decorators':'Decorator','Entertainment':'Entertainment','Venue Partners':'Venue'};
    const vendorText={
      Venue:['A garden and conservatory setting with an indoor ceremony option.','Ceremony space, reception room, rain plan and venue liaison.'],
      Florist:['Seasonal garden blooms with sculptural stems and airy foliage.','Ceremony florals, bouquets, reception arrangements and installation.'],
      Caterer:['A seasonal menu shaped around a generous, unhurried dinner.','Menu tasting, dietary accommodations, dinner service and table staffing.'],
      Photographer:['Natural documentary coverage with time for fine-art portraits.','Ceremony and reception coverage, family portraits and edited digital gallery.'],
      Decorator:['Quiet architectural styling with tactile details and soft candlelight.','Table dressing, signage placement and on-site styling.'],
      Entertainment:['Live music with a flexible set for ceremony and dinner.','Ceremony music, dinner sets and sound setup.'],
      Videographer:['Documentary coverage and a short celebration film.','Ceremony audio, evening coverage and edited highlights.'],
      'Makeup Artist':['Natural bridal styling with a consultation and trial.','Trial, wedding-day styling and a touch-up plan.'],
      'Wedding Transportation':['Coordinated transportation for the ceremony and reception.','Route review, pickup schedule and guest transfer coordination.'],
    };
    const inbox=[
      {id:'planner',name:'Wedding Planner',role:'Personal Wedding Planner',icon:'heart'},
      {id:'styling',name:'Iris Bellamy',role:'Decor Coordinator',icon:'flower'},
      {id:'finance',name:'Maren Vale',role:'Finance Coordinator',icon:'receipt'},
      {id:'support',name:'ÉVERA Studio',role:'Wedding Support Team',icon:'message'},
    ];
    const dateLabels=['long','short','iso'];
    const currencies=['Studio currency','INR','USD','EUR','GBP','AED'];

    function scopedData() {
      const shared=loadData();
      const project=shared.weddings.find((item)=>item.id===clientScope.wedding&&item.client===clientScope.client);
      const person=project&&shared.clients.find((item)=>item.id===clientScope.client);
      const contract=project&&shared.packages.find((item)=>item.id===project.package);
      const assigned=project?.vendorIds||[];
      const decor=shared.decor.filter((item)=>themeIds.includes(item.id)&&(item.status==='Active'||item.id===project?.decor)).map((item)=>{
        const {id,name,palette,description,price,image,elements}=item;
        return {id,name,palette,description,price,image,elements,category:themes[themeIds.indexOf(id)]};
      });
      const vendors=project ? shared.vendors.filter((item)=>assigned.includes(item.id)||shortlist.includes(item.id)).map((item,i)=>{
        const category=normalizeVendor[item.category]||item.category;
        return {id:item.id,name:item.name,category,price:item.price,availability:item.status,assigned:assigned.includes(item.id),
          image:thumbs[i%thumbs.length],copy:vendorText[category]?.[0],details:vendorText[category]?.[1]};
      }) : [];
      if(project) vendors.push(...[
        ['CVN-01','Ember & Frame','Videographer',16000,'services-catalogue-photography.webp'],
        ['CVN-02','Studio Aster','Makeup Artist',9000,'atelier-manifesto-veil.webp'],
        ['CVN-03','Juniper Transfers','Wedding Transportation',6500,'services-destination-coast.webp'],
      ].map(([id,name,category,price,image])=>({id,name,category,price,image,availability:'Available',assigned:false,copy:vendorText[category][0],details:vendorText[category][1]})));
      const bills=project ? shared.invoices.filter((item)=>item.wedding===project.id&&item.client===project.client) : [];
      const payments=shared.payments.filter((item)=>bills.some((bill)=>bill.id===item.invoice));
      const chat=project&&shared.conversations.find((item)=>item.wedding===project.id&&item.contact===project.client&&item.type==='Client');
      return {
        project:project||null,person,contract,decor,vendors,bills,payments,chat:chat?.id||'',
        messages:chat?shared.messages.filter((item)=>item.conversation===chat.id):[],
        tasks:project?shared.tasks.filter((item)=>item.wedding===project.id):[],
        events:project?shared.calendar.filter((item)=>item.wedding===project.id):[],
        expenses:project?shared.expenses.filter((item)=>item.wedding===project.id):[],
        currency:shared.settings.currency,
      };
    }

    let snapshot=scopedData();
    const names=()=>snapshot.project?.name.split(/\s+&\s+/)||['Wedding','Suite'];
    const weddingDay=()=>snapshot.project?.date||'';
    const venue=()=>snapshot.project?.venue||'Venue to be confirmed';
    const planner=()=>snapshot.project?.planner||'ÉVERA Studio';
    const themeById=(id)=>snapshot.decor.find((item)=>item.id===id);
    const selectedTheme=()=>themeById(snapshot.project?.decor);

    function initialState() {
      const today=clockDate();
      const base=weddingDay()||shift(today,90);
      const budget=snapshot.project?.budget||75000;
      const namesList=['Nisha Rowan','Milan Alder','Isha Grove','Leena Vale','Noah Fern','Sofia Hart','Amir Linden','Tara Wren','Arun Vale','Maya Ash','Priya Reed','Evan Bay','Rhea Glen','Leon Park','Anika Cole','Theo Sand','Vikram Hill','Uma Lane','Sienna Moss','Jasper Bell'];
      return {
        version:1, scope:{...clientScope},generation:Date.now().toString(36),next:1, budget:null, preferences:'Ivory florals, a quiet ceremony, and an unhurried dinner with the people we love.',
        profile:{primary:snapshot.person?.name||names()[0],partner:names()[1]||'',email:snapshot.person?.email||'couple@atelier.example',phone:'Demo contact number',method:'Email',bio:'A garden celebration with our closest family and friends.'},
        settings:{currency:'Studio currency',date:'long',zone:'Asia/Kolkata',notices:true,communication:'Email'},
        guests:namesList.map((name,i)=>({id:id('GC',i),name,group:guestGroups[[0,0,1,0,1,2,0,1,3,0][i%10]],invitation:i>17?'To Invite':'Invited',
          rsvp:i>17?'Pending':i%7===2?'Declined':i%4===0?'Pending':'Confirmed',quantity:i%3===0?2:1,meal:['Vegetarian','Standard','Vegan','Standard'][i%4],table:i%3===0?'Garden Table':''})),
        tasks:[
          ['Confirm invitation wording','Wedding Invitations','Review the design proof and spelling of names.',true],
          ['Send dietary requirements','Guest Arrangements','Review meal preferences with the planning team.',false],
          ['Confirm the portrait list','Photography','Choose the family groups for formal portraits.',false],
          ['Collect wedding attire','Wedding Attire','Check the final fitting and arrange collection.',true],
          ['Pack the ceremony keepsakes','Final Wedding Coordination','Gather readings, rings, and family pieces.',false],
        ].map(([name,category,description,done],i)=>({id:id('PT',i),name,category,description,done,due:shift(base,[-22,-3,-4,-8,-1][i]),priority:i===1?'High':'Normal'})),
        reminders:[],
        expenses:expenseGroups.map((category,i)=>({id:id('PE',i),name:`${category} allowance`,category,date:shift(today,-30+i*2),
          estimate:Math.round(budget*[.22,.15,.14,.10,.06,.07,.04,.025,.04,.035][i]),actual:i<4?Math.round(budget*[0,.07,.08,.05][i]):i===5?Math.round(budget*.04):0,paid:i===5?Math.round(budget*.03):0})),
        favorites:{vendors:[],decor:[]}, vendorStates:{}, requests:[], updates:[], approvals:{}, seen:{}, messages:[],
        notices:[
          ['Wedding Updates','Your wedding profile is ready to review.','wedding',''],
          ['Payment Reminders','Your demonstration payment schedule is available.','payments',''],
          ['Vendor Approvals','Review the professionals shortlisted for your wedding.','vendors',''],
          ['Decoration Approvals','Your styling collection is ready to explore.','decor',''],
          ['Appointments','Check your upcoming appointments and reminders.','timeline',''],
          ['Planning Deadlines','Review the details still on your checklist.','checklist',''],
          ['Messages','Open your studio conversations.','messages',''],
        ].map(([category,text,view,record],i)=>({id:id('CN',i),category,text,view,record,date:shift(today,-Math.floor(i/3)),read:i>3})),
      };
    }

    let state=readClientDemo()||initialState();
    let view='overview';
    let timer;
    let toastTimer;
    let activeDialog;
    let returnFocus;
    let collapsed=false;
    let profilePhoto;
    let attachmentPreview;
    let calendar={date:clockDate(),type:''};
    let chatter={id:'',query:'',unread:false,info:false};
    let filter={};
    let comparisons=new Set();
    const files=new Map();
    const charts=new Map();
    const chartDefinitions=new Map();
    let observer;
    const next=(prefix)=>`C-${prefix}-${String(state.next++).padStart(4,'0')}`;
    const badge=(value)=>{
      const tone=['Confirmed','Approved','Paid','Complete','Invited'].includes(value)?'good':
        ['Overdue','Declined'].includes(value)?'alert':['Awaiting Approval','Pending','Partially Paid','Change Requested','Selection Requested'].includes(value)?'warm':'quiet';
      return `<span class="admin-status" data-tone="${tone}">${esc(value)}</span>`;
    };

    function announce(text) {
      const toast=suite.querySelector('[data-client-toast]');
      toast.textContent=text;
      clearTimeout(toastTimer);
      toastTimer=setTimeout(()=>{toast.textContent='';},3400);
    }

    function persistClient() {
      try{localStorage.setItem(clientKey,JSON.stringify(state));}catch{announce('Changes are available for this visit.');}
    }

    function log(text,module,record='') {
      state.updates.unshift({id:next('UPDATE'),text,module,record,date:clockDate()});
      state.updates=state.updates.slice(0,35);
    }

    function save(text,module,id='') {
      log(text,module,id);
      persistClient();
      render();
      announce(text);
    }

    function cash(value) {
      const requested=state.settings.currency==='Studio currency'?snapshot.currency:state.settings.currency;
      const unit=currencies.includes(requested)&&requested!=='Studio currency'?requested:'INR';
      return new Intl.NumberFormat(unit==='INR'?'en-IN':'en-GB',{style:'currency',currency:unit,minimumFractionDigits:Number.isInteger(value)?0:2,maximumFractionDigits:2}).format(value||0);
    }

    const amount=(value)=>`<bdi dir="ltr">${esc(cash(value))}</bdi>`;
    const when=(date,format=state.settings.date)=>{
      if(!date||Number.isNaN(fromDay(date).getTime()))return 'Date to be confirmed';
      return `<bdi dir="ltr">${esc(format==='iso'?date:new Intl.DateTimeFormat('en-GB',{day:'numeric',month:format==='short'?'short':'long',year:'numeric'}).format(fromDay(date)))}</bdi>`;
    };
    const text=(value)=>`<bdi dir="ltr">${esc(value)}</bdi>`;
    const match=(query,...values)=>query.trim().toLowerCase().split(/\s+/).filter(Boolean).every((term)=>values.join(' ').toLowerCase().includes(term));
    const action=(action,label,values={},primary=false,glyph='')=>button(action,label,values,primary?'btn btn-primary':'btn btn-outline',glyph);
    const linkButton=(action,label,values={})=>button(action,label,values,'admin-text-button');
    const to=(module,label=labels[module],primary=false)=>action('nav',label,{view:module},primary);

    function photo(item,classes='', eager=false) {
      const supplied=Object.hasOwn(images,item.image)||['about-team-sophia.webp','atelier-manifesto-veil.webp'].includes(item.image)?item.image:'packages-essential.webp';
      return `<img class="${esc(classes)}" src="../assets/images/${supplied}" width="640" height="480" alt="${esc(item.alt||images[supplied]||item.name)}"${eager?' fetchpriority="high"':' loading="lazy" decoding="async"'}>`;
    }

    function plannerTasks() {
      if(!snapshot.project)return [];
      const base=weddingDay()||clockDate();
      const sample=[
        ['Confirm ceremony venue','Venue & Date',true,-113],['Review studio budget proposal','Wedding Budget',true,-75],
        ['Approve the floral concept','Decoration & Styling',false,-3],['Review vendor shortlists','Vendor Selection',true,-40],
        ['Review the final catering menu','Catering',false,-2],['Confirm photography timing','Photography',true,-25],
        ['Review the rehearsal schedule','Final Wedding Coordination',false,-1],
      ].map(([name,category,done,days],i)=>({id:id('PL',i),name,category,description:'Managed by your wedding planning team.',done,due:shift(base,days),priority:i===2?'High':'Normal',approval:i===2}));
      return [...sample,...snapshot.tasks.map((item,i)=>({...item,category:taskCategories[[3,0,2,5,6,1,9,9][i%8]],description:item.notes||'A planner-managed task.',
        done:item.status==='Completed',approval:item.status==='Awaiting Approval'}))];
    }

    const allTasks=()=>[...plannerTasks().map((item)=>({...item,owner:item.owner||planner(),personal:false})),...state.tasks.map((item)=>({...item,owner:'Couple',personal:true}))];
    function planStats() {
      const tasks=allTasks();
      const done=tasks.filter((task)=>task.done).length;
      return {tasks,done,pending:tasks.length-done,approval:tasks.filter((task)=>task.approval&&!task.done).length,
        overdue:tasks.filter((task)=>!task.done&&task.due<clockDate()).length,percent:percent(done,tasks.length)};
    }

    function guestStats() {
      const invited=state.guests.filter((guest)=>guest.invitation==='Invited');
      const values=rsvpStates.map((status)=>invited.filter((guest)=>guest.rsvp===status).length);
      return {invited,values,confirmed:values[0],pending:values[1],declined:values[2],attendees:sum(invited.filter((guest)=>guest.rsvp==='Confirmed'),(guest)=>guest.quantity),
        response:percent(values[0]+values[2],invited.length)};
    }

    function budgetStats() {
      const entries=[...state.expenses.map((item)=>({...item,personal:true})),...snapshot.expenses.map((item)=>({
        id:item.id,name:item.name,category:expenseGroups.includes(item.category)?item.category:item.category==='Logistics'?'Transportation':'Miscellaneous',
        date:item.date,estimate:0,actual:item.amount,paid:0,personal:false,
      }))];
      const ceiling=state.budget??snapshot.project?.budget??0;
      const allocated=sum(entries,(item)=>item.estimate);
      const actual=sum(entries,(item)=>item.actual);
      return {entries,ceiling,allocated,actual,unallocated:round(ceiling-allocated),remaining:round(ceiling-actual)};
    }

    function paymentsInfo() {
      const bills=snapshot.bills.map((invoice)=>({...invoice,...computeInvoiceTotals(invoice,snapshot.payments)}))
        .sort((a,b)=>a.due.localeCompare(b.due));
      const total=sum(bills,(bill)=>bill.total);
      const paid=sum(bills,(bill)=>bill.paid);
      const outstanding=sum(bills,(bill)=>bill.balance);
      // The demo schedule apportions the scoped invoice total and applies recorded payments in order.
      const parts=['Initial Booking Deposit','Planning & Design Installment','Pre-Wedding Installment','Final Settlement'];
      const amounts=[round(total*.25),round(total*.25),round(total*.30)];
      amounts.push(round(total-sum(amounts,(value)=>value)));
      const finalDue=bills.at(-1)?.due;
      const dates=finalDue?[shift(finalDue,-84),shift(finalDue,-28),shift(finalDue,-4),finalDue]:[];
      let available=paid;
      const milestones=total?amounts.map((value,i)=>{
        const covered=Math.min(value,available);
        available=round(available-covered);
        const balance=round(value-covered);
        const due=dates[i];
        return {id:`installment-${i+1}`,name:parts[i],value,covered,balance,due,status:!balance?'Paid':due<clockDate()?'Overdue':covered?'Partially Paid':'Upcoming'};
      }):[];
      return {bills,total,paid,outstanding,milestones,next:milestones.find((item)=>item.balance>0),completion:percent(paid,total)};
    }

    function agenda() {
      const base=weddingDay()||clockDate();
      const linked=snapshot.events.map((item)=>({...item,type:({ Consultation:'Wedding Consultation','Decoration Installation':'Decor Approval',Rehearsal:'Wedding Rehearsal' })[item.type]||item.type,
        coordinator:planner(),personal:false}));
      const examples=[
        ['Wedding Consultation','Studio consultation',-125,'11:00'],['Venue Visit','Walk through the ceremony setting',-92,'14:00'],
        ['Decor Approval','Review the floral and lighting study',-18,'11:30'],['Menu Tasting','Taste the dinner menu',-25,'13:00'],
        ['Photography Meeting','Review family portrait timing',-6,'15:30'],['Dress Fitting','Final attire fitting',-5,'10:30'],
        ['Wedding Rehearsal','Ceremony rehearsal',-1,'16:30'],
      ].map(([type,name,days,time],i)=>({id:id('AP',i),type,name,date:shift(base,days),time,venue:venue(),coordinator:planner(),status:shift(base,days)<clockDate()?'Completed':'Confirmed',personal:false}));
      if(snapshot.project&&!linked.some((event)=>event.type==='Wedding Ceremony')&&weddingDay()) examples.push({
        id:'AP-CEREMONY',type:'Wedding Ceremony',name:snapshot.project.name,date:base,time:'15:00',venue:venue(),coordinator:planner(),status:snapshot.project.status,personal:false,
      });
      paymentsInfo().bills.filter((bill)=>bill.balance>0).forEach((bill)=>examples.push({id:`DUE-${bill.id}`,type:'Payment Deadline',name:`Invoice ${bill.id} due`,date:bill.due,time:'12:00',venue:'Studio finance',coordinator:'Finance Coordinator',status:bill.due<clockDate()?'Overdue':'Scheduled',personal:false}));
      const personal=state.reminders.map((item)=>({...item,type:'Personal Reminder',coordinator:'Couple',status:'Reminder',personal:true}));
      return [...linked,...(snapshot.project?examples:[]),...personal].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    }

    function threadFor(key) {
      const examples={
        planner:'Welcome to your wedding suite. We can review any questions you have before the rehearsal.',
        styling:'I’ve added styling ideas for the ceremony and dinner. Let me know which details feel most like you.',
        finance:'Your demonstration invoice and available receipt are in the Documents tab.',
        support:'We’re here to help you make the most of your wedding suite.',
      };
      const original={id:`welcome-${key}`,thread:key,from:'studio',date:shift(clockDate(),-2),time:'10:00',message:examples[key]};
      const shared=key==='planner'?snapshot.messages.map((item)=>({id:item.id,thread:'planner',from:item.from==='studio'?'studio':'couple',date:item.date,time:item.time,message:item.text})):[];
      return [original,...shared,...state.messages.filter((item)=>item.thread===key)].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    }

    const unread=(thread)=>threadFor(thread).filter((message)=>message.from==='studio'&&!(state.seen[thread]||[]).includes(message.id)).length;
    const personFor=(item)=>item.id==='planner'?planner():item.name;

    function documents() {
      const base=weddingDay()||clockDate();
      const general=[
        {id:'DOC-PROPOSAL',name:'Your Wedding Proposal',category:'Wedding Proposal',intro:'A private demonstration proposal for the celebration you are imagining.',body:`Wedding: ${names().join(' & ')}\nVenue: ${venue()}\nPackage: ${snapshot.contract?.name||'To be confirmed'}\nCreative direction: ${state.preferences}`,available:true,approvable:true},
        {id:'DOC-AGREEMENT',name:'Service Agreement',category:'Service Agreement',intro:'The signed agreement will appear here when the studio provides it.',body:'',available:false},
        {id:'DOC-PACKAGE',name:'Wedding Package Details',category:'Wedding Package Details',intro:snapshot.contract?.name||'Wedding package to be confirmed.',body:snapshot.contract?.included||'Package details are awaiting confirmation.',available:Boolean(snapshot.contract)},
        {id:'DOC-VENDOR',name:'Wedding Vendor Proposal',category:'Vendor Proposal',intro:'A current overview of the professionals connected with your celebration.',body:snapshot.vendors.filter((item)=>item.assigned).map((item)=>`${item.name} · ${item.category}\n${item.details}`).join('\n\n'),available:Boolean(snapshot.vendors.length)},
        {id:'DOC-MOOD',name:'Decoration Moodboard',category:'Decoration Moodboard',intro:selectedTheme()?.name||'Styling concepts from the studio.',body:selectedTheme()?.elements||state.preferences,image:selectedTheme()?.image,available:Boolean(selectedTheme())},
        {id:'DOC-SCHEDULE',name:'Wedding Day Schedule',category:'Wedding Schedule',intro:'An illustrative wedding-day sequence for planning.',body:daySchedule().map(([time,title])=>`${time}  ${title}`).join('\n'),available:Boolean(snapshot.project)},
      ].map((item,i)=>({...item,date:shift(base,-40+i*4)}));
      const finance=paymentsInfo();
      return [...general,...finance.bills.map((bill)=>({id:`DOC-${bill.id}`,name:`Invoice ${bill.id}`,category:'Invoices',date:bill.issued,
        intro:'A generated demonstration invoice.',body:invoiceText(bill),available:true,bill:bill.id})),
      ...snapshot.payments.map((payment)=>({id:`DOC-${payment.id}`,name:`Receipt ${payment.id}`,category:'Payment Receipts',date:payment.date,
        intro:'A generated demonstration receipt for a payment entry.',available:true,
        body:`Receipt: ${payment.id}\nInvoice: ${payment.invoice}\nRecorded date: ${payment.date}\nAmount: ${cash(payment.amount)}\nMethod: ${payment.method}`}))];
    }

    function invoiceText(bill) {
      return `Invoice: ${bill.id}\nDue: ${bill.due}\n${bill.lines.map((line)=>`${line.name}: ${line.quantity} × ${cash(line.unit)}`).join('\n')}\nDiscount: ${cash(bill.discount)}\nTax: ${cash(bill.tax)}\nTotal: ${cash(bill.total)}\nPaid: ${cash(bill.paid)}\nBalance: ${cash(bill.balance)}`;
    }

    function daySchedule() {
      const ceremony=snapshot.events.find((item)=>item.type==='Wedding Ceremony')?.time||'15:00';
      const [hour,minute]=ceremony.split(':').map(Number);
      const local=(delta)=>{
        const minutes=(hour*60+minute+delta+1440)%1440;
        return `${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`;
      };
      return [[local(-300),'Bridal preparation'],[local(-160),'Photography session'],[local(-40),'Guest arrival'],[ceremony,'Wedding ceremony'],
        [local(60),'Reception'],[local(125),'Dinner'],[local(220),'Entertainment'],[local(290),'Final celebration']];
    }

    function timestamp(date,time,zone) {
      let instant=Date.parse(`${date}T${time}:00Z`);
      if(!Number.isFinite(instant))return NaN;
      const target=instant;
      const format=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
      for(let pass=0;pass<2;pass++){
        const parts=Object.fromEntries(format.formatToParts(new Date(instant)).map(({type,value})=>[type,value]));
        instant+=target-Date.parse(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`);
      }
      return instant;
    }

    function countdown() {
      const cells=['Days','Hours','Minutes','Seconds'];
      return `<div class="client-countdown" data-client-countdown><div class="client-countdown__head"><img src="../assets/images/evera-logo.svg#monogram" width="34" height="34" alt=""><p>Counting down to your wedding</p></div>
        <div class="client-countdown__grid" aria-label="Time until the wedding" hidden>${cells.map((label,i)=>`<div><strong data-time-part="${i}">00</strong><span>${label}</span></div>`).join('')}</div>
        <p class="client-countdown__state"></p></div>`;
    }

    function startCountdown() {
      const mounts=[...page.querySelectorAll('[data-client-countdown]')];
      if(!mounts.length)return;
      const ceremony=snapshot.events.find((event)=>event.type==='Wedding Ceremony')?.time||'15:00';
      const weddingTime=timestamp(weddingDay(),ceremony,state.settings.zone);
      function tick() {
        const remaining=Math.ceil((weddingTime-Date.now())/1000);
        for(const mount of mounts){
          const grid=mount.querySelector('.client-countdown__grid');
          const caption=mount.querySelector('.client-countdown__state');
          grid.hidden=!(remaining>0);
          if(remaining>0){
            const values=[Math.floor(remaining/86400),Math.floor(remaining/3600)%24,Math.floor(remaining/60)%60,remaining%60];
            grid.querySelectorAll('[data-time-part]').forEach((part,i)=>{const label=String(values[i]).padStart(2,'0');if(part.textContent!==label)part.textContent=label;});
            caption.textContent=zones.find(([zone])=>zone===state.settings.zone)?.[1]||state.settings.zone;
          }else caption.textContent=Number.isFinite(weddingTime)?'Your wedding day has arrived. Here’s to your next chapter.':'Your countdown will appear when a wedding date is confirmed.';
        }
        if(!(remaining>0))clearInterval(timer);
      }
      timer=setInterval(tick,1000);
      tick();
    }

    function chart(key,title,description,kind,items,series,settings={}) {
      const exists=series.some((item)=>item.values.some((value)=>value!==0));
      const metric=(value)=>settings.money?cash(value):number.format(value);
      const total=sum(series[0]?.values||[],(value)=>value);
      chartDefinitions.set(key,{kind,items,series,settings});
      const ring=kind==='doughnut';
      const legend=ring?items.map((label,i)=>[label,series[0].values[i]]):series.map((item)=>[item.label,null]);
      return `<article class="admin-panel admin-chart client-chart" data-client-plot="${key}">
        ${head(title,description,'','h3')}
        ${exists?`<div class="admin-chart__stage${ring?' admin-chart__stage--ring':''}"><canvas role="img" aria-label="${esc(title)}. Data table follows." data-client-chart="${key}"></canvas>
          ${ring?`<div class="admin-chart__center" aria-hidden="true"><strong>${esc(settings.center||metric(total))}</strong><span>${esc(settings.caption||'Total')}</span></div>`:''}</div>
          <div class="admin-chart__legend">${legend.map(([label,value],i)=>`<button type="button" aria-pressed="true" data-action="series" data-id="${key}" data-index="${i}">
            <span class="admin-chart__swatch" data-series-color="${i%6}" aria-hidden="true"></span><span>${esc(label)}</span>${value===null?'':text(`${metric(value)} · ${percent(value,total)}%`)}</button>`).join('')}</div>`:empty('No data to chart yet.')}
        <details class="admin-chart__values"><summary>View Chart Data</summary>${table(title,['Category',...series.map((item)=>item.label),...(ring?['Share']:[])],items.map((name,i)=>
          [esc(name),...series.map((item)=>text(metric(item.values[i]))),...(ring?[text(`${percent(series[0].values[i],total)}%`)]:[])])).replace('class="admin-table"','class="admin-table admin-table--compact"')}</details></article>`;
    }

    function drawChart(canvas) {
      const key=canvas.dataset.clientChart;
      const spec=chartDefinitions.get(key);
      if(!spec||charts.has(key)||!window.Chart)return;
      const style=getComputedStyle(suite);
      const color=(token)=>style.getPropertyValue(token).trim();
      const palette=['one','two','three','four','five','six'].map((name)=>color('--admin-chart-'+name));
      const ring=spec.kind==='doughnut';
      const spark=spec.settings.spark;
      const horizontal=spec.settings.horizontal;
      const rtl=root.dir==='rtl';
      const moneyFormat=(value)=>spec.settings.money?cash(value):number.format(value);
      function category(value){return this.getLabelForValue(value);}
      const axisNumber=(value)=>{
        if(!spec.settings.money)return number.format(value);
        const compact=new Intl.NumberFormat('en-IN',{notation:'compact',maximumFractionDigits:1}).format(value);
        return value>=1000?compact:cash(value);
      };
      const axis={grid:{color:color('--color-border')},border:{display:false},ticks:{color:color('--color-muted'),font:{family:'Jost',size:14},maxTicksLimit:5,maxRotation:0}};
      const chart=new Chart(canvas,{
        type:spec.kind,
        data:{labels:spec.items,datasets:spec.series.map((item,index)=>({
          label:item.label,data:item.values,
          backgroundColor:ring?spec.items.map((_,i)=>palette[i%palette.length]):palette[index],
          borderColor:ring?color('--color-surface'):palette[index],
          borderWidth:ring?2:spec.kind==='line'?spark?1.5:2.5:0,
          pointRadius:spark?0:2,pointHoverRadius:4,tension:.3,borderRadius:spec.kind==='bar'?2:0,maxBarThickness:horizontal?15:24,
        }))},
        options:{responsive:true,maintainAspectRatio:false,animation:false,indexAxis:horizontal?'y':'x',cutout:ring?'76%':undefined,
          scales:ring||spark?{x:{display:false},y:{display:false}}:{
            x:{...axis,reverse:rtl,grid:{display:horizontal,color:color('--color-border')},ticks:{...axis.ticks,callback:horizontal?axisNumber:category}},
            y:{...axis,position:rtl?'right':'left',ticks:{...axis.ticks,maxTicksLimit:horizontal?spec.items.length:5,autoSkip:!horizontal,callback:horizontal?category:axisNumber}},
          },
          plugins:{legend:{display:false},tooltip:{enabled:!spark,rtl,callbacks:{label:(item)=>`${ring?item.label:item.dataset.label}: ${moneyFormat(item.raw)}`}}},
        },
      });
      charts.set(key,chart);
      for(const control of canvas.closest('[data-client-plot]')?.querySelectorAll('[data-action="series"][aria-pressed="false"]')||[]){
        const index=Number(control.dataset.index);
        if(ring)chart.toggleDataVisibility(index);else chart.setDatasetVisibility(index,false);
      }
      chart.update('none');
    }

    function mountCharts() {
      if(!window.Chart)return;
      const current=new IntersectionObserver((entries)=>{
        if(observer!==current)return;
        for(const entry of entries)if(entry.isIntersecting&&page.contains(entry.target)){
          drawChart(entry.target);
          current.unobserve(entry.target);
        }
      },{rootMargin:'240px 0px'});
      observer=current;
      page.querySelectorAll('[data-client-chart]').forEach((canvas)=>current.observe(canvas));
    }

    function recolorCharts() {
      for(const [key,chart] of [...charts]){
        const canvas=chart.canvas;
        chart.destroy();charts.delete(key);drawChart(canvas);
      }
    }

    function table(title,headers,rows) {
      if(!rows.length)return empty('No matching records.', 'Try a different search or filter.');
      return `<div class="admin-table-wrap" role="region" tabindex="0" aria-label="${esc(title)}"><table class="admin-table">
        <thead><tr>${headers.map((label)=>`<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((row)=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row">${cell}</th>`:`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }

    function formSelect(name,label,values,selected,blank) {
      return `<label class="admin-filter-field">${esc(label)}<select class="form-control" name="${esc(name)}">${optionList(values,selected,blank)}</select></label>`;
    }

    function formSearch(name,value,placeholder,label='Search') {
      return `<label class="admin-filter-field admin-filter-search">${esc(label)}<input class="form-control" type="search" name="${esc(name)}" value="${esc(value)}" placeholder="${esc(placeholder)}"></label>`;
    }

    function section(label,title,content,controls='',classes='') {
      return `<section class="client-section ${classes}" aria-label="${esc(title)}"><div class="client-section__heading">
        <div><p class="section-label">${esc(label)}</p><h2>${esc(title)}</h2></div>${controls?`<div class="admin-actions">${controls}</div>`:''}</div>${content}</section>`;
    }

    function heading(title,description) {
      return `<div class="client-view-heading"><p class="section-label">Your Wedding Suite · Demo</p><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
    }

    function welcome() {
      return `<section class="client-welcome" aria-label="Your Forever Is Getting Closer"><div class="client-welcome__letter">
        <p class="section-label">Your Forever Is Getting Closer</p><h1>Welcome, <em>${esc(snapshot.project?names().join(' & '):'to your wedding suite')}.</em></h1>
        <p>Every beautiful detail brings you closer to your special day. Your personal wedding planning suite is here to make every moment of the journey effortless and meaningful.</p>
        <dl><div><dt>Wedding Date</dt><dd>${when(weddingDay())}</dd></div><div><dt>Venue</dt><dd>${esc(venue())}</dd></div><div><dt>Package</dt><dd>${esc(snapshot.contract?.name||'To be confirmed')}</dd></div></dl>
        <div class="admin-actions">${to('wedding','View My Wedding',true)}<span class="client-welcome__demo">Demo workspace</span></div>
      </div>${countdown()}</section>`;
    }

    function kpis() {
      const plan=planStats(), budget=budgetStats(), guests=guestStats(), payments=paymentsInfo();
      const totals=expenseGroups.map((group)=>sum(budget.entries.filter((entry)=>entry.category===group),(entry)=>entry.actual));
      chartDefinitions.set('budget-spark',{kind:'line',items:expenseGroups,series:[{label:'Recorded expenses',values:totals}],settings:{spark:true,money:true}});
      const cards=[
        ['Planning Progress',text(`${plan.percent}%`),`${plan.done} of ${plan.tasks.length} tasks complete`,'check',`<progress value="${plan.percent}" max="100" aria-label="Planning completion"></progress>`],
        ['Wedding Budget',amount(budget.ceiling),`${cash(budget.allocated)} allocated · ${cash(budget.remaining)} remaining`,'receipt','<div class="admin-spark"><canvas aria-hidden="true" data-client-chart="budget-spark"></canvas></div>'],
        ['Guest List',text(guests.invited.length),`${guests.confirmed} confirmed · ${guests.pending} pending · ${percent(guests.confirmed,guests.invited.length)}% confirmed`,'users',
          `<progress value="${percent(guests.confirmed,guests.invited.length)}" max="100" aria-label="Guest confirmation rate"></progress>`],
        ['Next Payment',payments.next?amount(payments.next.balance):'—',payments.next?`${payments.next.status} · ${displayDate(payments.next.due,state.settings.date)}`:'No upcoming balance','calendar',linkButton('nav','View Payments',{view:'payments'})],
      ];
      return `<section class="client-kpis" aria-label="Your Wedding at a Glance">${cards.map(([label,value,copy,glyph,foot])=>`<article class="client-kpi"><div class="client-kpi__heading"><h2>${label}</h2>${icon(glyph)}</div><strong>${value}</strong><p>${esc(copy)}</p><div class="client-kpi__finish">${foot}</div></article>`).join('')}</section>`;
    }

    function planning() {
      const plan=planStats();
      const order=[0,3,4,2,5,6,7,9];
      const milestones=order.map((index)=>{
        const tasks=plan.tasks.filter((task)=>task.category===taskCategories[index]);
        const done=tasks.filter((task)=>task.done).length;
        return [taskCategories[index],done,tasks.length,percent(done,tasks.length)];
      });
      return `<div class="client-split client-split--progress">
        ${chart('planning','Planning Progress',`${plan.done} complete · ${plan.pending} pending · ${plan.approval} awaiting approval`,'doughnut',
          ['Complete','Pending','Awaiting approval'],[{label:'Tasks',values:[plan.done,plan.pending-plan.approval,plan.approval]}],{center:`${plan.percent}%`,caption:'Complete'})}
        <article class="admin-panel client-milestones">${head('Planning Milestones','Progress is calculated from your personal and planner-managed tasks.','','h3')}
          ${milestones.map(([label,done,total,progress])=>`<div><span>${esc(label)}</span><progress value="${progress}" max="100" aria-label="${esc(label)}"></progress><span>${text(`${progress}%`)} · ${done}/${total}</span></div>`).join('')}
        </article></div>`;
    }

    function weddingVision(full=false) {
      const wedding=snapshot.project;
      const details=[
        ['Wedding Date',when(weddingDay())],['Venue',esc(venue())],['Package',esc(snapshot.contract?.name||'To be confirmed')],
        ['Theme',esc(selectedTheme()?.name||'To be confirmed')],['Estimated Guests',text(wedding?.guests??'—')],['Wedding Planner',esc(planner())],
      ];
      return `<article class="client-vision"><div class="client-vision__image">${photo(weddingPhoto,'',full)}</div><div class="client-vision__body">
        <p class="section-label">A Celebration Uniquely Yours</p><h3>${esc(wedding?.name||'Your Wedding Profile')}</h3>
        <p>${esc(state.preferences)}</p><dl class="client-ribbon">${details.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        ${badge(wedding?.status||'Awaiting setup')}<div class="admin-actions">${full?action('edit-preferences','Edit Wedding Preferences',{},true)+action('request','Request Wedding Changes',{kind:'Wedding Change',view:'wedding'}):to('wedding','View Wedding Details',true)+to('decor','Explore Decor & Themes')}</div>
      </div></article>`;
    }

    function budgetCharts(trend=false) {
      const budget=budgetStats();
      const totals=(key)=>expenseGroups.map((group)=>sum(budget.entries.filter((item)=>item.category===group),(item)=>item[key]));
      const counts=totals('estimate'), actual=totals('actual');
      let timeline='';
      if(trend){
        const days=[...new Set(budget.entries.map((item)=>item.date))].sort();
        const cumulative=days.map((day)=>sum(budget.entries.filter((item)=>item.date<=day),(item)=>item.actual));
        timeline=chart('expense-trend','Cumulative Expenses','Total actual expenses recorded through each date.','line',days.map((value)=>value.slice(5)),[{label:'Actual expenses',values:cumulative}],{money:true});
      }
      return `<div class="client-budget-wrap">
        ${statistics([['Wedding Budget',amount(budget.ceiling)],['Allocated Budget',amount(budget.allocated)],['Actual Expenses',amount(budget.actual)],['Unallocated Budget',amount(budget.unallocated)]])}
        ${budget.unallocated<0?'<p class="client-warning" role="status">Allocated estimates exceed your wedding budget.</p>':''}
        ${budget.remaining<0?'<p class="client-warning" role="status">Actual expenses exceed your wedding budget.</p>':''}
        <div class="client-split client-split--budget">
        ${chart('allocation','Budget Allocation','Planned allocations by wedding expense category.','doughnut',expenseGroups,[{label:'Allocation',values:counts}],{money:true,caption:'Allocated'})}
        ${chart('estimates','Estimated vs. Actual Expenses','Estimates and expenses are separate from studio payment receipts.','bar',expenseGroups,[{label:'Estimated',values:counts},{label:'Actual',values:actual}],{money:true,horizontal:true})}
        </div>${timeline}</div>`;
    }

    function guestCharts() {
      const guests=guestStats();
      return `<div class="client-guest-charts">${statistics([['Invited',text(guests.invited.length)],['Confirmed Attendees',text(guests.attendees)],['Response Rate',text(`${guests.response}%`)]])}
      <div class="client-split client-split--equal">
        ${chart('rsvp','RSVP Status','Responses from guests who were invited.','doughnut',rsvpStates,[{label:'Guests',values:guests.values}],{caption:'Invited'})}
        ${chart('guest-groups','Guest Groups','Invitations by guest group.','bar',guestGroups,[{label:'Invited guests',values:guestGroups.map((group)=>guests.invited.filter((guest)=>guest.group===group).length)}],{horizontal:true})}
      </div></div>`;
    }

    function installmentCards() {
      const info=paymentsInfo();
      if(!info.milestones.length)return empty('No payment schedule available.', 'Studio installments will appear when an invoice is available.');
      return `<ol class="client-installments" role="list">${info.milestones.map((item,i)=>`<li><span class="client-installments__index" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
        <h3>${esc(item.name)}</h3><strong>${amount(item.value)}</strong><p>${when(item.due)}</p>
        ${badge(item.status)}<p>Remaining ${amount(item.balance)}</p>${linkButton('details','Payment Details',{module:'payments',id:item.id})}</li>`).join('')}</ol>`;
    }

    function paymentOverview() {
      const finance=paymentsInfo();
      const bill=finance.bills[0];
      const receipt=documents().find((item)=>item.category==='Payment Receipts');
      return `<div class="client-split client-split--payments"><article class="admin-panel client-payment-plan">
        ${head('Installment Schedule','Illustrative milestones derived from your recorded contract and payments.','','h3')}
        ${installmentCards()}<div class="admin-actions">${bill?action('details','View Invoice',{module:'payments',id:bill.id}):''}${receipt?action('download-doc','Download Receipt',{id:receipt.id}):''}</div></article>
        ${chart('payment-complete','Payment Completion',`Contracted ${cash(finance.total)} · Paid ${cash(finance.paid)} · Outstanding ${cash(finance.outstanding)}`,'doughnut',
          ['Recorded Payments','Outstanding'],[{label:'Amount',values:[finance.paid,finance.outstanding]}],{money:true,center:`${finance.completion}%`,caption:'Paid'})}</div>`;
    }

    function calendarPanel() {
      const selected=calendar.date;
      const start=selected.slice(0,7)+'-01';
      const first=fromDay(start);
      const offset=(first.getDay()+6)%7;
      const count=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
      const dates=Array.from({length:Math.ceil((count+offset)/7)*7},(_,i)=>shift(start,i-offset));
      const period=new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric'}).format(first);
      const items=agenda().filter((event)=>!calendar.type||calendar.type===event.type);
      const forDate=items.filter((item)=>item.date===selected);
      const upcoming=items.filter((item)=>item.date>selected&&item.status!=='Cancelled').slice(0,4);
      return `<div class="client-split client-split--calendar" data-calendar-panel>
        <article class="admin-panel"><div class="client-calendar__controls">
        <div class="admin-row-actions">${iconButton('month','Previous month','prev',{step:-1})}<strong>${esc(period)}</strong>${iconButton('month','Next month','next',{step:1})}</div>
        ${linkButton('today','Today')}</div>
        <div class="admin-calendar__days client-calendar__days" role="group" aria-label="${esc(period)}">
          ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((value)=>`<span class="admin-calendar__weekday">${value}</span>`).join('')}
          ${dates.map((date)=>{
            const marks=items.filter((item)=>item.date===date);
            return `<button type="button" class="admin-calendar__day${date.slice(0,7)!==selected.slice(0,7)?' admin-calendar__day--outside':''}"
              data-action="calendar-date" data-date="${date}" aria-pressed="${date===selected}"${date===clockDate()?' aria-current="date"':''} aria-label="${date}${marks.length?`, ${marks.length} events`:''}">
              ${text(Number(date.slice(-2)))}${marks.length?`<small aria-hidden="true">${marks.length}</small>`:''}</button>`;
          }).join('')}</div></article>
        <article class="admin-panel client-agenda"><form class="admin-filter" data-client-filter="calendar">${formSelect('type','Event type',eventGroups,calendar.type,'All events')}</form>
          <h3>${when(selected)}</h3>${eventList(forDate)}
          ${upcoming.length?`<h3>Upcoming Milestones</h3>${eventList(upcoming)}`:''}</article>
      </div>`;
    }

    function eventList(items) {
      if(!items.length)return empty('No events on this date.');
      return `<ul class="client-agenda__list" role="list">${items.map((event)=>`<li><span>${esc(event.type)} · ${when(event.date,'short')}</span>
        <h4>${esc(event.name)}</h4><p>${text(event.time||'')} · ${esc(event.venue||'Studio')} · ${esc(event.coordinator)}</p>
        <div class="admin-row-actions">${badge(event.status)}${linkButton('details','View Event',{module:'timeline',id:event.id})}</div></li>`).join('')}</ul>`;
    }

    function favorite(type,id) {
      return state.favorites[type].includes(id);
    }

    function favoriteButton(type,id) {
      const saved=favorite(type,id);
      return `<button type="button" class="btn btn-outline client-favorite" data-action="favorite" data-kind="${type}" data-id="${esc(id)}" aria-pressed="${saved}">${icon('heart')}<span>${saved?'Saved':'Save Favorite'}</span></button>`;
    }

    function themeCard(item,compare=false) {
      const chosen=selectedTheme()?.id===item.id;
      const requested=state.requests.some((request)=>request.kind==='Theme Selection'&&request.record===item.id);
      return `<article class="client-theme-card">
        <div class="client-theme-card__photo">${photo(item)}<span>${esc(chosen?'Selected Theme':requested?'Selection Requested':item.category)}</span></div>
        <div class="client-theme-card__body"><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p>
        <dl><div><dt>Palette</dt><dd>${esc(item.palette)}</dd></div><div><dt>Included</dt><dd>${esc(item.elements)}</dd></div><div><dt>Demo Estimate</dt><dd>${amount(item.price)}</dd></div></dl>
        <div class="admin-actions">${action('details','View Theme',{module:'decor',id:item.id})}${favoriteButton('decor',item.id)}
        ${!chosen?action('request','Request Theme',{view:'decor',kind:'Theme Selection',id:item.id}):''}
        ${compare?`<label class="admin-check"><input type="checkbox" value="${esc(item.id)}" data-client-compare${comparisons.has(item.id)?' checked':''}> Compare</label>`:''}</div></div>
      </article>`;
    }

    function decorRail() {
      const items=snapshot.decor;
      if(!items.length)return empty('Your decor collection is awaiting setup.');
      return `<div class="client-decor-rail" aria-label="Decor and theme collection">
        <div class="client-decor-rail__tools"><p>${esc(selectedTheme()?.name?'Selected theme · '+selectedTheme().name:'Selected theme to be confirmed')}</p>
        <div class="admin-row-actions">${iconButton('slide','Previous themes','prev',{step:-1})}${iconButton('slide','Next themes','next',{step:1})}</div></div>
        <div class="client-decor-rail__track" role="region" tabindex="0" aria-label="Swipe or use arrow keys to browse themes" data-client-rail>${items.map((item)=>themeCard(item)).join('')}</div>
      </div>`;
    }

    const vendorStatus=(item)=>state.vendorStates[item.id]||(item.assigned?'Awaiting Approval':'Shortlisted');
    function vendorList(entries,full=false) {
      if(!entries.length)return empty('No vendors match this view.');
      return `<ul class="client-vendors admin-panel" role="list">${entries.map((item)=>`<li>
        <span class="client-vendors__avatar admin-avatar" aria-hidden="true">${esc(initials(item.name))}</span>
        <div class="client-vendors__copy"><p>${esc(item.category)} · ${item.assigned?'Assigned':'Shortlisted'}</p><h3>${esc(item.name)}</h3><p>${esc(item.copy)}</p></div>
        <div class="client-vendors__facts">${badge(vendorStatus(item))}<span>${amount(item.price)} demo estimate</span></div>
        <div class="admin-actions">${action('details','View Vendor',{module:'vendors',id:item.id})}
          ${vendorStatus(item)!=='Approved'?action('approval','Approve Vendor',{id:item.id}):''}
          ${action('request','Request Alternative',{view:'vendors',kind:'Vendor Alternative',id:item.id})}
          ${full?favoriteButton('vendors',item.id):''}</div>
      </li>`).join('')}</ul>`;
    }

    function guestRows(entries,compact=false) {
      const columns=compact?['Guest Name','Guest Group','RSVP','Meal Preference','Attendees']:
        ['Guest Name','Guest Group','Invitation','RSVP','Attendees','Meal Preference','Table','Actions'];
      return table('Guest list',columns,entries.map((item)=>compact?[
        esc(item.name),esc(item.group),badge(item.rsvp),esc(item.meal),text(item.rsvp==='Declined'?0:item.quantity),
      ]:[esc(item.name),esc(item.group),badge(item.invitation),badge(item.rsvp),text(item.rsvp==='Declined'?0:item.quantity),esc(item.meal),esc(item.table||'Unassigned'),
        `<div class="admin-row-actions">${linkButton('edit-guest','Edit',{id:item.id})}${linkButton('edit-guest','RSVP / Table',{id:item.id})}${linkButton('remove','Delete',{module:'guests',id:item.id})}</div>`]));
    }

    function guestMatches() {
      const stateFilter=filter.guests||{};
      return state.guests.filter((item)=>match(stateFilter.query||'',item.name,item.group,item.table,item.meal)&&
        (!stateFilter.group||item.group===stateFilter.group)&&(!stateFilter.rsvp||item.rsvp===stateFilter.rsvp));
    }

    function guestResults() {
      const all=guestMatches();
      const pageCount=Math.max(1,Math.ceil(all.length/8));
      const current=Math.min(filter.guestPage||1,pageCount);
      return `${guestRows(all.slice((current-1)*8,current*8))}
      <div class="admin-pagination"><span role="status">${all.length?`${(current-1)*8+1}–${Math.min(all.length,current*8)} of ${all.length}`:'0 guests'}</span>
        <div class="admin-pagination__buttons">${current>1?iconButton('guest-page','Previous page','prev',{page:current-1}):''}
        <span>Page ${current} of ${pageCount}</span>${current<pageCount?iconButton('guest-page','Next page','next',{page:current+1}):''}</div></div>`;
    }

    function expenseMatches() {
      const current=filter.budget||{};
      return budgetStats().entries.filter((item)=>(!current.category||item.category===current.category)&&match(current.query||'',item.name,item.category));
    }

    function expenseTable() {
      return table('Budget expenses',['Expense / Category','Estimated','Actual','Paid','Difference','Status','Actions'],expenseMatches().map((item)=>[
        `${esc(item.name)}<small>${esc(item.category)} · ${item.personal?'Personal':'Studio record'}</small>`,
        amount(item.estimate),amount(item.actual),amount(item.paid),amount(round(item.estimate-item.actual)),
        badge(item.actual>item.estimate?'Over Estimate':item.actual?'Recorded':'Planned'),
        item.personal?`<div class="admin-row-actions">${linkButton('edit-expense','Edit',{id:item.id})}${linkButton('remove','Delete',{module:'budget',id:item.id})}</div>`:'Studio managed',
      ]));
    }

    function taskMatches() {
      const shown=filter.checklist||{};
      return allTasks().filter((item)=>match(shown.query||'',item.name,item.description,item.category,item.owner)&&
        (!shown.category||shown.category===item.category)&&(!shown.status||(shown.status==='Complete'?item.done:shown.status==='Overdue'?!item.done&&item.due<clockDate():!item.done)));
    }

    function taskList() {
      const tasks=taskMatches();
      if(!tasks.length)return empty('No matching tasks.');
      return `<ul class="client-task-list admin-panel" role="list">${tasks.map((item)=>`<li>
        <div><p>${esc(item.category)} · ${esc(item.owner)}</p><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p><p>Due ${when(item.due)} · ${esc(item.priority)} priority</p></div>
        <div class="admin-actions">${badge(item.done?'Complete':item.approval?'Awaiting Approval':item.due<clockDate()?'Overdue':'Pending')}
          ${item.personal?action('task-state',item.done?'Reopen':'Mark Complete',{id:item.id},!item.done)+action('edit-task','Edit',{id:item.id})+linkButton('remove','Delete',{module:'checklist',id:item.id}):action('request','Request Change',{view:'checklist',kind:'Planning Task',id:item.id})}</div>
      </li>`).join('')}</ul>`;
    }

    function documentMatches() {
      const current=filter.documents||{};
      return documents().filter((item)=>(!current.category||item.category===current.category)&&match(current.query||'',item.name,item.category));
    }

    function documentRows() {
      const items=documentMatches();
      if(!items.length)return empty('No documents match your filters.');
      return `<ul class="client-documents" role="list">${items.map((doc)=>{
        const bytes=doc.available?new Blob([documentContent(doc)]).size:0;
        return `<li><span class="client-document__icon">${icon('book')}</span><div><h3>${esc(doc.name)}</h3><p>${esc(doc.category)} · ${when(doc.date,'short')}${doc.available?` · TXT · ${(bytes/1024).toFixed(1)} KB`:''}</p><p>${esc(doc.intro)}</p></div>
          <div class="admin-actions">${badge(state.approvals[doc.id]?'Approved':doc.available?'Available':'Awaiting document')}
            ${doc.available?action('details','Preview',{module:'documents',id:doc.id})+action('download-doc','Download',{id:doc.id},false,'download'):''}
            ${action('request','Request Changes',{view:'documents',kind:'Document Change',id:doc.id})}</div></li>`;
      }).join('')}</ul>`;
    }

    function documentContent(doc) {
      return `ÉVERA Wedding Suite — Demonstration\n${doc.name}\n${doc.intro}\n\n${doc.body}\n\nThis document contains fictional planning information.\n`;
    }

    function previewMessages(key,limit=0) {
      const records=limit?threadFor(key).slice(-limit):threadFor(key);
      let date='';
      return records.map((item)=>{
        const separator=!limit&&item.date!==date?`<p class="admin-chat__date">${when(item.date)}</p>`:'';
        date=item.date;
        const file=files.get(item.id);
        return `${separator}<article class="admin-bubble" data-from="${item.from==='couple'?'studio':'contact'}">
          <p>${esc(item.message)}</p>${file?`<p class="admin-bubble__attachment">${icon('clip')} ${esc(file.name)}</p>${file.url?`<img class="client-chat-image" src="${esc(file.url)}" alt="Local attachment preview" width="180" height="120">`:''}`:''}
          <small>${item.from==='couple'?'You · Demo':'Studio'} ${text(item.time)}</small></article>`;
      }).join('');
    }

    function composer(key,compact=false) {
      const input=compact?'client-concierge-message':'client-chat-message';
      return `<form class="admin-chat__composer" data-client-compose="${esc(key)}">
        <label for="${input}" class="visually-hidden">Your message</label><textarea class="form-control" id="${input}" name="message" maxlength="2000" rows="2" placeholder="Write a demo message…"></textarea>
        ${compact?'':`<label class="btn btn-icon admin-file-button" aria-label="Attach a local file" title="Attach a local file"><input type="file" data-client-file aria-label="Attach a local file" accept="image/*,.pdf,.txt">${icon('clip')}</label>`}
        <button type="submit" class="btn btn-primary">Send</button><p class="admin-chat__file" data-client-attachment role="status"></p>
        ${compact?'':'<img class="client-chat-image" alt="Local attachment preview" width="180" height="120" data-client-chat-image hidden>'}
      </form>`;
    }

    function concierge() {
      return `<div class="client-split client-split--concierge">
        <article class="client-concierge"><div class="client-concierge__portrait">${photo(plannerPortrait)}</div><div>
        <p class="section-label">Your Personal Wedding Planner</p><h3>${esc(planner())}</h3>
        <p>I’m here to help you find the time and space for the details that matter most to you.</p><p>${esc(snapshot.project?.name||'Your wedding project')} · Illustrative portrait</p>
        <div class="admin-actions">${action('conversation','Message Your Planner',{id:'planner'},true)}${action('request','Request Consultation',{view:'timeline',kind:'Consultation'})}</div></div></article>
        <article class="admin-panel client-conversation-preview">
          ${head('Studio Conversation',`${unread('planner')} unread · Demo messages`,action('conversation','Open Conversation',{id:'planner'}),'h3')}
          <div class="client-conversation-preview__messages">${previewMessages('planner',2)}</div>${composer('planner',true)}
        </article></div>`;
    }

    const welcomeUpdates=()=>[
      ['Wedding venue confirmed','wedding',''],['Floral concept shared','decor',snapshot.project?.decor||''],
      ['Catering proposal available','vendors','VN-002'],['Invoice available to review','payments',snapshot.bills[0]?.id||''],
      ['Review your studio shortlists','vendors',''],['Review guest responses','guests',''],
      ['Wedding planner welcome shared','messages','planner'],['Check your planning milestones','checklist',''],
    ].map(([text,module,record],i)=>({id:id('WU',i),text,module,record,date:shift(clockDate(),-i)}));

    function recent() {
      const quick=[
        to('wedding','View My Wedding'),action('edit-guest','Add Guest'),to('checklist','Complete a Planning Task'),to('decor','Explore Decor Themes'),
        to('vendors','Review Vendors'),to('budget','View Budget'),to('payments','View Payments'),action('conversation','Message Planner',{id:'planner'}),
      ];
      return `<div class="client-split client-split--updates"><article class="admin-panel">${head('Recent Wedding Updates','','','h3')}
        <ol class="admin-timeline" role="list">${[...state.updates,...welcomeUpdates()].slice(0,8).map((item)=>`<li><span class="admin-timeline__icon">${icon(({wedding:'heart',decor:'flower',payments:'receipt',vendors:'vendors',guests:'users',messages:'message',timeline:'calendar',documents:'book'})[item.module]||'check')}</span>
          <div><strong>${esc(item.text)}</strong><p>${when(item.date,'short')}</p>${linkButton('follow','View Details',{view:item.module,id:item.record})}</div></li>`).join('')}</ol></article>
        <article class="admin-panel client-quick">${head('Personal Quick Actions','','','h3')}<div class="admin-quick">${quick.join('')}</div></article></div>`;
    }

    function overviewView() {
      return welcome()+kpis()
        +section('Making Progress','Every Detail Falling Into Place',planning(),to('checklist','View Planning Checklist'))
        +section('The Celebration','Your Wedding Vision',weddingVision())
        +section('Making It Work','Your Wedding Budget',budgetCharts(),to('budget','Manage Budget'))
        +section('Your Calendar','Moments to Look Forward To',calendarPanel(),to('timeline','View Wedding Timeline'))
        +section('Your Styling Collection','Beautifully Curated For You',decorRail(),to('decor','Explore Themes'))
        +section('Your Studio Shortlist','Your Trusted Wedding Professionals',vendorList(snapshot.vendors.slice(0,4)),to('vendors','Review Vendors'))
        +section('The Guest List','Celebrating With Your Favorite People',guestCharts()+`<article class="admin-panel client-table-panel">${guestRows(state.guests.slice(0,5),true)}</article>`,
          action('edit-guest','Add Guest',{},true)+to('guests','View Guest List')+action('export','Export Guest List',{view:'guests'}))
        +section('Recorded Installments','Your Payment Journey',paymentOverview(),to('payments','View Payment Schedule'))
        +section('Your Studio Concierge','Always By Your Side',concierge())
        +section('Your Next Steps','The Little Details That Matter',recent());
    }

    function weddingView() {
      return heading('My Wedding','Your confirmed details are managed by the studio. You can edit your preferences and request changes.')
        +weddingVision(true)+`<div class="client-split client-split--equal"><article class="admin-panel">${head('Wedding Countdown','')}${countdown()}</article>
        <article class="admin-panel">${head('Wedding Requirements','')}${snapshot.project?.notes?`<p>${esc(snapshot.project.notes)}</p>`:''}
        <p>${esc(state.preferences)}</p><div class="admin-actions">${to('timeline','View Wedding Timeline')}${action('conversation','Message Planner',{id:'planner'})}</div></article></div>`
        +section('Studio Dates','Associated Events',`<article class="admin-panel">${eventList(agenda().filter((item)=>item.date>=clockDate()).slice(0,5))}</article>`)
        +requestHistory('wedding');
    }

    function checklistView() {
      const plan=planStats(), current=filter.checklist||{};
      const due=plan.tasks.filter((item)=>!item.done&&item.due>=clockDate()).sort((a,b)=>a.due.localeCompare(b.due))[0];
      return heading('Planning Checklist','Follow the studio’s milestones and manage the tasks you’re responsible for.')
        +statistics([['Complete',text(plan.done)],['Pending',text(plan.pending)],['Overdue',text(plan.overdue)],['Next Deadline',due?when(due.due,'short'):'—']])
        +planning()+section('Planning Priorities','Your Tasks',`<form class="admin-filter" data-client-filter="checklist">
          ${formSearch('query',current.query,'Search your tasks')}${formSelect('category','Category',taskCategories,current.category,'All categories')}
          ${formSelect('status','Status',['Complete','Pending','Overdue'],current.status,'All statuses')}</form><div data-client-filter-results="checklist">${taskList()}</div>`,
          action('edit-task','Add Personal Task',{},true,'plus'))+requestHistory('checklist');
    }

    function timelineView() {
      return heading('Wedding Timeline','Review studio appointments and add your own reminders.')
        +section('Appointments and Milestones','Your Wedding Calendar',calendarPanel(),action('edit-reminder','Add Personal Reminder',{},true,'plus'))
        +section('On Your Wedding Day','Celebration Schedule',`<article class="admin-panel">${snapshot.project?table('Wedding day schedule',['Local Time','Moment'],daySchedule().map(([time,title])=>[text(time),esc(title)])):empty('The wedding-day schedule is awaiting setup.')}</article>`)
        +requestHistory('timeline');
    }

    function vendorMatches() {
      const current=filter.vendors||{};
      return snapshot.vendors.filter((item)=>match(current.query||'',item.name,item.category)&&
        (!current.status||current.status==='Favorites'&&favorite('vendors',item.id)||current.status===vendorStatus(item)));
    }

    function vendorsView() {
      const current=filter.vendors||{};
      return heading('Vendors','Review assigned professionals and the studio’s shortlist for your wedding.')
        +statistics([['Assigned',text(snapshot.vendors.filter((item)=>item.assigned).length)],['Awaiting Approval',text(snapshot.vendors.filter((item)=>vendorStatus(item)==='Awaiting Approval').length)],
          ['Approved in Demo',text(snapshot.vendors.filter((item)=>vendorStatus(item)==='Approved').length)]])
        +section('Recommended for You','Vendor Directory',`<form class="admin-filter" data-client-filter="vendors">${formSearch('query',current.query,'Search by name or service')}
          ${formSelect('status','Selection',['Shortlisted','Awaiting Approval','Approved','Change Requested','Favorites'],current.status,'All selections')}</form>
          <div data-client-filter-results="vendors">${vendorList(vendorMatches(),true)}</div>`,action('conversation','Contact Wedding Planner',{id:'planner'}))
        +requestHistory('vendors');
    }

    function themesMatched() {
      const current=filter.decor||{};
      return snapshot.decor.filter((item)=>(!current.category||item.category===current.category)&&
        (!current.status||current.status==='Favorites'&&favorite('decor',item.id)||current.status==='Selected'&&selectedTheme()?.id===item.id));
    }

    function themeCollection() {
      const items=themesMatched();
      return items.length?`<div class="client-theme-grid">${items.map((item)=>themeCard(item,true)).join('')}</div>`:empty('No themes match your filters.');
    }

    function decorView() {
      const current=filter.decor||{};
      return heading('Decor & Themes','Gather inspiration and request the details you would like the studio to explore.')
        +section('Your Styling Studio','Explore the Collection',`<form class="admin-filter" data-client-filter="decor">${formSelect('category','Style',themes,current.category,'All styles')}
          ${formSelect('status','Selection',['Favorites','Selected'],current.status,'All themes')}</form><div data-client-filter-results="decor">${themeCollection()}</div>`,
          action('compare','Compare Themes',{},true)+action('edit-preferences','Submit Decoration Preferences'))
        +requestHistory('decor');
    }

    function guestsView() {
      const guests=guestStats(), current=filter.guests||{};
      return heading('Guest List','Manage invitations, responses, meals, and table assignments for fictional guests.')
        +statistics([['Total Invited',text(guests.invited.length)],['Confirmed',text(guests.confirmed)],['Pending Responses',text(guests.pending)],
          ['Declined',text(guests.declined)],['Expected Attendees',text(guests.attendees),'From confirmed responses']])
        +section('Invitations and Seating','Guest Directory',`<article class="admin-panel client-table-panel"><form class="admin-filter" data-client-filter="guests">
          ${formSearch('query',current.query,'Search guests or tables')}${formSelect('group','Guest group',guestGroups,current.group,'All groups')}
          ${formSelect('rsvp','RSVP',rsvpStates,current.rsvp,'All responses')}</form><div data-client-filter-results="guests">${guestResults()}</div></article>`,
          action('edit-guest','Add Guest',{},true,'plus')+action('export','Export Guest List',{view:'guests'}))
        +section('Responses at a Glance','Guest Analytics',guestCharts());
    }

    function budgetView() {
      const budget=budgetStats(), finance=paymentsInfo(), current=filter.budget||{};
      return heading('Budget Tracker','Set your personal planning budget and record expenses. Studio invoices stay read-only.')
        +statistics([['Budget Remaining',amount(budget.remaining)],['Studio Payments',amount(finance.paid)],['Outstanding Contract Payments',amount(finance.outstanding)]])
        +budgetCharts(true)
        +section('Your Expense Ledger','Budget Details',`<article class="admin-panel client-table-panel"><form class="admin-filter" data-client-filter="budget">
          ${formSearch('query',current.query,'Search expenses')}${formSelect('category','Category',expenseGroups,current.category,'All categories')}</form><div data-client-filter-results="budget">${expenseTable()}</div></article>`,
        action('edit-expense','Add Personal Expense',{},true,'plus')+action('edit-budget','Set Personal Budget')+action('export','Export Budget CSV',{view:'budget'})+action('print','Print Budget Summary',{view:'budget'}));
    }

    function paymentsView() {
      const info=paymentsInfo();
      return heading('Payments','Review your fictional contract balance and studio-issued demonstration records.')
        +statistics([['Contracted',amount(info.total)],['Total Paid',amount(info.paid)],['Outstanding',amount(info.outstanding)],['Next Installment',info.next?amount(info.next.balance):'—']])
        +paymentOverview()+section('Studio Records','Invoice History',`<article class="admin-panel client-table-panel">${table('Invoice history',
          ['Invoice Number','Description','Due Date','Amount','Paid','Remaining','Status','Actions'],info.bills.map((bill)=>[text(bill.id),esc(bill.lines[0]?.name||'Studio services'),
            when(bill.due),amount(bill.total),amount(bill.paid),amount(bill.balance),badge(bill.status==='Fully Paid'?'Paid':bill.status),
            linkButton('details','View Invoice',{module:'payments',id:bill.id})]))}</article>`,action('conversation','Contact Finance Coordinator',{id:'finance'}))
        +section('Recorded Transactions','Receipt History',`<article class="admin-panel client-table-panel">${table('Recorded receipts',['Receipt','Invoice','Date','Amount','Actions'],
          snapshot.payments.map((item)=>[text(item.id),text(item.invoice),when(item.date),amount(item.amount),linkButton('download-doc','Download Receipt',{id:`DOC-${item.id}`})]))}</article>`)
        +'<p class="client-demo-note">Payment review is available in this demo. Online payment requires a verified studio gateway.</p>';
    }

    function documentsView() {
      const current=filter.documents||{};
      return heading('Documents','Review and download available demonstration wedding documents.')
        +section('Your Studio File','Wedding Documents',`<article class="admin-panel"><form class="admin-filter" data-client-filter="documents">
          ${formSearch('query',current.query,'Search by document name')}${formSelect('category','Category',docGroups,current.category,'All categories')}</form>
          <div data-client-filter-results="documents">${documentRows()}</div></article>`)+requestHistory('documents');
    }

    function inboxRows() {
      const entries=inbox.filter((item)=>(!chatter.unread||unread(item.id)>0)&&match(chatter.query,personFor(item),item.role,...threadFor(item.id).map((message)=>message.message)));
      if(!entries.length)return empty('No matching conversations.');
      return `<ul class="admin-conversations" role="list">${entries.map((item)=>{
        const latest=threadFor(item.id).at(-1), count=unread(item.id);
        return `<li><button type="button" data-action="conversation" data-id="${item.id}"${chatter.id===item.id?' aria-current="true"':''}>
          <span class="admin-avatar" aria-hidden="true">${esc(initials(personFor(item)))}</span><span class="admin-conversation__copy">
          <strong>${esc(personFor(item))}</strong><span>${esc(item.role)}</span><small>${esc(latest.message)}</small></span>
          <span class="admin-conversation__time">${when(latest.date,'short')}${count?`<bdi class="admin-conversation__unread" aria-label="${count} unread">${count}</bdi>`:''}</span>
        </button></li>`;
      }).join('')}</ul>`;
    }

    function messagesView() {
      const active=inbox.find((item)=>item.id===chatter.id);
      return heading('Messages','Your demo studio inbox. Messages are recorded in this browser.')
        +`<div class="admin-panel admin-chat${active?' admin-chat--active':''}${active&&chatter.info?' admin-chat--info':''}">
        <div class="admin-chat__inbox"><h2>Studio Conversations</h2><form class="admin-chat__filters" data-client-filter="messages">
          ${formSearch('query',chatter.query,'Search inbox')}${formSelect('unread','Show',[['all','All conversations'],['unread','Unread']],chatter.unread?'unread':'all')}</form><div data-client-filter-results="messages">${inboxRows()}</div></div>
        ${active?`<div class="admin-chat__active"><header class="admin-chat__head">${iconButton('inbox','Back to conversations','prev')}
          <span class="admin-avatar" aria-hidden="true">${esc(initials(personFor(active)))}</span><div><h2 tabindex="-1">${esc(personFor(active))}</h2><p>${esc(active.role)} · ${esc(snapshot.project?.name||'Your Wedding')}</p></div>${linkButton('chat-info',chatter.info?'Close Details':'Conversation Info')}</header>
          <div class="admin-chat__history" tabindex="0" role="log" aria-label="Conversation history" data-client-chat-history>${previewMessages(active.id)}</div>${composer(active.id)}</div>`
          :`<div class="admin-chat__empty">${icon('message')}${empty('Choose a conversation.')}</div>`}
        ${active&&chatter.info?`<aside class="admin-chat__info"><h3>Your Wedding</h3><p>${esc(snapshot.project?.name||'Wedding Suite')}</p><p>${when(weddingDay())}</p><p>${esc(venue())}</p>${to('wedding','View My Wedding')}</aside>`:''}</div>`;
    }

    function notificationRows() {
      const category=filter.notifications?.category||'';
      const notices=state.notices.filter((item)=>!category||(category==='Unread'?!item.read:item.category===category));
      if(!notices.length)return empty('No notifications to show.');
      return `<ul class="admin-notifications" role="list">${notices.map((item)=>`<li${item.read?'':' data-unread'}>
        <div class="admin-notification__heading">${icon('bell')}<strong>${esc(item.category)}</strong><span>${item.read?'Read':'Unread'}</span></div>
        <p>${esc(item.text)}</p><div class="admin-notification__foot">${when(item.date,'short')}<div class="admin-row-actions">
          ${linkButton('follow','View Related Record',{view:item.view,id:item.record})}${!item.read?linkButton('read-notice','Mark as Read',{id:item.id}):''}
          ${linkButton('remove','Remove',{module:'notifications',id:item.id})}</div></div></li>`).join('')}</ul>`;
    }

    function notificationsView() {
      return heading('Notifications','Keep track of your demo wedding updates and reminders.')
        +section('Your Studio Feed','Wedding Notifications',`<article class="admin-panel"><form class="admin-filter" data-client-filter="notifications">
          ${formSelect('category','Show',['Unread',...noticeGroups],filter.notifications?.category,'All notifications')}</form>
          <div data-client-filter-results="notifications">${notificationRows()}</div></article>`,action('read-all','Mark All as Read'));
    }

    function profileView() {
      const profile=state.profile;
      const portrait=profilePhoto?`<img src="${esc(profilePhoto)}" width="96" height="96" alt="Local profile preview">`
        :`<span class="admin-avatar" aria-hidden="true">${esc(initials(profile.primary+' '+profile.partner))}</span>`;
      return heading('My Profile','Manage fictional contact and communication details for your wedding suite.')
        +section('A Celebration for Two','Your Couple Profile',`<article class="admin-panel client-profile-card">
          <div class="client-profile-card__portrait">${portrait}</div><div><h3>${esc(profile.primary)} &amp; ${esc(profile.partner)}</h3><p>${esc(profile.bio)}</p>
          <dl class="client-ribbon"><div><dt>Email</dt><dd>${text(profile.email)}</dd></div><div><dt>Phone</dt><dd>${text(profile.phone)}</dd></div>
          <div><dt>Preferred Contact</dt><dd>${esc(profile.method)}</dd></div></dl><p>${esc(state.preferences)}</p></div></article>`,
          action('edit-profile','Edit Demo Profile',{},true)+action('profile-photo','Preview Profile Image')+action('edit-preferences','Save Preferences'));
    }

    function settingsView() {
      return heading('Settings','Choose how the demo wedding suite displays your information.')
        +`<div class="client-split client-split--equal"><article class="admin-panel">${head('Appearance','Shared with the main website.')}
          <div class="admin-appearance">${[['light','Light Mode','sun'],['dark','Dark Mode','moon'],['ltr','Left to Right','direction'],['rtl','Right to Left','direction']].map(([id,label,glyph])=>
          `<button class="btn btn-outline" type="button" data-action="appearance" data-id="${id}" aria-pressed="${[root.dataset.theme,root.dir].includes(id)}">${icon(glyph)} ${label}</button>`).join('')}</div></article>
          <article class="admin-panel">${head('Planning Preferences','Currency changes the display denomination. Time zone sets your countdown.')}
          <dl class="client-ribbon"><div><dt>Currency</dt><dd>${esc(state.settings.currency)}</dd></div><div><dt>Date Format</dt><dd>${when(clockDate())}</dd></div>
          <div><dt>Time Zone</dt><dd>${esc(zones.find(([id])=>id===state.settings.zone)?.[1])}</dd></div><div><dt>Notifications</dt><dd>${state.settings.notices?'Show badge':'Badge hidden'}</dd></div>
          <div><dt>Communication</dt><dd>${esc(state.settings.communication)}</dd></div></dl>
          ${action('preferences','Edit Settings',{},true)}</article></div>`
        +section('Demonstration Data','Restore the Wedding Suite',`<article class="admin-panel"><p>Reset personal demo edits made in this wedding suite.</p>
          ${action('reset','Reset Client Demo Data')}</article>`);
    }

    function requestHistory(module) {
      const items=state.requests.filter((item)=>item.module===module).slice(0,5);
      if(!items.length)return '';
      return section('Saved to This Demo','Your Studio Requests',`<article class="admin-panel">${table('Studio requests',['Request','Details','Date','Status'],items.map((item)=>[
        esc(item.kind),esc(item.note),when(item.date),badge(item.status),
      ]))}</article>`);
    }

    const views={overview:overviewView,wedding:weddingView,checklist:checklistView,timeline:timelineView,vendors:vendorsView,decor:decorView,
      guests:guestsView,budget:budgetView,payments:paymentsView,documents:documentsView,messages:messagesView,notifications:notificationsView,profile:profileView,settings:settingsView};

    function refreshChrome() {
      const count=inbox.reduce((value,item)=>value+unread(item.id),0);
      const notices=state.notices.filter((item)=>!item.read).length;
      suite.querySelector('[data-client-title]').textContent=labels[view];
      suite.querySelectorAll('[data-client-couple]').forEach((node)=>{node.textContent=snapshot.project?.name||'Your Wedding Suite';});
      suite.querySelector('[data-client-avatar]').textContent=names().map((name)=>name[0]).join('');
      suite.querySelectorAll('.admin-nav__link[data-view]').forEach((link)=>{
        if(link.dataset.view===view)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
      });
      suite.querySelectorAll('[data-client-mail],[data-client-notices]').forEach((badge)=>{
        const messages=badge.hasAttribute('data-client-mail');
        const value=messages?count:state.settings.notices?notices:0;
        badge.textContent=number.format(value);badge.hidden=!value;
        badge.closest('button')?.setAttribute('aria-label',`${messages?'Messages':'Notifications'}${value?`, ${value} unread`:''}`);
      });
    }

    function render() {
      if(attachmentPreview?.url)URL.revokeObjectURL(attachmentPreview.url);
      attachmentPreview=null;
      clearInterval(timer);
      observer?.disconnect();observer=null;
      for(const chart of charts.values())chart.destroy();
      charts.clear();chartDefinitions.clear();
      const slide=page.querySelector('[data-client-rail]')?.scrollLeft;
      page.innerHTML=views[view]();
      page.dataset.view=view;
      refreshChrome();
      mountCharts();startCountdown();
      const rail=page.querySelector('[data-client-rail]');
      if(rail){
        if(slide)rail.scrollLeft=slide;
        rail.addEventListener('scroll',()=>railState(rail),{passive:true});
        railState(rail);
      }
      const history=page.querySelector('[data-client-chat-history]');
      if(history)history.scrollTop=history.scrollHeight;
    }

    function navigate(next,push=true,focus=true) {
      if(!Object.hasOwn(views,next))next='overview';
      if(mobileNav.open)mobileNav.close();
      if(searchBox.open)searchBox.close();
      suite.querySelector('[data-client-profile]').open=false;
      if(modal.open)modal.close();
      if(view===next&&page.dataset.view)return;
      view=next;
      snapshot=scopedData();
      if(push&&location.hash!==`#${view}`)history.pushState(null,'',`#${view}`);
      render();
      if(focus)page.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'instant'});
    }

    function railState(rail) {
      const railBox=rail.getBoundingClientRect(), first=rail.firstElementChild.getBoundingClientRect(), last=rail.lastElementChild.getBoundingClientRect();
      const rtl=root.dir==='rtl';
      const start=Math.abs(rtl?railBox.right-first.right:first.left-railBox.left)<2;
      const end=Math.abs(rtl?railBox.left-last.left:last.right-railBox.right)<2;
      rail.parentElement.querySelector('[data-step="-1"]').setAttribute('aria-disabled',String(start));
      rail.parentElement.querySelector('[data-step="1"]').setAttribute('aria-disabled',String(end));
    }

    function slideRail(step) {
      const rail=page.querySelector('[data-client-rail]');
      if(!rail)return;
      const [one,two]=rail.children;
      if(!two)return;
      const distance=Math.abs(one.getBoundingClientRect().left-two.getBoundingClientRect().left);
      rail.scrollBy({left:step*distance*(root.dir==='rtl'?-1:1),behavior:reduceMotion.matches?'instant':'smooth'});
    }

    function replacesCalendar(selector='') {
      const mount=page.querySelector('[data-calendar-panel]');
      if(!mount)return;
      mount.outerHTML=calendarPanel();
      const target=selector?page.querySelector(selector):null;
      if(target){
        target.focus({preventScroll:true});
        if(target.matches('.admin-calendar__day'))target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      }
    }

    function openModal(title,content,callback=null) {
      if(!modal.open)returnFocus=document.activeElement;
      modal.querySelector('h2').textContent=title;
      modalBody.innerHTML=content;
      activeDialog=callback;
      if(!modal.open)modal.showModal();
      (modalBody.querySelector('[data-first-focus], input, select, textarea')||modal.querySelector('[data-action="close-dialog"]')).focus();
    }

    function warning(message,key='') {
      const node=modalBody.querySelector('[data-client-form-error]');
      if(node)node.textContent=message;
      if(key){
        const input=modalBody.querySelector(`[name="${CSS.escape(key)}"]`);
        input?.setAttribute('aria-invalid','true');
        input?.focus();
      }
    }

    function input(key,label,type='text',required=false,extra={}) {return {key,label,type,required,...extra};}
    const choice=(key,label,options)=>input(key,label,'select',true,{options});
    const long=(key,label,required=false)=>input(key,label,'textarea',required);
    const numeric=(key,label,min=0,max=999999999,step='.01')=>input(key,label,'number',true,{min,max,step});
    const dayInput=(key,label)=>input(key,label,'date',true);
    function editorField(field,value) {
      const id=`client-field-${field.key}`;
      const attributes=`id="${id}" name="${field.key}"${field.required?' required':''} aria-describedby="client-form-error"`;
      if(field.type==='checkbox')return `<label class="admin-check" for="${id}"><input type="checkbox" ${attributes}${value?' checked':''}> ${esc(field.label)}</label>`;
      let control;
      if(field.type==='select')control=`<select class="form-control" ${attributes}>${optionList(field.options,value)}</select>`;
      else if(field.type==='textarea')control=`<textarea class="form-control" ${attributes} rows="4" maxlength="2000">${esc(value)}</textarea>`;
      else control=`<input class="form-control" ${attributes} type="${field.type}" value="${esc(value)}"${field.type==='number'?` min="${field.min}" max="${field.max}" step="${field.step}"`:' maxlength="180"'}${['email','tel','date','time','number'].includes(field.type)?' dir="ltr"':''}>`;
      return `<label class="admin-editor__field${field.type==='textarea'?' admin-editor__field--wide':''}" for="${id}"><span>${esc(field.label)}${field.required?' <span aria-hidden="true">*</span>':''}</span>${control}</label>`;
    }

    function editor(title,fields,values,commit,label='Save Changes',description='') {
      openModal(title,`<form class="admin-editor" data-client-editor>
        ${description?`<p>${esc(description)}</p>`:''}<div class="admin-editor__grid">${fields.map((field)=>editorField(field,values[field.key])).join('')}</div>
        <p class="admin-form-feedback" id="client-form-error" data-client-form-error role="status"></p>
        <div class="admin-actions">${action('close-dialog','Cancel')}<button type="submit" class="btn btn-primary">${esc(label)}</button></div></form>`,
        (form)=>{
          const values=Object.fromEntries(new FormData(form));
          for(const field of fields){
            const raw=String(values[field.key]||'').trim();
            if(field.required&&!raw){warning(`Enter ${field.label.toLowerCase()}.`,field.key);return;}
            if(field.type==='select'&&!field.options.some((item)=>(Array.isArray(item)?item[0]:item)===raw)){
              warning('Choose an available option.',field.key);return;
            }
            if(field.type==='email'&&raw&&!/@(?:(?:[a-z0-9-]+\.)+(?:example|test|invalid)|(?:[a-z0-9-]+\.)*example\.(?:com|org|net))$/i.test(raw)){
              warning('Use a fictional address such as couple@atelier.example.',field.key);return;
            }
            values[field.key]=field.type==='checkbox'?Boolean(raw):field.type==='number'?Number(raw):raw;
          }
          commit(values);
        });
    }

    function confirmClient(title,copy,label,commit) {
      openModal(title,`<p>${esc(copy)}</p><form data-client-editor><div class="admin-actions">
        <button type="button" class="btn btn-outline" data-action="close-dialog" data-first-focus>Cancel</button><button type="submit" class="btn btn-primary">${esc(label)}</button></div></form>`,commit);
    }

    function editGuest(id) {
      const guest=state.guests.find((item)=>item.id===id);
      const fields=[input('name','Fictional guest name','text',true),choice('group','Guest Group',guestGroups),choice('invitation','Invitation Status',['To Invite','Invited']),
        choice('rsvp','RSVP Status',rsvpStates),numeric('quantity','Number of Attendees',1,20,'1'),choice('meal','Meal Preference',['Standard','Vegetarian','Vegan','Gluten-free','Other']),
        input('table','Table Assignment')];
      editor(guest?'Edit Guest':'Add Guest',fields,guest||{group:'Family',invitation:'To Invite',rsvp:'Pending',quantity:1,meal:'Standard'},
        (values)=>{
          if(values.invitation==='To Invite')values.rsvp='Pending';
          const record=guest||{id:next('GUEST')};
          Object.assign(record,values);
          if(!guest)state.guests.unshift(record);
          filter.guestPage=1;
          modal.close();save(guest?'Demo guest updated.':'Demo guest added.','guests',record.id);
        },guest?'Save Guest':'Add Guest','Use fictional guest information in this demonstration.');
    }

    function editTask(id) {
      const task=state.tasks.find((item)=>item.id===id);
      if(id&&!task)return;
      editor(task?'Edit Personal Task':'Add Personal Task',[input('name','Task name','text',true),choice('category','Category',taskCategories),dayInput('due','Due date'),
        choice('priority','Priority',['Low','Normal','High']),long('description','Description')],task||{category:taskCategories[0],due:clockDate(),priority:'Normal'},(values)=>{
          const record=task||{id:next('TASK'),done:false};
          Object.assign(record,values);
          if(!task)state.tasks.unshift(record);
          modal.close();save('Personal task saved in the demo.','checklist',record.id);
        });
    }

    function editReminder(id) {
      const reminder=state.reminders.find((item)=>item.id===id);
      if(id&&!reminder)return;
      editor(reminder?'Edit Personal Reminder':'Add Personal Reminder',[input('name','Reminder title','text',true),dayInput('date','Date'),input('time','Time','time',true),input('venue','Location'),long('notes','Notes')],
        reminder||{date:calendar.date,time:'10:00'},(values)=>{
          const item=reminder||{id:next('REM')};
          Object.assign(item,values);
          if(!reminder)state.reminders.unshift(item);
          calendar.date=item.date;
          modal.close();save('Personal reminder saved.','timeline',item.id);
        });
    }

    function editExpense(id) {
      const expense=state.expenses.find((item)=>item.id===id);
      if(id&&!expense)return;
      editor(expense?'Edit Personal Expense':'Add Personal Expense',[input('name','Expense description','text',true),choice('category','Category',expenseGroups),dayInput('date','Date'),
        numeric('estimate','Estimated Cost'),numeric('actual','Actual Cost'),numeric('paid','Amount Paid')],expense||{date:clockDate(),category:expenseGroups[0],estimate:0,actual:0,paid:0},(values)=>{
          if(values.paid>values.actual){warning('Amount paid must be within the recorded actual cost.','paid');return;}
          const item=expense||{id:next('EXP')};
          Object.assign(item,values);
          if(!expense)state.expenses.unshift(item);
          modal.close();save('Personal expense saved in the demo.','budget',item.id);
        });
    }

    const contractTargets={
      wedding:()=>snapshot.project,
      vendors:(id)=>snapshot.vendors.find((item)=>item.id===id),
      decor:themeById,
      checklist:(id)=>allTasks().find((item)=>item.id===id),
      timeline:(id)=>agenda().find((item)=>item.id===id),
      documents:(id)=>documents().find((item)=>item.id===id),
    };

    function addRequest(kind,module,note,record='') {
      const subject=record?contractTargets[module]?.(record)?.name:'';
      const request={id:next('REQ'),kind,module,record,subject,note,date:clockDate(),status:'Saved in Demo'};
      state.requests.unshift(request);
      if(kind==='Vendor Alternative')state.vendorStates[record]='Change Requested';
      return request;
    }

    function requestDialog(kind,module,record='') {
      if(!['Wedding Change','Vendor Alternative','Theme Selection','Theme Customization','Planning Task','Consultation','Appointment Rescheduling','Document Change'].includes(kind))return;
      if(record&&!contractTargets[module]?.(record))return;
      const days=['Consultation','Appointment Rescheduling'].includes(kind)?[input('date','Preferred Date','date')]:[];
      editor(`Request ${kind}`,[...days,long('note','What would you like the studio to review?',true)],{},(values)=>{
        const note=[values.date?`Preferred date: ${values.date}`:'',values.note].filter(Boolean).join(' · ');
        addRequest(kind,module,note,record);
        modal.close();save('Request saved in your demo wedding suite.',module,record);
      },'Save Demo Request','Your demo request is visible in the shared wedding record.');
    }

    function details(module,id) {
      if(module==='decor'){
        const theme=themeById(id);
        if(!theme)return;
        return openModal(theme.name,`<div class="client-detail-image">${photo(theme)}</div><p>${esc(theme.description)}</p>
          ${dl([['Palette',esc(theme.palette)],['Florals','Seasonal arrangements built around the theme palette.'],['Stage','Ceremony backdrop with coordinated textiles.'],
          ['Entrance','A styled welcome and sign placement.'],['Tables','Coordinated linens, details, and centerpieces.'],['Lighting','Warm ambient light with focused highlights.'],
          ['Included Elements',esc(theme.elements)],['Demo Estimate',amount(theme.price)]])}
          <div class="admin-actions">${action('zoom','Enlarge Inspiration Photo',{id:theme.id})}${favoriteButton('decor',theme.id)}
          ${action('request','Request Theme Selection',{view:'decor',kind:'Theme Selection',id:theme.id},true)}
          ${action('request','Request Customization',{view:'decor',kind:'Theme Customization',id:theme.id})}</div>`);
      }
      if(module==='vendors'){
        const vendor=contractTargets.vendors(id);
        if(!vendor)return;
        return openModal(vendor.name,`<div class="client-detail-image">${photo(vendor)}</div><p>${esc(vendor.copy)}</p>${dl([
          ['Service',esc(vendor.category)],['What’s Included',esc(vendor.details)],['Availability',esc(vendor.availability)],['Approval',badge(vendorStatus(vendor))],['Demo Estimate',amount(vendor.price)]])}
          <div class="admin-actions">${vendorStatus(vendor)!=='Approved'?action('approval','Approve Vendor',{id:vendor.id},true):''}${favoriteButton('vendors',vendor.id)}
          ${action('request','Request Alternative',{view:'vendors',kind:'Vendor Alternative',id:vendor.id})}${action('conversation','Contact Wedding Planner',{id:'planner'})}</div>`);
      }
      if(module==='timeline'){
        const event=contractTargets.timeline(id);
        if(!event)return;
        return openModal(event.name,`${dl([['Event Type',esc(event.type)],['Date',when(event.date)],['Time',text(event.time)],['Location',esc(event.venue)],['Coordinator',esc(event.coordinator)],['Status',badge(event.status)]])}
        ${event.notes?`<p>${esc(event.notes)}</p>`:''}<div class="admin-actions">${event.personal?action('edit-reminder','Edit Reminder',{id:event.id})+
          action('remove','Delete Reminder',{module:'timeline',id:event.id}):action('request','Request Rescheduling',{view:'timeline',kind:'Appointment Rescheduling',id:event.id},true)}</div>`);
      }
      if(module==='payments'){
        const finance=paymentsInfo();
        const bill=finance.bills.find((item)=>item.id===id);
        if(bill)return openModal(`Invoice ${bill.id}`,`<article data-client-print-source class="client-invoice">
          <p class="section-label">ÉVERA · Demonstration Invoice</p><h3>Invoice ${esc(bill.id)}</h3>
          ${dl([['Wedding',esc(snapshot.project?.name)],['Due Date',when(bill.due)],['Status',badge(bill.status==='Fully Paid'?'Paid':bill.status)]])}
          ${table('Invoice line items',['Service','Quantity','Unit Price','Total'],bill.lines.map((row)=>[esc(row.name),text(row.quantity),amount(row.unit),amount(round(row.unit*row.quantity))]))}
          ${statistics([['Subtotal',amount(bill.subtotal)],['Discount',amount(bill.discount)],['Tax',amount(bill.tax)],['Total',amount(bill.total)],['Paid',amount(bill.paid)],['Outstanding',amount(bill.balance)]])}</article>
          <div class="admin-actions">${action('print','Print Invoice',{view:'invoice'},true)}${action('download-doc','Download Invoice',{id:`DOC-${bill.id}`})}
          ${action('conversation','Contact Finance Coordinator',{id:'finance'})}</div>`);
        const installment=finance.milestones.find((item)=>item.id===id);
        if(installment)return openModal(installment.name,dl([['Demonstration Amount',amount(installment.value)],['Due Date',when(installment.due)],['Status',badge(installment.status)],
          ['Recorded Payment',amount(installment.covered)],['Remaining Balance',amount(installment.balance)]])+action('conversation','Contact Finance Coordinator',{id:'finance'}));
        return;
      }
      if(module==='documents'){
        const doc=documents().find((item)=>item.id===id&&item.available);
        if(!doc)return;
        if(doc.bill)return details('payments',doc.bill);
        return openModal(doc.name,`<p>${esc(doc.intro)}</p>${doc.image?`<div class="client-detail-image">${photo(doc)}</div>`:''}
          <p class="client-document__text">${esc(doc.body)}</p><div class="admin-actions">${action('download-doc','Download Document',{id:doc.id},true,'download')}
          ${doc.approvable&&!state.approvals[doc.id]?action('approve-document','Approve Demo Proposal',{id:doc.id}):''}
          ${action('request','Request Changes',{view:'documents',kind:'Document Change',id:doc.id})}</div>`);
      }
    }

    function dl(entries) {
      return `<dl class="admin-detail-list">${entries.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
    }

    function download(filename,content,type) {
      const url=URL.createObjectURL(new Blob([content],{type}));
      const anchor=document.createElement('a');
      anchor.href=url;anchor.download=filename;anchor.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      announce('Demo download prepared.');
    }

    function csv(module) {
      const encode=(value)=>{
        let cell=String(value??'');
        if(typeof value==='string'&&/^\s*[=+\-@\t\r\n]/.test(cell))cell="'"+cell;
        return '"'+cell.replaceAll('"','""')+'"';
      };
      const records=module==='guests'?[['Guest','Group','Invitation','RSVP','Attendees','Meal','Table'],...guestMatches().map((item)=>[item.name,item.group,item.invitation,item.rsvp,item.rsvp==='Declined'?0:item.quantity,item.meal,item.table])]:
        [['Expense','Category','Estimate','Actual','Paid','Difference','Recorded Date','Owner'],...expenseMatches().map((item)=>[item.name,item.category,item.estimate,item.actual,item.paid,round(item.estimate-item.actual),item.date,item.personal?'Personal':'Studio'])];
      download(`evera-client-${module}.csv`,'\ufeff'+records.map((row)=>row.map(encode).join(',')).join('\r\n'),'text/csv;charset=utf-8');
    }

    function printSummary(kind) {
      const surface=document.createElement('div');
      surface.className='admin-print-surface client-print';
      if(kind==='invoice'){
        const source=modalBody.querySelector('[data-client-print-source]');
        if(!source)return;
        surface.append(source.cloneNode(true));
      }else{
        const budget=budgetStats();
        surface.innerHTML=`<h1>ÉVERA Wedding Budget</h1><p>Demonstration summary · ${esc(snapshot.project?.name||'Your Wedding')}</p>
          ${statistics([['Budget',amount(budget.ceiling)],['Allocated',amount(budget.allocated)],['Actual',amount(budget.actual)],['Remaining',amount(budget.remaining)]])}
          ${table('Budget summary',['Expense','Estimated','Actual','Paid'],expenseMatches().map((item)=>[esc(item.name),amount(item.estimate),amount(item.actual),amount(item.paid)]))}`;
      }
      suite.dataset.print='invoice';
      suite.append(surface);
      window.addEventListener('afterprint',()=>{delete suite.dataset.print;surface.remove();},{once:true});
      window.print();
    }

    function openConversation(id) {
      if(!inbox.some((item)=>item.id===id))return;
      if(modal.open)modal.close();
      chatter.id=id;chatter.info=false;
      state.seen[id]=threadFor(id).filter((item)=>item.from==='studio').map((item)=>item.id);
      persistClient();
      if(view==='messages')render();else navigate('messages');
      page.querySelector('.admin-chat__head h2')?.focus({preventScroll:true});
    }

    function send(form) {
      const key=form.dataset.clientCompose;
      if(!inbox.some((item)=>item.id===key))return;
      const message=form.elements.message.value.trim();
      const file=form.querySelector('[data-client-file]')?.files[0];
      if(!message&&!file){
        form.querySelector('[data-client-attachment]').textContent='Write a message or attach a local file.';
        form.elements.message.focus();return;
      }
      const now=new Date();
      const record={id:`${next('MESSAGE')}-${state.generation||'first'}`,thread:key,from:'couple',date:day(now),time:now.toTimeString().slice(0,5),message:message||'Demo attachment'};
      if(file)files.set(record.id,{name:file.name,url:attachmentPreview?.url||''});
      attachmentPreview=null;
      state.messages.push(record);
      save('Message recorded in your demo conversation.','messages',key);
      page.querySelector(view==='messages'?'#client-chat-message':'#client-concierge-message')?.focus({preventScroll:true});
    }

    function updateFilter(key) {
      const results=page.querySelector(`[data-client-filter-results="${CSS.escape(key)}"]`);
      const content={guests:guestResults,budget:expenseTable,checklist:taskList,vendors:()=>vendorList(vendorMatches(),true),decor:themeCollection,
        documents:documentRows,notifications:notificationRows,messages:inboxRows};
      if(results&&content[key])results.innerHTML=content[key]();
    }

    function searchRecords(query) {
      return [
        ...allTasks().map((item)=>['checklist',item.id,item.name,item.category,item.description]),
        ...snapshot.vendors.map((item)=>['vendors',item.id,item.name,item.category,item.copy]),
        ...snapshot.decor.map((item)=>['decor',item.id,item.name,item.category,item.palette]),
        ...state.guests.map((item)=>['guests',item.id,item.name,item.group,item.table]),
        ...agenda().map((item)=>['timeline',item.id,item.name,item.type,item.venue]),
        ...documents().filter((item)=>item.available).map((item)=>['documents',item.id,item.name,item.category,item.intro]),
        ...paymentsInfo().bills.map((item)=>['payments',item.id,`Invoice ${item.id}`,'Studio invoice',item.lines.map((line)=>line.name).join(' ')]),
        ...paymentsInfo().milestones.map((item)=>['payments',item.id,item.name,'Payment installment',item.status]),
      ].filter((row)=>match(query,...row.slice(2))).slice(0,14);
    }

    function search(area) {
      const query=area.querySelector('input').value.trim();
      const results=area.querySelector('[data-client-results]');
      const compact=area.classList.contains('admin-topbar__search');
      results.hidden=!query&&compact;
      if(!query){results.innerHTML=compact?'':'<p class="admin-search__hint">Search tasks, vendors, guests, appointments, documents, or payments.</p>';return;}
      const items=searchRecords(query);
      results.innerHTML=`<p class="admin-search__hint" role="status">${items.length?`${items.length} matching records`:'No matching records.'}</p>
        ${items.length?`<ul role="list">${items.map(([module,id,title,category])=>`<li><button type="button" data-action="follow" data-view="${module}" data-id="${esc(id)}"><strong>${esc(title)}</strong><span>${esc(category||labels[module])}</span></button></li>`).join('')}</ul>`:''}`;
    }

    function follow(module,id) {
      if(module==='messages'&&id)return openConversation(id);
      navigate(module);
      if(!id)return;
      if(module==='guests')editGuest(id);
      else if(module==='checklist'){
        const task=allTasks().find((item)=>item.id===id);
        if(task)openModal(task.name,dl([['Category',esc(task.category)],['Description',esc(task.description)],['Due',when(task.due)],['Assigned To',esc(task.owner)],['Status',badge(task.done?'Complete':'Pending')]])
          + (task.personal?action('edit-task','Edit Personal Task',{id}):action('request','Request Change',{view:'checklist',kind:'Planning Task',id})));
      }else details(module,id);
    }

    function remove(module,id) {
      const collections={guests:'guests',checklist:'tasks',timeline:'reminders',budget:'expenses',notifications:'notices'};
      const key=collections[module];
      const item=state[key]?.find((item)=>item.id===id);
      if(!item)return;
      confirmClient('Remove This Demo Record?',item.name||item.text,'Remove Record',()=>{
        state[key]=state[key].filter((item)=>item.id!==id);
        modal.close();save('Demo record removed.',module);
      });
    }

    function syncSidebar() {
      const toggle=suite.querySelector('[data-action="sidebar"]');
      suite.toggleAttribute('data-sidebar-collapsed',collapsed);
      toggle.setAttribute('aria-controls',desktop.matches?'client-sidebar':'client-drawer');
      toggle.setAttribute('aria-expanded',String(desktop.matches?!collapsed:mobileNav.open));
      toggle.setAttribute('aria-label',desktop.matches?(collapsed?'Expand navigation':'Collapse navigation'):'Open navigation');
    }

    function applyAction(control,event) {
      const {action:command,id,view:module,kind}=control.dataset;
      switch(command) {
        case 'nav': event.preventDefault();navigate(module);break;
        case 'sidebar':
          if(desktop.matches){collapsed=!collapsed;try{localStorage.setItem('evera-client-sidebar',collapsed?'collapsed':'expanded');}catch{}}
          else {mobileNav.showModal();mobileNav.querySelector('[data-action="close-drawer"]').focus();}
          syncSidebar();break;
        case 'close-drawer': mobileNav.close();break;
        case 'search': searchBox.showModal();search(searchBox.querySelector('[data-client-search]'));searchBox.querySelector('input').focus();break;
        case 'close-search':searchBox.close();break;
        case 'close-dialog':modal.close();break;
        case 'follow': if(searchBox.open)searchBox.close();follow(module,id);break;
        case 'details': details(control.dataset.module,id);break;
        case 'edit-preferences':editor('Wedding Preferences',[long('preferences','Your wedding and decoration preferences',true)],state,({preferences})=>{
          state.preferences=preferences;
          addRequest('Wedding Preferences',view==='decor'?'decor':'wedding',preferences);
          modal.close();save('Your demo wedding preferences were saved.',view==='decor'?'decor':'wedding');
        });break;
        case 'request':requestDialog(kind,module,id);break;
        case 'approval': {
          const vendor=contractTargets.vendors(id);
          if(vendor)confirmClient('Approve Demo Vendor?',`${vendor.name} will be marked approved for your demo wedding.`,'Approve Vendor',()=>{
            state.vendorStates[id]='Approved';addRequest('Vendor Approval','vendors','Couple approved this demo shortlist entry.',id);
            modal.close();save('Vendor approval saved in the demo.','vendors',id);
          });break;
        }
        case 'favorite':
          if(!['decor','vendors'].includes(kind)||!contractTargets[kind](id))break;
          state.favorites[kind]=favorite(kind,id)?state.favorites[kind].filter((item)=>item!==id):[...state.favorites[kind],id];
          persistClient();render();
          if(modal.open)details(kind,id);
          else page.querySelector(`[data-action="favorite"][data-id="${CSS.escape(id)}"]`)?.focus({preventScroll:true});
          announce(favorite(kind,id)?'Added to your demo favorites.':'Removed from your favorites.');
          break;
        case 'compare': {
          const items=snapshot.decor.filter((item)=>comparisons.has(item.id));
          if(items.length<2){announce('Select at least two themes to compare.');break;}
          openModal('Compare Decor Themes',table('Theme comparison',['Details',...items.map((item)=>item.name)],[
            ['Palette',...items.map((item)=>esc(item.palette))],['Included Elements',...items.map((item)=>esc(item.elements))],
            ['Demo Estimate',...items.map((item)=>amount(item.price))],
          ]));break;
        }
        case 'zoom': {
          const theme=themeById(id);
          if(theme)openModal(theme.name,`<div class="client-detail-image client-detail-image--large">${photo(theme)}</div>${action('details','Back to Theme',{module:'decor',id})}`);
          break;
        }
        case 'slide':if(control.getAttribute('aria-disabled')!=='true')slideRail(Number(control.dataset.step));break;
        case 'month':calendar.date=shiftMonth(calendar.date,Number(control.dataset.step));replacesCalendar(`[data-action="month"][data-step="${control.dataset.step}"]`);break;
        case 'today':calendar.date=clockDate();replacesCalendar('[data-action="today"]');break;
        case 'calendar-date':calendar.date=control.dataset.date;replacesCalendar(`[data-date="${calendar.date}"]`);break;
        case 'edit-reminder':editReminder(id);break;
        case 'edit-task':editTask(id);break;
        case 'task-state': {
          const task=state.tasks.find((item)=>item.id===id);
          if(task){task.done=!task.done;save(task.done?'Personal task marked complete.':'Personal task reopened.','checklist',id);
            page.querySelector(`[data-action="task-state"][data-id="${CSS.escape(id)}"]`)?.focus({preventScroll:true});}
          break;
        }
        case 'edit-guest':editGuest(id);break;
        case 'guest-page':filter.guestPage=Number(control.dataset.page);updateFilter('guests');page.querySelector('[data-client-filter-results="guests"] [data-action="guest-page"]')?.focus();break;
        case 'edit-expense':editExpense(id);break;
        case 'edit-budget':editor('Set Personal Budget',[numeric('budget','Personal budget')],{budget:budgetStats().ceiling},({budget})=>{
          state.budget=budget;modal.close();save('Personal budget updated.','budget');
        });break;
        case 'remove':remove(control.dataset.module,id);break;
        case 'export':if(['guests','budget'].includes(module))csv(module);break;
        case 'print':printSummary(module);break;
        case 'download-doc': {
          const doc=documents().find((item)=>item.id===id&&item.available);
          if(doc)download(`evera-demo-${doc.id.toLowerCase()}.txt`,documentContent(doc),'text/plain;charset=utf-8');
          break;
        }
        case 'approve-document': {
          const doc=documents().find((item)=>item.id===id&&item.approvable&&item.available);
          if(doc)confirmClient('Approve Demo Proposal?','Approval will be saved in your demonstration workspace.','Approve Proposal',()=>{
            state.approvals[id]=true;addRequest('Proposal Approval','documents','Couple approved the demonstration proposal.',id);
            modal.close();save('Demo proposal approved.','documents',id);
          });break;
        }
        case 'conversation':openConversation(id);break;
        case 'inbox':chatter.id='';chatter.info=false;render();page.querySelector('[data-client-filter="messages"] input')?.focus();break;
        case 'chat-info':chatter.info=!chatter.info;render();page.querySelector('[data-action="chat-info"]')?.focus({preventScroll:true});break;
        case 'read-notice': {
          const item=state.notices.find((item)=>item.id===id);
          if(item){item.read=true;persistClient();updateFilter('notifications');refreshChrome();announce('Notification marked as read.');}
          break;
        }
        case 'read-all':state.notices.forEach((item)=>{item.read=true;});persistClient();updateFilter('notifications');refreshChrome();announce('All demo notifications marked as read.');break;
        case 'edit-profile':editor('Edit Demonstration Profile',[input('primary','Primary client name','text',true),input('partner','Partner name','text',true),
          input('email','Fictional email','email',true),input('phone','Demo phone number','tel'),choice('method','Preferred communication method',['Email','Phone','Studio messages']),long('bio','Profile information')],
          state.profile,(values)=>{Object.assign(state.profile,values);modal.close();save('Demo profile details saved.','profile');},'Save Profile');break;
        case 'profile-photo':openModal('Preview Profile Image',`<p>Choose an illustrative image for this visit.</p><label class="admin-editor__field">Local image<input type="file" class="form-control" accept="image/jpeg,image/png,image/webp" data-client-photo></label>
          <p data-client-photo-status role="status"></p><img class="client-local-photo" alt="Local profile image preview" width="125" height="125" data-client-photo-preview${profilePhoto?` src="${esc(profilePhoto)}"`:' hidden'}>`);break;
        case 'preferences':editor('Client Settings',[choice('currency','Currency',currencies),choice('date','Date format',dateLabels.map((key,i)=>[key,['29 November 2026','29 Nov 2026','2026-11-29'][i]])),
          choice('zone','Wedding time zone',zones),choice('communication','Communication preference',['Email','Phone','Studio messages']),input('notices','Show notification badge','checkbox')],
          state.settings,(values)=>{Object.assign(state.settings,values);modal.close();save('Demo settings saved.','settings');});break;
        case 'appearance':
          if(['light','dark'].includes(id)&&root.dataset.theme!==id)suite.querySelector('[data-theme-toggle]').click();
          if(['rtl','ltr'].includes(id)&&root.dir!==id)suite.querySelector('[data-direction-toggle]').click();
          break;
        case 'reset':confirmClient('Restore Your Client Demo?', 'This replaces personal demo changes in your wedding suite. Studio records and appearance preferences are preserved.','Reset Client Data',()=>{
          snapshot=scopedData();state=initialState();filter={};comparisons=new Set();
          for(const file of files.values())if(file.url)URL.revokeObjectURL(file.url);
          files.clear();chatter={id:'',query:'',unread:false,info:false};calendar={date:clockDate(),type:''};
          if(profilePhoto)URL.revokeObjectURL(profilePhoto);profilePhoto=null;
          persistClient();modal.close();render();announce('Client demo data restored.');
        });break;
        case 'logout':confirmClient('Log Out of the Client Demo?', 'You’ll return to the login page. Appearance settings stay in this browser.','Confirm Logout',()=>{
          try{sessionStorage.removeItem('evera-client-demo-session');}catch{}
          location.assign('login.html');
        });break;
        case 'series': {
          const canvas=page.querySelector(`[data-client-chart="${CSS.escape(id)}"]`);
          if(canvas)drawChart(canvas);
          const chart=charts.get(id);
          if(chart){
            const index=Number(control.dataset.index),show=control.getAttribute('aria-pressed')==='false';
            if(chart.config.type==='doughnut')chart.toggleDataVisibility(index);else chart.setDatasetVisibility(index,show);
            control.setAttribute('aria-pressed',String(show));chart.update('none');
          }break;
        }
      }
    }

    try{collapsed=localStorage.getItem('evera-client-sidebar')==='collapsed';sessionStorage.setItem('evera-client-demo-session','active');}catch{}
    suite.querySelectorAll('[data-client-icon]').forEach((node)=>{node.innerHTML=icon(node.dataset.clientIcon);});
    const nav=groups.map(([group,entries])=>`<div class="admin-nav-group"><p>${esc(group)}</p><ul role="list">
      ${entries.map(([key,label,glyph])=>`<li>${key==='logout'?`<button class="admin-nav__link" type="button" data-action="logout" aria-label="${label}" title="${label}">${icon(glyph)}<span>${label}</span></button>`:
      `<a class="admin-nav__link" href="#${key}" data-action="nav" data-view="${key}" title="${esc(label)}" aria-label="${esc(label)}">${icon(glyph)}<span>${esc(label)}</span>
        ${key==='messages'?'<bdi class="admin-nav__unread" data-client-mail hidden></bdi>':key==='notifications'?'<bdi class="admin-nav__unread" data-client-notices hidden></bdi>':''}</a>`}</li>`).join('')}</ul></div>`).join('');
    suite.querySelector('[data-client-nav]').innerHTML=nav;
    suite.querySelector('[data-client-mobile-nav]').innerHTML=nav;
    const route=()=>{if(location.hash!=='#main-content')navigate(location.hash.slice(1),false,false);};
    route();syncSidebar();
    window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
    desktop.addEventListener('change',()=>{if(desktop.matches&&mobileNav.open)mobileNav.close();syncSidebar();});
    mobileNav.addEventListener('close',syncSidebar);
    mobileNav.addEventListener('click',(event)=>{if(event.target===mobileNav)mobileNav.close();});
    searchBox.addEventListener('close',()=>{searchBox.querySelector('input').value='';});
    let refreshAfterDialog=false;
    modal.addEventListener('close',()=>{
      if(modal.open)return;
      activeDialog=null;
      if(refreshAfterDialog){refreshAfterDialog=false;snapshot=scopedData();render();}
      if(document.activeElement===document.body||modal.contains(document.activeElement)){
        if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});else page.focus({preventScroll:true});
      }
    });
    window.addEventListener('storage',({key})=>{
      if(key===clientKey){const update=readClientDemo();if(update)state=update;}
      if(key===storageKey||key===clientKey){
        if(modal.open){refreshAfterDialog=true;return;}
        snapshot=scopedData();
        render();
      }
    });
    new MutationObserver(()=>{
      recolorCharts();
      page.querySelectorAll('[data-action="appearance"]').forEach((button)=>button.setAttribute('aria-pressed',String([root.dataset.theme,root.dir].includes(button.dataset.id))));
      const rail=page.querySelector('[data-client-rail]');
      if(rail)railState(rail);
    }).observe(root,{attributes:true,attributeFilter:['dir','data-theme']});
    document.fonts?.ready.then(recolorCharts);
    window.addEventListener('resize',()=>{
      const rail=page.querySelector('[data-client-rail]');
      if(rail)railState(rail);
    });
    window.addEventListener('pagehide',()=>clearInterval(timer));
    window.addEventListener('pageshow',(event)=>{if(event.persisted){snapshot=scopedData();render();}});

    suite.addEventListener('click',(event)=>{
      const profile=suite.querySelector('[data-client-profile]');
      if(!profile.contains(event.target))profile.open=false;
      if(!event.target.closest('.admin-topbar__search'))suite.querySelector('#client-search-results').hidden=true;
      const control=event.target.closest('[data-action]');
      if(control&&suite.contains(control))applyAction(control,event);
    });
    suite.addEventListener('submit',(event)=>{
      const form=event.target;
      event.preventDefault();
      if(form.matches('[data-client-editor]'))activeDialog?.(form);
      else if(form.matches('[data-client-compose]'))send(form);
      else if(form.matches('[data-client-search-form]')){
        const area=form.closest('[data-client-search]');search(area);area.querySelector('[data-action="follow"]')?.click();
      }
    });
    suite.addEventListener('input',({target})=>{
      if(target.matches('[data-client-search] input'))search(target.closest('[data-client-search]'));
      const form=target.closest('[data-client-filter]');
      if(form&&target.name==='query'){
        const key=form.dataset.clientFilter;
        if(key==='messages')chatter.query=target.value;
        else {filter[key]={...filter[key],query:target.value};if(key==='guests')filter.guestPage=1;}
        updateFilter(key);
      }
      if(target.closest('[data-client-editor]')){
        target.removeAttribute('aria-invalid');const message=modalBody.querySelector('[data-client-form-error]');if(message)message.textContent='';
      }
    });
    suite.addEventListener('change',({target})=>{
      const form=target.closest('[data-client-filter]');
      if(form&&target.matches('select')){
        const key=form.dataset.clientFilter;
        if(key==='calendar'){calendar.type=target.value;replacesCalendar('[data-client-filter="calendar"] select');}
        else {if(key==='messages')chatter.unread=target.value==='unread';
          else{filter[key]={...filter[key],[target.name]:target.value};if(key==='guests')filter.guestPage=1;}
          updateFilter(key);}
      }
      if(target.matches('[data-client-compare]')){
        if(target.checked&&comparisons.size>=3){target.checked=false;announce('Choose up to three themes.');}
        else if(target.checked)comparisons.add(target.value);else comparisons.delete(target.value);
      }
      if(target.matches('[data-client-file]')){
        const file=target.files[0];
        target.form.querySelector('[data-client-attachment]').textContent=file?`Local preview: ${file.name}`:'';
        if(attachmentPreview?.url)URL.revokeObjectURL(attachmentPreview.url);
        const url=file&&['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)?URL.createObjectURL(file):'';
        attachmentPreview={url};
        const image=target.form.querySelector('[data-client-chat-image]');
        image.hidden=!url;
        if(url)image.src=url;else image.removeAttribute('src');
      }
      if(target.matches('[data-client-photo]')){
        const file=target.files[0];
        if(!file)return;
        const notice=modalBody.querySelector('[data-client-photo-status]');
        if(!['image/jpeg','image/png','image/webp'].includes(file.type)){notice.textContent='Select a JPEG, PNG, or WebP image.';return;}
        if(profilePhoto)URL.revokeObjectURL(profilePhoto);
        profilePhoto=URL.createObjectURL(file);
        const image=modalBody.querySelector('[data-client-photo-preview]');image.src=profilePhoto;image.hidden=false;
        notice.textContent='Image preview available for this visit.';render();
      }
    });
    suite.addEventListener('keydown',(event)=>{
      const target=event.target;
      if(target.matches('[data-client-compose] textarea')&&event.key==='Enter'&&!event.shiftKey&&!event.isComposing){
        event.preventDefault();target.form.requestSubmit();return;
      }
      if(event.key==='Escape'&&!modal.open&&!mobileNav.open&&!searchBox.open){
        const profile=suite.querySelector('[data-client-profile]');
        if(profile.open){profile.open=false;profile.querySelector('summary').focus();}
        suite.querySelector('#client-search-results').hidden=true;
      }
      if(target.matches('[data-client-search] input')&&event.key==='ArrowDown'){
        const result=target.closest('[data-client-search]').querySelector('[data-action="follow"]');
        if(result){event.preventDefault();result.focus();}
      }
      if(target.matches('[data-client-rail]')&&['ArrowLeft','ArrowRight'].includes(event.key)){
        event.preventDefault();slideRail((event.key==='ArrowRight'?1:-1)*(root.dir==='rtl'?-1:1));
      }
      if(target.matches('.admin-calendar__day')){
        const step=({ArrowRight:root.dir==='rtl'?-1:1,ArrowLeft:root.dir==='rtl'?1:-1,ArrowDown:7,ArrowUp:-7})[event.key];
        if(step){event.preventDefault();calendar.date=shift(target.dataset.date,step);replacesCalendar(`[data-date="${calendar.date}"]`);}
      }
    });
  }
})();
