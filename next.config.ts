// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'www.marktaleworld.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'marktaleworld.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'images.unsplash.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'scontent.cdninstagram.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'www.instagram.com',
//       }
//     ],
//   },
// };

// export default nextConfig;








// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'www.marktaleworld.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'marktaleworld.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'images.unsplash.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'scontent.cdninstagram.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'www.instagram.com',
//       },
//       {
//         protocol: 'https',
//         hostname: 'lh3.googleusercontent.com',
//         pathname: '/**',
//       },
//     ],
//   },
// };

// export default nextConfig;











import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the parent folder otherwise gets picked as the project root.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  async redirects() {
    const moved: [string, string][] = [
      ["/projects", "/portfolio"],
      ["/projects/:id", "/portfolio/:id"],
      ["/blogs", "/blog"],
      ["/blogs/:slug", "/blog/:slug"],
      ["/about-us", "/about"],
      ["/contact-us", "/contact"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // Private pages stay out of search. They must remain crawlable for engines to see this header.
  async headers() {
    return ["/admin/:path*", "/login", "/signup", "/api/:path*"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.marktaleworld.com",
      },
      {
        protocol: "https",
        hostname: "marktaleworld.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "scontent.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "www.instagram.com",
      },

      // LinkedIn images
      {
        protocol: "https",
        hostname: "media.licdn.com",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    
      // Firebase Storage images
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
    ],
  },
};

export default nextConfig;