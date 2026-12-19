import type { NavLink } from "../types";

/**
 * Site navigation data provider. Simulates an async CMS/API call so the
 * header/footer never hard-code their links.
 */
export async function getNavigation(): Promise<{
  headerLinks: NavLink[];
  footerLinks: NavLink[];
}> {
  return {
    headerLinks: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Service", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#contact" },
    ],
    // Sirf wohi links jo page par asal mein mojood sections par jate hain.
    // Blog/Newsletter sections band hain, is liye un ke dead links hata diye.
    footerLinks: [
      { label: "Home", href: "#home" },
      { label: "About Me", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Services", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
    ],
  };
}
