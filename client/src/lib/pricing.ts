/**
 * Starter prices shown on the site. Edit the numbers here and nothing else needs to change.
 * These are "from" prices. The site says the final price depends on the machine and parts,
 * and that the customer approves the quote before work starts.
 */
export type StarterPrice = {
  title: string;
  from: string;
  text: string;
};

export const STARTER_PRICES: StarterPrice[] = [
  { title: "Cleanup and tune-up", from: "$60", text: "Slow machine cleaned up, startup trimmed, updates and malware check done." },
  { title: "Windows reinstall with file backup", from: "$80", text: "Your files backed up first, a clean install, and everything moved back." },
  { title: "Wi-Fi and network setup", from: "$50", text: "Router, Wi-Fi and printer set up and tested so everything connects." },
  { title: "RAM or SSD upgrade", from: "$40", text: "Labor to fit the part. Bring the part, or ask us to recommend one." },
];
