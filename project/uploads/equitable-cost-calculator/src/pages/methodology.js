import Link from 'next/link';
import { COLORS } from '../lib/data';

export default function Methodology() {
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

      <main style={{ maxWidth: '780px', margin: '0 auto', padding: '60px 28px' }}>
        <header style={{ marginBottom: '40px', borderBottom: `3px double ${COLORS.ink}`, paddingBottom: '24px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '12px', opacity: 0.7 }}>
            Methodology & Sources
          </div>
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 700,
            lineHeight: 1.05,
            margin: 0,
            letterSpacing: '-0.02em',
          }}>
            How we build the
            <span style={{ fontStyle: 'italic', fontWeight: 400 }}> numbers</span>.
          </h1>
        </header>

        <div style={{ fontFamily: 'Georgia, serif', fontSize: '17px', lineHeight: 1.75 }}>
          <p>
            Every figure on this site comes from a public, sourced dataset. We do not invent estimates. We do not adjust upward or downward based on what we wish were true. When sources disagree, we say so. When data is older than we'd like, we say that too.
          </p>

          <h2 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, marginTop: '40px', marginBottom: '12px' }}>
            The eight pillars
          </h2>

          {[
            {
              name: 'MIT Living Wage Institute',
              detail: 'State and county-level cost-of-living estimates for different family compositions. Updated February 2026, expressed in December 2025 dollars. We use this as our baseline reference for housing, food, and transportation cost indices.',
            },
            {
              name: 'USDA Expenditures on Children by Families',
              detail: 'Age-stratified per-child cost data — food, clothing, healthcare, transportation, school/activities, and miscellaneous. Teen years (15–17) are the most expensive at roughly $13,900 per year per child before housing. Infant years (0–2) average about $7,140.',
            },
            {
              name: 'USDA Thrifty / Low-Cost Food Plans',
              detail: 'Adult food cost baseline of $425/month, January 2025 update. Household-size adjustments per USDA methodology (1-person households add 20% per capita; 4-person are baseline; 7+ subtract 10%).',
            },
            {
              name: 'Experian Q4 2025 Auto Finance Report',
              detail: 'Average new car payment of $767/month, used $537/month. Loan terms span 60–84 months. We use $700 (new) and $510 (used) as conservative baselines.',
            },
            {
              name: 'ValuePenguin 2026 Auto Insurance Report',
              detail: 'State-by-state full-coverage rates. Range: $118/month (New Hampshire) to $358/month (Nevada). Maryland, Connecticut, Florida, and Louisiana all exceed $300/month.',
            },
            {
              name: 'Peterson-KFF Health System Tracker',
              detail: 'State-level adults with medical debt, healthcare premium and deductible benchmarks. Per-capita health spending was $15,474 in 2024, up 7.2% year-over-year.',
            },
            {
              name: 'HHS-ACF Childcare Market Rate Survey',
              detail: 'Childcare prices by age, state, and care setting. The federal "affordable" threshold is 7% of household income. The District of Columbia has the most expensive infant care in the nation at roughly $2,400/month.',
            },
            {
              name: 'BLS Consumer Expenditure Survey',
              detail: 'Utilities (electric, gas, water, internet, mobile), fuel, household maintenance baselines. State-indexed.',
            },
          ].map((src) => (
            <div key={src.name} style={{ marginBottom: '24px', paddingLeft: '16px', borderLeft: `2px solid ${COLORS.rust}` }}>
              <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>
                {src.name}
              </div>
              <div style={{ fontSize: '15px', opacity: 0.85, fontStyle: 'italic' }}>
                {src.detail}
              </div>
            </div>
          ))}

          <h2 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, marginTop: '40px', marginBottom: '12px' }}>
            How we calculate
          </h2>

          <p>
            <strong>Housing</strong> uses a $1,200/month state-indexed baseline scaled by household size — 1.0× for 1–2 people, 1.55× for 3–4, 2.05× for 5–6, 2.45× for 7+. Owners pay an 18% premium to cover mortgage interest, property tax, insurance, and maintenance.
          </p>
          <p>
            <strong>Adult food</strong> uses USDA's Low-Cost Food Plan ($425/month per adult), state-adjusted by 0.9× the cost-of-living index.
          </p>
          <p>
            <strong>Per-child direct costs</strong> are calculated individually for each child based on their age. An infant draws ~$595/month direct costs. A teenager draws ~$1,560/month direct costs — and that's <em>before</em> any driving expenses are added.
          </p>
          <p>
            <strong>Childcare</strong> uses HHS-ACF state market rates for infants, toddlers, and preschool. Children aged 6–11 are assumed to be in school but accumulate after-school care equivalent to 35% of full preschool rates.
          </p>
          <p>
            <strong>Transportation</strong> sums car payments + state-specific auto insurance + $280/vehicle/month for fuel and maintenance. A driving teen adds $380/month: this covers the insurance bump from adding a teen driver, their gas, and a maintenance share. The $380 figure is conservative — many families experience double that.
          </p>
          <p>
            <strong>Healthcare</strong> models four insurance scenarios. Employer-sponsored uses the KFF average employee share (17% individual, 27% family) plus expected out-of-pocket. Marketplace uses CMS benchmark silver-plan premiums. Medicaid assumes nominal cost. Uninsured assumes 40% of expected medical need is paid out of pocket.
          </p>
          <p>
            <strong>Single parents</strong> receive a 12% surcharge on all child-related costs. This reflects the well-documented reality that without a co-parent to share childcare, time, and household labor, costs effectively rise.
          </p>
          <p>
            <strong>Taxes</strong> use a blended effective rate based on state cost index — 19% for low-cost states, 21% for mid-cost, 24% for high-cost. This includes federal income tax, state income tax, FICA (Social Security + Medicare), and typical state-level taxes.
          </p>

          <h2 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, marginTop: '40px', marginBottom: '12px' }}>
            What this tool does <em style={{ fontWeight: 400 }}>not</em> do
          </h2>
          <p>
            We don't model wealth or savings. We don't model investment income or retirement contributions. We don't include college tuition. We don't include emergency funds. The figures here represent the cost of <em>currently living</em> — not the cost of preparing for the future, recovering from setbacks, or building wealth across generations.
          </p>
          <p>
            That gap — between covering basic needs and actually thriving — is itself one of the most important policy questions of our time.
          </p>
        </div>

        <div style={{
          marginTop: '60px',
          padding: '24px',
          background: COLORS.cream,
          border: `1px solid ${COLORS.ink}`,
          textAlign: 'center',
        }}>
          <Link href="/" style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontWeight: 700,
            display: 'inline-block',
            padding: '14px 28px',
            background: COLORS.ink,
            color: COLORS.paper,
          }}>
            ← Back to the Calculator
          </Link>
        </div>
      </main>
    </div>
  );
}
