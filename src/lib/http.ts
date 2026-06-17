import { NextResponse } from "next/server";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ success: true, data }, init);
}

export function created<T>(data: T) {
  return NextResponse.json({ success: true, data }, { status: 201 });
}

export function fail(message: string, status = 400, issues?: unknown) {
  return NextResponse.json(
    {
      success: false,
      error: {
        message,
        issues
      }
    },
    { status }
  );
}
