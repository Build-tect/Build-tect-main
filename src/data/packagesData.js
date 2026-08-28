// Package data with designs and materials
export const packagesData = {
  basic: {
    id: 'basic',
    name: 'Basic Package',
    title: 'Basic Package Materials',
    description: 'Essential materials for standard construction projects',
    designs: [
      {
        id: 'arch-layout',
        title: 'Architectural Layout | 2D',
        description: 'A basic drawing showing how rooms and spaces are organized in a building.',
        image: '/images/architectural-layout.jpg'
      },
      {
        id: 'basic-elevation',
        title: 'Basic Elevation',
        description: 'A simple drawing illustrating the external appearance and features of a building from a specific viewpoint.',
        image: '/images/basic-elevation.jpg'
      },
      {
        id: 'structural-design',
        title: 'Structural Design',
        description: 'A straightforward depiction outlining the internal framework and support system of a building or structure.',
        image: '/images/structural-design.jpg'
      }
    ],
    categories: [
      {
        id: 'designs',
        name: 'Designs & Drawings',
        active: true
      },
      {
        id: 'structure',
        name: 'Structure'
      },
      {
        id: 'kitchen',
        name: 'Kitchen'
      },
      {
        id: 'bathroom',
        name: 'Bathroom'
      },
      {
        id: 'doors-windows',
        name: 'Doors & Windows'
      },
      {
        id: 'painting',
        name: 'Painting'
      },
      {
        id: 'flooring',
        name: 'Flooring'
      },
      {
        id: 'electrical',
        name: 'Electrical'
      },
      {
        id: 'miscellaneous',
        name: 'Miscellaneous'
      }
    ],
    materials: {
      structure: [
        { name: 'Cement', spec: 'Birla Shakthi, Penna', price: '', image: '/images/cement.jpg' },
        { name: 'Steel', spec: 'Kamdhenu Meenakshi', price: '', image: '/images/steel-bars.jpg' },
        { name: 'Wall', spec: '6" and 4" Blocks -(32 & 30)', price: '', image: '/images/aac-blocks.jpg' },
        { name: 'Sand', spec: 'M sand', price: '', image: '/images/sand.jpg' },
        { name: 'Plastering Sand', spec: 'P sand', price: '', image: '/images/sand.jpg' },
        { name: 'Aggregate', spec: '20mm/12.5mm Crushed stone', price: '', image: '/images/ready-mix-concrete.jpg' }
      ],
      kitchen: [
        { name: 'Kitchen Slab', spec: '30 mm Granite', price: '₹160/sft', image: '/images/granite-countertop.jpg' },
        { name: 'Kitchen basin', spec: 'SS Basin', price: '₹3,000/no', image: '/images/kitchen-sink.jpg' }
      ],
      bathroom: [
        { name: 'Dado tiles', spec: 'Bathroom tile7\' ht, kitchen 2\' ht', price: '₹40/sft', image: '/images/bathroom.jpg' },
        { name: 'Bathroom Accessories', spec: '', price: '₹20,000/ Bathroom', image: '/images/wash-basin.jpg' },
        { name: 'Plumbing Pipes and fittings', spec: 'Astral', price: '', image: '/images/pvc-pipes.jpg' },
        { name: 'Over head tank (1000 ltr)', spec: 'Ganga , Kaveri Double Layered 1000 ltrs', price: '₹7/ltr', image: '/images/waterproofing.jpg' }
      ],
      'doors-windows': [
        { name: 'Main Door Frame / Shutter/ Hardware Fittings', spec: 'Teak wood frame (5"X 4") Shutter- 32 mm with fittings', price: '₹25,000/-', image: '/images/wooden-door.jpg' },
        { name: 'Puja Room Door Frame/ Shutter/ Hardware Fittings', spec: 'Teak wood frame (5"X 3") Shutter - 32 mm with fittings', price: '₹18,000/-', image: '/images/wooden-door.jpg' },
        { name: 'All Bed Room Doors & Fittings', spec: 'Mahagani Wood frame (5"X 3") Skin Door Shutter with fittings', price: '₹7,000/-', image: '/images/wooden-door.jpg' },
        { name: 'All Toilet Doors & Fittings', spec: 'Mahagani Wood frame (5"X3") Skin Door Shutter with fittings', price: '₹6,000/-', image: '/images/wooden-door.jpg' },
        { name: 'Windows', spec: 'UPVC 2.5 track with 5mm glass (White)', price: '₹380/sft', image: '/images/upvc-window.jpg' },
        { name: 'Window Grill', spec: 'By using 10mm MS Rod', price: '', image: '/images/glass.jpg' }
      ],
      painting: [
        { name: 'Internal Paint', spec: 'Birla / Asian 2 Coat Putty + 2 Coat Tractor Emulsion', price: '', image: '/images/wall-paint.jpg' },
        { name: 'External Paint', spec: 'Ace Merior Emulsion - Asian', price: '', image: '/images/exterior-paint.jpg' },
        { name: 'MS and Wood Paint', spec: 'MS & internal Shutter Enamel, Pooja and Main Door Polish', price: '', image: '/images/primer.jpg' }
      ],
      flooring: [
        { name: 'Flooring tiles', spec: 'Flooring tile', price: '₹60/sft', image: '/images/granite-floor.jpg' },
        { name: 'Staircase Granites', spec: 'Sadaralli', price: '₹80/sft', image: '/images/marble-floor.jpg' },
        { name: 'Balcony tile/ Parking tile', spec: 'Tile', price: '₹40/sft', image: '/images/vinyl-floor.jpg' }
      ],
      electrical: [
        { name: 'Electrical Wire', spec: 'Wires - Fireproof wires by Finolex', price: '', image: '/images/electrical-wiring.jpg' },
        { name: 'Electrical Switches', spec: 'Switches & Sockets - Hi-Fi', price: '', image: '/images/switches.jpg' }
      ],
      miscellaneous: [
        { name: 'Waterproofing', spec: 'By using Dr. Fixit', price: '', image: '/images/waterproofing.jpg' },
        { name: 'Staircase Railing', spec: 'MS railing as per Architecture Design', price: '', image: '/images/hardware.jpg' },
        { name: 'Under Ground Sump', spec: '6" Block Work Capacity 6,000 Ltr', price: '', image: '/images/epoxy-adhesive.jpg' },
        { name: 'Floor to Floor finish level', spec: '10ft- Clear Height', price: '', image: '/images/nails-screws.jpg' },
        { name: 'Plinth height from Road level', spec: 'Car park - 1.5ft Building Height -2ft', price: '', image: '/images/plaster-of-paris.jpg' }
      ]
    }
  },
  classic: {
    id: 'classic',
    name: 'Classic Package',
    title: 'Classic Package Materials',
    description: 'Enhanced materials for quality construction with better finishes',
    designs: [
      {
        id: 'arch-layout-3d',
        title: 'Architectural Layout | 2D',
        description: 'A basic drawing showing how rooms and spaces are organized in a building.',
        image: '/images/architectural-layout.jpg'
      },
      {
        id: 'basic-elevation-classic',
        title: 'Basic Elevation',
        description: 'A simple drawing illustrating the external appearance and features of a building from a specific viewpoint.',
        image: '/images/basic-elevation.jpg'
      },
      {
        id: 'structural-design-classic',
        title: 'Structural Design',
        description: 'A straightforward depiction outlining the internal framework and support system of a building or structure.',
        image: '/images/structural-design.jpg'
      },
      {
        id: '3d-elevation',
        title: '3D Elevation',
        description: 'A clear visual showcasing the three-dimensional appearance of a building from different angles.',
        image: '/images/3d-elevation.jpg'
      },
      {
        id: 'electrical-drawings',
        title: 'Electrical Drawings',
        description: 'A detailed diagram showcasing the electrical layout and wiring plan for a building.',
        image: '/images/electrical-drawing.jpg'
      },
      {
        id: 'plumbing-drawings',
        title: 'Plumbing Drawings',
        description: 'A detailed diagram illustrating the plumbing layout and pipe routing for water supply and drainage.',
        image: '/images/plumbing-drawing.jpg'
      }
    ],
    categories: [
      {
        id: 'designs',
        name: 'Designs & Drawings',
        active: true
      },
      {
        id: 'structure',
        name: 'Structure'
      },
      {
        id: 'kitchen',
        name: 'Kitchen'
      },
      {
        id: 'bathroom',
        name: 'Bathroom'
      },
      {
        id: 'doors-windows',
        name: 'Doors & Windows'
      },
      {
        id: 'painting',
        name: 'Painting'
      },
      {
        id: 'flooring',
        name: 'Flooring'
      },
      {
        id: 'electrical',
        name: 'Electrical'
      },
      {
        id: 'miscellaneous',
        name: 'Miscellaneous'
      }
    ],
    materials: {
      structure: [
        { name: 'Cement', spec: 'Birla Shakthi, Birla A1, Ramco', price: '', image: '/images/cement.jpg' },
        { name: 'Steel', spec: 'Kamdhenu Meenakshi', price: '', image: '/images/steel-bars.jpg' },
        { name: 'Wall', spec: '6" and 4" Blocks - (36 & 30)', price: '', image: '/images/aac-blocks.jpg' },
        { name: 'Sand', spec: 'M sand', price: '', image: '/images/sand.jpg' },
        { name: 'Plastering Sand', spec: 'P sand', price: '', image: '/images/sand.jpg' },
        { name: 'Aggregate', spec: '20mm/12.5mm Crushed stone', price: '', image: '/images/ready-mix-concrete.jpg' }
      ],
      kitchen: [
        { name: 'Kitchen Slab', spec: '30mm granite', price: '₹200/sft', image: '/images/granite-countertop.jpg' },
        { name: 'Kitchen basin', spec: 'SS Basin', price: '₹4,000/no', image: '/images/kitchen-sink.jpg' }
      ],
      bathroom: [
        { name: 'Dado tiles', spec: 'Bathroom tile10\' ht, kitchen 2"ht', price: '₹50/sft kitchen ₹45/sft', image: '/images/bathroom.jpg' },
        { name: 'Bathroom Accessories', spec: '', price: '₹25,000/ Bathroom', image: '/images/wash-basin.jpg' },
        { name: 'Plumbing Pipes and fittings', spec: 'Astral/Ashirvad/Supreme', price: '', image: '/images/pvc-pipes.jpg' },
        { name: 'Over head tank (1000 ltr)', spec: 'Ganga , Kaveri Triple Layered 1000 ltrs', price: '₹7/ltr', image: '/images/shower-panel.jpg' }
      ],
      'doors-windows': [
        { name: 'Main Door Frame / Shutter/ Hardware Fittings', spec: 'Teak wood frame (5"X 4") Shutter - 32 mm with fittings', price: '₹30,000/-', image: '/images/wooden-door.jpg' },
        { name: 'Puja Room Door Frame/ Shutter/ Hardware Fittings', spec: 'Teak wood frame (5"X 3") Shutter - 32 mm with fittings', price: '₹22,000/-', image: '/images/wooden-door.jpg' },
        { name: 'All Bed Room Doors & Fittings', spec: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings', price: '₹8,000/-', image: '/images/wooden-door.jpg' },
        { name: 'All Toilet Doors & Fittings', spec: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings', price: '₹7,000/-', image: '/images/wooden-door.jpg' },
        { name: 'Windows', spec: 'UPVC 2.5 track with 5mm glass (White)', price: '₹400/sft', image: '/images/upvc-window.jpg' },
        { name: 'Window Grill', spec: 'Round/Square 12mm Rod', price: '', image: '/images/hardware.jpg' }
      ],
      painting: [
        { name: 'Internal Paint', spec: 'Birla / Asian 2 Coat Putty + 2 Coat Tractor Emulsion', price: '', image: '/images/wall-paint.jpg' },
        { name: 'External Paint', spec: 'Apex Exterior Emulsion - Asian', price: '', image: '/images/exterior-paint.jpg' },
        { name: 'MS and Wood Paint', spec: 'MS & internal Shutter Enamel, Pooja and Main Door Polish', price: '', image: '/images/texture-paint.jpg' }
      ],
      flooring: [
        { name: 'Flooring tiles', spec: 'Flooring tile/Granite', price: '₹80/sft', image: '/images/vinyl-floor.jpg' },
        { name: 'Staircase Granites', spec: 'Sadaralli / Steel grey', price: '₹90/sft', image: '/images/epoxy-floor.jpg' },
        { name: 'Balcony tile/ Parking tile', spec: 'Tile', price: '₹50/sft', image: '/images/wood-floor.jpg' }
      ],
      electrical: [
        { name: 'Electrical Wire', spec: 'Wires - Fireproof wires by Finolex', price: '', image: '/images/electrical-wiring.jpg' },
        { name: 'Electrical Switches', spec: 'Switches & Sockets - Anchor Roma (White)', price: '', image: '/images/switches.jpg' }
      ],
      miscellaneous: [
        { name: 'Waterproofing', spec: 'By using Dr. Fixit', price: '', image: '/images/waterproofing.jpg' },
        { name: 'Staircase Railing', spec: 'MS railing as per Architecture Design', price: '', image: '/images/hardware.jpg' },
        { name: 'Under Ground Sump', spec: '8" Block work Capacity 8000 Ltr', price: '', image: '/images/epoxy-adhesive.jpg' },
        { name: 'Floor to Floor finish level', spec: '10ft- Clear Height', price: '', image: '/images/sealants.jpg' },
        { name: 'Plinth height from Road level', spec: 'Car park - 1.5ft Building Height -2ft', price: '', image: '/images/plaster-of-paris.jpg' }
      ]
    }
  },
  premium: {
    id: 'premium',
    name: 'Premium Package',
    title: 'Premium Package Materials',
    description: 'Luxury materials with premium finishes for high-end construction',
    designs: [
      {
        id: 'arch-layout-premium',
        title: 'Architectural Layout | 2D',
        description: 'A basic drawing showing how rooms and spaces are organized in a building.',
        image: '/images/architectural-layout.jpg'
      },
      {
        id: 'basic-elevation-premium',
        title: 'Basic Elevation',
        description: 'A simple drawing illustrating the external appearance and features of a building from a specific viewpoint.',
        image: '/images/basic-elevation.jpg'
      },
      {
        id: 'structural-design-premium',
        title: 'Structural Design',
        description: 'A straightforward depiction outlining the internal framework and support system of a building or structure.',
        image: '/images/structural-design.jpg'
      },
      {
        id: '3d-elevation-premium',
        title: '3D Elevation',
        description: 'A clear visual showcasing the three-dimensional appearance of a building from different angles.',
        image: '/images/3d-elevation.jpg'
      },
      {
        id: 'electrical-drawings-premium',
        title: 'Electrical Drawings',
        description: 'A detailed diagram showcasing the electrical layout and wiring plan for a building.',
        image: '/images/electrical-drawing.jpg'
      },
      {
        id: 'plumbing-drawings-premium',
        title: 'Plumbing Drawings',
        description: 'A detailed diagram illustrating the plumbing layout and pipe routing for water supply and drainage.',
        image: '/images/plumbing-drawing.jpg'
      },
      {
        id: 'interior-design',
        title: 'Interior Design',
        description: 'Comprehensive interior design plans with detailed specifications and 3D visualizations.',
        image: '/images/interior-design.jpg'
      },
      {
        id: 'landscape-design',
        title: 'Landscape Design',
        description: 'Professional landscape and garden design with detailed planting and hardscape plans.',
        image: '/images/landscape-design.jpg'
      }
    ],
    categories: [
      {
        id: 'designs',
        name: 'Designs & Drawings',
        active: true
      },
      {
        id: 'structure',
        name: 'Structure'
      },
      {
        id: 'kitchen',
        name: 'Kitchen'
      },
      {
        id: 'bathroom',
        name: 'Bathroom'
      },
      {
        id: 'doors-windows',
        name: 'Doors & Windows'
      },
      {
        id: 'painting',
        name: 'Painting'
      },
      {
        id: 'flooring',
        name: 'Flooring'
      },
      {
        id: 'electrical',
        name: 'Electrical'
      },
      {
        id: 'miscellaneous',
        name: 'Miscellaneous'
      }
    ],
    materials: {
      structure: [
        { name: 'Cement', spec: 'ZUARI, Ultratech, Ultratech Super', price: '', image: '/images/cement.jpg' },
        { name: 'Steel', spec: 'SK TMT', price: '', image: '/images/steel-bars.jpg' },
        { name: 'Wall', spec: '6" and 4" Blocks-(42 &34)', price: '', image: '/images/aac-blocks.jpg' },
        { name: 'Sand', spec: 'M sand', price: '', image: '/images/sand.jpg' },
        { name: 'Plastering Sand', spec: 'P sand', price: '', image: '/images/sand.jpg' },
        { name: 'Aggregate', spec: '20mm/12.5mm Crushed stone', price: '', image: '/images/structural-steel-beams.jpg' }
      ],
      kitchen: [
        { name: 'Kitchen Slab', spec: '32mm granite', price: '₹220/sft', image: '/images/granite-countertop.jpg' },
        { name: 'Kitchen basin', spec: 'SS Basin', price: '₹6,000/no', image: '/images/kitchen-sink.jpg' }
      ],
      bathroom: [
        { name: 'Dado tiles', spec: 'Bathroom tile10\' ht, kitchen 2\' ht', price: '₹65/sft', image: '/images/bathroom.jpg' },
        { name: 'Bathroom Accessories', spec: '', price: '₹35,000/ Bathroom', image: '/images/wash-basin.jpg' },
        { name: 'Plumbing Pipes and fittings', spec: 'Astral /Ashirvad /Supreme', price: '', image: '/images/pvc-pipes.jpg' },
        { name: 'Over head tank (1000 ltr)', spec: 'Ganga, Kaveri Triple Layered 1000 ltrs', price: '₹9/ltr', image: '/images/jacuzzi-bathtub.jpg' }
      ],
      'doors-windows': [
        { name: 'Main Door Frame / Shutter/ Hardware Fittings', spec: 'Teak wood frame (5"X 4") Shutter - 32 mm with fittings', price: '₹35,000/-', image: '/images/wooden-door.jpg' },
        { name: 'Puja Room Door Frame/ Shutter/ Hardware Fittings', spec: 'Teak wood frame (5"X 3") Shutter - 32 mm with fittings', price: '₹25,000/-', image: '/images/wooden-door.jpg' },
        { name: 'All Bed Room Doors & Fittings', spec: 'Red Saal Wood frame(4"X 3")Skin Door Shutter with fittings', price: '₹10,000/-', image: '/images/wooden-door.jpg' },
        { name: 'All Toilet Doors & Fittings', spec: 'Red Saal Wood frame (4"X 3") Skin Door Shutter with fittings', price: '₹8,000/-', image: '/images/wooden-door.jpg' },
        { name: 'Windows', spec: 'UPVC 2.5 track with 5mm glass (White)', price: '₹400/sft', image: '/images/upvc-window.jpg' },
        { name: 'Window Grill', spec: 'Round/Square 12mm Rod', price: '', image: '/images/automatic-door.jpg' },
        { name: 'Staircase Railing', spec: 'SS Railing without Glass', price: '', image: '/images/hardware.jpg' }
      ],
      painting: [
        { name: 'Internal Paint', spec: 'Birla / Asian 2 Coat Putty + 2 Coat Premium Emulsion', price: '', image: '/images/wall-paint.jpg' },
        { name: 'External Paint', spec: 'Apex Exterior Emulsion - Asian', price: '', image: '/images/exterior-paint.jpg' },
        { name: 'MS and Wood Paint', spec: 'MS & internal Shutter Enamel, Pooja and Main Door Polish', price: '', image: '/images/metallic-paint.jpg' }
      ],
      flooring: [
        { name: 'Flooring tiles', spec: 'Flooring tile/Granite', price: '₹130/sft', image: '/images/marble-floor.jpg' },
        { name: 'Staircase Granites', spec: 'Sadaralli / other Granite', price: '₹100/sft', image: '/images/granite-countertop.jpg' },
        { name: 'Balcony tile/ Parking tile', spec: 'Tile', price: '₹55/sft', image: '/images/vinyl-floor.jpg' }
      ],
      electrical: [
        { name: 'Electrical Wire', spec: 'Wires - Fireproof wires by Finolex', price: '', image: '/images/electrical-wiring.jpg' },
        { name: 'Electrical Switches', spec: 'Switches & Sockets - Anchor Roma Plus/ legrand (White)', price: '', image: '/images/switches.jpg' }
      ],
      miscellaneous: [
        { name: 'Waterproofing', spec: 'By using Fosroc Brush Bond', price: '', image: '/images/waterproofing.jpg' },
        { name: 'Staircase Railing', spec: 'SS Railing without Glass', price: '', image: '/images/hardware.jpg' },
        { name: 'Under Ground Sump', spec: '8" Block work Capacity 10,000 Ltr', price: '', image: '/images/epoxy-adhesive.jpg' },
        { name: 'Floor to Floor finish level', spec: '10ft- Clear Height', price: '', image: '/images/sealants.jpg' },
        { name: 'Plinth height from Road level', spec: 'Car park - 1.5ft Building Height -2ft', price: '', image: '/images/false-ceiling.jpg' }
      ]
    }
  }
}