// Package comparison table data — all specs from client reference
export const packagesData = {
  basic: {
    id: 'basic',
    name: 'Basic',
    tagline: 'Essential quality for smart budgets',
    price: 'Starting from ₹1800/SQFT',
    badge: 'Most Popular',
    color: 'from-slate-700 to-slate-900',
    feature_highlights: [
      'Architectural Layout (2D)',
      'Basic Elevation',
      'Structural Design',
      'Standard Materials',
      'Essential Fixtures & Fittings',
    ],
  },
  classic: {
    id: 'classic',
    name: 'Classic',
    tagline: 'Balanced design with superior finishes',
    price: 'Starting from ₹2,100/sq ft',
    badge: 'Most Popular',
    color: 'from-amber-700 to-amber-900',
    feature_highlights: [
      '3D Elevation & Interior Views',
      'Electrical & Plumbing Drawings',
      'Premium Material Selection',
      'Custom Kitchen & Bath Fittings',
      'Interior Design Consultation',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    tagline: 'Luxury living with no compromises',
    price: 'Starting from ₹2,600/sq ft',
    badge: 'Most Popular',
    color: 'from-zinc-800 to-black',
    feature_highlights: [
      'Full 3D Walkthrough & Renders',
      'Landscape & Home Automation',
      'Premium Imported Materials',
      'Jacuzzi, False Ceiling & More',
      'Dedicated Project Manager',
    ],
  },
}

// Full comparison table rows — exactly as client reference images
export const comparisonTable = [
  {
    category: 'Structure',
    rows: [
      {
        material: 'Cement',
        basic: 'Birla Shakthi, Penna',
        classic: 'Birla Shakthi, Birla A1, Ramco',
        premium: 'ZUARI, Ultratech, Ultratech Super',
      },
      {
        material: 'Steel',
        basic: 'Kamdhenu Meenakshi',
        classic: 'Kamdhenu Meenakshi',
        premium: 'SK TMT',
      },
      {
        material: 'Wall',
        basic: '6" and 4" Blocks -(32 & 30)',
        classic: '6" and 4" Blocks - (36 & 30)',
        premium: '6" and 4" Blocks-(42 & 34)',
      },
      {
        material: 'Sand',
        basic: 'M sand',
        classic: 'M sand',
        premium: 'M sand',
      },
      {
        material: 'Plastering Sand',
        basic: 'P sand',
        classic: 'P sand',
        premium: 'P sand',
      },
      {
        material: 'Aggregate 20mm/12.5mm',
        basic: 'Crushed stone',
        classic: 'Crushed stone',
        premium: 'Crushed stone',
      },
    ],
  },
  {
    category: 'Doors & Windows',
    rows: [
      {
        material: 'Main Door Frame / Shutter / Hardware Fittings',
        basic: 'Teak wood frame (5"X 4") Shutter- 32 mm with fittings- Rs-25,000/-',
        classic: 'Teak wood frame (5"X 4") Shutter - 32 mm with fittings. Rs-30,000/-',
        premium: 'Teak wood frame (5"X 4") Shutter - 32 mm with fittings- Rs-35,000/-',
      },
      {
        material: 'Puja Room Door Frame / Shutter / Hardware Fittings',
        basic: 'Teak wood frame (5"X 3") Shutter - 32 mm with fittings- Rs- 18,000/-',
        classic: 'Teak wood frame (5"X 3") Shutter - 32 mm with fittings- Rs-22,000/-',
        premium: 'Teak wood frame (5"X 3") Shutter - 32 mm with fittings- Rs-25,000/-',
      },
      {
        material: 'All Bed Room Doors & Fittings',
        basic: 'Mahagani Wood frame (5"X 3") Skin Door Shutter with fittings- Rs- 7,000/-',
        classic: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings- Rs- 8,000/-',
        premium: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings- Rs- 10,000/-',
      },
      {
        material: 'All Toilet Doors & Fittings',
        basic: 'Mahagani Wood frame (5"X3") Skin Door Shutter with fittings- Rs- 6,000/-',
        classic: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings- Rs-7,000/-',
        premium: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings- Rs-8,000/-',
      },
      {
        material: 'Windows',
        basic: 'UPVC 2.5 track with 5mm glass Rs 380/sft (White)',
        classic: 'UPVC 2.5 track with 5mm glass Rs 400/sft (White)',
        premium: 'UPVC 2.5 track with 5mm glass Rs 400/sft (White)',
      },
    ],
  },
  {
    category: 'Flooring',
    rows: [
      {
        material: 'Flooring tiles',
        basic: 'Flooring tile 60/sft',
        classic: 'Flooring tile/Granite Rs 80/sft',
        premium: 'Flooring tile/Granite Rs 130/sft',
      },
      {
        material: 'Dado tiles',
        basic: "Bathroom tile 7' ht 40/sft, kitchen 2' ht 40/sft",
        classic: "Bathroom tile 10' ht Rs 50/sft, kitchen 2'ht Rs 45/sft",
        premium: "Bathroom tile 10' ht Rs 65/sft, kitchen 2' ht Rs 65/sft",
      },
      {
        material: 'Staircase Granites',
        basic: 'Sadaralli 80/sft',
        classic: 'Sadaralli / Steel grey 90/sft',
        premium: 'Sadaralli / other Granite 100/sft',
      },
      {
        material: 'Staircase Railing',
        basic: 'MS railing as per Architecture Design',
        classic: 'MS railing as per Architecture Design',
        premium: 'SS Railing without Glass',
      },
      {
        material: 'Window Grill',
        basic: 'By using 10mm MS Rod',
        classic: 'Round/Square 12mm Rod',
        premium: 'Round/Square 12mm Rod',
      },
      {
        material: 'Balcony tile / Parking tile',
        basic: 'Tile 40/sft',
        classic: 'Tile 50/sft',
        premium: 'Tile 55/sft',
      },
    ],
  },
  {
    category: 'Paint & Kitchen',
    rows: [
      {
        material: 'Internal Paint',
        basic: 'Birla / Asian 2 Coat Putty + 2 Coat Tractor Emulsion',
        classic: 'Birla / Asian 2 Coat Putty + 2 Coat Tractor Emulsion',
        premium: 'Birla / Asian 2 Coat Putty + 2 Coat Premium Emulsion',
      },
      {
        material: 'External Paint',
        basic: 'Ace Merior Emulsion - Asian',
        classic: 'Apex Exterior Emulsion - Asian',
        premium: 'Apex Exterior Emulsion - Asian',
      },
      {
        material: 'MS and Wood Paint',
        basic: 'MS & internal Shutter Enamel, Pooja and Main Door Polish',
        classic: 'MS & internal Shutter Enamel, Pooja and Main Door Polish',
        premium: 'MS & internal Shutter Enamel, Pooja and Main Door Polish',
      },
      {
        material: 'Kitchen Slab',
        basic: '30 mm Granite 160/sft',
        classic: '30mm granite 200/sft',
        premium: '32mm granite 220/sft',
      },
      {
        material: 'Kitchen basin',
        basic: 'SS Basin 3,000/no',
        classic: 'SS Basin 4,000/no',
        premium: 'SS Basin 6,000/no',
      },
      {
        material: 'Bathroom Accessories',
        basic: '20,000/Bathroom',
        classic: '25,000/Bathroom',
        premium: '35,000/Bathroom',
      },
    ],
  },
  {
    category: 'Plumbing & Electrical',
    rows: [
      {
        material: 'Plumbing Pipes and fittings',
        basic: 'Astral',
        classic: 'Astral/Ashirvad/Supreme',
        premium: 'Astral/Ashirvad/Supreme',
      },
      {
        material: 'Over head tank (1000 ltr)',
        basic: 'Ganga, Kaveri Double Layered 1000 ltrs Rs-7/ltr',
        classic: 'Ganga, Kaveri Triple Layered 1000 ltrs Rs-7/ltr',
        premium: 'Ganga, Kaveri Triple Layered 1000 ltrs Rs-9/ltr',
      },
      {
        material: 'Electrical Wire',
        basic: 'Wires - Fireproof wires by Finolex',
        classic: 'Wires - Fireproof wires by Finolex',
        premium: 'Wires - Fireproof wires by Finolex',
      },
      {
        material: 'Electrical Switches',
        basic: 'Switches & Sockets - Hi-Fi',
        classic: 'Switches & Sockets - Anchor Roma (White)',
        premium: 'Switches & Sockets - Anchor Roma Plus / Legrand (White)',
      },
      {
        material: 'Waterproofing',
        basic: 'By using Dr. Fixit',
        classic: 'By using Dr. Fixit',
        premium: 'By using Fosroc Brush Bond',
      },
      {
        material: 'Under Ground Sump',
        basic: '6" Block Work Capacity — 6,000 Ltr',
        classic: '8" Block work Capacity — 8,000 Ltr',
        premium: '8" Block work Capacity — 10,000 Ltr',
      },
    ],
  },
  {
    category: 'General',
    rows: [
      {
        material: 'Floor to Floor finish level',
        basic: '10ft - Clear Height',
        classic: '10ft - Clear Height',
        premium: '10ft - Clear Height',
      },
      {
        material: 'Plinth height from Road level',
        basic: 'Car park - 1.5ft  Building Height - 2ft',
        classic: 'Car park - 1.5ft  Building Height - 2ft',
        premium: 'Car park - 1.5ft  Building Height - 2ft',
      },
    ],
  },
]

export const disclaimer = [
  'If customer wants to go for high end product, the difference amount has to be paid before work completion.',
  'Delay in work due to payment issue, client will be responsible.',
  'After building construction, customer has to pay final settlement amount within a month.',
]
