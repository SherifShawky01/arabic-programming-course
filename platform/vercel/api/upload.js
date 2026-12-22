/* POST /api/upload: gives the browser a one-time permission to send one file straight to the file store.
   The browser sends the entry code with the request; a wrong code gets nothing. */
import { handleUpload } from '@vercel/blob/client';
import { roleOf } from '../lib/actions.js';

const MB = 1024 * 1024;

export async function POST(request) {
  try {
    return Response.json(await handleUpload({
      request,
      body: await request.json(),
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const role = await roleOf(JSON.parse(clientPayload || '{}').pin);
        const folder = pathname.split('/')[0];
        if (folder !== 'submissions' && !(folder === 'materials' && role === 'admin')) throw new Error('الملف غير صالح');
        return { addRandomSuffix: true, maximumSizeInBytes: (role === 'admin' ? 500 : 50) * MB };
      }
    }));
  } catch (e) {
    return Response.json({ error: e.message }, { status: 400 });
  }
}
