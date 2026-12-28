import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const destination = process.env.CONTACT_EMAIL;
  if (!destination) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { name, email, message } = (body ?? {}) as {
    name?: unknown;
    email?: unknown;
    message?: unknown;
  };
  if (
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !/^[^\s@]+@[^\s@]+$/.test(email) ||
    typeof message !== 'string' || !message.trim()
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${destination}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        _subject: '【暇つぶしブラウザゲーム】お問い合わせ',
        _template: 'table',
      }),
    });
    if (!upstream.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
