import { MedusaRequest, MedusaResponse } from '@medusajs/framework/http';

/** Reports the git SHA this backend runs (GIT_SHA). Outside /store, so no publishable key is needed. */
export async function GET(_req: MedusaRequest, res: MedusaResponse) {
  res.json({ sha: process.env.GIT_SHA || 'unknown' });
}
