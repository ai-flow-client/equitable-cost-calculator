import { useState, useEffect } from 'react';
import { COLORS } from '../lib/data';

export default function BookingModal({ open, onClose, defaultAudience = 'legislator' }) {
  const [step, setStep] = useState('form');
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [audienceType, setAudienceType] = useState(defaultAudience);
  const [requestedTime, setRequestedTime] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
    setStep('form');
    setError(null);
    setConfirmation(null);
    setAudienceType(defaultAudience);

    fetch('/api/schedule')
      .then((r) => r.json())
      .then((d) => {
        if (d.slots) {
          setSlots(d.slots);
          if (d.slots.length > 0) setRequestedTime(d.slots[0].iso);
        }
      })
      .catch(() => setSlots([]));
  }, [open, defaultAudience]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, organization, audienceType, requestedTime, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');
      setConfirmation(data);
      setStep('confirmed');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    fontFamily: 'Inter, sans-serif', fontSize: '14px', padding: '10px 12px',
    border: `1px solid ${COLORS.ink}`, background: COLORS.paper, color: COLORS.ink,
    width: '100%', outline: 'none', marginBottom: '14px',
  };
  const labelStyle = {
    fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase',
    fontFamily: 'Inter, sans-serif', fontWeight: 600, marginBottom: '6px',
    display: 'block', opacity: 0.7,
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.7)', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: COLORS.paper, border: `2px solid ${COLORS.ink}`, maxWidth: '560px',
          width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '32px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.7, marginBottom: '6px' }}>
              {step === 'confirmed' ? 'Confirmed' : 'Schedule a Walkthrough'}
            </div>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '28px', fontWeight: 700, lineHeight: 1.1 }}>
              {step === 'confirmed' ? 'You’re booked.' : 'Book a 30-min session'}
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', color: COLORS.ink, lineHeight: 1 }}>×</button>
        </div>

        {step === 'form' && (
          <form onSubmit={submit}>
            <label style={labelStyle}>I am a…</label>
            <select style={inputStyle} value={audienceType} onChange={(e) => setAudienceType(e.target.value)}>
              <option value="legislator">Legislator / Policy Staff</option>
              <option value="journalist">Journalist</option>
              <option value="nonprofit">Nonprofit Leader</option>
              <option value="researcher">Researcher / Academic</option>
              <option value="other">Other</option>
            </select>

            <label style={labelStyle}>Name</label>
            <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} required />

            <label style={labelStyle}>Email</label>
            <input type="email" style={inputStyle} value={email} onChange={(e) => setEmail(e.target.value)} required />

            <label style={labelStyle}>Organization</label>
            <input style={inputStyle} value={organization} onChange={(e) => setOrganization(e.target.value)} />

            <label style={labelStyle}>Pick a time (Pacific Time)</label>
            <select style={inputStyle} value={requestedTime} onChange={(e) => setRequestedTime(e.target.value)} required>
              {slots.length === 0 && <option value="">Loading available times…</option>}
              {slots.map((s) => <option key={s.iso} value={s.iso}>{s.label}</option>)}
            </select>

            <label style={labelStyle}>What would you like to focus on?</label>
            <textarea
              rows={3}
              style={{ ...inputStyle, fontFamily: 'Inter, sans-serif', resize: 'vertical' }}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. constituent affordability data for a specific district, story angle, grant proposal language"
            />

            {error && (
              <div style={{ background: COLORS.cream, border: `1px solid ${COLORS.wine}`, padding: '12px', marginBottom: '14px', fontSize: '13px', color: COLORS.wine }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !requestedTime}
              style={{
                fontFamily: 'Inter, sans-serif', fontSize: '12px', letterSpacing: '0.18em',
                textTransform: 'uppercase', fontWeight: 700, padding: '14px 22px',
                cursor: loading ? 'wait' : 'pointer', background: COLORS.ink, color: COLORS.paper,
                border: 'none', width: '100%', opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? 'Booking…' : 'Confirm Booking'}
            </button>
          </form>
        )}

        {step === 'confirmed' && confirmation && (
          <div>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: '15px', lineHeight: 1.6, marginBottom: '16px' }}>
              Your session is on the calendar. A calendar invite is on its way to <strong>{email}</strong>.
            </p>
            {confirmation.meetUrl && (
              <div style={{ background: COLORS.cream, border: `1px solid ${COLORS.ink}`, padding: '16px', marginBottom: '16px' }}>
                <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.7, marginBottom: '8px' }}>Google Meet</div>
                <a href={confirmation.meetUrl} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.rust, fontFamily: 'Inter, sans-serif', fontSize: '14px', wordBreak: 'break-all' }}>
                  {confirmation.meetUrl}
                </a>
              </div>
            )}
            {confirmation.eventUrl && (
              <a
                href={confirmation.eventUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block', fontFamily: 'Inter, sans-serif', fontSize: '12px',
                  letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700,
                  padding: '12px 20px', background: COLORS.ink, color: COLORS.paper,
                  textDecoration: 'none',
                }}
              >
                View Calendar Event →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
