import type { NextRequest } from 'next/server';
import { getSessionFromRequest } from './session';
import { isAdminEmailAsync } from './admins-store';

export async function isAdmin(request: NextRequest): Promise<boolean> {
  return isAdminEmailAsync(getSessionFromRequest(request)?.email);
}
