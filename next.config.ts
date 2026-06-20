import type { NextConfig } from "next";
import os from "os";

// Automatically detect all local network IPs at startup.
// This works regardless of dynamic IP changes — no hardcoding needed.
function getLocalNetworkIPs(): string[] {
  const interfaces = os.networkInterfaces();
  const ips: string[] = [];
  for (const iface of Object.values(interfaces)) {
    if (!iface) continue;
    for (const addr of iface) {
      if (addr.family === "IPv4" && !addr.internal) {
        ips.push(addr.address);
      }
    }
  }
  return ips;
}

const localIPs = getLocalNetworkIPs();

const nextConfig: NextConfig = {
  // @ts-ignore — allowedDevOrigins allows mobile/other devices on the local
  // network to load React JS without being blocked by Next.js CORS checks.
  allowedDevOrigins: localIPs,
};

export default nextConfig;
