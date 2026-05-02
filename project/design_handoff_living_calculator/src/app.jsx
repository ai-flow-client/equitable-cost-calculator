// App shell — masthead, quick facts, calculator, audiences, footer.
const { useState: useStateA, useEffect: useEffectA } = React;

function App() {
  const C = window.COLORS;
  const [bookingOpen, setBookingOpen] = useStateA(false);
  const [audience, setAudience] = useStateA('legislator');
  const [tweaks, setTweaks] = window.useTweaks(window.TWEAK_DEFAULTS);

  const openBooking = (a = 'legislator') => { setAudience(a); setBookingOpen(true); };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  // Apply tweakable accents
  useEffectA(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent-rust', tweaks.accentRust);
    root.style.setProperty('--accent-wine', tweaks.accentWine);
  }, [tweaks.accentRust, tweaks.accentWine]);

  const palette = {
    ...C,
    rust: tweaks.accentRust || C.rust,
    wine: tweaks.accentWine || C.wine,
  };
  // monkey-patch for child components reading window.COLORS
  window.COLORS = palette;

  const bgImage = tweaks.dotGrid
    ? `radial-gradient(${C.ink}08 1px, transparent 1px)`
    : 'none';

  return (
    <div style={{
      minHeight: '100vh',
      background: C.paper,
      color: C.ink,
      backgroundImage: bgImage,
      backgroundSize: '24px 24px',
    }}>
      {/* NAV */}
      <nav style={{
        borderBottom: `1px solid ${C.ink}`,
        padding: '16px 28px',
        background: C.paper,
        position: 'sticky', top: 0, zIndex: 50,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <a href="#top" style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '20px', fontWeight: 700, letterSpacing: '-0.01em' }}>
          ECC<span style={{ fontStyle: 'italic', fontWeight: 400 }}>·</span>
        </a>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <a href="#methodology" style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.75 }}>Methodology</a>
          <a href="#audiences" style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.75 }}>Who It's For</a>
          <button onClick={() => openBooking('legislator')} style={{
            fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.18em',
            textTransform: 'uppercase', fontWeight: 700, padding: '8px 16px',
            cursor: 'pointer', background: C.ink, color: C.paper, border: 'none',
          }}>
            Book a Session
          </button>
        </div>
      </nav>

      <main id="top" style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 28px' }}>
        {/* MASTHEAD */}
        <header style={{ borderBottom: `3px double ${C.ink}`, paddingBottom: '24px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600 }}>{today}</div>
            <div style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.6 }}>Real Families · Real Numbers · Every Age</div>
          </div>
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(38px, 5.5vw, 72px)', fontWeight: 700,
            lineHeight: 0.95, margin: 0, letterSpacing: '-0.025em',
          }}>
            {tweaks.headlineMode === 'punchy'
              ? <>What it actually <span style={{ fontStyle: 'italic', fontWeight: 400 }}>costs</span> to live.</>
              : <>The Equitable Cost<span style={{ fontStyle: 'italic', fontWeight: 400 }}> Calculator</span></>
            }
          </h1>
          <p style={{
            fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '17px',
            marginTop: '14px', maxWidth: '780px', lineHeight: 1.5, opacity: 0.85,
          }}>
            What does it actually cost to live in America today? A data-backed instrument for the people who shape policy, write the news, and run the programs — built on MIT, USDA, KFF, CMS, HHS-ACF, Experian, and BLS data.
          </p>
        </header>

        {/* QUICK FACTS BAR */}
        <section style={{
          background: C.cream, border: `1px solid ${C.ink}`, padding: '20px 24px',
          marginBottom: '32px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px',
        }}>
          {[
            { v: '$15,474', c: palette.rust, t: 'Per-capita U.S. healthcare spending, 2024 (CMS NHE)' },
            { v: '17.7%',   c: palette.wine, t: 'Adults with medical debt in South Dakota — highest in the nation (KFF)' },
            { v: '41 + DC', c: C.ochre,      t: 'States where infant childcare exceeds public-college tuition (CCAoA)' },
            { v: '$767',    c: C.forest,     t: 'Average new car payment, Q4 2025 (Experian)' },
          ].map((f, i) => (
            <div key={i}>
              <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, color: f.c, lineHeight: 1 }}>{f.v}</div>
              <div style={{ fontSize: '11px', fontStyle: 'italic', fontFamily: 'Georgia, serif', opacity: 0.75, marginTop: '4px' }}>{f.t}</div>
            </div>
          ))}
        </section>

        <window.Calculator onBookSession={() => openBooking('legislator')} vizMode={tweaks.vizMode} />

        {/* AUDIENCES */}
        <section id="audiences" style={{ marginBottom: '48px', scrollMarginTop: '80px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '20px', borderBottom: `2px solid ${C.ink}`, paddingBottom: '10px' }}>
            <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '14px', fontStyle: 'italic', opacity: 0.6 }}>§ 06</span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600 }}>For Each Audience</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              { title: 'For Legislators', copy: "Compare your district's living wage to neighbors. Quantify the gap between minimum wage and basic-needs cost. Frame childcare-subsidy and Medicaid-expansion bills in dollar terms voters recognize.", audience: 'legislator' },
              { title: 'For Journalists', copy: 'Pull a stat pack in seconds. Median income vs. living wage. Medical-debt penetration by state. Infant care vs. public university tuition. Every figure traces to a public dataset.', audience: 'journalist' },
              { title: 'For Nonprofits', copy: 'Build grant proposals on hard numbers. Demonstrate program need with affordability gaps for the populations you serve. Track cohorts against state and national baselines.', audience: 'nonprofit' },
            ].map((card) => (
              <div key={card.audience} style={{
                border: `1px solid ${C.ink}`, padding: '24px', background: C.paper,
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px',
              }}>
                <div>
                  <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>{card.title}</div>
                  <p style={{ fontFamily: 'Georgia, serif', fontSize: '13.5px', lineHeight: 1.65, fontStyle: 'italic', opacity: 0.85, margin: 0 }}>{card.copy}</p>
                </div>
                <button onClick={() => openBooking(card.audience)} style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.18em',
                  textTransform: 'uppercase', fontWeight: 700, padding: '10px 18px',
                  cursor: 'pointer', background: 'transparent', color: C.ink,
                  border: `1px solid ${C.ink}`, alignSelf: 'flex-start',
                }}>
                  Book a session →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* METHODOLOGY TEASER */}
        <section id="methodology" style={{ marginBottom: '48px', scrollMarginTop: '80px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '20px', borderBottom: `2px solid ${C.ink}`, paddingBottom: '10px' }}>
            <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '14px', fontStyle: 'italic', opacity: 0.6 }}>§ 07</span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600 }}>Methodology — At a Glance</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', fontFamily: 'Georgia, serif' }}>
            {[
              ['MIT Living Wage', 'State + county cost-of-living indices. Feb 2026, Dec 2025 dollars.'],
              ['USDA Children', 'Per-child age-stratified costs. Teens ~$1,560/mo, infants ~$595/mo.'],
              ['HHS-ACF Childcare', 'State market rates by age. Federal "affordable" threshold: 7% of income.'],
              ['Peterson-KFF', 'Premiums, deductibles, medical debt by state.'],
              ['Experian Q4 2025', 'Avg new car $767/mo, used $537/mo.'],
              ['ValuePenguin 2026', 'Auto insurance $118/mo (NH) → $358/mo (NV).'],
              ['CMS NHE 2024', 'Per-capita health spending $15,474, +7.2% YoY.'],
              ['BLS CES', 'Utilities, fuel, maintenance baselines.'],
            ].map(([h, t]) => (
              <div key={h} style={{ borderLeft: `2px solid ${palette.rust}`, paddingLeft: '14px' }}>
                <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '17px', fontWeight: 700, marginBottom: '4px' }}>{h}</div>
                <div style={{ fontSize: '13px', fontStyle: 'italic', opacity: 0.8, lineHeight: 1.5 }}>{t}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{
          borderTop: `3px double ${C.ink}`, paddingTop: '20px', marginTop: '40px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px',
          fontSize: '12px', fontFamily: 'Georgia, serif', lineHeight: 1.65,
        }}>
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>About</div>
            <p style={{ margin: 0, fontStyle: 'italic', opacity: 0.8 }}>Built and maintained by AI_Flow OS — an independent civic-tech studio in Riverside County, California.</p>
          </div>
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>Connect</div>
            <div><a href="mailto:hello@ai-flow-client.com" style={{ borderBottom: `1px solid ${C.ink}` }}>hello@ai-flow-client.com</a></div>
            <div><a href="https://ai-flow-client.com" style={{ borderBottom: `1px solid ${C.ink}` }}>ai-flow-client.com</a></div>
          </div>
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>License</div>
            <p style={{ margin: 0, fontStyle: 'italic', opacity: 0.8 }}>MIT — use it, fork it, embed it, white-label it. Attribution welcomed.</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>"Less pitch. More product."</div>
            <div style={{ fontStyle: 'italic', opacity: 0.6 }}>© {new Date().getFullYear()} AI_Flow OS / MD Development</div>
          </div>
        </footer>
      </main>

      <window.BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} defaultAudience={audience} />
      <window.TweaksUI tweaks={tweaks} setTweak={setTweaks} />
    </div>
  );
}

window.App = App;
