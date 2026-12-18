// Seed dataset for Komal Sharma's StayNest Campus Living Portal
window.KOMAL_SEED_DATA = {
  users: [
    {
      id: 1,
      name: 'Komal Sharma',
      email: 'student@karsh.in',
      password: 'student123',
      phone: '9876501234',
      role: 'user',
      created_at: '2026-01-18T10:30:00Z'
    },
    {
      id: 2,
      name: 'StayNest Admin',
      email: 'admin@karsh.in',
      password: 'karshh',
      phone: '9876543211',
      role: 'admin',
      created_at: '2026-01-10T09:00:00Z'
    },
    {
      id: 3,
      name: 'Riya Verma',
      email: 'riya@staynest.in',
      password: 'riya1234',
      phone: '9811223344',
      role: 'user',
      created_at: '2026-02-04T11:15:00Z'
    }
  ],
  amenities: [
    { id: 1, name: 'High-Speed Wi-Fi', icon: 'wifi' },
    { id: 2, name: '3-Time Meals', icon: 'utensils' },
    { id: 3, name: 'Laundry Service', icon: 'laundry' },
    { id: 4, name: 'Air Conditioning', icon: 'ac' },
    { id: 5, name: '24/7 CCTV Security', icon: 'cctv' },
    { id: 6, name: 'Power Backup', icon: 'zap' },
    { id: 7, name: 'Daily Housekeeping', icon: 'broom' },
    { id: 8, name: 'Two-Wheeler Parking', icon: 'car' },
    { id: 9, name: 'Geyser / Hot Water', icon: 'flame' },
    { id: 10, name: 'Study Desk & Chair', icon: 'desk' }
  ],
  properties: [
    {
      id: 1,
      owner_id: 1,
      name: 'Gomti Scholars Girls PG',
      city: 'Lucknow',
      address: 'Hazratganj, Near Janpath Metro, Lucknow',
      price: 7400,
      gender: 'Female',
      rating: 4.6,
      description: 'Bright, secure women-only PG with nutritious three-time home meals, high-speed fiber Wi-Fi, study desks, and 24/7 CCTV surveillance.',
      image: 'images/properties/property-01-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T11:00:00Z',
      created_at: '2026-01-16T11:00:00Z',
      amenityIds: [1, 2, 3, 5, 7, 9, 10],
      gallery: [
        { image_url: 'images/properties/property-01-main.jpg', caption: 'Building Facade & Entry Gate' },
        { image_url: 'images/properties/property-01-bedroom.jpg', caption: 'Twin Bedroom & Study Desk' },
        { image_url: 'images/properties/property-01-lounge.jpg', caption: 'Shared Reading Lounge' },
        { image_url: 'images/properties/property-01-dining.jpg', caption: 'Hygienic Dining Hall' }
      ]
    },
    {
      id: 2,
      owner_id: 1,
      name: 'North Campus Ivy Residency',
      city: 'Delhi',
      address: 'Kamla Nagar, Near North Campus DU, Delhi',
      price: 9200,
      gender: 'Male',
      rating: 4.5,
      description: 'Focused academic boys residency walking distance from Delhi University North Campus with AC rooms, library quiet zone, and meals.',
      image: 'images/properties/property-02-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T11:10:00Z',
      created_at: '2026-01-16T11:10:00Z',
      amenityIds: [1, 2, 3, 4, 5, 6, 7, 10],
      gallery: [
        { image_url: 'images/properties/property-02-main.jpg', caption: 'Residency Front View' },
        { image_url: 'images/properties/property-02-bedroom.jpg', caption: 'Air-Conditioned Study Bedroom' },
        { image_url: 'images/properties/property-02-lounge.jpg', caption: 'Student Common Lounge' }
      ]
    },
    {
      id: 3,
      owner_id: 1,
      name: 'TechZone Co-Live Studios',
      city: 'Noida',
      address: 'Sector 62, Near Institutional Area, Noida',
      price: 8100,
      gender: 'Unisex',
      rating: 4.4,
      description: 'Modern student co-living suites designed for engineering and management learners in Sector 62 with Wi-Fi, laundry, and cafeteria.',
      image: 'images/properties/property-03-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T11:20:00Z',
      created_at: '2026-01-16T11:20:00Z',
      amenityIds: [1, 2, 4, 5, 6, 8],
      gallery: [
        { image_url: 'images/properties/property-03-main.jpg', caption: 'Co-Live Exterior Complex' },
        { image_url: 'images/properties/property-03-bedroom.jpg', caption: 'Furnished Double Suite' },
        { image_url: 'images/properties/property-03-dining.jpg', caption: 'Campus Dining Area' }
      ]
    },
    {
      id: 4,
      owner_id: 1,
      name: 'Koramangala Banyan Suites',
      city: 'Bangalore',
      address: '5th Block, Koramangala, Bangalore',
      price: 12800,
      gender: 'Unisex',
      rating: 4.8,
      description: 'Boutique student co-living block in central Koramangala featuring terrace study decks, fiber internet, housekeeping, and balanced meals.',
      image: 'images/properties/property-04-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T11:30:00Z',
      created_at: '2026-01-16T11:30:00Z',
      amenityIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      gallery: [
        { image_url: 'images/properties/property-04-main.jpg', caption: 'Banyan Suites Exterior' },
        { image_url: 'images/properties/property-04-bedroom.jpg', caption: 'Designer Studio Bedroom' },
        { image_url: 'images/properties/property-04-lounge.jpg', caption: 'Co-Working & Lounge Space' },
        { image_url: 'images/properties/property-04-dining.jpg', caption: 'Buffet Mess Area' }
      ]
    },
    {
      id: 5,
      owner_id: 1,
      name: 'Deccan Scholarly Villa',
      city: 'Pune',
      address: 'Kothrud, Near MIT WPU Gate, Pune',
      price: 7100,
      gender: 'Female',
      rating: 4.4,
      description: 'Safe, quiet residential girls PG steps away from Kothrud university campuses with warden support, hot water, and daily cleaning.',
      image: 'images/properties/property-05-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T11:40:00Z',
      created_at: '2026-01-16T11:40:00Z',
      amenityIds: [1, 2, 3, 5, 7, 9],
      gallery: [
        { image_url: 'images/properties/property-05-main.jpg', caption: 'Villa Entrance' },
        { image_url: 'images/properties/property-05-bedroom.jpg', caption: 'Ventilated Twin Room' },
        { image_url: 'images/properties/property-05-dining.jpg', caption: 'Healthy Student Mess' }
      ]
    },
    {
      id: 6,
      owner_id: 3,
      name: 'Jubilee Maple Boys Hostel',
      city: 'Hyderabad',
      address: 'Gachibowli, Near University Road, Hyderabad',
      price: 8600,
      gender: 'Male',
      rating: 4.5,
      description: 'Spacious boys accommodation offering private balconies, dedicated study hall, two-wheeler parking, and quick bus connectivity.',
      image: 'images/properties/property-06-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T11:50:00Z',
      created_at: '2026-01-16T11:50:00Z',
      amenityIds: [1, 2, 3, 4, 6, 8, 10],
      gallery: [
        { image_url: 'images/properties/property-06-main.jpg', caption: 'Maple Hostel Building' },
        { image_url: 'images/properties/property-06-bedroom.jpg', caption: 'Executive Twin Room' },
        { image_url: 'images/properties/property-06-lounge.jpg', caption: 'Evening Reading Room' }
      ]
    },
    {
      id: 7,
      owner_id: 1,
      name: 'Hazratganj Courtyard Girls PG',
      city: 'Lucknow',
      address: 'Vipul Khand, Gomti Nagar, Lucknow',
      price: 6900,
      gender: 'Female',
      rating: 4.3,
      description: 'Homely girls hostel in peaceful Gomti Nagar offering freshly prepared breakfast, lunch, and dinner alongside continuous power backup.',
      image: 'images/properties/property-07-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T12:00:00Z',
      created_at: '2026-01-16T12:00:00Z',
      amenityIds: [1, 2, 5, 6, 7, 9],
      gallery: [
        { image_url: 'images/properties/property-07-main.jpg', caption: 'Courtyard Residence Gate' },
        { image_url: 'images/properties/property-07-bedroom.jpg', caption: 'Sunny Sharing Bedroom' },
        { image_url: 'images/properties/property-07-dining.jpg', caption: 'Home-Style Dining' }
      ]
    },
    {
      id: 8,
      owner_id: 3,
      name: 'Satya Niketan Crest PG',
      city: 'Delhi',
      address: 'Satya Niketan, South Campus, Delhi',
      price: 11200,
      gender: 'Female',
      rating: 4.7,
      description: 'Premium South Campus girls residence featuring biometric entry, air-conditioned rooms, ergonomic study desks, and cafe breakout zone.',
      image: 'images/properties/property-08-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T12:10:00Z',
      created_at: '2026-01-16T12:10:00Z',
      amenityIds: [1, 2, 3, 4, 5, 6, 7, 9, 10],
      gallery: [
        { image_url: 'images/properties/property-08-main.jpg', caption: 'Crest Residence Building' },
        { image_url: 'images/properties/property-08-bedroom.jpg', caption: 'AC Designer Room' },
        { image_url: 'images/properties/property-08-lounge.jpg', caption: 'Student Cafe Lounge' }
      ]
    },
    {
      id: 9,
      owner_id: 1,
      name: 'Knowledge Park Cedar Hostel',
      city: 'Noida',
      address: 'Knowledge Park III, Greater Noida',
      price: 6600,
      gender: 'Male',
      rating: 4.1,
      description: 'Economical boys hostel near Greater Noida engineering institutes with campus shuttle access, nutritious mess, and 24/7 backup.',
      image: 'images/properties/property-09-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T12:20:00Z',
      created_at: '2026-01-16T12:20:00Z',
      amenityIds: [1, 2, 6, 7, 8],
      gallery: [
        { image_url: 'images/properties/property-09-main.jpg', caption: 'Cedar Hostel Exterior' },
        { image_url: 'images/properties/property-09-bedroom.jpg', caption: 'Tidy Sharing Room' },
        { image_url: 'images/properties/property-09-dining.jpg', caption: 'Hostel Mess Hall' }
      ]
    },
    {
      id: 10,
      owner_id: 1,
      name: 'HSR Botanical Co-Living',
      city: 'Bangalore',
      address: 'Sector 2, HSR Layout, Bangalore',
      price: 13800,
      gender: 'Unisex',
      rating: 4.9,
      description: 'Top-rated student & intern residence featuring bright natural light, ergonomic workstations, rooftop reading lounge, and organic dining.',
      image: 'images/properties/property-10-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T12:30:00Z',
      created_at: '2026-01-16T12:30:00Z',
      amenityIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      gallery: [
        { image_url: 'images/properties/property-10-main.jpg', caption: 'HSR Co-Living Complex' },
        { image_url: 'images/properties/property-10-bedroom.jpg', caption: 'Minimalist Study Suite' },
        { image_url: 'images/properties/property-10-lounge.jpg', caption: 'Rooftop Co-Working Deck' }
      ]
    },
    {
      id: 11,
      owner_id: 3,
      name: 'Symbiosis Archway Boys PG',
      city: 'Pune',
      address: 'Viman Nagar, Near Symbiosis Road, Pune',
      price: 9400,
      gender: 'Male',
      rating: 4.5,
      description: 'Well-maintained Viman Nagar boys accommodation minutes from Symbiosis campus with attached washrooms, study tables, and CCTV.',
      image: 'images/properties/property-11-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T12:40:00Z',
      created_at: '2026-01-16T12:40:00Z',
      amenityIds: [1, 2, 3, 4, 5, 8, 10],
      gallery: [
        { image_url: 'images/properties/property-11-main.jpg', caption: 'Archway Building Front' },
        { image_url: 'images/properties/property-11-bedroom.jpg', caption: 'Furnished Study Room' }
      ]
    },
    {
      id: 12,
      owner_id: 1,
      name: 'Madhapur Pinewood Residences',
      city: 'Hyderabad',
      address: 'Madhapur, Near HITEC Corridor, Hyderabad',
      price: 9900,
      gender: 'Unisex',
      rating: 4.6,
      description: 'Executive co-living stay for trainees and postgraduates offering washing machines, fiber Wi-Fi, AC bedrooms, and shared lounge.',
      image: 'images/properties/property-12-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T12:50:00Z',
      created_at: '2026-01-16T12:50:00Z',
      amenityIds: [1, 2, 3, 4, 5, 6, 7, 10],
      gallery: [
        { image_url: 'images/properties/property-12-main.jpg', caption: 'Pinewood Exterior View' },
        { image_url: 'images/properties/property-12-bedroom.jpg', caption: 'Air Conditioned Room' },
        { image_url: 'images/properties/property-12-dining.jpg', caption: 'Cafeteria & Lounge' }
      ]
    },
    {
      id: 13,
      owner_id: 3,
      name: 'Laxmi Nagar BrightStay PG',
      city: 'Delhi',
      address: 'Laxmi Nagar, Near Metro Gate 3, Delhi',
      price: 6200,
      gender: 'Female',
      rating: 4.1,
      description: 'Budget-friendly verified girls PG near coaching hubs featuring RO drinking water, 24x7 security, and wholesome tiffin meals.',
      image: 'images/properties/property-13-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T13:00:00Z',
      created_at: '2026-01-16T13:00:00Z',
      amenityIds: [1, 2, 5, 6, 9],
      gallery: [
        { image_url: 'images/properties/property-13-main.jpg', caption: 'BrightStay Exterior' },
        { image_url: 'images/properties/property-13-bedroom.jpg', caption: 'Cozy Student Bedroom' }
      ]
    },
    {
      id: 14,
      owner_id: 1,
      name: "E-City Horizon Men's PG",
      city: 'Bangalore',
      address: 'Phase 1, Electronic City, Bangalore',
      price: 8300,
      gender: 'Male',
      rating: 4.3,
      description: 'Calm accommodation tailored for tech interns and college students with twin sharing rooms, housekeeping, and North/South dining.',
      image: 'images/properties/property-14-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T13:10:00Z',
      created_at: '2026-01-16T13:10:00Z',
      amenityIds: [1, 2, 3, 6, 7, 8],
      gallery: [
        { image_url: 'images/properties/property-14-main.jpg', caption: 'Horizon Building View' },
        { image_url: 'images/properties/property-14-bedroom.jpg', caption: 'Double Sharing Bedroom' }
      ]
    },
    {
      id: 15,
      owner_id: 1,
      name: 'Sector 18 Clover Living',
      city: 'Noida',
      address: 'Sector 18, Near Atta Metro, Noida',
      price: 9100,
      gender: 'Unisex',
      rating: 4.4,
      description: 'Central Noida co-living hub steps from Sector 18 Metro with AC rooms, biometric access, laundry service, and fresh meals.',
      image: 'images/properties/property-15-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T13:20:00Z',
      created_at: '2026-01-16T13:20:00Z',
      amenityIds: [1, 2, 4, 5, 6, 7, 9],
      gallery: [
        { image_url: 'images/properties/property-15-main.jpg', caption: 'Clover Living Complex' },
        { image_url: 'images/properties/property-15-bedroom.jpg', caption: 'AC Room with Wardrobe' }
      ]
    },
    {
      id: 16,
      owner_id: 3,
      name: 'Kondapur Saffron Girls Hostel',
      city: 'Hyderabad',
      address: 'Kondapur, Near Botanical Park, Hyderabad',
      price: 7700,
      gender: 'Female',
      rating: 4.5,
      description: 'Peaceful women-only hostel nestled in green Kondapur surroundings with study desks, fiber Wi-Fi, and nutritious dining.',
      image: 'images/properties/property-16-main.jpg',
      status: 'approved',
      submitted_at: '2026-01-16T13:30:00Z',
      created_at: '2026-01-16T13:30:00Z',
      amenityIds: [1, 2, 3, 5, 6, 9, 10],
      gallery: [
        { image_url: 'images/properties/property-16-main.jpg', caption: 'Saffron Hostel Exterior' },
        { image_url: 'images/properties/property-16-bedroom.jpg', caption: 'Garden-Facing Bedroom' }
      ]
    },
    {
      id: 17,
      owner_id: 1,
      name: 'Chinhat Rosewood Girls Hostel',
      city: 'Lucknow',
      address: 'TiwariGanj, Near City College, Chinhat, Lucknow',
      price: 7200,
      gender: 'Female',
      rating: null,
      description: 'Newly submitted girls accommodation near City College of Management featuring 3-time meals, study desks, Wi-Fi, and CCTV security.',
      image: 'images/properties/property-01-main.jpg',
      status: 'pending',
      submitted_at: '2026-03-01T10:15:00Z',
      created_at: '2026-03-01T10:15:00Z',
      amenityIds: [1, 2, 5, 9, 10],
      gallery: [
        { image_url: 'images/properties/property-01-main.jpg', caption: 'Main Entrance & Reception' },
        { image_url: 'images/properties/property-01-bedroom.jpg', caption: 'Study Desk & Single Bed' }
      ]
    }
  ],
  interested: [
    { user_id: 1, property_id: 1, created_at: '2026-02-05T09:00:00Z' },
    { user_id: 1, property_id: 4, created_at: '2026-02-05T09:05:00Z' }
  ],
  inquiries: [
    {
      id: 1,
      property_id: 1,
      user_id: 1,
      visitor_name: 'Komal Sharma',
      phone: '9876501234',
      visit_date: '2026-04-12',
      created_at: '2026-03-02T14:20:00Z'
    }
  ],
  citiesMeta: [
    { name: 'Lucknow', image: 'images/cities/lucknow.jpg', localities: 'Gomti Nagar • Hazratganj • Aliganj' },
    { name: 'Delhi', image: 'images/cities/delhi.jpg', localities: 'North Campus • South Campus • DU' },
    { name: 'Noida', image: 'images/cities/noida.jpg', localities: 'Sector 62 • Knowledge Park • Sector 18' },
    { name: 'Bangalore', image: 'images/cities/bangalore.jpg', localities: 'Koramangala • HSR Layout • E-City' },
    { name: 'Pune', image: 'images/cities/pune.jpg', localities: 'Kothrud • Viman Nagar • Symbiosis' },
    { name: 'Hyderabad', image: 'images/cities/hyderabad.jpg', localities: 'Gachibowli • Madhapur • HITEC City' }
  ]
};
