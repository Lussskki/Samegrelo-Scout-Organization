// Where each piece of site content lives in the new multi-page layout.
// Texts still come from the admin-managed translations (t = title key, d = text key).

export const SUMMER_CAMP_FORM_URL = 'https://forms.gle/eXG26qUKjm3jxCbC7'
export const REGISTER_FORM_URL = 'https://forms.gle/FC92hJMe5K2QnSpr5'

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100064482258846', icon: '/assets/facebook.png' },
  { name: 'Instagram', href: 'https://www.instagram.com/scoutsofsamegrelo/', icon: '/assets/instagram.png' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@scoutsofsamegrelo', icon: '/assets/tik-tok.png' },
]

export const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2960.140492091809!2d41.8297427!3d42.4977788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x405c2506c0f5b005%3A0xe6ae831db81149c0!2z4YOV4YOU4YOi4YOU4YO_4YOY4YOc4YOQ4YO_4YWYIC8gVmV0ZXJpbmFyaWFu!5e0!3m2!1sen!2sge!4v1705312345678'

// Winter camp season: the snowy Polar Express camp photo fits the "ზამთრის ბანაკი" hero.
export const HERO_IMAGE = '/assets/photos/chveni-fotoebi/2.jpeg'

// Photos that sit in /assets/photos but were never added to the admin gallery.
// They are shown after the admin photos; a photo already in the admin list is not repeated.
export const EXTRA_GALLERY = [
  { id: 'extra-tent-city', src: '/assets/photos/chveni-fotoebi/tent-city.jfif', alt: 'Tent City, Deja Vu' },
  { id: 'extra-ch', src: '/assets/photos/chveni-fotoebi/ch.jpeg', alt: 'Evening at the camp' },
  { id: 'extra-ch2', src: '/assets/photos/chveni-fotoebi/ch2.jpeg', alt: 'Scouts gathering' },
  { id: 'extra-ushguli', src: '/assets/photos/ushguli.jpg', alt: 'Ushguli' },
  { id: 'extra-dadiani', src: '/assets/photos/dadianebis-sasakhle-palace-of-dadiani.jpg', alt: 'Dadiani Palace, Zugdidi' },
]

export const categories = {
  programs: {
    titleKey: 'programs',
    introKey: 'programsIntro',
    image: '/assets/photos/dgis-banaki.jpg',
    imagePosition: '50% 50%',
    items: [
      { slug: 'scout-school', t: 'service1', d: ['service1D'], image: '/assets/photos/chveni-fotoebi/17.jpeg' },
      { slug: 'camps', t: 'service2', d: ['service2D'], image: '/assets/photos/chveni-fotoebi/14.jpeg' },
      { slug: 'day-camps', t: 'youthCard2T', d: ['youthCard2D'], image: '/assets/photos/dgis-banaki.jpg' },
      { slug: 'international', t: 'service8', d: ['service8D'], image: '/assets/photos/chveni-fotoebi/4.jpeg' },
    ],
  },
  projects: {
    titleKey: 'projects',
    introKey: 'projectsIntro',
    image: '/assets/photos/chveni-fotoebi/13.jpeg',
    items: [
      { slug: 'intercamp-2026', t: 'youthCard1T', d: ['youthCard1D'], image: '/assets/Intercamp.png', logo: true, status: 'completed' },
      { slug: 'megzuri', t: 'youthCard3T', d: ['youthCard3D'], image: '/assets/photos/megzuri.jpg', logo: true, status: 'completed' },
      { slug: 'covid-19', t: 'eduCard1T', d: ['eduCard1D'], image: '/assets/REDCROSS.png', logo: true, status: 'completed' },
      { slug: 'avatar-camp', t: 'eduCard2T', d: ['eduCard2D'], image: '/assets/AVATAR2020.jpg', logo: true, status: 'completed' },
      { slug: 'mova-jamboree', t: 'eduCard3T', d: ['eduCard3D'], image: '/assets/MOVA.jpg', logo: true, status: 'completed' },
      { slug: 'scout-teacher', t: 'eduCard4T', d: ['eduCard4D'], image: '/assets/SCOUTLEARN.png', logo: true, status: 'completed' },
      { slug: 'energy-efficiency', t: 'eduCard5T', d: ['eduCard5D'], image: '/assets/photos/nexus.jfif', logo: true, status: 'completed' },
      { slug: 'nexus', t: 'eduCard6T', d: ['eduCard6D'], image: '/assets/NEXUS.png', logo: true, status: 'completed' },
      { slug: 'world-jamboree-2023', t: 'eduCard7T', d: ['eduCard7D'], image: '/assets/KOREA.png', logo: true, status: 'completed' },
      { slug: 'charity', t: 'eduCard8T', d: ['eduCard8D'], image: '/assets/CHARITY.png', logo: true, status: 'completed' },
    ],
  },
  services: {
    titleKey: 'services',
    introKey: 'servicesIntro',
    image: '/assets/photos/chveni-fotoebi/10.jpg',
    imagePosition: '50% 62%',
    items: [
      { slug: 'schools', t: 'service3', d: ['service3D'], image: '/assets/photos/chveni-fotoebi/12.jpeg' },
      { slug: 'eco-tours', t: 'service4', d: ['service4D'], image: '/assets/photos/chveni-fotoebi/11.jpeg' },
      { slug: 'hostel', t: 'service6', d: ['service6D', 'service5D'], image: '/assets/photos/chveni-fotoebi/16.jpeg' },
      { slug: 'events', t: 'service7', d: ['service7D'], image: '/assets/photos/chveni-fotoebi/6.jpg' },
    ],
  },
}

export const aboutBlocks = [
  { id: 'who', titleKey: 'whoTitle', textKey: 'whoText' },
  { id: 'history', titleKey: 'histTitle', textKey: 'histText' },
  { id: 'mission', titleKey: 'missTitle', textKey: 'missText' },
  { id: 'become', titleKey: 'howTitle', textKey: 'howText' },
]

export const audienceLinks = [
  { key: 'forParents', to: '/programs', image: '/assets/photos/chveni-fotoebi/2.jpeg' },
  { key: 'forSchools', to: '/services/schools', image: '/assets/photos/chveni-fotoebi/12.jpeg' },
  { key: 'forGuests', to: '/services/hostel', image: '/assets/photos/chveni-fotoebi/16.jpeg' },
  { key: 'forPartners', to: '/support', image: '/assets/photos/scouts.jfif' },
]

// Gallery photos that some project texts open directly (same indexes as the old site).
export const PHOTO_LINKS = {
  'open-megzuri-photo': 20,
  'open-dgis-banaki-photo': 21,
}
