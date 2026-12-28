// Messages from the Contact me box are sent here (through formsubmit.co)
const CONTACT_TO = 'sgmultimediagroup@gmail.com';
// Edit your projects here. bg, glow and ink are the colours that flood the screen.
const PROJECTS = [
  { img: 'skill', name: 'Mobile App Designer Specialist', text: 'AI skill that designs and builds native iPhone apps.', bg: '#2f4bff', glow: '#7f9bff', ink: '#ffffff', find: 'ai artificial intelligence agent claude chatgpt codex skill design ios iphone' },
  { img: 'prepper', name: 'Preppers Inventory Tracker', text: 'Offline mobile app for tracking emergency supplies.', tag: 'Android in closed testing', url: 'https://apps.apple.com/us/app/id6840597598', link: 'View on the App Store', bg: '#33421c', glow: '#b5651d', ink: '#ffffff', find: 'mobile app ios iphone android inventory offline tracker stock' },
  { img: 'website-orchestra', name: 'Website Orchestra', text: 'AI toolkit for building client websites with design systems, reusable components and browser checks.', bg: '#251663', glow: '#7655ed', ink: '#ffffff', find: 'website orchestra design system client websites responsive frontend components ai codex toolkit skill browser qa' },
  { img: 'foodrapid', name: 'FoodRapid', text: 'Food truck ordering and delivery app.', tag: 'Working project', bg: '#ffc53d', glow: '#ff8a3d', ink: '#2a1613', find: 'delivery food truck mobile app restaurant driver' },
  { img: 'ugc', name: 'Kristina Guillen UGC', text: 'Link page for a beauty and lifestyle content creator.', url: 'https://kgugc.netlify.app/', link: 'Visit site', bg: '#f08bab', glow: '#ffc9a8', ink: '#3a1220', find: 'creator influencer link bio personal page portfolio ugc' },
  { img: 'taco', name: 'Mr Taco', text: 'Online ordering, register and kitchen system for a restaurant.', bg: '#c9341a', glow: '#8a1c10', ink: '#ffffff', find: 'restaurant ordering pos register kitchen payments menu food' },
  { img: 'tutor', name: 'NS Nurse Academy', text: 'Online store for downloadable AI nursing tutors.', bg: '#14305e', glow: '#1f8a8c', ink: '#ffffff', find: 'store shop ecommerce sell ai downloads payments stripe tutor' },
  { img: 'clau', name: 'Clau Beauty Studio', text: 'Website and booking for a beauty salon in Colombia.', url: 'https://clauglamstudio.co', link: 'Visit site', bg: '#edc3b0', glow: '#d98f84', ink: '#3a1f22', find: 'booking appointments salon beauty spa spanish website business' },
  { img: 'sentry', name: 'SentryScope', text: 'Security checker for web apps you own.', bg: '#1a2233', glow: '#2f6ab8', ink: '#ffffff', find: 'security testing bugs scanner safe audit' },
  { img: 'barber', name: 'Phoenix Barber School', text: 'Website for a barber school in Texarkana.', url: 'https://phoenixbarberschooltexarkana.com', link: 'Visit site', bg: '#1c1f9c', glow: '#c81f35', ink: '#ffffff', find: 'school barber website local business education' },
  { img: 'academy', name: 'NurseSergio Nursing Academy', text: 'Study platform with practice questions and timed exams.', bg: '#0c6b66', glow: '#12a08f', ink: '#ffffff', find: 'membership subscription learning education course exams students platform' },
  { img: 'drywall', name: 'Insulation & Drywall', text: 'Website for a construction company in Texarkana.', bg: '#f59a1b', glow: '#ffcf6b', ink: '#1d1503', find: 'construction contractor website local business company quote' },
  { img: 'nurse', name: 'Travel Nurse Offer Check', text: 'Shows nurses what a travel contract really pays.', url: 'https://sghost2021.github.io/travel-nurse-offer-check/', link: 'Try it', bg: '#0a2540', glow: '#c2416b', ink: '#ffffff', find: 'calculator nurse travel nursing salary pay tax offer compare finance health' },
];
const IDEAS = ['AI tool', 'Mobile app', 'Restaurant', 'Online store', 'Booking'];
