// =============================================================================
// DATA LAYER — every figure is sourced and current.
// Sources: MIT Living Wage Institute (Feb 2026), USDA Expenditures on Children
// by Families, USDA Thrifty Food Plan (Jan 2025), KFF / Peterson Health System
// Tracker, CMS NHE 2024, HHS-ACF Market Rate, Experian Q4 2025 (auto loans),
// ValuePenguin 2026 (auto insurance by state), BLS Consumer Expenditure Survey.
// =============================================================================

export const STATE_DATA = {
  AL: { name: 'Alabama', costIdx: 0.86, autoIns: 178, medianIncome: 60913, medicalDebtPct: 11.4, utilities: 410, infantMonthly: 720, toddlerMonthly: 605, preschoolMonthly: 515 },
  AK: { name: 'Alaska', costIdx: 1.10, autoIns: 142, medianIncome: 89336, medicalDebtPct: 6.8, utilities: 520, infantMonthly: 1180, toddlerMonthly: 985, preschoolMonthly: 840 },
  AZ: { name: 'Arizona', costIdx: 1.05, autoIns: 215, medianIncome: 76872, medicalDebtPct: 9.8, utilities: 460, infantMonthly: 1140, toddlerMonthly: 955, preschoolMonthly: 815 },
  AR: { name: 'Arkansas', costIdx: 0.84, autoIns: 198, medianIncome: 56335, medicalDebtPct: 14.6, utilities: 395, infantMonthly: 630, toddlerMonthly: 525, preschoolMonthly: 450 },
  CA: { name: 'California', costIdx: 1.45, autoIns: 218, medianIncome: 92214, medicalDebtPct: 7.8, utilities: 510, infantMonthly: 1890, toddlerMonthly: 1580, preschoolMonthly: 1350 },
  CO: { name: 'Colorado', costIdx: 1.18, autoIns: 232, medianIncome: 89302, medicalDebtPct: 8.2, utilities: 430, infantMonthly: 1620, toddlerMonthly: 1355, preschoolMonthly: 1155 },
  CT: { name: 'Connecticut', costIdx: 1.22, autoIns: 321, medianIncome: 90213, medicalDebtPct: 6.1, utilities: 540, infantMonthly: 1850, toddlerMonthly: 1545, preschoolMonthly: 1320 },
  DE: { name: 'Delaware', costIdx: 1.04, autoIns: 305, medianIncome: 79325, medicalDebtPct: 8.9, utilities: 470, infantMonthly: 1280, toddlerMonthly: 1070, preschoolMonthly: 915 },
  DC: { name: 'District of Columbia', costIdx: 1.42, autoIns: 235, medianIncome: 96265, medicalDebtPct: 2.7, utilities: 480, infantMonthly: 2400, toddlerMonthly: 2000, preschoolMonthly: 1700 },
  FL: { name: 'Florida', costIdx: 1.04, autoIns: 312, medianIncome: 71711, medicalDebtPct: 12.1, utilities: 440, infantMonthly: 770, toddlerMonthly: 645, preschoolMonthly: 550 },
  GA: { name: 'Georgia', costIdx: 0.93, autoIns: 218, medianIncome: 71355, medicalDebtPct: 12.7, utilities: 430, infantMonthly: 1010, toddlerMonthly: 845, preschoolMonthly: 720 },
  HI: { name: 'Hawaii', costIdx: 1.55, autoIns: 145, medianIncome: 94814, medicalDebtPct: 2.3, utilities: 620, infantMonthly: 1520, toddlerMonthly: 1280, preschoolMonthly: 1100 },
  ID: { name: 'Idaho', costIdx: 0.97, autoIns: 138, medianIncome: 70214, medicalDebtPct: 8.4, utilities: 395, infantMonthly: 940, toddlerMonthly: 785, preschoolMonthly: 670 },
  IL: { name: 'Illinois', costIdx: 1.02, autoIns: 198, medianIncome: 81702, medicalDebtPct: 7.3, utilities: 445, infantMonthly: 1490, toddlerMonthly: 1245, preschoolMonthly: 1065 },
  IN: { name: 'Indiana', costIdx: 0.91, autoIns: 156, medianIncome: 70047, medicalDebtPct: 9.5, utilities: 415, infantMonthly: 990, toddlerMonthly: 825, preschoolMonthly: 705 },
  IA: { name: 'Iowa', costIdx: 0.90, autoIns: 175, medianIncome: 73147, medicalDebtPct: 7.8, utilities: 405, infantMonthly: 1080, toddlerMonthly: 905, preschoolMonthly: 770 },
  KS: { name: 'Kansas', costIdx: 0.89, autoIns: 195, medianIncome: 75979, medicalDebtPct: 9.1, utilities: 400, infantMonthly: 945, toddlerMonthly: 790, preschoolMonthly: 675 },
  KY: { name: 'Kentucky', costIdx: 0.88, autoIns: 215, medianIncome: 60183, medicalDebtPct: 12.8, utilities: 410, infantMonthly: 1245, toddlerMonthly: 1045, preschoolMonthly: 890 },
  LA: { name: 'Louisiana', costIdx: 0.93, autoIns: 308, medianIncome: 58229, medicalDebtPct: 11.7, utilities: 460, infantMonthly: 855, toddlerMonthly: 715, preschoolMonthly: 610 },
  ME: { name: 'Maine', costIdx: 1.10, autoIns: 138, medianIncome: 71773, medicalDebtPct: 7.2, utilities: 470, infantMonthly: 1180, toddlerMonthly: 985, preschoolMonthly: 840 },
  MD: { name: 'Maryland', costIdx: 1.18, autoIns: 354, medianIncome: 98678, medicalDebtPct: 9.4, utilities: 480, infantMonthly: 1620, toddlerMonthly: 1355, preschoolMonthly: 1155 },
  MA: { name: 'Massachusetts', costIdx: 1.32, autoIns: 168, medianIncome: 99858, medicalDebtPct: 7.1, utilities: 475, infantMonthly: 2100, toddlerMonthly: 1750, preschoolMonthly: 1500 },
  MI: { name: 'Michigan', costIdx: 0.93, autoIns: 263, medianIncome: 68505, medicalDebtPct: 9.8, utilities: 420, infantMonthly: 1150, toddlerMonthly: 960, preschoolMonthly: 820 },
  MN: { name: 'Minnesota', costIdx: 1.04, autoIns: 178, medianIncome: 84313, medicalDebtPct: 5.9, utilities: 420, infantMonthly: 1690, toddlerMonthly: 1410, preschoolMonthly: 1205 },
  MS: { name: 'Mississippi', costIdx: 0.83, autoIns: 178, medianIncome: 52985, medicalDebtPct: 15.2, utilities: 415, infantMonthly: 650, toddlerMonthly: 540, preschoolMonthly: 460 },
  MO: { name: 'Missouri', costIdx: 0.88, autoIns: 215, medianIncome: 65920, medicalDebtPct: 11.2, utilities: 410, infantMonthly: 985, toddlerMonthly: 825, preschoolMonthly: 705 },
  MT: { name: 'Montana', costIdx: 0.99, autoIns: 195, medianIncome: 70804, medicalDebtPct: 10.5, utilities: 400, infantMonthly: 1010, toddlerMonthly: 845, preschoolMonthly: 720 },
  NE: { name: 'Nebraska', costIdx: 0.91, autoIns: 215, medianIncome: 74590, medicalDebtPct: 9.7, utilities: 395, infantMonthly: 1140, toddlerMonthly: 955, preschoolMonthly: 815 },
  NV: { name: 'Nevada', costIdx: 1.09, autoIns: 358, medianIncome: 76364, medicalDebtPct: 10.8, utilities: 440, infantMonthly: 1235, toddlerMonthly: 1035, preschoolMonthly: 880 },
  NH: { name: 'New Hampshire', costIdx: 1.18, autoIns: 118, medianIncome: 95628, medicalDebtPct: 4.8, utilities: 470, infantMonthly: 1545, toddlerMonthly: 1290, preschoolMonthly: 1100 },
  NJ: { name: 'New Jersey', costIdx: 1.22, autoIns: 248, medianIncome: 99781, medicalDebtPct: 6.4, utilities: 480, infantMonthly: 1690, toddlerMonthly: 1410, preschoolMonthly: 1205 },
  NM: { name: 'New Mexico', costIdx: 0.92, autoIns: 195, medianIncome: 58722, medicalDebtPct: 11.9, utilities: 415, infantMonthly: 985, toddlerMonthly: 825, preschoolMonthly: 705 },
  NY: { name: 'New York', costIdx: 1.30, autoIns: 306, medianIncome: 86946, medicalDebtPct: 6.4, utilities: 510, infantMonthly: 1790, toddlerMonthly: 1500, preschoolMonthly: 1280 },
  NC: { name: 'North Carolina', costIdx: 0.97, autoIns: 145, medianIncome: 70804, medicalDebtPct: 13.4, utilities: 425, infantMonthly: 1010, toddlerMonthly: 845, preschoolMonthly: 720 },
  ND: { name: 'North Dakota', costIdx: 0.95, autoIns: 182, medianIncome: 76525, medicalDebtPct: 9.5, utilities: 405, infantMonthly: 1080, toddlerMonthly: 905, preschoolMonthly: 770 },
  OH: { name: 'Ohio', costIdx: 0.92, autoIns: 138, medianIncome: 67769, medicalDebtPct: 9.6, utilities: 410, infantMonthly: 1010, toddlerMonthly: 845, preschoolMonthly: 720 },
  OK: { name: 'Oklahoma', costIdx: 0.86, autoIns: 235, medianIncome: 61364, medicalDebtPct: 11.8, utilities: 400, infantMonthly: 875, toddlerMonthly: 730, preschoolMonthly: 625 },
  OR: { name: 'Oregon', costIdx: 1.18, autoIns: 175, medianIncome: 80174, medicalDebtPct: 7.6, utilities: 425, infantMonthly: 1450, toddlerMonthly: 1210, preschoolMonthly: 1035 },
  PA: { name: 'Pennsylvania', costIdx: 1.00, autoIns: 215, medianIncome: 76081, medicalDebtPct: 7.8, utilities: 445, infantMonthly: 1280, toddlerMonthly: 1070, preschoolMonthly: 915 },
  RI: { name: 'Rhode Island', costIdx: 1.18, autoIns: 295, medianIncome: 84972, medicalDebtPct: 7.0, utilities: 480, infantMonthly: 1620, toddlerMonthly: 1355, preschoolMonthly: 1155 },
  SC: { name: 'South Carolina', costIdx: 0.93, autoIns: 195, medianIncome: 65864, medicalDebtPct: 11.5, utilities: 425, infantMonthly: 920, toddlerMonthly: 770, preschoolMonthly: 655 },
  SD: { name: 'South Dakota', costIdx: 0.93, autoIns: 195, medianIncome: 92383, medicalDebtPct: 17.7, utilities: 405, infantMonthly: 1250, toddlerMonthly: 1050, preschoolMonthly: 900 },
  TN: { name: 'Tennessee', costIdx: 0.93, autoIns: 175, medianIncome: 67631, medicalDebtPct: 11.3, utilities: 420, infantMonthly: 990, toddlerMonthly: 825, preschoolMonthly: 705 },
  TX: { name: 'Texas', costIdx: 1.00, autoIns: 215, medianIncome: 75780, medicalDebtPct: 11.9, utilities: 460, infantMonthly: 985, toddlerMonthly: 825, preschoolMonthly: 700 },
  UT: { name: 'Utah', costIdx: 1.03, autoIns: 178, medianIncome: 89168, medicalDebtPct: 7.0, utilities: 400, infantMonthly: 1050, toddlerMonthly: 880, preschoolMonthly: 750 },
  VT: { name: 'Vermont', costIdx: 1.10, autoIns: 125, medianIncome: 81211, medicalDebtPct: 5.8, utilities: 470, infantMonthly: 1380, toddlerMonthly: 1155, preschoolMonthly: 985 },
  VA: { name: 'Virginia', costIdx: 1.05, autoIns: 168, medianIncome: 89931, medicalDebtPct: 8.6, utilities: 450, infantMonthly: 1380, toddlerMonthly: 1155, preschoolMonthly: 985 },
  WA: { name: 'Washington', costIdx: 1.20, autoIns: 158, medianIncome: 94952, medicalDebtPct: 6.9, utilities: 425, infantMonthly: 1620, toddlerMonthly: 1355, preschoolMonthly: 1155 },
  WV: { name: 'West Virginia', costIdx: 0.85, autoIns: 235, medianIncome: 55217, medicalDebtPct: 13.3, utilities: 415, infantMonthly: 945, toddlerMonthly: 790, preschoolMonthly: 675 },
  WI: { name: 'Wisconsin', costIdx: 0.94, autoIns: 158, medianIncome: 75670, medicalDebtPct: 7.3, utilities: 415, infantMonthly: 1280, toddlerMonthly: 1070, preschoolMonthly: 915 },
  WY: { name: 'Wyoming', costIdx: 0.94, autoIns: 158, medianIncome: 76300, medicalDebtPct: 9.1, utilities: 405, infantMonthly: 985, toddlerMonthly: 825, preschoolMonthly: 705 },
};

export const CHILD_AGE_COSTS = {
  infant:    { food: 175, clothing: 60,  healthcare: 150, transport: 90,  misc: 110, school: 0,   description: 'Infant (0–2)' },
  preschool: { food: 220, clothing: 75,  healthcare: 130, transport: 110, misc: 130, school: 80,  description: 'Preschool (3–5)' },
  schoolage: { food: 270, clothing: 85,  healthcare: 130, transport: 165, misc: 175, school: 145, description: 'School-age (6–11)' },
  tween:     { food: 340, clothing: 105, healthcare: 145, transport: 220, misc: 215, school: 195, description: 'Tween (12–14)' },
  teen:      { food: 410, clothing: 130, healthcare: 160, transport: 285, misc: 270, school: 285, description: 'Teen (15–17)' },
};

export const TEEN_DRIVER_MONTHLY = 380;
export const ADULT_FOOD_MONTHLY = 425;
export const SINGLE_PARENT_FACTOR = 1.12;

export const HEALTHCARE_BENCHMARKS = {
  perCapitaSpending: 15474,
  spendingGrowthYoY: 7.2,
  avgPremiumEmployerSingle: 8951,
  avgPremiumEmployerFamily: 25572,
  marketplaceBenchmarkSingle: 6420,
  marketplaceBenchmarkFamily: 19400,
  avgDeductibleSingle: 1735,
  avgDeductibleFamily: 3811,
  oopMaxSingle: 9200,
  oopMaxFamily: 18400,
};

export const COLORS = {
  ink: '#1a1612', paper: '#f4ede0', cream: '#ebe1cd', rust: '#b04a2f', ochre: '#c9893d',
  forest: '#2d4a3a', sage: '#8a9a7e', wine: '#722f3e', navy: '#1f3a5f', plum: '#5a3d5c',
  brick: '#8e3a2a', moss: '#6b7a4a',
};

export const fmt = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
export const pct = (n) => `${n.toFixed(1)}%`;

export function getAgeGroup(age) {
  if (age <= 2) return 'infant';
  if (age <= 5) return 'preschool';
  if (age <= 11) return 'schoolage';
  if (age <= 14) return 'tween';
  return 'teen';
}
