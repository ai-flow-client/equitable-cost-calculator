import { useState } from 'react';
import Link from 'next/link';
import BookingModal from '../components/BookingModal';
import { COLORS } from '../lib/data';

export default function Audiences() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [audience, setAudience] = useState('legislator');

  const open = (a) => {
    setAudience(a);
    setBookingOpen(true);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: COLORS.paper,
      color: COLORS.ink,
      backgroundImage: `radial-gradient(${COLORS.ink}08 1px, transparent 1px)`,
      backgroundSize: '24px 24px',
    }}>
      <nav style={{
        borderBottom: `1px solid ${COLORS.ink}`,
        padding: '16px 28px',
        background: COLORS.paper,
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Link href="/" style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: '20px',
          fontWeight: 700,
        }}>
          ECC<span style={{ fontStyle: 'italic', fontWeight: 400 }}>·</span>
        </Link>
        <Link href="/" style={{
          fontSize: '11px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontWeight: 600,
          opacity: 0.75,
        }}>
          ← Back to Calculator
        </Link>
      </nav>

      <main style={{ maxWidth: '1080px', margin: '0 auto', padding: '60px 28px' }}>
        <header style={{ marginBottom: '40px', borderBottom: `3px double ${COLORS.ink}`, paddingBottom: '24px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '12px', opacity: 0.7 }}>
            Who It's For
          </div>
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 700,
            lineHeight: 1.05,
            margin: 0,
            letterSpacing: '-0.02em',
          }}>
            Built for the people who
            <span style={{ fontStyle: 'italic', fontWeight: 400 }}> shape outcomes</span>.
          </h1>
        </header>

        {[
          {
            audience: 'legislator',
            title: 'For Legislators',
            color: COLORS.rust,
            sections: [
              {
                heading: 'What you can do with this tool',
                copy: "Quantify the affordability gap in your district in dollar terms voters recognize. Compare your state's medical debt rate, infant care cost, or family-of-four living wage against neighboring states. Frame minimum-wage, childcare-subsidy, and Medicaid-expansion proposals with hard numbers from authoritative sources.",
              },
              {
                heading: 'Sample use cases',
                copy: 'Committee briefings. Bill fact sheets. Constituent town-hall talking points. Floor speeches. Coalition letters. Op-eds for local papers.',
              },
              {
                heading: 'What we offer at no cost',
                copy: 'A 30-minute walkthrough with policy staff. Custom data cuts for any state, county, or family configuration. Citation-ready figures that pass a hostile fact-check.',
              },
            ],
          },
          {
            audience: 'journalist',
            title: 'For Journalists',
            color: COLORS.wine,
            sections: [
              {
                heading: 'What you can do with this tool',
                copy: 'Pull a stat pack in seconds. Find the angle the press release buried. Localize a national story to your readership. Verify a politician\'s claim in real time. Get the citation chain you need to publish without a fact-check holdup.',
              },
              {
                heading: 'Story angles the data surfaces',
                copy: 'The "coverage paradox" — South Dakota has the nation\'s highest medical debt rate (17.7%) despite low cost of living. The "California flip" — single adults beat the median, but families face a $9,000+ gap, almost entirely driven by childcare. The "tuition inversion" — in 41 states plus DC, infant care costs more than public-college tuition.',
              },
              {
                heading: 'What we offer at no cost',
                copy: 'A 30-minute walkthrough. Direct access to the underlying Notion dataset. Custom stat packs for any specific story. Citation-ready charts. No paywall, no embargo, no exclusivity demands.',
              },
            ],
          },
          {
            audience: 'nonprofit',
            title: 'For Nonprofits',
            color: COLORS.forest,
            sections: [
              {
                heading: 'What you can do with this tool',
                copy: 'Build grant proposals on hard numbers. Demonstrate program need with affordability gaps for the populations you serve. Track your cohort against state and national baselines over time. Quantify the value of your services in dollar terms a funder will recognize.',
              },
              {
                heading: 'Sample use cases',
                copy: 'Foundation grant proposals. Annual reports. Donor pitch decks. Board presentations. Coalition advocacy papers. Public-comment letters for federal rulemaking.',
              },
              {
                heading: 'What we offer at no cost',
                copy: 'A 30-minute training session for your team or grantee network. Custom data cuts for the specific populations you serve. Templates for translating affordability data into grant-proposal language.',
              },
            ],
          },
        ].map((block) => (
          <section key={block.audience} style={{
            marginBottom: '48px',
            border: `1px solid ${COLORS.ink}`,
            background: COLORS.paper,
            padding: '32px',
            borderLeft: `6px solid ${block.color}`,
          }}>
            <h2 style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: '36px',
              fontWeight: 700,
              margin: '0 0 24px 0',
            }}>
              {block.title}
            </h2>
            {block.sections.map((s) => (
              <div key={s.heading} style={{ marginBottom: '20px' }}>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginBottom: '8px',
                  opacity: 0.7,
                }}>
                  {s.heading}
                </div>
                <p style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '15.5px',
                  lineHeight: 1.7,
                  margin: 0,
                  opacity: 0.9,
                }}>
                  {s.copy}
                </p>
              </div>
            ))}
            <button
              onClick={() => open(block.audience)}
              style={{
                marginTop: '12px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                fontWeight: 700,
                padding: '14px 26px',
                cursor: 'pointer',
                background: COLORS.ink,
                color: COLORS.paper,
                border: 'none',
              }}
            >
              Book a Session →
            </button>
          </section>
        ))}
      </main>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} defaultAudience={audience} />
    </div>
  );
}
