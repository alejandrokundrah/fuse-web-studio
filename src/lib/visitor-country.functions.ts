import { createServerFn } from '@tanstack/react-start';
import { getRequest, getRequestHeader, setResponseHeader } from '@tanstack/react-start/server';
import { getExchangeRates } from './exchange-rates';
import { resolveVisitorCountry } from './visitor-country';

export const getVisitorCountry = createServerFn({ method: 'GET' }).handler(async () => {
 setResponseHeader('Cache-Control', 'private, no-store');
 const request = getRequest() as Request & { cf?: { country?: unknown } };
 const countryCode = resolveVisitorCountry(request.cf?.country, getRequestHeader('cf-ipcountry') ?? getRequestHeader('x-vercel-ip-country'));
 return { countryCode, rates: await getExchangeRates() };
});