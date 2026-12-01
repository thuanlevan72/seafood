import { NextRequest, NextResponse } from 'next/server';
import { resolvePermanentRedirect } from '@/src/lib/store-logic';

export function proxy(request: NextRequest) {
  if (request.method === 'GET' || request.method === 'HEAD') {
    const target = resolvePermanentRedirect(request.nextUrl.pathname + request.nextUrl.search);
    if (target) return NextResponse.redirect(new URL(target, request.url), 301);
  }
  return NextResponse.next();
}

export const config = { matcher: ['/((?!api/|assets/|_next/|.*\\..*).*)'] };
