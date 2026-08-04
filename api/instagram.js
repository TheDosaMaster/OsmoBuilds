const INSTAGRAM_FIELDS = [
  'id',
  'caption',
  'media_type',
  'media_url',
  'thumbnail_url',
  'permalink',
  'timestamp',
  'children{media_type,media_url,thumbnail_url}',
].join(',');

function getPreviewUrl(media) {
  if (media.media_type === 'VIDEO') {
    return media.thumbnail_url || media.media_url;
  }

  if (media.media_url) return media.media_url;

  const firstChild = media.children?.data?.[0];
  return firstChild?.thumbnail_url || firstChild?.media_url;
}

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  const apiVersion = process.env.INSTAGRAM_API_VERSION || 'v25.0';

  if (!accessToken || !userId) {
    return response.status(503).json({ error: 'Instagram feed is not configured' });
  }

  const endpoint = new URL(`https://graph.instagram.com/${apiVersion}/${userId}/media`);
  endpoint.searchParams.set('fields', INSTAGRAM_FIELDS);
  endpoint.searchParams.set('limit', '6');
  endpoint.searchParams.set('access_token', accessToken);

  try {
    const instagramResponse = await fetch(endpoint, {
      headers: { Accept: 'application/json' },
    });

    if (!instagramResponse.ok) {
      console.error('Instagram API request failed with status', instagramResponse.status);
      return response.status(502).json({ error: 'Instagram feed is temporarily unavailable' });
    }

    const payload = await instagramResponse.json();
    const posts = Array.isArray(payload.data)
      ? payload.data
          .map((media) => ({
            id: media.id,
            caption: media.caption || '',
            mediaType: media.media_type,
            mediaUrl: media.media_url || '',
            previewUrl: getPreviewUrl(media) || '',
            permalink: media.permalink || '',
            timestamp: media.timestamp || '',
          }))
          .filter((post) => post.id && post.previewUrl)
      : [];

    response.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=86400');
    return response.status(200).json({ posts });
  } catch (error) {
    console.error('Instagram API request failed', error instanceof Error ? error.message : 'Unknown error');
    return response.status(502).json({ error: 'Instagram feed is temporarily unavailable' });
  }
}
