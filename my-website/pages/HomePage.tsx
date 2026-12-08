// ds-page-plan: docs/plans/pages/AirbnbStayBrowser.md 737c7205505abd4720036d606ae32f9e549098548c89c50f4f8eb394f69f2a5a
import { useState, useRef, useEffect, useCallback } from "react";
import "./HomePage.css";
import allstaysIcon from "../../my-assets/icons/allstays.svg";
import hotelIcon from "../../my-assets/icons/hotel.svg";
import villasIcon from "../../my-assets/icons/villas.svg";
import servicesIcon from "../../my-assets/icons/services.svg";
import experiencesIcon from "../../my-assets/icons/experiences.svg";
import profileIcon from "../../my-assets/icons/profile-icon.svg";
import parisBoutiqueHotelImage from "../../my-assets/images/paris-boutique-hotel.jpg";
import parisCityGuideImage from "../../my-assets/images/paris-city-guide.jpg";
import bambooGroveHouseImage from "../../my-assets/images/bamboo-grove-house.jpg";
import ubudBambooRetreatImage from "../../my-assets/images/ubud-bamboo-retreat.jpg";
import localGuideServiceImage from "../../my-assets/images/local-guide-service.jpg";
import florenceGuideImage from "../../my-assets/images/florence-guide.jpg";
import moreExplore1Image from "../../my-assets/images/more-explore-1.jpg";
import moreExplore2Image from "../../my-assets/images/more-explore-2.jpg";
import moreExplore3Image from "../../my-assets/images/more-explore-3.jpg";
import moreExplore4Image from "../../my-assets/images/more-explore-4.jpg";
import moreExplore5Image from "../../my-assets/images/more-explore-5.jpg";
import moreExplore6Image from "../../my-assets/images/more-explore-6.jpg";

interface HomePageProps {
  onNavigateToListing?: () => void;
}

type CategoryTab = "All Stays" | "Hotel" | "Villas" | "Services" | "Experiences";

interface StayItem {
  id: string;
  title: string;
  location: string;
  rating: string;
  price: number;
  category?: CategoryTab;
  image?: string;
}

interface ExperienceItem {
  id: string;
  title: string;
  rating: string;
  reviews: number;
  originalPrice: number;
  price: number;
  unit: string;
  category?: CategoryTab;
  image?: string;
}

const CATEGORY_TABS: { label: CategoryTab; icon: string }[] = [
  { label: "All Stays", icon: allstaysIcon },
  { label: "Hotel", icon: hotelIcon },
  { label: "Villas", icon: villasIcon },
  { label: "Services", icon: servicesIcon },
  { label: "Experiences", icon: experiencesIcon },
];

const STUNNING_REGIONS = [
  { name: "World", image: "https://picsum.photos/seed/world/400/300" },
  { name: "Europe", image: "https://picsum.photos/seed/europe/400/300" },
  { name: "Asia", image: "https://picsum.photos/seed/asia/400/300" },
  { name: "Americas", image: "https://picsum.photos/seed/americas/400/300" },
  { name: "Africa", image: "https://picsum.photos/seed/africa/400/300" },
  { name: "Oceania", image: "https://picsum.photos/seed/oceania/400/300" },
  { name: "Middle East", image: "https://picsum.photos/seed/middleeast/400/300" },
  { name: "Caribbean", image: "https://picsum.photos/seed/caribbean/400/300" },
];

const RECENTLY_VIEWED: StayItem[] = [
  { id: "kyoto-cedar-villa", title: "Kyoto Cedar Villa", location: "Higashiyama, Kyoto", rating: "4.94", price: 240, category: "Villas", image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop" },
  { id: "cotswolds-cottage", title: "Cotswolds Stone Cottage", location: "Bibury, UK", rating: "4.88", price: 195, category: "All Stays", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=300&fit=crop" },
  { id: "nordic-glass-cabin", title: "Nordic Glass Cabin", location: "Selfoss, Iceland", rating: "4.93", price: 290, category: "All Stays", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop" },
  { id: "victoria-peak-suite", title: "Victoria Peak Suite", location: "Mid-Levels, Hong Kong", rating: "4.95", price: 340, category: "Hotel", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop" },
  { id: "provençal-farmhouse", title: "Provençal Farmhouse", location: "Gordes, France", rating: "4.91", price: 275, category: "Villas", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop" },
  { id: "bali-rice-terrace", title: "Bali Rice Terrace Villa", location: "Ubud, Bali", rating: "4.96", price: 180, category: "Villas", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop" },
  { id: "santorini-cave", title: "Santorini Cave House", location: "Oia, Greece", rating: "4.97", price: 420, category: "Villas", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=300&fit=crop" },
  { id: "patagonia-lodge", title: "Patagonia Mountain Lodge", location: "Torres del Paine, Chile", rating: "4.92", price: 310, category: "Services", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop" },
  { id: "tokyo-skyscraper-hotel", title: "Tokyo Skyscraper Hotel", location: "Shinjuku, Tokyo", rating: "4.89", price: 380, category: "Hotel", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop" },
  { id: "paris-boutique-hotel", title: "Paris Boutique Hotel", location: "Le Marais, Paris", rating: "4.93", price: 450, category: "Hotel", image: parisBoutiqueHotelImage },
  { id: "tuscany-vineyard-villa", title: "Tuscany Vineyard Villa", location: "Chianti, Italy", rating: "4.96", price: 520, category: "Villas", image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=400&h=300&fit=crop" },
  { id: "maldives-water-villa", title: "Maldives Water Villa", location: "North Malé Atoll", rating: "4.98", price: 890, category: "Villas", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400&h=300&fit=crop" },
  { id: "swiss-alp-chalet", title: "Swiss Alp Chalet", location: "Zermatt, Switzerland", rating: "4.94", price: 650, category: "Services", image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop" },
  { id: "dubai-luxury-suite", title: "Dubai Luxury Suite", location: "Downtown Dubai", rating: "4.97", price: 780, category: "Hotel", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop" },
  { id: "ny-central-park-apt", title: "NY Central Park Apartment", location: "Manhattan, New York", rating: "4.91", price: 420, category: "Hotel", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop" },
  { id: "concierge-service", title: "Premium Concierge Service", location: "Global", rating: "4.95", price: 150, category: "Services", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop" },
];

const KYOTO_EXPERIENCES: ExperienceItem[] = [
  { id: "hinoki-cedar-bath", title: "Hinoki Cedar Bath Stay", rating: "4.94", reviews: 128, originalPrice: 289, price: 240, unit: "per night", category: "Experiences", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&h=300&fit=crop" },
  { id: "moss-garden-walk", title: "Moss Garden Walk", rating: "4.91", reviews: 94, originalPrice: 200, price: 125, unit: "per guest", category: "Experiences", image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=300&fit=crop" },
  { id: "ubud-bamboo-retreat", title: "Ubud Bamboo Retreat", rating: "4.98", reviews: 212, originalPrice: 499, price: 360, unit: "per night", category: "Villas", image: ubudBambooRetreatImage },
  { id: "big-sur-forest-cabin", title: "Big Sur Forest Cabin", rating: "4.89", reviews: 76, originalPrice: 450, price: 310, unit: "per night", category: "All Stays", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400&h=300&fit=crop" },
  { id: "kyoto-machiya", title: "Traditional Kyoto Machiya", rating: "4.92", reviews: 156, originalPrice: 320, price: 265, unit: "per night", category: "Hotel", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop" },
  { id: "zen-temple-stay", title: "Zen Temple Stay", rating: "4.96", reviews: 88, originalPrice: 380, price: 295, unit: "per night", category: "Experiences", image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop" },
  { id: "bamboo-grove-house", title: "Bamboo Grove House", rating: "4.93", reviews: 142, originalPrice: 420, price: 345, unit: "per night", category: "Villas", image: bambooGroveHouseImage },
  { id: "tea-ceremony-ryokan", title: "Tea Ceremony Ryokan", rating: "4.95", reviews: 104, originalPrice: 350, price: 285, unit: "per night", category: "Experiences", image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=300&fit=crop" },
  { id: "sushi-making-class", title: "Sushi Making Masterclass", rating: "4.97", reviews: 203, originalPrice: 180, price: 145, unit: "per guest", category: "Experiences", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop" },
  { id: "geisha-district-tour", title: "Geisha District Evening Tour", rating: "4.94", reviews: 167, originalPrice: 220, price: 180, unit: "per guest", category: "Experiences", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop" },
  { id: "luxury-ryokan-hotel", title: "Luxury Ryokan Hotel", rating: "4.96", reviews: 189, originalPrice: 580, price: 480, unit: "per night", category: "Hotel", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop" },
  { id: "boutique-hostel-stay", title: "Boutique Hostel Experience", rating: "4.88", reviews: 234, originalPrice: 120, price: 85, unit: "per night", category: "Hotel", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop" },
  { id: "mediterranean-villa", title: "Mediterranean Cliffside Villa", rating: "4.95", reviews: 156, originalPrice: 650, price: 520, unit: "per night", category: "Villas", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop" },
  { id: "desert-glamping", title: "Desert Glamping Experience", rating: "4.92", reviews: 98, originalPrice: 380, price: 295, unit: "per night", category: "Villas", image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=400&h=300&fit=crop" },
  { id: "airport-transfer", title: "Premium Airport Transfer", rating: "4.98", reviews: 445, originalPrice: 95, price: 75, unit: "per trip", category: "Services", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop" },
  { id: "local-guide-service", title: "Local Guide Service", rating: "4.96", reviews: 312, originalPrice: 150, price: 120, unit: "per day", category: "Services", image: localGuideServiceImage },
];

const MORE_TO_EXPLORE = [
  { id: "ryokans", title: "5 architectural ryokans worth planning a trip around", image: moreExplore1Image },
  { id: "countryside", title: "6 family-friendly countryside homes for spring", image: moreExplore2Image },
  { id: "nordic-cabins", title: "A first-timer's guide to Nordic glass cabins", image: moreExplore3Image },
  { id: "mediterranean-villas", title: "4 cliffside Mediterranean villas built for slow mornings", image: moreExplore4Image },
  { id: "desert-adobe", title: "Inside desert adobe retreats across the American Southwest", image: moreExplore5Image },
  { id: "lakeside-saunas", title: "8 lakeside cedar saunas and cabins in British Columbia", image: moreExplore6Image },
];

const NEXT_TRIP_DESTINATIONS = [
  { name: "Nusa Dua, Bali", image: "https://picsum.photos/seed/nusadua/400/300" },
  { name: "Kyoto, Japan", image: "https://picsum.photos/seed/kyoto/400/300" },
  { name: "Paris, France", image: "https://picsum.photos/seed/paris/400/300" },
  { name: "Positano, Italy", image: "https://picsum.photos/seed/positano/400/300" },
  { name: "Santorini, Greece", image: "https://picsum.photos/seed/santorini/400/300" },
  { name: "Reykjavik, Iceland", image: "https://picsum.photos/seed/reykjavik/400/300" },
  { name: "Cape Town, South Africa", image: "https://picsum.photos/seed/capetown/400/300" },
  { name: "Queenstown, New Zealand", image: "https://picsum.photos/seed/queenstown/400/300" },
];

const FOOTER_COLUMNS = [
  { heading: "Support", links: ["Help Centre", "AirCover", "Anti-discrimination", "Cancellation options"] },
  { heading: "Hosting", links: ["Airbnb your home", "AirCover for Hosts", "Hosting resources", "Community forum"] },
  { heading: "Explore", links: ["Stays gallery", "Featured Kyoto Villa", "Experiences", "Travel guides"] },
  { heading: "Airbnb", links: ["Newsroom", "New features", "Careers", "Investors"] },
];

export default function HomePage({ onNavigateToListing }: HomePageProps) {
  const [activeTab, setActiveTab] = useState<CategoryTab>("All Stays");
  const [whereQuery, setWhereQuery] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    "kyoto-cedar-villa": true,
    "nordic-glass-cabin": true,
    "ubud-bamboo-retreat": true,
  });

  // Search bar expansion state with smooth scroll-based transformation
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  // Handle scroll with smooth progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      // Calculate progress from 0 (at top) to 1 (fully scrolled)
      // Transition happens between 0px and 200px of scroll
      const progress = Math.min(Math.max(scrollY / 200, 0), 1);
      setScrollProgress(progress);
      lastScrollY.current = scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial scroll position
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Derive boolean states from progress for conditional rendering
  const isSearchExpanded = scrollProgress < 0.5;

  // Carousel state
  const [canScrollLeft, setCanScrollLeft] = useState<Record<string, boolean>>({});
  const [canScrollRight, setCanScrollRight] = useState<Record<string, boolean>>({});

  // Carousel refs
  const stunningRef = useRef<HTMLDivElement>(null);
  const recentlyViewedRef = useRef<HTMLDivElement>(null);
  const experiencesRef = useRef<HTMLDivElement>(null);
  const dreamTripRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);

  const scrollExplore = (direction: "left" | "right") => {
    if (exploreRef.current) {
      const scrollAmount = 300;
      const currentScroll = exploreRef.current.scrollLeft;
      const newScroll = direction === "left" ? currentScroll - scrollAmount : currentScroll + scrollAmount;
      exploreRef.current.scrollTo({ left: newScroll, behavior: "smooth" });
      setTimeout(() => updateScrollState(exploreRef, "explore"), 300);
    }
  };

  const updateScrollState = useCallback((ref: React.RefObject<HTMLDivElement | null>, key: string) => {
    if (ref.current) {
      const { scrollLeft, scrollWidth, clientWidth } = ref.current;
      setCanScrollLeft(prev => ({ ...prev, [key]: scrollLeft > 0 }));
      setCanScrollRight(prev => ({ ...prev, [key]: scrollLeft < scrollWidth - clientWidth - 1 }));
    }
  }, []);

  const scrollCarousel = (ref: React.RefObject<HTMLDivElement | null>, direction: "left" | "right", key: string) => {
    if (ref.current) {
      // Get the first card to calculate scroll amount
      const firstCard = ref.current.querySelector('.carousel-grid > *') as HTMLElement;
      const cardWidth = firstCard ? firstCard.offsetWidth + 20 : 300; // card width + gap
      const currentScroll = ref.current.scrollLeft;
      const newScroll = direction === "left" ? currentScroll - cardWidth : currentScroll + cardWidth;
      ref.current.scrollTo({ left: newScroll, behavior: "smooth" });
      // Update state immediately without delay
      updateScrollState(ref, key);
    }
  };

  useEffect(() => {
    const carouselConfigs = [
      { ref: stunningRef, key: "stunning" },
      { ref: recentlyViewedRef, key: "recentlyViewed" },
      { ref: experiencesRef, key: "experiences" },
      { ref: dreamTripRef, key: "dreamTrip" },
      { ref: exploreRef, key: "explore" },
    ];

    const cleanupFns: (() => void)[] = [];

    carouselConfigs.forEach(({ ref, key }) => {
      const el = ref.current;
      if (el) {
        // Initial state
        updateScrollState(ref, key);

        // Scroll handler
        const onScroll = () => updateScrollState(ref, key);
        el.addEventListener("scroll", onScroll, { passive: true });

        // Wheel handler for horizontal scroll - only capture explicit horizontal scrolling
        const onWheel = (e: WheelEvent) => {
          // Only intercept if scrolling horizontally (trackpad swipe or shift+scroll)
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
            e.preventDefault();
            el.scrollLeft += e.deltaX || e.deltaY;
          }
          // Otherwise, allow normal vertical page scrolling
        };
        el.addEventListener("wheel", onWheel, { passive: false });

        cleanupFns.push(() => {
          el.removeEventListener("scroll", onScroll);
          el.removeEventListener("wheel", onWheel);
        });
      }
    });

    return () => {
      cleanupFns.forEach(fn => fn());
    };
  }, [updateScrollState]);

  // Filter data based on active category tab
  const filteredRecentlyViewed = activeTab === "All Stays" 
    ? RECENTLY_VIEWED 
    : RECENTLY_VIEWED.filter(item => item.category === activeTab);

  const filteredExperiences = activeTab === "All Stays"
    ? KYOTO_EXPERIENCES
    : KYOTO_EXPERIENCES.filter(item => item.category === activeTab);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      {/* Header */}
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#top" className="site-logo" aria-label="Airbnb home">
            <svg width="24" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M16 1.5C13.7 1.5 11.7 3.2 10.2 6.2C8.3 10 5.4 16.4 4.1 19.6C3.2 21.8 3.1 24.3 4.3 26.4C5.6 28.6 8 30 10.6 30C12.8 30 14.7 28.9 16 27.1C17.3 28.9 19.2 30 21.4 30C24 30 26.4 28.6 27.7 26.4C28.9 24.3 28.8 21.8 27.9 19.6C26.6 16.4 23.7 10 21.8 6.2C20.3 3.2 18.3 1.5 16 1.5ZM16 24.7C14.8 26.4 13.1 27.5 10.9 27.5C8.1 27.5 6 25.3 6.2 22.3C6.3 20.6 7.5 17.6 12.4 7.3C13.6 4.8 14.8 3.9 16 3.9C17.2 3.9 18.4 4.8 19.6 7.3C24.5 17.6 25.7 20.6 25.8 22.3C26 25.3 23.9 27.5 21.1 27.5C18.9 27.5 17.2 26.4 16 24.7ZM16 15.2C13.9 15.2 12.2 16.9 12.2 19C12.2 20.6 13.3 22 14.9 23.6L16 24.6L17.1 23.6C18.7 22 19.8 20.6 19.8 19C19.8 16.9 18.1 15.2 16 15.2ZM16 21.4C15 20.5 14.5 19.7 14.5 19C14.5 18.1 15.2 17.4 16 17.4C16.8 17.4 17.5 18.1 17.5 19C17.5 19.7 17 20.5 16 21.4Z"
                fill="#FF385C"
              />
            </svg>
            <span>airbnb</span>
          </a>

          {/* Compact search pill - smoothly transforms based on scroll progress */}
          <div 
            className="site-search-pill" 
            role="search" 
            aria-label="Quick search"
            style={{
              opacity: scrollProgress,
              pointerEvents: scrollProgress > 0.5 ? 'auto' : 'none'
            }}
          >
            <button type="button" className="site-search-segment">Anywhere</button>
            <span className="site-search-divider" aria-hidden="true" />
            <button type="button" className="site-search-segment">Any week</button>
            <span className="site-search-divider" aria-hidden="true" />
            <button type="button" className="site-search-segment site-search-segment--muted">Add guests</button>
            <button type="button" className="site-search-circle" aria-label="Search" onClick={onNavigateToListing}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M15 15L11.2825 11.2825M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Nav links - smoothly fade out based on scroll progress */}
          <nav 
            className="site-nav" 
            aria-label="Primary navigation"
            style={{
              opacity: 1 - scrollProgress,
              pointerEvents: scrollProgress < 0.5 ? 'auto' : 'none'
            }}
          >
            <div className="nav-dropdown">
              <a href="#discover" className="site-nav-link">Discover</a>
              <ul className="nav-dropdown-menu" role="menu">
                <li><a href="#discover" className="nav-dropdown-item" role="menuitem">Travelers' stories</a></li>
                <li><a href="#discover" className="nav-dropdown-item" role="menuitem">Travel stories</a></li>
                <li><a href="#discover" className="nav-dropdown-item" role="menuitem">Travel games</a></li>
              </ul>
            </div>
            <div className="nav-dropdown">
              <a href="#review" className="site-nav-link">Review</a>
              <ul className="nav-dropdown-menu" role="menu">
                <li><a href="#review" className="nav-dropdown-item" role="menuitem">Write a review</a></li>
                <li><a href="#review" className="nav-dropdown-item" role="menuitem">My reviews</a></li>
                <li><a href="#review" className="nav-dropdown-item" role="menuitem">Review guidelines</a></li>
              </ul>
            </div>
            <div className="nav-dropdown">
              <a href="#plan-ai" className="site-nav-link">Plan with AI</a>
              <ul className="nav-dropdown-menu" role="menu">
                <li><a href="#plan-ai" className="nav-dropdown-item" role="menuitem">Trip planner</a></li>
                <li><a href="#plan-ai" className="nav-dropdown-item" role="menuitem">Recommendations</a></li>
                <li><a href="#plan-ai" className="nav-dropdown-item" role="menuitem">Suggestions</a></li>
              </ul>
            </div>
            <div className="nav-dropdown">
              <a href="#featured-stay" className="site-nav-link">Featured Stay</a>
              <ul className="nav-dropdown-menu" role="menu">
                <li><a href="#featured-stay" className="nav-dropdown-item" role="menuitem">Top picks</a></li>
                <li><a href="#featured-stay" className="nav-dropdown-item" role="menuitem">Editor's choice</a></li>
                <li><a href="#featured-stay" className="nav-dropdown-item" role="menuitem">Guest favorites</a></li>
              </ul>
            </div>
          </nav>

          {/* Header actions - always show Become a Host, globe, menu */}
          <div className="header-actions">
            <button type="button" className="host-link-btn">Become a Host</button>
            <button type="button" className="icon-circle-btn" aria-label="Language and currency">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                <circle cx="8.75" cy="8.75" r="8" stroke="currentColor" strokeWidth="1.85"/>
                <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="currentColor" strokeWidth="1.85"/>
                <line x1="0.75" y1="9" x2="16.75" y2="9" stroke="currentColor" strokeWidth="1.85"/>
              </svg>
            </button>
            <button type="button" className="user-menu-pill" aria-label="Account menu">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span className="user-avatar-badge">
                <img src={profileIcon} alt="" width="24" height="24" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="page-container" id="top">
        {/* Search Hero */}
        <section 
          className="search-hero" 
          aria-label="Search stays"
          style={{
            opacity: 1 - scrollProgress,
            transform: `translateY(${scrollProgress * -30}px)`,
            maxHeight: `${(1 - scrollProgress) * 500}px`,
            overflow: 'hidden',
            transition: 'max-height 0.1s ease-out'
          }}
        >
          <h1 className="search-heading">Where to?</h1>

          <div className="category-tabs" role="tablist" aria-label="Stay categories">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.label;
              return (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.label)}
                  className={`category-tab ${isActive ? "is-active" : ""}`}
                >
                  <img src={tab.icon} alt="" width="20" height="20" className="category-tab-icon" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <form className="search-bar" onSubmit={handleSearchSubmit}>
            <div className="search-field search-field--where">
              <label htmlFor="where-input" className="search-field-label">Where</label>
              <input
                id="where-input"
                type="text"
                value={whereQuery}
                onChange={(e) => setWhereQuery(e.target.value)}
                placeholder="Search destinations"
                className="search-field-input"
              />
            </div>

            <span className="search-divider" aria-hidden="true" />

            <div className="search-field">
              <label htmlFor="checkin-input" className="search-field-label">Check-in</label>
              <input
                id="checkin-input"
                type="text"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                placeholder="Add dates"
                className="search-field-input"
              />
            </div>

            <span className="search-divider" aria-hidden="true" />

            <div className="search-field">
              <label htmlFor="checkout-input" className="search-field-label">Check-out</label>
              <input
                id="checkout-input"
                type="text"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                placeholder="Add dates"
                className="search-field-input"
              />
            </div>

            <span className="search-divider" aria-hidden="true" />

            <div className="search-field">
              <label htmlFor="who-input" className="search-field-label">Who</label>
              <input
                id="who-input"
                type="text"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="Add guests"
                className="search-field-input"
              />
            </div>

            <button type="submit" className="search-submit-btn" aria-label="Search" onClick={onNavigateToListing}>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M15 15L11.2825 11.2825M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        </section>

        {/* Hero Banner Card */}
        <section className="hero-card" id="plan-ai" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1280&h=320&fit=crop)', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="hero-card-content">
            <span className="hero-badge">Powered by Airbnb</span>
            <h2 className="hero-title">Plan your kind of trip</h2>
            <p className="hero-subtitle">
              Get custom stays and local picks tailored to how you travel—from quiet cedar villas to sunlit coastal retreats.
            </p>
            <button type="button" className="hero-cta-btn">
              <span>Start a trip with AI</span>
            </button>
          </div>
        </section>

        {/* Two-Column Editorial Guides */}
        <section className="guide-grid" aria-label="Featured guides">
          <article className="guide-card">
            <div className="guide-media" aria-hidden="true" style={{ backgroundImage: `url(${parisCityGuideImage})`, backgroundColor: '#e5e5e5', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className="guide-content">
              <p className="guide-kicker">CITY GUIDE · PARIS</p>
              <h3 className="guide-title">Where the best Paris hosts stay</h3>
              <button type="button" className="outline-pill-btn">Read now</button>
            </div>
          </article>

          <article className="guide-card">
            <div className="guide-media" aria-hidden="true" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=580&h=140&fit=crop)', backgroundColor: '#e5e5e5', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className="guide-content">
              <p className="guide-kicker">DESIGN EDIT · KYOTO</p>
              <h3 className="guide-title">Inside Kyoto&apos;s quiet cedar machiyas</h3>
              <button type="button" className="outline-pill-btn">Read now</button>
            </div>
          </article>
        </section>

        {/* Explore the world's most stunning stays */}
        <section className="section-block" id="discover">
          <div className="section-header">
            <div>
              <h2 className="section-title">Explore the world&apos;s most stunning stays</h2>
              <p className="section-subtitle">2026 Guest Favorites across coastal and mountain regions</p>
            </div>
            <div className="section-nav-group">
              <button type="button" className={`circle-nav-btn ${!canScrollRight.stunning ? "is-disabled" : ""}`} aria-label="Next" onClick={() => scrollCarousel(stunningRef, "right", "stunning")} disabled={!canScrollRight.stunning}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="carousel-container" ref={stunningRef}>
            <div className="grid-4 carousel-grid">
              {STUNNING_REGIONS.map((region) => (
                <button key={region.name} type="button" className="destination-card" onClick={onNavigateToListing} style={{ backgroundImage: region.image ? `url(${region.image})` : 'none', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <span className="destination-label">{region.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Recently viewed */}
        <section className="section-block" id="review">
          <div className="section-header">
            <h2 className="section-title">Recently viewed</h2>
            <div className="section-nav-group">
              <button type="button" className={`circle-nav-btn ${!canScrollLeft.recentlyViewed ? "is-disabled" : ""}`} aria-label="Previous" onClick={() => scrollCarousel(recentlyViewedRef, "left", "recentlyViewed")} disabled={!canScrollLeft.recentlyViewed}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button type="button" className={`circle-nav-btn ${!canScrollRight.recentlyViewed ? "is-disabled" : ""}`} aria-label="Next" onClick={() => scrollCarousel(recentlyViewedRef, "right", "recentlyViewed")} disabled={!canScrollRight.recentlyViewed}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="carousel-container" ref={recentlyViewedRef}>
            <div className="grid-4 carousel-grid">
              {filteredRecentlyViewed.map((stay) => {
                const isFav = Boolean(favorites[stay.id]);
                return (
                  <article key={stay.id} className="stay-card" onClick={onNavigateToListing} style={{ cursor: "pointer" }}>
                    <div className="stay-media" style={{ backgroundImage: stay.image ? `url(${stay.image})` : 'none', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                      <button
                        type="button"
                        className="heart-btn"
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(stay.id); }}
                        aria-label={isFav ? `Remove ${stay.title} from favorites` : `Save ${stay.title} to favorites`}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M8 14L7.03333 13.1333C5.91111 12.1222 4.98333 11.25 4.25 10.5167C3.51667 9.78333 2.93333 9.125 2.5 8.54167C2.06667 7.95833 1.76389 7.42222 1.59167 6.93333C1.41944 6.44444 1.33333 5.94444 1.33333 5.43333C1.33333 4.38889 1.68333 3.51667 2.38333 2.81667C3.08333 2.11667 3.95556 1.76667 5 1.76667C5.57778 1.76667 6.12778 1.88889 6.65 2.13333C7.17222 2.37778 7.62222 2.72222 8 3.16667C8.37778 2.72222 8.82778 2.37778 9.35 2.13333C9.87222 1.88889 10.4222 1.76667 11 1.76667C12.0444 1.76667 12.9167 2.11667 13.6167 2.81667C14.3167 3.51667 14.6667 4.38889 14.6667 5.43333C14.6667 5.94444 14.5806 6.44444 14.4083 6.93333C14.2361 7.42222 13.9333 7.95833 13.5 8.54167C13.0667 9.125 12.4833 9.78333 11.75 10.5167C11.0167 11.25 10.0889 12.1222 8.96667 13.1333L8 14V14Z"
                            fill={isFav ? "#FF385C" : "none"}
                            stroke={isFav ? "#FF385C" : "#222222"}
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="stay-body">
                      <div className="stay-title-row">
                        <h3 className="stay-title">{stay.title}</h3>
                        <span className="stay-rating"><span className="stay-rating-star">★</span> {stay.rating}</span>
                      </div>
                      <p className="stay-location">{stay.location}</p>
                      <p className="stay-price">
                        <strong>${stay.price}</strong> night
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ways to experience Kyoto & beyond */}
        <section className="section-block" id="featured-stay">
          <div className="section-header">
            <div>
              <h2 className="section-title">Ways to experience Kyoto &amp; beyond</h2>
              <p className="section-subtitle">Book verified stays and host-led cultural immersions</p>
            </div>
            <div className="section-nav-group">
              <button type="button" className={`circle-nav-btn ${!canScrollLeft.experiences ? "is-disabled" : ""}`} aria-label="Previous" onClick={() => scrollCarousel(experiencesRef, "left", "experiences")} disabled={!canScrollLeft.experiences}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button type="button" className={`circle-nav-btn ${!canScrollRight.experiences ? "is-disabled" : ""}`} aria-label="Next" onClick={() => scrollCarousel(experiencesRef, "right", "experiences")} disabled={!canScrollRight.experiences}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="carousel-container" ref={experiencesRef}>
            <div className="grid-4 carousel-grid">
              {filteredExperiences.map((item) => {
                const isFav = Boolean(favorites[item.id]);
                return (
                  <article key={item.id} className="stay-card" onClick={onNavigateToListing} style={{ cursor: "pointer" }}>
                    <div className="experience-media" style={{ backgroundImage: item.image ? `url(${item.image})` : 'none', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                      <button
                        type="button"
                        className="heart-btn"
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
                        aria-label={isFav ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M8 14L7.03333 13.1333C5.91111 12.1222 4.98333 11.25 4.25 10.5167C3.51667 9.78333 2.93333 9.125 2.5 8.54167C2.06667 7.95833 1.76389 7.42222 1.59167 6.93333C1.41944 6.44444 1.33333 5.94444 1.33333 5.43333C1.33333 4.38889 1.68333 3.51667 2.38333 2.81667C3.08333 2.11667 3.95556 1.76667 5 1.76667C5.57778 1.76667 6.12778 1.88889 6.65 2.13333C7.17222 2.37778 7.62222 2.72222 8 3.16667C8.37778 2.72222 8.82778 2.37778 9.35 2.13333C9.87222 1.88889 10.4222 1.76667 11 1.76667C12.0444 1.76667 12.9167 2.11667 13.6167 2.81667C14.3167 3.51667 14.6667 4.38889 14.6667 5.43333C14.6667 5.94444 14.5806 6.44444 14.4083 6.93333C14.2361 7.42222 13.9333 7.95833 13.5 8.54167C13.0667 9.125 12.4833 9.78333 11.75 10.5167C11.0167 11.25 10.0889 12.1222 8.96667 13.1333L8 14V14Z"
                            fill={isFav ? "#FF385C" : "none"}
                            stroke={isFav ? "#FF385C" : "#222222"}
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="stay-body">
                      <h3 className="stay-title">{item.title}</h3>
                      <p className="exp-rating">
                        <span className="exp-rating-score"><span className="exp-rating-star">★</span> {item.rating}</span>
                        <span>({item.reviews})</span>
                      </p>
                      <p className="exp-price">
                        <span className="exp-price-old">${item.originalPrice}</span>
                        <span className="exp-price-new">from ${item.price} {item.unit}</span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stacked Horizontal Editorial Feature Cards */}
        <section className="editorial-stack" aria-label="Editorial features">
          <article className="feature-horizontal-card">
            <div className="feature-horizontal-media" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1580541832626-2a7131ee809f?w=600&h=400&fit=crop)', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className="feature-horizontal-body">
              <div className="feature-horizontal-text">
                <p className="guide-kicker">IN PARTNERSHIP WITH LOCAL HOSTS</p>
                <h3 className="feature-horizontal-title">Beyond summer: 12 autumn coastal cottages</h3>
                <p className="feature-horizontal-desc">
                  Crisp harbour mornings, cedar-shingled porches, and quiet off-season rates along the New England coast.
                </p>
              </div>
              <button type="button" className="outline-pill-btn">View now</button>
            </div>
          </article>

          <article className="feature-horizontal-card">
            <div className="feature-horizontal-media" style={{ backgroundImage: `url(${florenceGuideImage})`, backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className="feature-horizontal-body">
              <div className="feature-horizontal-text">
                <p className="guide-kicker">AIRBNB EDITORIAL GUIDE</p>
                <h3 className="feature-horizontal-title">7 perfect days in Florence</h3>
                <p className="feature-horizontal-desc">
                  Wake up in sunlit Oltrarno stone apartments and explore artisan workshops, trattorias, and hillside villas.
                </p>
              </div>
              <button type="button" className="outline-pill-btn">Read now</button>
            </div>
          </article>
        </section>

        {/* More to explore */}
        <section className="section-block">
          <div className="section-header">
            <h2 className="section-title">More to explore</h2>
            <div className="section-nav-group">
              <button type="button" className={`circle-nav-btn ${!canScrollLeft.explore ? "is-disabled" : ""}`} aria-label="Scroll left" onClick={() => scrollExplore("left")} disabled={!canScrollLeft.explore}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button type="button" className={`circle-nav-btn ${!canScrollRight.explore ? "is-disabled" : ""}`} aria-label="Scroll right" onClick={() => scrollExplore("right")} disabled={!canScrollRight.explore}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="explore-scroll-track" ref={exploreRef}>
            {MORE_TO_EXPLORE.map((story) => {
              const isFav = Boolean(favorites[story.id]);
              return (
                <article key={story.id} className="explore-scroll-card">
                  <div className="explore-card-media" style={{ backgroundImage: story.image ? `url(${story.image})` : 'none', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <button
                      type="button"
                      className="heart-btn"
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(story.id); }}
                      aria-label={isFav ? `Remove ${story.title} from saved` : `Save ${story.title}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M8 14L7.03333 13.1333C5.91111 12.1222 4.98333 11.25 4.25 10.5167C3.51667 9.78333 2.93333 9.125 2.5 8.54167C2.06667 7.95833 1.76389 7.42222 1.59167 6.93333C1.41944 6.44444 1.33333 5.94444 1.33333 5.43333C1.33333 4.38889 1.68333 3.51667 2.38333 2.81667C3.08333 2.11667 3.95556 1.76667 5 1.76667C5.57778 1.76667 6.12778 1.88889 6.65 2.13333C7.17222 2.37778 7.62222 2.72222 8 3.16667C8.37778 2.72222 8.82778 2.37778 9.35 2.13333C9.87222 1.88889 10.4222 1.76667 11 1.76667C12.0444 1.76667 12.9167 2.11667 13.6167 2.81667C14.3167 3.51667 14.6667 4.38889 14.6667 5.43333C14.6667 5.94444 14.5806 6.44444 14.4083 6.93333C14.2361 7.42222 13.9333 7.95833 13.5 8.54167C13.0667 9.125 12.4833 9.78333 11.75 10.5167C11.0167 11.25 10.0889 12.1222 8.96667 13.1333L8 14V14Z"
                          fill={isFav ? "#FF385C" : "none"}
                          stroke={isFav ? "#FF385C" : "#222222"}
                          strokeWidth="1.5"
                        />
                      </svg>
                    </button>
                  </div>
                  <h3 className="explore-card-caption">{story.title}</h3>
                </article>
              );
            })}
          </div>
        </section>

        {/* Dream Your Next Trip */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Dream Your Next Trip</h2>
              <p className="section-subtitle">Weekend getaways &amp; top destinations for your next stay</p>
            </div>
            <div className="section-nav-group">
              <button type="button" className={`circle-nav-btn ${!canScrollRight.dreamTrip ? "is-disabled" : ""}`} aria-label="Next" onClick={() => scrollCarousel(dreamTripRef, "right", "dreamTrip")} disabled={!canScrollRight.dreamTrip}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="carousel-container" ref={dreamTripRef}>
            <div className="grid-4 carousel-grid">
              {NEXT_TRIP_DESTINATIONS.map((dest) => (
                <button key={dest.name} type="button" className="destination-card" onClick={onNavigateToListing} style={{ backgroundImage: dest.image ? `url(${dest.image})` : 'none', backgroundColor: '#eaeaea', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <span className="destination-label">{dest.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-grid">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="footer-heading">{col.heading}</h3>
                <div className="footer-links">
                  {col.links.map((linkLabel) => (
                    <a key={linkLabel} href="#top" className="footer-link">{linkLabel}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <div className="footer-legal">
              <span>© 2026 Airbnb, Inc.</span>
              <span aria-hidden="true">·</span>
              <a href="#top" className="footer-link">Privacy</a>
              <span aria-hidden="true">·</span>
              <a href="#top" className="footer-link">Terms</a>
              <span aria-hidden="true">·</span>
              <a href="#top" className="footer-link">Sitemap</a>
            </div>

            <div className="footer-locale">
              <span className="footer-locale-item">
                <svg width="15" height="15" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="8.75" cy="8.75" r="8" stroke="currentColor" strokeWidth="1.5"/>
                  <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="currentColor" strokeWidth="1.5"/>
                  <line x1="0.75" y1="9" x2="16.75" y2="9" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                English (HK)
              </span>
              <span>USD $</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
