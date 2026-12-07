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

// 1. Home Page Full-Screen Hero Banner
export const HERO_IMAGE = "/images/hero.jpg";

// 2. About Page Studio / Photographer Photo
export const ABOUT_IMAGE = "/images/portrait-1.jpg";

// 3. Home Page "Selected Works" (4 Category Cover Cards)
export const FEATURED_WORKS = [
  {
    title: "Timeless Weddings",
    category: "Weddings",
    image: "/images/wedding-1.jpg",
  },
  {
    title: "Timeless Weddings",
    category: "Weddings",
    image: "/images/wedding-2.jpg",
  },
  {
    title: "Timeless Weddings",
    category: "Weddings",
    image: "/images/wedding-2.jpg",
  },
    {
        title: "Timeless Weddings",
        category: "Weddings",
        image: "/images/wedding-3.jpg",
    },
    {
    title: "Timeless Weddings",
    category: "Weddings",
    image: "/images/wedding-4.jpg",
  },
  {
    title: "Timeless Weddings",
    category: "Weddings",
    image: "/images/wedding-5.jpg",
  },
  {
    title: "Timeless Weddings",
    category: "Weddings",
    image: "/images/wedding-6.jpg",
  },
  {
    title: "Editorial Portraits",
    category: "Portraits",
    image: "/images/portrait-1.jpg",
  },
  {
    title: "Celebrations & Events",
    category: "Events",
    image: "/images/event-1.jpg",
  },
  {
    title: "Celebrations & Events",
    category: "Events",
    image: "/images/event-2.jpg",
  },
  {
    title: "Celebrations & Events",
    category: "Events",
    image: "/images/event-3.jpg",
  },
  {
    title: "Celebrations & Events",
    category: "Events",
    image: "/images/event-4.jpg",
  },
  {
    title: "Celebrations & Events",
    category: "Events",
    image: "/images/event-5.jpg",
  },
  {
    title: "Commercial & Product",
    category: "Commercial",
    image: "/images/commercial-1.jpg",
  },
  {
    title: "Commercial & Product",
    category: "Commercial",
    image: "/images/commercial-2.jpg",
  },
];

export type PhotoItem = {
  id: number;
  src: string;
  title: string;
  category: "Weddings" | "Portraits" | "Events" | "Commercial";
};

// 4. Portfolio Page Gallery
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
    title: "Celebration & Event",
    category: "Events",
  },
  {
    id: 4,
    src: "/images/commercial-1.jpg",
    title: "Commercial Shoot",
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
    src: "/images/portrait-2.jpg",
    title: "Studio Portrait II",
    category: "Portraits",
  },
  {
    id: 7,
    src: "/images/wedding-3.jpg",
    title: "Wedding Story III",
    category: "Weddings",
  },
];