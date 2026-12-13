import type { NextConfig } from "next";

// Deep linking.
// - iOS (Universal Links): src/app/.well-known/apple-app-site-association/route.ts,
//   con APPLE_TEAM_ID e IOS_BUNDLE_ID. Fija su propio Content-Type.
// - Android (App Links): public/.well-known/assetlinks.json con placeholders.
//   TODO: no rellenar package_name / sha256 hasta tener los valores definitivos.
const jsonHeaders = [{ key: "Content-Type", value: "application/json" }];

const nextConfig: NextConfig = {
  headers() {
    return [{ source: "/.well-known/assetlinks.json", headers: jsonHeaders }];
  },
};

export default nextConfig;
