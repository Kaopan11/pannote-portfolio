// Read the public site address, or use the temporary Vercel domain.
export function siteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (!fromEnv) {
    return "https://pannote-portfolio.vercel.app";
  }
  return fromEnv;
}
