// Booking modal — simulates the /api/schedule flow with realistic timing.
const { useState: useStateB, useEffect: useEffectB } = React;

window.BookingModal = function BookingModal({ open, onClose, defaultAudience }) {
  const C = window.COLORS;
  const [step, setStep] = useStateB('form');
  const [slots, setSlots] = useStateB([]);
  const [loading, setLoading] = useStateB(false);
  const [name, setName] = useStateB('');
  const [email, setEmail] = useStateB('');
  const [organization, setOrganization] = useStateB('');
  const [audienceType, setAudienceType] = useStateB(defaultAudience || 'legislator');
  const [requestedTime, setRequestedTime] = useStateB('');
  const [notes, setNotes] = useStateB('');
  const [confirmation, setConfirmation] = useStateB(null);

  useEffectB(() => {
    if (!open) return;
    setStep('form'); setConfirmation(null);
    setAudienceType(defaultAudience || 'legislator');
    // Mock available slots — next 5 weekdays at 10/11/2/3 PT
    const out = [];
    const now = new Date();
    let d = new Date(now);
    d.setDate(d.getDate() + 1);
    while (out.length < 12) {
      const dow = d.getDay();
      if (dow !== 0 && dow !== 6) {
        for (const h of [10, 11, 14, 15]) {
          if (out.length >= 12) break;
          const slot = new Date(d); slot.setHours(h, 0, 0, 0);
          out.push({
            iso: slot.toISOString(),
            label: slot.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }),
          });
        }
      }
      d.setDate(d.getDate() + 1);
    }
    setSlots(out);
    if (out.length) setRequestedTime(out[0].iso);
  }, [open, defaultAudience]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setConfirmation({
        meetUrl: 'https://meet.google.com/' + Math.random().toString(36).slice(2, 6) + '-' + Math.random().toString(36).slice(2, 6) + '-' + Math.random().toString(36).slice(2, 5),
        eventUrl: '#calendar-event',
      });
      setStep('confirmed');
      setLoading(false);
    }, 900);
  };

  const inputStyle = { fontFamily: 'Inter, sans-serif', fontSize: '14px', padding: '10px 12px', border: `1px solid ${C.ink}`, background: C.paper, color: C.ink, width: '100%', outline: 'none', marginBottom: '14px' };
  const labelStyle = { fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 600, marginBottom: '6px', display: 'block', opacity: 0.7 };

  return (
    <div onClick={onClose} className="fade-in" style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,18,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: C.paper, border: `2px solid ${C.ink}`, maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.7, marginBottom: '6px' }}>
              {step === 'confirmed' ? 'Confirmed' : 'Schedule a Walkthrough'}
            </div>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '28px', fontWeight: 700, lineHeight: 1.1 }}>
              {step === 'confirmed' ? 'You\u2019re booked.' : 'Book a 30-min session'}
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', color: C.ink, lineHeight: 1 }}>×</button>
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
              {slots.map((s) => <option key={s.iso} value={s.iso}>{s.label}</option>)}
            </select>
            <label style={labelStyle}>What would you like to focus on?</label>
            <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. constituent affordability data for a specific district, story angle, grant proposal language" />
            <button type="submit" disabled={loading || !requestedTime} style={{
              fontFamily: 'Inter, sans-serif', fontSize: '12px', letterSpacing: '0.18em',
              textTransform: 'uppercase', fontWeight: 700, padding: '14px 22px',
              cursor: loading ? 'wait' : 'pointer', background: C.ink, color: C.paper,
              border: 'none', width: '100%', opacity: loading ? 0.6 : 1,
            }}>
              {loading ? 'Booking…' : 'Confirm Booking'}
            </button>
          </form>
        )}
        {step === 'confirmed' && confirmation && (
          <div className="fade-in">
            <p style={{ fontFamily: 'Georgia, serif', fontSize: '15px', lineHeight: 1.6, marginBottom: '16px' }}>
              Your session is on the calendar. A calendar invite is on its way to <strong>{email || 'your inbox'}</strong>.
            </p>
            <div style={{ background: C.cream, border: `1px solid ${C.ink}`, padding: '16px', marginBottom: '16px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.7, marginBottom: '8px' }}>Google Meet</div>
              <a href={confirmation.meetUrl} target="_blank" rel="noopener noreferrer" style={{ color: C.rust, fontFamily: 'Inter, sans-serif', fontSize: '14px', wordBreak: 'break-all', borderBottom: `1px solid ${C.rust}` }}>
                {confirmation.meetUrl}
              </a>
            </div>
            <button onClick={onClose} style={{
              fontFamily: 'Inter, sans-serif', fontSize: '12px', letterSpacing: '0.18em',
              textTransform: 'uppercase', fontWeight: 700, padding: '12px 20px',
              background: C.ink, color: C.paper, border: 'none', cursor: 'pointer',
            }}>
              Done →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
