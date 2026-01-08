const PUBLIC_FILE = /\.(.*)$/;

import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import { getRedirects } from './lib/redirects';
 
const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'es', 'fr', 'de'],
 
  // Used when no locale matches
  defaultLocale: 'en',
  //localeDetection: false
});

// Helper function to extract pathname from either a full URL or a path
function getPathnameFromString(urlOrPath) {
  try {
    // Try to parse as a full URL
    const url = new URL(urlOrPath);
    return url.pathname;
  } catch {
    // If it's not a valid URL, treat it as a path
    return urlOrPath;
  }
}

// Helper function to check if string is a full URL
function isFullUrl(urlOrPath) {
  try {
    new URL(urlOrPath);
    return true;
  } catch {
    return false;
  }
}

export default async function middleware(request) {
  const { pathname } = request.nextUrl;
  console.log('pathname', pathname);

  // Fetch dynamic redirects from Contentstack
  const redirects = await getRedirects();
  
  // Check if current path matches any redirect rules
  for (const redirect of redirects) {
    // Extract pathnames from potentially full URLs for matching
    const fromPath = getPathnameFromString(redirect.from);
    
    if (pathname === fromPath || pathname.startsWith(fromPath + '/')) {
      // Follow the redirect chain to find the final destination
      let finalDestination = redirect.to;
      const visited = new Set([fromPath]); // Track visited paths to prevent infinite loops
      
      // Keep following redirects until we find a path that doesn't redirect
      let keepLooking = true;
      while (keepLooking) {
        keepLooking = false;
        const currentPath = getPathnameFromString(finalDestination);
        
        for (const nextRedirect of redirects) {
          const nextFromPath = getPathnameFromString(nextRedirect.from);
          
          if (currentPath === nextFromPath) {
            const nextToPath = getPathnameFromString(nextRedirect.to);
            if (visited.has(nextToPath)) {
              // Circular redirect detected, stop here
              console.warn(`Circular redirect detected: ${Array.from(visited).join(' -> ')} -> ${nextToPath}`);
              break;
            }
            visited.add(nextToPath);
            finalDestination = nextRedirect.to;
            keepLooking = true;
            break;
          }
        }
      }
      
      // Check if final destination is a full URL (external redirect)
      let redirectUrl;
      if (isFullUrl(finalDestination)) {
        // External redirect - use the full URL
        redirectUrl = finalDestination;
      } else {
        // Internal redirect - update pathname only
        const url = request.nextUrl.clone();
        url.pathname = finalDestination;
        redirectUrl = url.toString();
      }
      
      console.log(`Redirecting ${pathname} -> ${finalDestination}` + (finalDestination !== redirect.to ? ` (resolved chain)` : ''));
      return NextResponse.redirect(redirectUrl, 308);
    }
  }

  // Run intl middleware
  return intlMiddleware(request);
}
 
export const config = {
    matcher: [
      '/((?!api|_next|_vercel|.*\\..*).*)',
      '/([\\w-]+)?/users/(.+)'
    ]
  };