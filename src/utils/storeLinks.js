const PLAY_HOST = "play.google.com";

/**
 * Tags a Google Play listing URL with install-referrer UTM parameters so
 * Play Console can attribute installs to a campaign. Other URLs pass through.
 */
export const withPlayReferrer = (href, { source, medium, campaign } = {}) => {
  if (!href || !source) return href;

  let url;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== PLAY_HOST) return href;

  const referrer = new URLSearchParams({ utm_source: source });
  if (medium) referrer.set("utm_medium", medium);
  if (campaign) referrer.set("utm_campaign", campaign);

  // Share-sheet tracking from the Play web UI is replaced by our own tags.
  url.searchParams.delete("pcampaignid");
  url.searchParams.set("referrer", referrer.toString());
  return url.toString();
};
