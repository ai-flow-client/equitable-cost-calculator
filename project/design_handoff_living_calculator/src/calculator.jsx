// Calculator component
const { useState: useStateC, useMemo: useMemoC, useEffect: useEffectC } = React;

function StatCard({ label, value, sublabel, accent }) {
  const C = window.COLORS;
  return (
    <div style={{ border: `1px solid ${C.ink}`, background: C.paper, padding: '18px 20px' }}>
      <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', opacity: 0.6, marginBottom: '6px' }}>{label}</div>
      <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, lineHeight: 1, color: accent || C.ink, letterSpacing: '-0.02em' }}>{value}</div>
      {sublabel && <div style={{ fontSize: '11px', marginTop: '6px', fontFamily: 'Inter, sans-serif', opacity: 0.7, fontStyle: 'italic' }}>{sublabel}</div>}
    </div>
  );
}

function SectionLabel({ children, num }) {
  const C = window.COLORS;
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '20px', borderBottom: `2px solid ${C.ink}`, paddingBottom: '10px' }}>
      {num && <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '14px', fontStyle: 'italic', opacity: 0.6 }}>§ {num}</span>}
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600 }}>{children}</span>
    </div>
  );
}

window.Calculator = function Calculator({ onBookSession, vizMode }) {
  const C = window.COLORS;
  const fmt = window.fmt;
  const [stateKey, setStateKey] = useStateC('CA');
  const [adults, setAdults] = useStateC(1);
  const [isSingleParent, setIsSingleParent] = useStateC(true);
  const [kids, setKids] = useStateC([1, 4, 9]);
  const [insurance, setInsurance] = useStateC('marketplace');
  const [housingType, setHousingType] = useStateC('rent');
  const [vehicles, setVehicles] = useStateC(1);
  const [hasNewCar, setHasNewCar] = useStateC(false);
  const [studentLoanMonthly, setStudentLoanMonthly] = useStateC(0);
  const [creditCardMonthly, setCreditCardMonthly] = useStateC(0);
  const [otherDebtMonthly, setOtherDebtMonthly] = useStateC(0);
  const [drivingTeens, setDrivingTeens] = useStateC(0);
  const [pulse, setPulse] = useStateC(0);
  const [insight, setInsight] = useStateC('');
  const [insightLoading, setInsightLoading] = useStateC(false);
  const [insightError, setInsightError] = useStateC('');

  const result = useMemoC(() => window.calculateBudget({
    stateKey, adults, kids, insurance, housingType, vehicles, hasNewCar,
    studentLoanMonthly, creditCardMonthly, otherDebtMonthly, drivingTeens, isSingleParent,
  }), [stateKey, adults, kids, insurance, housingType, vehicles, hasNewCar, studentLoanMonthly, creditCardMonthly, otherDebtMonthly, drivingTeens, isSingleParent]);

  // pulse the bottom-line numbers when inputs change
  useEffectC(() => { setPulse(p => p + 1); }, [result.grossIncomeNeeded]);

  const askClaude = async () => {
    setInsightLoading(true); setInsightError(''); setInsight('');
    try {
      const prompt = `You are an editorial writer for a civic-tech affordability publication. In 2-3 short paragraphs of crisp, plain-English prose (no bullet points, no headers), explain what these numbers mean for a real family. Don't restate every figure — pick the 2 most striking ones and contextualize. End with one sentence about what policy lever would most change this picture.

Family: ${adults} adult(s)${isSingleParent && kids.length ? ', single parent' : ''} with ${kids.length} child${kids.length === 1 ? '' : 'ren'}${kids.length ? ` (ages ${kids.join(', ')})` : ''} in ${result.state.name}.
Insurance: ${insurance}. Housing: ${housingType}. Vehicles: ${vehicles}${drivingTeens ? `, ${drivingTeens} driving teen(s)` : ''}.
Annual income required: ${fmt(result.grossIncomeNeeded)} (${(result.grossIncomeNeeded/2080).toFixed(2)}/hr).
State median income: ${fmt(result.medianIncome)}.
Gap: ${result.affordabilityGap >= 0 ? 'surplus of ' : 'shortfall of '}${fmt(Math.abs(result.affordabilityGap))}.
Top monthly costs: housing ${fmt(result.monthly.housing)}, childcare ${fmt(result.monthly.childcare)}, healthcare ${fmt(result.monthly.healthcare)}, transport ${fmt(result.monthly.carPayments + result.monthly.autoInsurance + result.monthly.fuelMaintenance + result.monthly.teenDriver)}.`;
      const text = await window.claude.complete(prompt);
      setInsight(text);
    } catch (e) {
      setInsightError('Claude is unreachable right now. Try again in a moment.');
    } finally {
      setInsightLoading(false);
    }
  };

  const applyPreset = (key) => {
    const p = window.PRESETS[key];
    if (!p) return;
    setAdults(p.adults); setIsSingleParent(p.sp); setKids(p.kids);
    setVehicles(p.vehicles); setDrivingTeens(p.teens);
  };

  const updateKidAge = (idx, age) => {
    const newKids = [...kids];
    newKids[idx] = Math.max(0, Math.min(17, Number(age) || 0));
    setKids(newKids);
  };
  const addKid = () => { if (kids.length < 8) setKids([...kids, 5]); };
  const removeKid = (idx) => setKids(kids.filter((_, i) => i !== idx));

  const inputStyle = { fontFamily: 'Inter, sans-serif', fontSize: '13px', padding: '8px 10px', border: `1px solid ${C.ink}`, background: C.paper, color: C.ink, width: '100%', outline: 'none' };
  const labelStyle = { fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 600, marginBottom: '6px', display: 'block', opacity: 0.7 };
  const presetBtn = { fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, padding: '8px 12px', cursor: 'pointer', background: C.paper, color: C.ink, border: `1px solid ${C.ink}` };

  const breakdown = [
    { name: 'Housing',        value: result.monthly.housing,         color: C.rust },
    { name: 'Utilities',      value: result.monthly.utilities,       color: C.brick },
    { name: 'Adult Food',     value: result.monthly.adultFood,       color: C.ochre },
    { name: 'Childcare',      value: result.monthly.childcare,       color: C.wine },
    { name: 'Children',       value: result.monthly.childDirect,     color: C.plum },
    { name: 'Car Payments',   value: result.monthly.carPayments,     color: C.navy },
    { name: 'Auto Insurance', value: result.monthly.autoInsurance,   color: C.forest },
    { name: 'Fuel/Maint',     value: result.monthly.fuelMaintenance, color: C.moss },
    { name: 'Teen Driver',    value: result.monthly.teenDriver,      color: C.sage },
    { name: 'Healthcare',     value: result.monthly.healthcare,      color: C.brick },
    { name: 'Debt Service',   value: result.monthly.debt,            color: C.plum },
    { name: 'Taxes',          value: result.monthly.taxes,           color: C.ink },
  ].filter((b) => b.value > 0);

  return (
    <div>
      {/* PRESETS */}
      <section style={{ marginBottom: '24px' }}>
        <SectionLabel>Quick-Start: Real Families</SectionLabel>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {Object.entries(window.PRESETS).map(([k, p]) => (
            <button key={k} style={presetBtn} onClick={() => applyPreset(k)}>{p.label}</button>
          ))}
        </div>
      </section>

      {/* INPUTS */}
      <section style={{ background: C.cream, border: `1px solid ${C.ink}`, padding: '24px', marginBottom: '32px' }}>
        <SectionLabel num="01">Household Inputs</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '20px' }}>
          <div>
            <label style={labelStyle}>State</label>
            <select style={inputStyle} value={stateKey} onChange={(e) => setStateKey(e.target.value)}>
              {Object.entries(window.STATE_DATA).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Adults</label>
            <input type="number" min="1" max="6" style={inputStyle} value={adults} onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))} />
          </div>
          <div>
            <label style={labelStyle}>Single Parent?</label>
            <select style={inputStyle} value={isSingleParent ? 'yes' : 'no'} onChange={(e) => setIsSingleParent(e.target.value === 'yes')}>
              <option value="no">No / Co-parented</option>
              <option value="yes">Yes</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Housing</label>
            <select style={inputStyle} value={housingType} onChange={(e) => setHousingType(e.target.value)}>
              <option value="rent">Renting</option>
              <option value="own">Owning</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Insurance</label>
            <select style={inputStyle} value={insurance} onChange={(e) => setInsurance(e.target.value)}>
              <option value="employer">Employer-Sponsored</option>
              <option value="marketplace">ACA Marketplace</option>
              <option value="medicaid">Medicaid / Medicare</option>
              <option value="uninsured">Uninsured</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <div style={{ ...labelStyle, marginBottom: '10px' }}>Children — enter age (0–17) for each</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {kids.map((age, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', border: `1px solid ${C.ink}`, background: C.paper, padding: '6px 10px' }}>
                <span style={{ fontSize: '11px', opacity: 0.7 }}>Child {i + 1}</span>
                <input type="number" min="0" max="17" value={age} onChange={(e) => updateKidAge(i, e.target.value)} style={{ ...inputStyle, width: '55px', padding: '4px 6px' }} />
                <button onClick={() => removeKid(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.wine, fontSize: '14px', fontWeight: 700 }}>×</button>
              </div>
            ))}
            <button onClick={addKid} style={{ ...presetBtn, padding: '8px 14px' }}>+ Add Child</button>
          </div>
          {kids.length > 0 && (
            <div style={{ marginTop: '10px', fontSize: '11px', fontStyle: 'italic', opacity: 0.7, fontFamily: 'Georgia, serif' }}>
              {kids.map((age, i) => `Child ${i + 1}: age ${age} (${window.getAgeGroup(age)})`).join(' · ')}
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
          <div>
            <label style={labelStyle}>Vehicles</label>
            <input type="number" min="0" max="5" style={inputStyle} value={vehicles} onChange={(e) => setVehicles(Math.max(0, Number(e.target.value) || 0))} />
          </div>
          <div>
            <label style={labelStyle}>Newer Vehicles?</label>
            <select style={inputStyle} value={hasNewCar ? 'new' : 'used'} onChange={(e) => setHasNewCar(e.target.value === 'new')}>
              <option value="used">Used (~$510/mo)</option>
              <option value="new">New (~$700/mo)</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Driving Teens (15–17)</label>
            <input type="number" min="0" max="4" style={inputStyle} value={drivingTeens} onChange={(e) => setDrivingTeens(Math.max(0, Number(e.target.value) || 0))} />
          </div>
          <div>
            <label style={labelStyle}>Student Loans / mo</label>
            <input type="number" min="0" style={inputStyle} value={studentLoanMonthly} onChange={(e) => setStudentLoanMonthly(Math.max(0, Number(e.target.value) || 0))} />
          </div>
          <div>
            <label style={labelStyle}>Credit Card / mo</label>
            <input type="number" min="0" style={inputStyle} value={creditCardMonthly} onChange={(e) => setCreditCardMonthly(Math.max(0, Number(e.target.value) || 0))} />
          </div>
          <div>
            <label style={labelStyle}>Other Debt / mo</label>
            <input type="number" min="0" style={inputStyle} value={otherDebtMonthly} onChange={(e) => setOtherDebtMonthly(Math.max(0, Number(e.target.value) || 0))} />
          </div>
        </div>
      </section>

      {/* BOTTOM LINE */}
      <section style={{ marginBottom: '32px' }}>
        <SectionLabel num="02">The Bottom Line</SectionLabel>
        <div key={pulse} className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          <StatCard label="Annual Income Required" value={fmt(result.grossIncomeNeeded)} sublabel="Pre-tax, all expenses" accent={C.rust} />
          <StatCard label="Monthly Total" value={fmt(result.monthly.total)} sublabel="All categories" accent={C.wine} />
          <StatCard label="State Median Income" value={fmt(result.medianIncome)} sublabel={result.state.name} />
          <StatCard label={result.affordabilityGap >= 0 ? 'Income Surplus' : 'Income Shortfall'} value={fmt(Math.abs(result.affordabilityGap))} sublabel="Median vs. required" accent={result.affordabilityGap >= 0 ? C.forest : C.wine} />
          <StatCard label="Hourly Wage Equivalent" value={`$${(result.grossIncomeNeeded / 2080).toFixed(2)}`} sublabel="Per worker, full-time" />
        </div>
      </section>

      {/* CHARTS */}
      <section style={{ marginBottom: '32px' }}>
        <SectionLabel num="03">Where Every Dollar Goes</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: vizMode === 'donut-only' ? '1fr' : 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '20px' }}>
          {vizMode !== 'donut-only' && (
            <div style={{ border: `1px solid ${C.ink}`, background: C.paper, padding: '20px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', opacity: 0.6, marginBottom: '12px' }}>Monthly Expenses by Category</div>
              <window.HBarChart data={breakdown} />
            </div>
          )}
          {vizMode !== 'bar-only' && (
            <div style={{ border: `1px solid ${C.ink}`, background: C.paper, padding: '20px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', opacity: 0.6, marginBottom: '12px' }}>Share of Total Spend</div>
              <window.Donut data={breakdown} />
            </div>
          )}
        </div>
      </section>

      {/* PER-CHILD TABLE */}
      {result.childCosts.length > 0 && (
        <section style={{ marginBottom: '32px' }}>
          <SectionLabel num="04">The Children — One by One</SectionLabel>
          <div style={{ border: `1px solid ${C.ink}`, background: C.paper, padding: '20px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${C.ink}`, textAlign: 'left' }}>
                  {['#','Age','Stage','Direct/mo','Childcare/mo','Annual'].map((h, i) => (
                    <th key={h} style={{ padding: '10px 8px', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, textAlign: i >= 3 ? 'right' : 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.childCosts.map((c, i) => {
                  const childcareMonthly =
                    c.age <= 2 ? result.state.infantMonthly :
                    c.age <= 4 ? result.state.toddlerMonthly :
                    c.age === 5 ? result.state.preschoolMonthly :
                    c.age <= 11 ? result.state.preschoolMonthly * 0.35 : 0;
                  const annual = (c.monthly + childcareMonthly) * 12;
                  return (
                    <tr key={i} style={{ borderBottom: `1px dashed ${C.ink}33` }}>
                      <td style={{ padding: '10px 8px' }}>{i + 1}</td>
                      <td style={{ padding: '10px 8px', fontFamily: '"Playfair Display", Georgia, serif', fontSize: '15px', fontWeight: 700 }}>{c.age}</td>
                      <td style={{ padding: '10px 8px', fontStyle: 'italic', fontFamily: 'Georgia, serif' }}>{c.description}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'right' }}>{fmt(c.monthly)}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'right' }}>{childcareMonthly > 0 ? fmt(childcareMonthly) : '—'}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: 600 }}>{fmt(annual)}</td>
                    </tr>
                  );
                })}
                {drivingTeens > 0 && (
                  <tr style={{ borderBottom: `1px dashed ${C.ink}33`, background: C.cream }}>
                    <td style={{ padding: '10px 8px' }} colSpan="3"><em>+ Driving teen surcharge</em></td>
                    <td style={{ padding: '10px 8px', textAlign: 'right' }}>{fmt(window.TEEN_DRIVER_MONTHLY * drivingTeens)}</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right' }}>—</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: 600 }}>{fmt(window.TEEN_DRIVER_MONTHLY * drivingTeens * 12)}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div style={{ marginTop: '14px', fontSize: '12px', fontStyle: 'italic', fontFamily: 'Georgia, serif', opacity: 0.75, lineHeight: 1.55 }}>
              Direct costs scaled by age per USDA Expenditures on Children. Teen costs (15–17) average <strong>~$1,560/mo direct</strong> before driving expenses, vs. <strong>~$595/mo for an infant</strong>.
            </div>
          </div>
        </section>
      )}

      {/* CLAUDE INSIGHT */}
      <section style={{ marginBottom: '32px' }}>
        <SectionLabel num="05">Editorial Read — by Claude</SectionLabel>
        <div style={{ border: `1px solid ${C.ink}`, background: C.paper, padding: '24px' }}>
          {!insight && !insightLoading && (
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <p style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '14.5px', lineHeight: 1.6, opacity: 0.85, margin: 0, flex: 1, minWidth: 280 }}>
                Ask Claude to write a short editorial read on this family's numbers — the kind of prose you'd quote in a brief or a story.
              </p>
              <button onClick={askClaude} style={{
                fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.18em',
                textTransform: 'uppercase', fontWeight: 700, padding: '12px 20px',
                cursor: 'pointer', background: C.ink, color: C.paper, border: 'none',
              }}>
                Generate Insight →
              </button>
            </div>
          )}
          {insightLoading && (
            <div style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '14.5px', opacity: 0.7 }}>
              Claude is reading the numbers…
            </div>
          )}
          {insightError && (
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: C.wine, padding: '8px 0' }}>{insightError}</div>
          )}
          {insight && (
            <div className="fade-in">
              <div style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.6, marginBottom: 10 }}>Generated by Claude · {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</div>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '15.5px', lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{insight}</div>
              <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
                <button onClick={askClaude} style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.18em',
                  textTransform: 'uppercase', fontWeight: 700, padding: '8px 14px',
                  cursor: 'pointer', background: 'transparent', color: C.ink, border: `1px solid ${C.ink}`,
                }}>Regenerate</button>
                <button onClick={() => navigator.clipboard?.writeText(insight)} style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.18em',
                  textTransform: 'uppercase', fontWeight: 700, padding: '8px 14px',
                  cursor: 'pointer', background: 'transparent', color: C.ink, border: `1px solid ${C.ink}`,
                }}>Copy</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CALLOUT */}
      {isSingleParent && kids.length >= 3 && (
        <section style={{ marginBottom: '32px' }}>
          <div style={{ borderLeft: `4px solid ${C.wine}`, padding: '20px 24px', background: C.cream, fontFamily: 'Georgia, serif', fontSize: '15px', lineHeight: 1.7 }}>
            <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>The single-parent reality.</div>
            A single parent in {result.state.name} raising {kids.length} children — currently {kids.join(', ')} years old — needs <strong>{fmt(result.grossIncomeNeeded)}</strong> annually before tax. The state's median household income is {fmt(result.medianIncome)}, leaving {result.affordabilityGap >= 0 ? `a surplus of ${fmt(result.affordabilityGap)}` : `a shortfall of ${fmt(Math.abs(result.affordabilityGap))}`}. Our model applies a {((window.SINGLE_PARENT_FACTOR - 1) * 100).toFixed(0)}% surcharge on child-related costs since there's no co-parent to share load.
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ marginBottom: '32px' }}>
        <div style={{ background: C.ink, color: C.paper, padding: '32px', textAlign: 'center' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.7, marginBottom: '12px' }}>For Policymakers, Press, and Practitioners</div>
          <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '32px', fontWeight: 700, lineHeight: 1.1, marginBottom: '12px' }}>
            Need a custom analysis for your district, story, or grant?
          </div>
          <p style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '15px', maxWidth: '560px', margin: '0 auto 20px', opacity: 0.85 }}>
            Book a 30-minute walkthrough. We'll pull custom data cuts, build your case, and hand you the citations.
          </p>
          <button onClick={onBookSession} style={{
            fontFamily: 'Inter, sans-serif', fontSize: '12px', letterSpacing: '0.18em',
            textTransform: 'uppercase', fontWeight: 700, padding: '14px 28px',
            cursor: 'pointer', background: C.paper, color: C.ink, border: 'none',
          }}>
            Schedule a Session →
          </button>
        </div>
      </section>
    </div>
  );
};
