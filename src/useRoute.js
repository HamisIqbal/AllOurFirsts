// ============================================================================
//  TINY HASH ROUTER  —  no extra libraries, works on any static web host
// ============================================================================
//
//  Pages are addressed with a "#/..." link in the address bar:
//
//      #/          →  Home
//      #/shop      →  Shop Collection
//      #/story     →  Our Story
//      #/contact   →  Contact
//
//  Using the # means there is nothing to configure on your web host — every
//  page is served from the same single index.html, exactly like before.
// ============================================================================

import { useState, useEffect } from "react";

/** Returns the current route, e.g. "/", "/shop", "/story", "/contact". */
export function getRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  return hash || "/";
}

/** React hook: re-renders whenever the route changes and scrolls to the top. */
export function useRoute() {
  const [route, setRoute] = useState(getRoute());

  useEffect(() => {
    const onChange = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
