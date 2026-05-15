export interface DemoCustomer {
  id: string;
  nbId: string;
  full_name: string;
  phone: string;
  beauty_score: number;
  skin_type: string;
  hair_health: string;
  skin_tags: string[];
  hair_tags: string[];
  lifestyle_tags: string[];
  location: string;
  visits: any[];
  journey: any;
}

export const DEMO_CUSTOMERS: DemoCustomer[] = [
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    nbId: '2458',
    full_name: 'Priya Sharma',
    phone: '9840012345',
    beauty_score: 8.4,
    skin_type: 'Combined/Oily T-Zone',
    hair_health: 'Moderate',
    skin_tags: ['oily_tzone', 'clogged_pores'],
    hair_tags: ['wavy', 'frizzy'],
    lifestyle_tags: ['humid_climate'],
    location: 'Chennai',
    visits: [
      { visit_date: '2026-05-01', service_done: 'Threading', branch_name: 'Naturals Anna Nagar', service_rating: 5 },
      { visit_date: '2026-04-10', service_done: 'Hydra Facial', branch_name: 'Naturals Anna Nagar', service_rating: 5 },
      { visit_date: '2026-03-15', service_done: 'Hair Spa', branch_name: 'Naturals Anna Nagar', service_rating: 4 },
      { visit_date: '2026-02-10', service_done: 'Pedicure', branch_name: 'Naturals T Nagar', service_rating: 5 },
    ],
    journey: {
      months: [
        { month: 'Aug', focus: 'Initial Scan', completed: true },
        { month: 'Sep', focus: 'Balance Skin', completed: true },
        { month: 'Oct', focus: 'Reduce Hair Loss', current: true },
        { month: 'Nov', focus: 'Hair Strengthening', future: true },
        { month: 'Dec', focus: 'Scalp Health', future: true },
        { month: 'Jan', focus: 'Final Session', future: true },
      ],
      overall_goal: "Scalp Revitalization & T-Zone Balance",
      current_progress_percent: 45
    }
  },
  {
    id: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    nbId: '1892',
    full_name: 'Meera Krishnan',
    phone: '9840067890',
    beauty_score: 7.1,
    skin_type: 'Dry, Sensitive',
    hair_health: 'Damaged',
    skin_tags: ['flaky', 'sensitive'],
    hair_tags: ['straight', 'protein_deficient'],
    lifestyle_tags: ['hard_water'],
    location: 'Coimbatore',
    visits: [
      { visit_date: '2026-04-20', service_done: 'Deep Conditioning', branch_name: 'Naturals Race Course', service_rating: 4 },
      { visit_date: '2026-03-28', service_done: 'Glow Facial', branch_name: 'Naturals Race Course', service_rating: 3 },
    ],
    journey: {
      months: [
        { month: 'Aug', focus: 'Barrier Repair', completed: true },
        { month: 'Sep', focus: 'Deep Hydration', current: true },
        { month: 'Oct', focus: 'Protein Fill', future: true },
        { month: 'Nov', focus: 'Texture Softening', future: true },
        { month: 'Dec', focus: 'Moisture Lock', future: true },
        { month: 'Jan', focus: 'Maintenance', future: true },
      ],
      overall_goal: "Barrier Restoration & Protein Balance",
      current_progress_percent: 30
    }
  },
  {
    id: 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
    nbId: '3341',
    full_name: 'Kavitha Rajan',
    phone: '9840054321',
    beauty_score: 9.0,
    skin_type: 'Oily, Acne-clearing',
    hair_health: 'Strong',
    skin_tags: ['acne_prone', 'pigmentation'],
    hair_tags: ['curly', 'voluminous'],
    lifestyle_tags: ['outdoor_lifestyle'],
    location: 'Madurai',
    visits: [
      { visit_date: '2026-05-05', service_done: 'Curl Definition', branch_name: 'Naturals KK Nagar', service_rating: 5 },
      { visit_date: '2026-04-15', service_done: 'Anti-Acne Treatment', branch_name: 'Naturals KK Nagar', service_rating: 5 },
      { visit_date: '2026-03-10', service_done: 'Hair Cut', branch_name: 'Naturals KK Nagar', service_rating: 5 },
      { visit_date: '2026-02-01', service_done: 'Cleanup', branch_name: 'Naturals KK Nagar', service_rating: 5 },
      { visit_date: '2025-12-20', service_done: 'Hair Spa', branch_name: 'Naturals KK Nagar', service_rating: 5 },
      { visit_date: '2025-11-15', service_done: 'Facial', branch_name: 'Naturals KK Nagar', service_rating: 5 },
    ],
    journey: {
      months: [
        { month: 'Aug', focus: 'Acne Control', completed: true },
        { month: 'Sep', focus: 'Scar Reduction', completed: true },
        { month: 'Oct', focus: 'Curl Care', completed: true },
        { month: 'Nov', focus: 'Maintenance', current: true },
        { month: 'Dec', focus: 'Glow Boost', future: true },
        { month: 'Jan', focus: 'Perfect Curls', future: true },
      ],
      overall_goal: "Clear Skin & Defined Curls",
      current_progress_percent: 75
    }
  }
];
