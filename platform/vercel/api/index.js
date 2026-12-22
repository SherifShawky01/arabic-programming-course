/* POST /api  { pin, action, ... }  ->  the action's result as JSON, or { error } with status 400. */
import { api, Oops } from '../lib/actions.js';

export async function POST(request) {
  try {
    return Response.json(await api(await request.json()));
  } catch (e) {
    if (e instanceof Oops) return Response.json({ error: e.message }, { status: 400 });
    console.error(e);
    return Response.json({ error: 'حدث خطأ في الخادم. حاول مرة أخرى.' }, { status: 500 });
  }
}
