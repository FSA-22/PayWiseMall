const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://paywisemall.example';
const parsedSiteUrl = new URL(configuredSiteUrl);

if (!['http:', 'https:'].includes(parsedSiteUrl.protocol)) {
  throw new Error('NEXT_PUBLIC_SITE_URL must use the http or https protocol.');
}

export const siteUrl = parsedSiteUrl;
