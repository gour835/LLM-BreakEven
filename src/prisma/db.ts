import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);
function getDatabaseUrl() {
  const raw = process.env['POSTGRES_PRISMA_URL'];
  if (!raw) throw new Error('Missing POSTGRES_PRISMA_URL');
  const url = new URL(raw);
  url.searchParams.delete('sslmode');
  return url.toString();
}
export const db = postgres({
  contract,
  url: getDatabaseUrl(),
});
