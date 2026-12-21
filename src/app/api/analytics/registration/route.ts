import { z } from 'zod';
import { requireUser } from '@/server/auth';
import { apiError, assertSameOrigin, json, readJson } from '@/server/http';
import {
  claimRegistrationReceipt,
  clearRegistrationReceipt,
  offerRegistrationConsent,
  readRegistrationReceipt,
  type RegistrationClaim,
  type RegistrationOffer,
} from '@/server/registration-analytics';

export const runtime = 'nodejs';

const requestSchema = z.union([
  z.strictObject({ action: z.literal('offer') }),
  z.strictObject({ consent: z.unknown(), choice: z.literal('accept').optional() }),
]);

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
  } catch (error) {
    const response = apiError(error, request);
    response.headers.set('Referrer-Policy', 'no-referrer');
    return response;
  }
  let result: RegistrationClaim | RegistrationOffer = { track: false, next: '/app' };
  // An offer neither consumes the receipt nor refreshes its cookie, even on a failed lookup.
  const body = requestSchema.safeParse(await readJson(request, 1024).catch(() => null)).data;
  const offer = body && 'action' in body;
  try {
    const receipt = await readRegistrationReceipt();
    if (receipt) {
      const { user } = await requireUser();
      if (offer) {
        result = await offerRegistrationConsent(user.id, receipt);
      } else if (body?.choice === 'accept') {
        result = await claimRegistrationReceipt(user.id, receipt, body.consent, 'accept');
      } else {
        // Malformed requests settle as refusals, never as implicit grants.
        result = await claimRegistrationReceipt(user.id, receipt, body?.consent ?? null);
      }
    }
  } catch {
    /* Auth/database/analytics failure must not prevent access to an activated account. */
  }
  try {
    if (!offer) await clearRegistrationReceipt();
  } catch {
    /* Cookie failure cannot turn this optional measurement into a registration failure. */
  }
  const response = json(result);
  response.headers.set('Referrer-Policy', 'no-referrer');
  return response;
}
