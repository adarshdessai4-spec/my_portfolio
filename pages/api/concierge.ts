import type { NextApiRequest, NextApiResponse } from 'next';
import { handleConciergeQuery, type ConciergeResult } from '../../lib/concierge';

type ConciergeRequestBody = {
  messages?: { role: string; content: string }[];
};

type ConciergeResponse = ConciergeResult & { ok: true };

type ErrorResponse = {
  ok: false;
  error: string;
};

export default function conciergeHandler(
  req: NextApiRequest,
  res: NextApiResponse<ConciergeResponse | ErrorResponse>,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = req.body as ConciergeRequestBody | undefined;
  const messages = body?.messages ?? [];

  if (!Array.isArray(messages) || messages.some((msg) => typeof msg?.content !== 'string')) {
    return res.status(400).json({ ok: false, error: 'Invalid payload' });
  }

  const result = handleConciergeQuery(messages.slice(-8));

  return res.status(200).json({ ok: true, ...result });
}
