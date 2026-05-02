import { useState } from 'react';
import Link from 'next/link';
import Calculator from '../components/Calculator';
import BookingModal from '../components/BookingModal';
import { COLORS } from '../lib/data';

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [defaultAudience, setDefaultAudience] = useState('legislator');

  const openBooking = (audience = 'legislator') => {
    setDefaultAudience(audience);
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
      {/* NAV */}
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
          letterSpacing: '-0.01em',
        }}>
          ECC<span style={{ fontStyle: 'italic', fontWeight: 400 }}>·</span>
        </Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/methodology" style={{
            fontSize: '11px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 600,
            opacity: 0.75,
          }}>
            Methodology
          </Link>
          <Link href="/audiences" style={{
            fontSize: '11px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 600,
            opacity: 0.75,
          }}>
            Who It's For
          </Link>
          <button
            onClick={() => openBooking('legislator')}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 700,
              padding: '8px 16px',
              cursor: 'pointer',
              background: COLORS.ink,
              color: COLORS.paper,
              border: 'none',
            }}
          >
            Book a Session
          </button>
        </div>
      </nav>

      <main id="top" style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 28px' }}>
        {/* MASTHEAD */}
        <header style={{
          borderBottom: `3px double ${COLORS.ink}`,
          paddingBottom: '24px',
          marginBottom: '32px',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '14px',
          }}>
            <div style={{
              fontSize: '10px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
            <div style={{
              fontSize: '10px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 600,
              opacity: 0.6,
            }}>
              Real Families · Real Numbers · Every Age
            </div>
          </div>
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(38px, 5.5vw, 72px)',
            fontWeight: 700,
            lineHeight: 0.95,
            margin: 0,
            letterSpacing: '-0.025em',
          }}>
            The Equitable Cost
            <span style={{ fontStyle: 'italic', fontWeight: 400 }}> Calculator</span>
          </h1>
          <p style={{
            fontFamily: 'Georgia, serif',
            fontStyle: 'italic',
            fontSize: '17px',
            marginTop: '14px',
            maxWidth: '780px',
            lineHeight: 1.5,
            opacity: 0.85,
          }}>
            What does it actually cost to live in America today? A data-backed instrument for the people who shape policy, write the news, and run the programs — built on MIT, USDA, KFF, CMS, HHS-ACF, Experian, and BLS data.
          </p>
        </header>

        {/* QUICK FACTS BAR */}
        <section style={{
          background: COLORS.cream,
          border: `1px solid ${COLORS.ink}`,
          padding: '20px 24px',
          marginBottom: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
        }}>
          <div>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, color: COLORS.rust, lineHeight: 1 }}>
              $15,474
            </div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', fontFamily: 'Georgia, serif', opacity: 0.75, marginTop: '4px' }}>
              Per-capita U.S. healthcare spending, 2024 (CMS NHE)
            </div>
          </div>
          <div>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, color: COLORS.wine, lineHeight: 1 }}>
              17.7%
            </div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', fontFamily: 'Georgia, serif', opacity: 0.75, marginTop: '4px' }}>
              Adults with medical debt in South Dakota — highest in the nation (KFF)
            </div>
          </div>
          <div>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, color: COLORS.ochre, lineHeight: 1 }}>
              41 + DC
            </div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', fontFamily: 'Georgia, serif', opacity: 0.75, marginTop: '4px' }}>
              States where infant childcare exceeds public-college tuition (CCAoA)
            </div>
          </div>
          <div>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, color: COLORS.forest, lineHeight: 1 }}>
              $767
            </div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', fontFamily: 'Georgia, serif', opacity: 0.75, marginTop: '4px' }}>
              Average new car payment, Q4 2025 (Experian)
            </div>
          </div>
        </section>

        <Calculator onBookSession={() => openBooking('legislator')} />

        {/* THREE AUDIENCES */}
        <section id="audiences" style={{ marginBottom: '48px', scrollMarginTop: '80px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '14px',
            marginBottom: '20px',
            borderBottom: `2px solid ${COLORS.ink}`,
            paddingBottom: '10px',
          }}>
            <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '14px', fontStyle: 'italic', opacity: 0.6 }}>§ 06</span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600 }}>For Each Audience</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              {
                title: 'For Legislators',
                copy: "Compare your district's living wage to neighbors. Quantify the gap between minimum wage and basic-needs cost. Frame childcare-subsidy and Medicaid-expansion bills in dollar terms voters recognize.",
                audience: 'legislator',
              },
              {
                title: 'For Journalists',
                copy: 'Pull a stat pack in seconds. Median income vs. living wage. Medical-debt penetration by state. Infant care vs. public university tuition. Every figure traces to a public dataset.',
                audience: 'journalist',
              },
              {
                title: 'For Nonprofits',
                copy: 'Build grant proposals on hard numbers. Demonstrate program need with affordability gaps for the populations you serve. Track cohorts against state and national baselines.',
                audience: 'nonprofit',
              },
            ].map((card) => (
              <div key={card.audience} style={{
                border: `1px solid ${COLORS.ink}`,
                padding: '24px',
                background: COLORS.paper,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}>
                <div>
                  <div style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: '24px',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}>
                    {card.title}
                  </div>
                  <p style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '13.5px',
                    lineHeight: 1.65,
                    fontStyle: 'italic',
                    opacity: 0.85,
                    margin: 0,
                  }}>
                    {card.copy}
                  </p>
                </div>
                <button
                  onClick={() => openBooking(card.audience)}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    padding: '10px 18px',
                    cursor: 'pointer',
                    background: 'transparent',
                    color: COLORS.ink,
                    border: `1px solid ${COLORS.ink}`,
                    alignSelf: 'flex-start',
                  }}
                >
                  Book a session →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* METHODOLOGY TEASER */}
        <section id="methodology" style={{ marginBottom: '48px', scrollMarginTop: '80px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '14px',
            marginBottom: '20px',
            borderBottom: `2px solid ${COLORS.ink}`,
            paddingBottom: '10px',
          }}>
            <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '14px', fontStyle: 'italic', opacity: 0.6 }}>§ 07</span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600 }}>The Data Behind the Numbers</span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '12px',
            marginBottom: '20px',
          }}>
            {[
              { source: 'MIT Living Wage Calculator', detail: 'County-level living wage, required annual income, and basic-needs cost by family composition.' },
              { source: 'USDA CNPP Thrifty Food Plan', detail: 'Monthly food cost benchmarks by age group and household size, updated annually.' },
              { source: 'KFF State Health Facts', detail: 'Insurance premiums, deductibles, medical-debt penetration by state, and Medicaid enrollment.' },
              { source: 'CMS National Health Expenditure', detail: 'Per-capita healthcare spending, including the 2024 figure of $15,474.' },
              { source: 'HHS-ACF Child Care Affordability', detail: 'Center-based and family childcare costs by age group and state, used in 50-state comparisons.' },
              { source: 'BLS Consumer Expenditure Survey', detail: 'Household transportation, housing, and miscellaneous spending benchmarks.' },
              { source: 'Experian Automotive Finance', detail: 'New and used vehicle loan data including the Q4 2025 average payment of $767.' },
              { source: 'U.S. Census Bureau ACS', detail: 'Median household income and poverty-rate data by state and county.' },
            ].map((item) => (
              <div key={item.source} style={{
                borderLeft: `2px solid ${COLORS.rust}`,
                paddingLeft: '14px',
                paddingTop: '4px',
                paddingBottom: '4px',
              }}>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  marginBottom: '4px',
                }}>
                  {item.source}
                </div>
                <div style={{
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: '12.5px',
                  lineHeight: 1.55,
                  opacity: 0.8,
                }}>
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
          <Link href="/methodology" style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 700,
            borderBottom: `1px solid ${COLORS.ink}`,
          }}>
            Read full methodology →
          </Link>
        </section>

        {/* FOOTER */}
        <footer style={{
          borderTop: `3px double ${COLORS.ink}`,
          paddingTop: '20px',
          marginTop: '40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          fontSize: '12px',
          fontFamily: 'Georgia, serif',
          lineHeight: 1.65,
        }}>
          <div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '8px',
            }}>
              About
            </div>
            <p style={{ margin: 0, fontStyle: 'italic', opacity: 0.8 }}>
              The Equitable Cost Calculator is built and maintained by AI_Flow OS — an independent civic-tech studio in Riverside County, California.
            </p>
          </div>
          <div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '8px',
            }}>
              Connect
            </div>
            <div><a href="mailto:hello@ai-flow-client.com" style={{ borderBottom: `1px solid ${COLORS.ink}` }}>hello@ai-flow-client.com</a></div>
            <div><a href="https://ai-flow-client.com" style={{ borderBottom: `1px solid ${COLORS.ink}` }}>ai-flow-client.com</a></div>
          </div>
          <div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '8px',
            }}>
              Methodology
            </div>
            <Link href="/methodology" style={{ borderBottom: `1px solid ${COLORS.ink}` }}>
              Read full methodology →
            </Link>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '8px',
            }}>
              "Less pitch. More product."
            </div>
            <div style={{ fontStyle: 'italic', opacity: 0.6 }}>
              © {new Date().getFullYear()} AI_Flow OS / MD Development
            </div>
          </div>
        </footer>
      </main>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} defaultAudience={defaultAudience} />
    </div>
  );
}
