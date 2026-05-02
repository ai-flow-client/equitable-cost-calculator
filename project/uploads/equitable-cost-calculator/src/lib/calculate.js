import {
  STATE_DATA, CHILD_AGE_COSTS, TEEN_DRIVER_MONTHLY, ADULT_FOOD_MONTHLY,
  SINGLE_PARENT_FACTOR, HEALTHCARE_BENCHMARKS, getAgeGroup,
} from './data';

export function calculateBudget({
  stateKey, adults, kids, insurance, housingType, vehicles, hasNewCar,
  studentLoanMonthly, creditCardMonthly, otherDebtMonthly, drivingTeens,
  isSingleParent,
}) {
  const s = STATE_DATA[stateKey];
  const totalPeople = adults + kids.length;

  // HOUSING — state-indexed, scaled by household size
  const baseRent = 1200 * s.costIdx;
  const housingMultiplier =
    totalPeople <= 2 ? 1.0 : totalPeople <= 4 ? 1.55 : totalPeople <= 6 ? 2.05 : 2.45;
  const monthlyHousing = baseRent * housingMultiplier * (housingType === 'own' ? 1.18 : 1.0);

  // UTILITIES
  const monthlyUtilities = s.utilities * (1 + Math.max(0, totalPeople - 2) * 0.07);

  // ADULT FOOD
  const adultFoodMonthly = ADULT_FOOD_MONTHLY * adults * s.costIdx * 0.9;

  // CHILD COSTS — per-kid age-specific (excl. childcare)
  const childCosts = kids.map((age) => {
    const ageGroup = getAgeGroup(age);
    const c = CHILD_AGE_COSTS[ageGroup];
    const baseCost = c.food + c.clothing + c.healthcare + c.transport + c.misc + c.school;
    const stateAdjusted = baseCost * (0.85 + s.costIdx * 0.15);
    return { age, ageGroup, monthly: stateAdjusted, description: c.description };
  });
  const monthlyChildDirect = childCosts.reduce((sum, c) => sum + c.monthly, 0);

  // CHILDCARE
  let monthlyChildcare = 0;
  kids.forEach((age) => {
    if (age <= 2) monthlyChildcare += s.infantMonthly;
    else if (age <= 4) monthlyChildcare += s.toddlerMonthly;
    else if (age === 5) monthlyChildcare += s.preschoolMonthly;
    else if (age <= 11) monthlyChildcare += s.preschoolMonthly * 0.35;
  });

  // TRANSPORTATION
  const avgPaymentPerVehicle = hasNewCar ? 700 : 510;
  const monthlyCarPayments = vehicles * avgPaymentPerVehicle;
  const monthlyAutoInsurance = vehicles * s.autoIns;
  const monthlyFuelMaintenance = vehicles * 280;
  const monthlyTeenDriver = drivingTeens * TEEN_DRIVER_MONTHLY;
  const monthlyTransportTotal =
    monthlyCarPayments + monthlyAutoInsurance + monthlyFuelMaintenance + monthlyTeenDriver;

  // HEALTHCARE
  const isFamily = totalPeople > 1;
  let healthPremium = 0;
  let healthOOP = 0;
  if (insurance === 'employer') {
    healthPremium =
      (isFamily
        ? HEALTHCARE_BENCHMARKS.avgPremiumEmployerFamily * 0.27
        : HEALTHCARE_BENCHMARKS.avgPremiumEmployerSingle * 0.17) / 12;
    const ded = (isFamily ? HEALTHCARE_BENCHMARKS.avgDeductibleFamily : HEALTHCARE_BENCHMARKS.avgDeductibleSingle) / 12;
    healthOOP = ded * 0.55;
  } else if (insurance === 'marketplace') {
    healthPremium =
      (isFamily ? HEALTHCARE_BENCHMARKS.marketplaceBenchmarkFamily : HEALTHCARE_BENCHMARKS.marketplaceBenchmarkSingle) / 12;
    const ded = (isFamily ? 6000 : 3500) / 12;
    healthOOP = ded * 0.6;
  } else if (insurance === 'medicaid') {
    healthOOP = 25;
  } else {
    healthOOP = ((isFamily ? 25000 : 12000) * 0.4) / 12;
  }
  const monthlyHealthcare = healthPremium + healthOOP;

  // DEBT
  const monthlyDebt = (studentLoanMonthly || 0) + (creditCardMonthly || 0) + (otherDebtMonthly || 0);

  // TAXES
  const subtotalMonthly =
    monthlyHousing + monthlyUtilities + adultFoodMonthly + monthlyChildDirect +
    monthlyChildcare + monthlyTransportTotal + monthlyHealthcare + monthlyDebt;
  const annualPreTax = subtotalMonthly * 12;
  const effectiveTaxRate = s.costIdx > 1.15 ? 0.24 : s.costIdx > 1.0 ? 0.21 : 0.19;
  const grossNeededAnnual = annualPreTax / (1 - effectiveTaxRate);
  const monthlyTaxes = (grossNeededAnnual * effectiveTaxRate) / 12;

  // SINGLE-PARENT SURCHARGE
  let singleParentAdjustment = 0;
  if (isSingleParent && kids.length > 0) {
    singleParentAdjustment =
      (monthlyChildcare + monthlyChildDirect) * (SINGLE_PARENT_FACTOR - 1);
  }

  const monthlyTotal = subtotalMonthly + monthlyTaxes + singleParentAdjustment;

  return {
    monthly: {
      housing: monthlyHousing,
      utilities: monthlyUtilities,
      adultFood: adultFoodMonthly,
      childDirect: monthlyChildDirect,
      childcare: monthlyChildcare,
      carPayments: monthlyCarPayments,
      autoInsurance: monthlyAutoInsurance,
      fuelMaintenance: monthlyFuelMaintenance,
      teenDriver: monthlyTeenDriver,
      healthcare: monthlyHealthcare,
      debt: monthlyDebt,
      taxes: monthlyTaxes,
      singleParent: singleParentAdjustment,
      total: monthlyTotal,
    },
    childCosts,
    grossIncomeNeeded: grossNeededAnnual,
    medianIncome: s.medianIncome,
    affordabilityGap: s.medianIncome - grossNeededAnnual,
    state: s,
    stateKey,
  };
}

export const PRESETS = {
  'single-adult': { label: 'Single Adult',         adults: 1, sp: false, kids: [],                 vehicles: 1, teens: 0 },
  'single-1':     { label: 'Single Parent + 1',    adults: 1, sp: true,  kids: [3],                vehicles: 1, teens: 0 },
  'single-2':     { label: 'Single Parent + 2',    adults: 1, sp: true,  kids: [2, 7],             vehicles: 1, teens: 0 },
  'single-3':     { label: 'Single Parent + 3',    adults: 1, sp: true,  kids: [1, 4, 9],          vehicles: 1, teens: 0 },
  'single-4':     { label: 'Single Parent + 4',    adults: 1, sp: true,  kids: [1, 4, 9, 13],      vehicles: 1, teens: 0 },
  'single-5':     { label: 'Single Parent + 5',    adults: 1, sp: true,  kids: [1, 4, 9, 13, 16],  vehicles: 2, teens: 1 },
  'two-2':        { label: '2 Adults + 2',         adults: 2, sp: false, kids: [3, 7],             vehicles: 2, teens: 0 },
  'two-3':        { label: '2 Adults + 3',         adults: 2, sp: false, kids: [2, 7, 13],         vehicles: 2, teens: 0 },
  'two-4':        { label: '2 Adults + 4',         adults: 2, sp: false, kids: [3, 8, 13, 16],     vehicles: 2, teens: 1 },
  'two-5':        { label: '2 Adults + 5',         adults: 2, sp: false, kids: [2, 5, 9, 14, 17],  vehicles: 2, teens: 1 },
  'multigen':     { label: 'Multigenerational',    adults: 3, sp: false, kids: [4, 10, 15],        vehicles: 2, teens: 0 },
};
