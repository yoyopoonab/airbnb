// ds-page-plan: docs/plans/pages/AirbnbStayBrowser.md 737c7205505abd4720036d606ae32f9e549098548c89c50f4f8eb394f69f2a5a
import { useState, useRef, useEffect } from "react";
import "./ListingDetailPage.css";
import wifiIcon from "../../my-assets/icons/wifi.svg";
import parkingIcon from "../../my-assets/icons/parking.svg";
import hotTubIcon from "../../my-assets/icons/hot_tub.svg";
import workspaceIcon from "../../my-assets/icons/workspace.svg";
import airconIcon from "../../my-assets/icons/aircon.svg";
import fireplaceIcon from "../../my-assets/icons/fireplace.svg";
import mountainViewIcon from "../../my-assets/icons/mountain_view.svg";
import kitchenIcon from "../../my-assets/icons/kitchen.svg";
import profileIcon from "../../my-assets/icons/profile-icon.svg";
import moreExplore1Image from "../../my-assets/images/more-explore-1.jpg";
import moreExplore2Image from "../../my-assets/images/more-explore-2.jpg";
import moreExplore3Image from "../../my-assets/images/more-explore-3.jpg";
import moreExplore4Image from "../../my-assets/images/more-explore-4.jpg";
import moreExplore5Image from "../../my-assets/images/more-explore-5.jpg";
import moreExplore6Image from "../../my-assets/images/more-explore-6.jpg";
import galleryRight1Image from "../../my-assets/images/gallery-right-1.jpg";
import galleryRight2Image from "../../my-assets/images/gallery-right-2.jpg";
import galleryRight3Image from "../../my-assets/images/gallery-right-3.jpg";
import galleryRight4Image from "../../my-assets/images/gallery-right-4.jpg";

interface ListingDetailPageProps {
  onNavigateHome?: () => void;
}

const AMENITIES = [
  { label: "Fast wifi (250 Mbps)", icon: wifiIcon },
  { label: "Dedicated workspace", icon: workspaceIcon },
  { label: "Free parking on premises", icon: parkingIcon },
  { label: "Air conditioning & heating", icon: airconIcon },
  { label: "Private outdoor hot tub", icon: hotTubIcon },
  { label: "Indoor wood-burning fireplace", icon: fireplaceIcon },
  { label: "Fully equipped walnut kitchen", icon: kitchenIcon },
  { label: "Panoramic mountain view", icon: mountainViewIcon },
];

const REVIEWS = [
  {
    id: "marcus",
    name: "Marcus Chen",
    date: "October 2026",
    quote: "Waking up above the mist with views of the ridge was unforgettable. The kitchen and cedar hot tub were spotless.",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "elena",
    name: "Elena Rostova",
    date: "September 2026",
    quote: "Fast wifi made working remotely a breeze, and Claire's trail recommendations led us to the quietest alpine lake.",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: "hannah",
    name: "Hannah Lin",
    date: "August 2026",
    quote: "Every architectural detail feels intentional—from the stone hearth to the linen bedding. Already planning our return.",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: "david",
    name: "David Park",
    date: "July 2026",
    quote: "Self check-in was effortless, plenty of parking, and the evening stars from the hot tub were incredible.",
    avatar: "https://i.pravatar.cc/150?img=4",
  },
];

const MORE_TO_EXPLORE = [
  { id: "ryokans", title: "5 architectural ryokans worth planning a trip around", image: moreExplore1Image },
  { id: "countryside", title: "6 family-friendly countryside homes for spring", image: moreExplore2Image },
  { id: "nordic-cabins", title: "A first-timer's guide to Nordic glass cabins", image: moreExplore3Image },
  { id: "mediterranean-villas", title: "4 cliffside Mediterranean villas built for slow mornings", image: moreExplore4Image },
  { id: "desert-adobe", title: "Inside desert adobe retreats across the American Southwest", image: moreExplore5Image },
  { id: "lakeside-saunas", title: "8 lakeside cedar saunas and cabins in British Columbia", image: moreExplore6Image },
];

// Icon components
const WifiIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </svg>
);

const LaptopIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="12" rx="2" ry="2" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);

const ParkingIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
  </svg>
);

const SnowflakeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="22" />
    <path d="M20 16l-4-4 4-4" />
    <path d="M4 8l4 4-4 4" />
    <path d="M16 4l-4 4-4-4" />
    <path d="M8 20l4-4 4 4" />
  </svg>
);

const BathIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M4 8h16a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-6a2 2 0 0 1 2-2z" />
    <line x1="6" y1="20" x2="6" y2="22" />
    <line x1="18" y1="20" x2="18" y2="22" />
  </svg>
);

const FlameIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

const UtensilsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
    <path d="M7 2v20" />
    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
  </svg>
);

const MountainIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#484848" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
  </svg>
);

const StarIcon = ({ size = 13, fill = "#FF385C" }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const ShareIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "#FF385C" : "none"} stroke="#FF385C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const GridIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const AwardIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FF385C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const GemIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF385C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="6 3 18 3 22 9 12 22 2 9" />
    <path d="M2 9h20" />
    <path d="M12 22L7 9" />
    <path d="M12 22l5-13" />
    <path d="M6 3l6 6 6-6" />
  </svg>
);

export default function ListingDetailPage({ onNavigateHome }: ListingDetailPageProps) {
  const [checkIn, setCheckIn] = useState("2/6/2026");
  const [checkOut, setCheckOut] = useState("2/11/2026");
  const [guests, setGuests] = useState("1 guest");
  const [isSaved, setIsSaved] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchWhere, setSearchWhere] = useState("");
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const exploreRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const lastScrollY = useRef(0);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Gallery photos
  const galleryPhotos = [
    "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&h=800&fit=crop",
    galleryRight1Image,
    galleryRight2Image,
    galleryRight3Image,
    galleryRight4Image,
  ];

  const openGallery = () => {
    setIsGalleryOpen(true);
    setCurrentPhotoIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
    document.body.style.overflow = 'unset';
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % galleryPhotos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length);
  };

  // Handle scroll with gravity effect - only expand when scrolling up
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const scrollDirection = scrollY < lastScrollY.current ? 'up' : 'down';
      
      // Use different thresholds for expanding and collapsing to prevent flickering
      // Only expand when scrolling up and near the top
      setIsSearchExpanded(prev => {
        if (scrollDirection === 'up' && scrollY < 80) return true;  // Expand when scrolling up near top
        if (scrollDirection === 'down' && scrollY > 120) return false; // Collapse when scrolling down
        return prev; // Keep current state
      });
      
      lastScrollY.current = scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial scroll position
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const updateExploreScrollState = () => {
    if (exploreRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = exploreRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollExplore = (direction: "left" | "right") => {
    if (exploreRef.current) {
      const scrollAmount = 300;
      const currentScroll = exploreRef.current.scrollLeft;
      const newScroll = direction === "left" ? currentScroll - scrollAmount : currentScroll + scrollAmount;
      exploreRef.current.scrollTo({ left: newScroll, behavior: "smooth" });
      setTimeout(updateExploreScrollState, 300);
    }
  };

  const handleNavigateHome = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.location.href = "/";
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      {/* Header */}
      <header className="listing-header">
        <div className="listing-header-inner">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavigateHome(); }} className="site-logo" aria-label="Airbnb home">
            <svg width="24" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 1.5C13.7 1.5 11.7 3.2 10.2 6.2C8.3 10 5.4 16.4 4.1 19.6C3.2 21.8 3.1 24.3 4.3 26.4C5.6 28.6 8 30 10.6 30C12.8 30 14.7 28.9 16 27.1C17.3 28.9 19.2 30 21.4 30C24 30 26.4 28.6 27.7 26.4C28.9 24.3 28.8 21.8 27.9 19.6C26.6 16.4 23.7 10 21.8 6.2C20.3 3.2 18.3 1.5 16 1.5ZM16 24.7C14.8 26.4 13.1 27.5 10.9 27.5C8.1 27.5 6 25.3 6.2 22.3C6.3 20.6 7.5 17.6 12.4 7.3C13.6 4.8 14.8 3.9 16 3.9C17.2 3.9 18.4 4.8 19.6 7.3C24.5 17.6 25.7 20.6 25.8 22.3C26 25.3 23.9 27.5 21.1 27.5C18.9 27.5 17.2 26.4 16 24.7ZM16 15.2C13.9 15.2 12.2 16.9 12.2 19C12.2 20.6 13.3 22 14.9 23.6L16 24.6L17.1 23.6C18.7 22 19.8 20.6 19.8 19C19.8 16.9 18.1 15.2 16 15.2ZM16 21.4C15 20.5 14.5 19.7 14.5 19C14.5 18.1 15.2 17.4 16 17.4C16.8 17.4 17.5 18.1 17.5 19C17.5 19.7 17 20.5 16 21.4Z" fill="#FF385C" />
            </svg>
            <span>airbnb</span>
          </a>

          {/* Compact search pill - always in header, visibility controlled by CSS */}
          <div className={`listing-search-pill ${isSearchExpanded ? 'listing-search-pill--hidden' : ''}`} role="search" aria-label="Quick search">
            <button type="button" onClick={handleNavigateHome} className="listing-search-segment">Anywhere</button>
            <span className="listing-search-divider" aria-hidden="true" />
            <button type="button" onClick={handleNavigateHome} className="listing-search-segment">Any week</button>
            <span className="listing-search-divider" aria-hidden="true" />
            <button type="button" onClick={handleNavigateHome} className="listing-search-segment listing-search-segment--muted">Add guests</button>
            <button type="button" onClick={handleNavigateHome} className="listing-search-circle" aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M15 15L11.2825 11.2825M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="listing-header-right">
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
                <img src={profileIcon} alt="Profile" width="24" height="24" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Expanded search bar - always in DOM, visibility controlled by CSS */}
      <div className={`listing-search-expanded-container ${isSearchExpanded ? 'listing-search-expanded-container--visible' : ''}`}>
        <div className="listing-search-pill-expanded" role="search" aria-label="Expanded search">
          <div className="listing-search-field">
            <label className="listing-search-field-label">Where</label>
            <input
              type="text"
              value={searchWhere}
              onChange={(e) => setSearchWhere(e.target.value)}
              placeholder="Search destinations"
              className="listing-search-field-input"
            />
          </div>
          <span className="listing-search-divider" aria-hidden="true" />
          <div className="listing-search-field">
            <label className="listing-search-field-label">Check in</label>
            <input
              type="text"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              placeholder="Add dates"
              className="listing-search-field-input"
            />
          </div>
          <span className="listing-search-divider" aria-hidden="true" />
          <div className="listing-search-field">
            <label className="listing-search-field-label">Check out</label>
            <input
              type="text"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              placeholder="Add dates"
              className="listing-search-field-input"
            />
          </div>
          <span className="listing-search-divider" aria-hidden="true" />
          <div className="listing-search-field">
            <label className="listing-search-field-label">Who</label>
            <input
              type="text"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="Add guests"
              className="listing-search-field-input"
            />
          </div>
          <button type="button" className="listing-search-circle" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M15 15L11.2825 11.2825M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <main className="page-container" id="top">
        {/* Hero Photo Collage Grid */}
        <section className="listing-gallery" aria-label="Listing photo gallery">
          <div className="listing-gallery-main" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&h=600&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="listing-gallery-cell" style={{ backgroundImage: `url(${galleryRight1Image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="listing-gallery-cell" style={{ backgroundImage: `url(${galleryRight2Image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="listing-gallery-cell" style={{ backgroundImage: `url(${galleryRight3Image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="listing-gallery-cell" style={{ backgroundImage: `url(${galleryRight4Image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <button type="button" className="show-photos-btn" onClick={openGallery}>
            <GridIcon />
            <span>Show all photos</span>
          </button>
        </section>

        {/* Listing Title & Actions */}
        <section className="listing-title-header">
          <div>
            <h1 className="listing-title">Secluded Cabin with Mountain Views</h1>
            <div className="listing-meta-row">
              <span className="listing-meta-rating">
                <StarIcon size={13} fill="#FF385C" />
                4.9
              </span>
              <span aria-hidden="true">·</span>
              <a href="#reviews" className="listing-meta-link">142 reviews</a>
              <span aria-hidden="true">·</span>
              <span className="listing-meta-location">Cascade Ridge, Oregon, United States</span>
            </div>
          </div>

          <div className="listing-title-actions">
            <button type="button" className="listing-action-btn">
              <ShareIcon />
              <span>Share</span>
            </button>
            <button type="button" className="listing-action-btn" onClick={() => setIsSaved((prev) => !prev)}>
              <HeartIcon filled={isSaved} />
              <span>Save</span>
            </button>
          </div>
        </section>

        {/* Main Two-Column Content & Booking Sidebar */}
        <div className="listing-main-grid">
          <div>
            {/* Host Card */}
            <section className="host-card" aria-label="Host details">
              <div className="host-avatar-placeholder" aria-hidden="true" style={{ backgroundImage: 'url(https://i.pravatar.cc/150?img=5)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div>
                <div className="host-title-row">
                  <h2 className="host-name">Hosted by Claire Vance</h2>
                  <span className="superhost-badge">
                    <AwardIcon />
                    Superhost
                  </span>
                </div>
                <p className="host-specs">4 guests · 2 bedrooms · 2 beds · 2 baths · 7 years hosting</p>
                <p className="host-bio">
                  Architect and Pacific Northwest native. I designed this ridge-top cabin to frame the Cascade peaks
                  and share quiet mornings above the clouds.
                </p>
              </div>
            </section>

            {/* About this space */}
            <section className="listing-section">
              <h2 className="listing-section-heading">About this space</h2>
              <p className="listing-about-lead">
                Perched on three private acres of ponderosa pine, this architectural timber cabin offers uninterrupted
                panoramic views of the Cascade Range. Floor-to-ceiling low-iron glass brings the shifting alpine light
                indoors while keeping the living space warm beside a wood-burning stone hearth.
              </p>
              <p className="listing-about-body">
                Spend mornings brewing pour-over coffee on the wraparound cedar deck, hike directly onto ridge trails
                from the property, and unwind under the stars in the private cedar soaking tub. High-speed Starlink wifi
                and a quiet oak desk support remote workdays effortlessly.
              </p>
            </section>

            {/* What this place offers */}
            <section className="listing-section">
              <h2 className="listing-section-heading">What this place offers</h2>
              <div className="amenities-grid">
                {AMENITIES.map(({ label, icon }) => (
                  <div key={label} className="amenity-item">
                    <img src={icon} alt="" width="24" height="24" className="amenity-icon" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Booking Sidebar */}
          <aside className="booking-sidebar" aria-label="Reservation widget">
            <div className="booking-card">
              <div className="booking-header">
                <div className="booking-price">
                  <span className="booking-price-old">$500</span>
                  <span className="booking-price-current">$440</span> night
                </div>
                <div className="booking-rating">
                  <StarIcon size={12} fill="#222222" />
                  <strong>4.99</strong>
                  <span aria-hidden="true">·</span>
                  <span>337 reviews</span>
                </div>
              </div>

              <div className="booking-inputs-box">
                <div className="booking-dates-row">
                  <div className="booking-cell booking-cell--left">
                    <label htmlFor="listing-checkin" className="booking-cell-label">CHECK-IN</label>
                    <input
                      id="listing-checkin"
                      type="text"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="booking-cell-input"
                    />
                  </div>
                  <div className="booking-cell">
                    <label htmlFor="listing-checkout" className="booking-cell-label">CHECKOUT</label>
                    <input
                      id="listing-checkout"
                      type="text"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="booking-cell-input"
                    />
                  </div>
                </div>
                <div className="booking-cell">
                  <label htmlFor="listing-guests" className="booking-cell-label">GUESTS</label>
                  <input
                    id="listing-guests"
                    type="text"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="booking-cell-input"
                  />
                </div>
              </div>

              <button type="button" className="reserve-btn">Reserve</button>

              <p className="booking-note">You won&apos;t be charged yet</p>

              <div className="booking-breakdown">
                <div className="booking-line">
                  <span className="booking-line-label">$500 x 5 nights</span>
                  <span>$2,500</span>
                </div>
                <div className="booking-line">
                  <span className="booking-line-label">Long stay discount</span>
                  <span className="booking-discount">-$300</span>
                </div>
                <div className="booking-line">
                  <span className="booking-line-label">Cleaning fee</span>
                  <span>$200</span>
                </div>
                <div className="booking-line">
                  <span className="booking-line-label">Service fee</span>
                  <span>$0</span>
                </div>
              </div>

              <div className="booking-total">
                <span>Total before taxes</span>
                <span>$2,400</span>
              </div>
            </div>

            <div className="rare-find-card">
              <p className="rare-find-text">
                <strong>This is a rare find.</strong> Claire&apos;s place on Airbnb is usually fully booked.
              </p>
              <GemIcon />
            </div>
          </aside>
        </div>

        {/* Reviews Section */}
        <section className="listing-reviews-section" id="reviews" aria-label="Guest reviews">
          <div className="rating-summary-banner">
            <div className="rating-summary-left">
              <span className="rating-summary-score">4.9</span>
              <p className="rating-summary-desc">
                One of the most loved homes on Airbnb based on 142 verified stays
              </p>
            </div>

            <div className="rating-metrics-grid">
              <div className="rating-metric-row">
                <span>Cleanliness</span>
                <strong>4.9</strong>
              </div>
              <div className="rating-metric-row">
                <span>Accuracy</span>
                <strong>5.0</strong>
              </div>
              <div className="rating-metric-row">
                <span>Check-in</span>
                <strong>5.0</strong>
              </div>
              <div className="rating-metric-row">
                <span>Location</span>
                <strong>4.9</strong>
              </div>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <div className="review-card-header">
                  <div className="review-author">
                    <div className="review-avatar" aria-hidden="true" style={{ backgroundImage: `url(${review.avatar})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div>
                      <h3 className="review-author-name">{review.name}</h3>
                      <p className="review-author-date">{review.date}</p>
                    </div>
                  </div>
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <StarIcon key={idx} size={11} fill="#FF385C" />
                    ))}
                  </div>
                </div>
                <p className="review-body">{review.quote}</p>
              </article>
            ))}
          </div>
        </section>

        {/* More to Explore Section */}
        <section className="section-block" aria-label="More to explore">
          <div className="section-header">
            <h2 className="section-title">More to explore</h2>
            <div className="section-nav-group">
              <button type="button" className={`circle-nav-btn ${!canScrollLeft ? "is-disabled" : ""}`} aria-label="Scroll left" onClick={() => scrollExplore("left")} disabled={!canScrollLeft}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button type="button" className={`circle-nav-btn ${!canScrollRight ? "is-disabled" : ""}`} aria-label="Scroll right" onClick={() => scrollExplore("right")} disabled={!canScrollRight}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="explore-scroll-track" ref={exploreRef} onScroll={updateExploreScrollState}>
            {MORE_TO_EXPLORE.map((story) => {
              const isFav = Boolean(favorites[story.id]);
              return (
              <article key={story.id} className="explore-scroll-card">
                <div className="explore-card-media" style={{ '--bg-image': `url(${story.image})` } as React.CSSProperties}>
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
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-grid">
            <div>
              <h3 className="footer-heading">Support</h3>
              <div className="footer-links">
                <a href="#top" className="footer-link">Help Centre</a>
                <a href="#top" className="footer-link">AirCover</a>
                <a href="#top" className="footer-link">Anti-discrimination</a>
                <a href="#top" className="footer-link">Cancellation options</a>
              </div>
            </div>
            <div>
              <h3 className="footer-heading">Hosting</h3>
              <div className="footer-links">
                <a href="#top" className="footer-link">Airbnb your home</a>
                <a href="#top" className="footer-link">AirCover for Hosts</a>
                <a href="#top" className="footer-link">Hosting resources</a>
                <a href="#top" className="footer-link">Community forum</a>
              </div>
            </div>
            <div>
              <h3 className="footer-heading">Explore</h3>
              <div className="footer-links">
                <a href="#home" onClick={(e) => { e.preventDefault(); handleNavigateHome(); }} className="footer-link">Home</a>
                <a href="#top" className="footer-link">Stays gallery</a>
                <a href="#top" className="footer-link">Experiences</a>
                <a href="#top" className="footer-link">Travel guides</a>
              </div>
            </div>
            <div>
              <h3 className="footer-heading">Airbnb</h3>
              <div className="footer-links">
                <a href="#top" className="footer-link">Newsroom</a>
                <a href="#top" className="footer-link">New features</a>
                <a href="#top" className="footer-link">Careers</a>
                <a href="#top" className="footer-link">Investors</a>
              </div>
            </div>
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
                <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
                  <circle cx="8.75" cy="8.75" r="8" stroke="currentColor" strokeWidth="1.85"/>
                  <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="currentColor" strokeWidth="1.85"/>
                  <line x1="0.75" y1="9" x2="16.75" y2="9" stroke="currentColor" strokeWidth="1.85"/>
                </svg>
                English (HK)
              </span>
              <span>USD $</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Photo Gallery Modal */}
      {isGalleryOpen && (
        <div className="gallery-modal" onClick={closeGallery}>
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="gallery-close-btn" onClick={closeGallery} aria-label="Close gallery">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <button type="button" className="gallery-nav-btn gallery-nav-prev" onClick={prevPhoto} aria-label="Previous photo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="gallery-image-container">
              <img
                src={galleryPhotos[currentPhotoIndex]}
                alt={`Photo ${currentPhotoIndex + 1} of ${galleryPhotos.length}`}
                className="gallery-image"
              />
              <div className="gallery-counter">
                {currentPhotoIndex + 1} / {galleryPhotos.length}
              </div>
            </div>

            <button type="button" className="gallery-nav-btn gallery-nav-next" onClick={nextPhoto} aria-label="Next photo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
