import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/store';

export const dynamic = 'force-dynamic';

// Privacy: the browser sends only the course. Name, phone, note and the
// transfer reference stay in the browser and go to the owner on WhatsApp.
export async function POST(req) {
  try {
    const body = await req.json();
    const courseSlug = String(body.courseSlug || '').slice(0, 80);
    if (!courseSlug) {
      return NextResponse.json({ error: 'course required' }, { status: 400 });
    }
    const list = await readJSON('enrolments.json');
    const id = `MH-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
    const enrolment = {
      id,
      createdAt: new Date().toISOString(),
      courseSlug,
      courseTitle: String(body.courseTitle || '').slice(0, 160),
      status: 'pending',
    };
    list.unshift(enrolment);
    await writeJSON('enrolments.json', list, `enrolment ${id}`);
    return NextResponse.json({ id, ok: true });
  } catch (err) {
    console.error('[enrol]', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(req) {
  const id = new URL(req.url).searchParams.get('id');
  const list = await readJSON('enrolments.json');
  const found = id ? list.find((e) => e.id === id) : null;
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(found);
}
