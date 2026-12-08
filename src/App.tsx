import { useState, useEffect } from "react";
import HomePage from "../my-website/pages/HomePage";
import ListingDetailPage from "../my-website/pages/ListingDetailPage";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  if (currentPath === "/listing") {
    return <ListingDetailPage onNavigateHome={() => navigateTo("/")} />;
  }

  return <HomePage onNavigateToListing={() => navigateTo("/listing")} />;
}
