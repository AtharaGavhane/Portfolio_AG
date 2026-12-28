import { withBase } from '../data/portfolio';

export async function checkAssetExists(url) {
  try {
    const head = await fetch(url, { method: 'HEAD' });
    const headCt = head.headers.get('content-type') || '';
    if (head.ok && !headCt.includes('text/html')) {
      return true;
    }
    if (head.status === 405 || head.status === 403 || !head.ok) {
      const getRes = await fetch(url, {
        method: 'GET',
        headers: { Range: 'bytes=0-1023' },
      });
      const getCt = getRes.headers.get('content-type') || '';
      return getRes.ok && !getCt.includes('text/html');
    }
    return false;
  } catch {
    return false;
  }
}

export async function findAssetByStem(stem, extensions = ['.pdf', '.jpg', '.png']) {
  for (const ext of extensions) {
    const url = withBase(`assets/${stem}${ext}`);
    const exists = await checkAssetExists(url);
    if (exists) {
      return {
        url,
        ext,
        isPdf: ext.toLowerCase() === '.pdf',
      };
    }
  }
  return null;
}
