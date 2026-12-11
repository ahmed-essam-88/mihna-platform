'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function EnrollForm({ locale, d, courseSlug, courseTitle }) {
  const [form, setForm] = useState({ name: '', phone: '', note: '', ref: '' });
  const [state, setState] = useState({ busy: false, error: '', id: '', wa: '' });

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: '', id: '', wa: '' });
    try {
      // Only the course goes to the server. Everything typed here stays in the
      // browser and goes to the owner privately on WhatsApp.
      const res = await fetch('/api/enrol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseSlug, courseTitle }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'error');
      const lines = [
        `${d.enroll.number}: ${json.id}`,
        `${d.admin.course}: ${courseTitle} (${courseSlug})`,
        `${d.enroll.name}: ${form.name}`,
        `${d.enroll.phone}: ${form.phone}`,
        form.note ? `${d.enroll.note}: ${form.note}` : '',
        form.ref ? `${d.enroll.ref}: ${form.ref}` : '',
      ].filter(Boolean);
      setState({ busy: false, error: '', id: json.id, wa: `https://wa.me/201203151804?text=${encodeURIComponent(lines.join('\n'))}` });
    } catch (err) {
      setState({ busy: false, error: err.message, id: '', wa: '' });
    }
  }

  if (state.id) {
    return (
      <div className="card" style={{ padding: 22, marginTop: 24 }}>
        <h2 style={{ fontSize: 20 }}>{d.enroll.done}</h2>
        <p style={{ marginTop: 8, color: 'var(--ink-2)' }}>{d.enroll.doneBody}</p>
        <p style={{ marginTop: 12, fontWeight: 600 }}>{d.enroll.number}: <span dir="ltr">{state.id}</span></p>
        <p style={{ marginTop: 16 }}><a className="btn primary" href={state.wa} target="_blank" rel="noopener">{d.enroll.waBtn}</a></p>
        <p style={{ marginTop: 14 }}><Link className="btn ghost" href={`/${locale}/courses/${courseSlug}`}>{d.enroll.back}</Link></p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card" style={{ padding: 22, marginTop: 24 }}>
      <div className="notice" style={{ marginBottom: 16 }}>{d.enroll.privacy}</div>
      <div className="field"><label>{d.enroll.name}</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
      <div className="field"><label>{d.enroll.phone}</label><input required inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
      <div className="field"><label>{d.enroll.ref}</label><input value={form.ref} onChange={(e) => setForm({ ...form, ref: e.target.value })} /></div>
      <div className="field"><label>{d.enroll.note}</label><input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></div>
      <div className="notice" style={{ marginBottom: 14 }}>{d.enroll.pay}</div>
      {state.error ? <p className="err">{state.error}</p> : null}
      <button className="btn primary" type="submit" disabled={state.busy}>{state.busy ? '…' : d.enroll.submit}</button>
    </form>
  );
}
