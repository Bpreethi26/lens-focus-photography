export const STUDIO_INFO = {
  name: "Lens Focus Photography",
  tagline: "Creating Memories",
  phone: "+91 93610 74654",
  phoneRaw: "919361074654",
  email: "lensfocus2018@gmail.com",
  instagram: "https://www.instagram.com/lens_focusphotography/",
  instagramHandle: "@lens_focusphotography",
  mapLink: "https://maps.app.goo.gl/xMwEk81eZArsDBay6",
  established: "2018",
};

// Photo 1 on Home Page: Full-Screen Hero Banner
export const HERO_IMAGE = "/images/hero.jpg";

// Photo 2 on Home Page: Single Editorial Showcase Frame
export const HOME_SIGNATURE_IMAGE = "/images/portrait-1.jpg";

// About Page Studio / Photographer Photo
export const ABOUT_IMAGE = "/images/profile-1.jpg";

export type PhotoItem = {
  id: number;
  src: string;
  title: string;
  category: "Weddings" | "Portraits" | "Events" | "Commercial";
};

// Portfolio Page Gallery (All 14 Gallery Photos)
export const PORTFOLIO_PHOTOS: PhotoItem[] = [
  {
    id: 1,
    src: "/images/wedding-1.jpg",
    title: "Wedding Story I",
    category: "Weddings",
  },
  {
    id: 2,
    src: "/images/portrait-1.jpg",
    title: "Studio Portrait I",
    category: "Portraits",
  },
  {
    id: 3,
    src: "/images/event-1.jpg",
    title: "Celebration & Event I",
    category: "Events",
  },
  {
    id: 4,
    src: "/images/commercial-1.jpg",
    title: "Commercial Shoot I",
    category: "Commercial",
  },
  {
    id: 5,
    src: "/images/wedding-2.jpg",
    title: "Wedding Story II",
    category: "Weddings",
  },
  {
    id: 6,
    src: "/images/event-2.jpg",
    title: "Celebration & Event II",
    category: "Events",
  },
  {
    id: 7,
    src: "/images/commercial-2.jpg",
    title: "Commercial Shoot II",
    category: "Commercial",
  },
  {
    id: 8,
    src: "/images/wedding-3.jpg",
    title: "Wedding Story III",
    category: "Weddings",
  },
  {
    id: 9,
    src: "/images/event-3.jpg",
    title: "Celebration & Event III",
    category: "Events",
  },
  {
    id: 10,
    src: "/images/wedding-4.jpg",
    title: "Wedding Story IV",
    category: "Weddings",
  },
  {
    id: 11,
    src: "/images/event-4.jpg",
    title: "Celebration & Event IV",
    category: "Events",
  },
  {
    id: 12,
    src: "/images/wedding-5.jpg",
    title: "Wedding Story V",
    category: "Weddings",
  },
  {
    id: 13,
    src: "/images/event-5.jpg",
    title: "Celebration & Event V",
    category: "Events",
  },
  {
    id: 14,
    src: "/images/wedding-6.jpg",
    title: "Wedding Story VI",
    category: "Weddings",
  },
];

export type VideoItem = {
  id: number;
  title: string;
  category: "Wedding Films" | "Pre-Wedding" | "Events" | "Commercial";
  duration: string;
  // Paste a YouTube link (e.g. "https://youtu.be/xxxxx") OR a local file path (e.g. "/videos/reel-1.mp4")
  videoUrl: string;
  // Cover image shown before the visitor clicks Play (uses one of your existing images)
  poster: string;
};

export const VIDEO_SAMPLES: VideoItem[] = [
  {
    id: 1,
    title: "Cinematic Wedding Highlight Film",
    category: "Wedding Films",
    duration: "03:45",
    videoUrl: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
    poster: "/images/wedding-1.jpg",
  },
  {
    id: 2,
    title: "Pre-Wedding Couple Story",
    category: "Pre-Wedding",
    duration: "02:15",
    videoUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    poster: "/images/wedding-2.jpg",
  },
  {
    id: 3,
    title: "Celebration & Event Aftermovie",
    category: "Events",
    duration: "01:30",
    videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    poster: "/images/event-1.jpg",
  },
  {
    id: 4,
    title: "Brand & Commercial Promo Reel",
    category: "Commercial",
    duration: "00:45",
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    poster: "/images/commercial-1.jpg",
  },
];