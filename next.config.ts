import type { NextConfig } from "next";

/** Old lunnXiv record IDs → where that thing lives now. */
const RECORDS: [string, string][] = [
  ["2512.00001", "/projects/the-network"],
  ["2604.00002", "/projects/nuverum-crm"],
  ["2605.00003", "/projects/correct-the-note"],
  ["2608.00004", "/projects/meditate-with-me"],
  ["2609.00005", "/projects/compute-futures"],
  ["2610.00001", "/"],
  ["2601.00006", "/resume#lxivny"],
  ["26xx.00007", "/resume#ai-command-center"],
  ["26xx.00008", "/resume#tennis-prediction-engine"],
  ["2308.00009", "/resume#mindfulness-and-meditation-club"],
  ["2308.00010", "/resume#art-with-kindergarten-kids"],
];

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  async redirects() {
    return [
      ...RECORDS.map(([id, destination]) => ({ source: `/abs/${id}`, destination, permanent: true })),
      ...RECORDS.map(([id, destination]) => ({ source: `/abs/${id}v:n(\\d+)`, destination, permanent: true })),
      { source: "/abs/:id*", destination: "/", permanent: true },
      { source: "/now", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      ...["/list", "/diff", "/errata", "/feed.xml", "/v/:n*", "/thoughts/:slug*", "/notes/:slug*"].map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
