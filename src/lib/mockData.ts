import { Provider } from '../types';

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: 'p1',
    name: 'Carlos Mendoza',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150',
    category: 'Plumbing',
    rating: 4.9,
    ratingCount: 124,
    distance: 1.2,
    hourlyRate: 65,
    onlineStatus: 'online',
    location: {
      latitude: 37.7749,
      longitude: -122.4194,
    },
    bio: 'Professional plumber with over 10 years of experience. Specializes in residential pipe repairs, drain cleaning, and water heater installations. Prompt, clean, and fully licensed.',
    reviews: [
      { id: 'r1', reviewerName: 'Sarah Jenkins', rating: 5, comment: 'Carlos fixed my kitchen leak in 20 minutes! Very professional.', date: '2026-06-25' },
      { id: 'r2', reviewerName: 'Mike Ross', rating: 4.8, comment: 'Great service. Arrived on time and cleaned up after.', date: '2026-06-12' }
    ]
  },
  {
    id: 'p2',
    name: 'Emily Chen',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    category: 'Cleaning',
    rating: 4.8,
    ratingCount: 98,
    distance: 2.5,
    hourlyRate: 40,
    onlineStatus: 'online',
    location: {
      latitude: 37.7833,
      longitude: -122.4167,
    },
    bio: 'Dedicated home cleaning professional. I offer deep cleaning, standard cleaning, and move-in/move-out services. Eco-friendly cleaning supplies available upon request.',
    reviews: [
      { id: 'r3', reviewerName: 'Jessica Taylor', rating: 5, comment: 'House was spotless! Best cleaning service I have had.', date: '2026-06-28' }
    ]
  },
  {
    id: 'p3',
    name: 'Marcus Brody',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    category: 'Electrical',
    rating: 4.95,
    ratingCount: 156,
    distance: 0.8,
    hourlyRate: 75,
    onlineStatus: 'online',
    location: {
      latitude: 37.7699,
      longitude: -122.4468,
    },
    bio: 'Master Electrician focusing on smart home upgrades, panel installations, lighting design, and electrical troubleshooting. Safety is my number one priority.',
    reviews: [
      { id: 'r4', reviewerName: 'David Kim', rating: 5, comment: 'Installed our smart switches quickly and safely. Explained everything well.', date: '2026-06-22' }
    ]
  },
  {
    id: 'p4',
    name: 'Liam Neeson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    category: 'Gardening',
    rating: 4.7,
    ratingCount: 64,
    distance: 3.1,
    hourlyRate: 45,
    onlineStatus: 'online',
    location: {
      latitude: 37.7599,
      longitude: -122.4368,
    },
    bio: 'Passionate gardener and landscaper. Expert in lawn mowing, hedge trimming, weeding, planting, and irrigation systems. Let me transform your yard!',
    reviews: [
      { id: 'r5', reviewerName: 'Alice Green', rating: 4.5, comment: 'Lawn looks incredible. Very hard working.', date: '2026-06-29' }
    ]
  },
  {
    id: 'p5',
    name: 'Sophia Loren',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    category: 'AC Repair',
    rating: 4.85,
    ratingCount: 82,
    distance: 1.9,
    hourlyRate: 80,
    onlineStatus: 'online',
    location: {
      latitude: 37.7899,
      longitude: -122.4068,
    },
    bio: 'HVAC technician specializing in air conditioning repair, maintenance, and seasonal tune-ups. Certified and prepared to handle all major AC brands.',
    reviews: [
      { id: 'r6', reviewerName: 'Robert Vance', rating: 5, comment: 'Saved us during the heatwave! Fixed the AC unit immediately.', date: '2026-07-01' }
    ]
  }
];

export const SERVICE_CATEGORIES = [
  { id: 'c1', name: 'Cleaning', icon: 'sparkles', color: '#0F766E' },
  { id: 'c2', name: 'Plumbing', icon: 'droplet', color: '#F59E0B' },
  { id: 'c3', name: 'Electrical', icon: 'zap', color: '#3B82F6' },
  { id: 'c4', name: 'Gardening', icon: 'flower', color: '#10B981' },
  { id: 'c5', name: 'AC Repair', icon: 'wind', color: '#EF4444' }
];
