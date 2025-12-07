import { EconomicState, GameEvent, EventSeverity } from '../types';

// Helper for gaussian random
const boxMullerRandom = (): number => {
  let u = 0, v = 0;
  while(u === 0) u = Math.random(); //Converting [0,1) to (0,1)
  while(v === 0) v = Math.random();
  return Math.sqrt( -2.0 * Math.log( u ) ) * Math.cos( 2.0 * Math.PI * v );
};

// Generates a random shock based on volatility
const randomShock = (volatility: number) => {
  return boxMullerRandom() * (volatility * 0.5); // Reduced volatility multiplier further
};

export const calculateNextTurn = (
  currentState: EconomicState, 
  activeEvents: GameEvent[]
): EconomicState => {
  const s = { ...currentState };
  
  // --- 0. GLOBAL CONTEXT UPDATE ---
  // Global growth fluctuates slowly
  const globalDrift = (3.0 - s.globalGrowth) * 0.1;
  s.globalGrowth = s.globalGrowth + globalDrift + randomShock(0.2);
  s.globalGrowth = Math.max(-2, Math.min(6, s.globalGrowth));

  // --- 1. TREASURY YIELDS & BOND MARKET ---
  // Yields = Policy Rate + Inflation Expectations + Risk Premium
  let debtRatio = s.nationalDebt / 100;
  let riskPremium = 0;
  if (debtRatio > 1.0) riskPremium = (debtRatio - 1.0) * 2; // Linear start
  if (debtRatio > 1.5) riskPremium += (debtRatio - 1.5) * 4; // Exponential panic
  
  const marketInflationExpectation = (s.inflation + s.ppi) / 2;
  
  s.treasuryYield10y = Math.max(0.5, s.interestRate + (marketInflationExpectation * 0.5) + riskPremium + randomShock(0.1));

  // --- 1.5 MONEY SUPPLY DYNAMICS ---
  // Velocity drops during deflation (hoarding), but massive printing overrides it.
  let moneyVelocity = 1.2;
  if (s.inflation < 0) moneyVelocity = 1.0; 
  if (s.inflation < -2) moneyVelocity = 0.8; // severe hoarding

  // Normalization: 10.0T is the baseline neutral supply.
  // We divide by 10 (not 15) to make printing impact felt immediately.
  const moneyPressure = (s.moneySupply * moneyVelocity) / 10.0; 

  // --- 2. GDP GROWTH ---
  const realRate = s.interestRate - s.inflation;
  
  // LIQUIDITY TRAP BREAKER:
  // If Inflation is -5% and Rate is 0%, Real Rate is +5% (crushing).
  // However, if Money Supply is high (>12T), credit flows anyway.
  let effectiveRealRate = realRate;
  if (s.inflation < 0 && s.moneySupply > 11.0) {
      // The "Flooding the Zone" effect. 
      // Cap the effective real rate so it doesn't crush the economy during deflation stimulus.
      const liquidityRelief = (s.moneySupply - 11.0) * 0.5;
      effectiveRealRate = Math.max(-2, realRate - liquidityRelief);
  }

  const neutralRate = 1.0; 
  const monetaryStance = (neutralRate - effectiveRealRate); // Positive = Stimulative

  // FISCAL MULTIPLIER BOOSTED
  // Spending 30% with 20% tax = +10% deficit -> +1.0 GDP boost
  const fiscalImpulse = (s.govtSpending - s.taxRate) * 0.1; 
  
  const globalDrag = (s.globalGrowth - 2.5) * 0.4; 

  // Core GDP Calculation
  const potentialGrowth = 2.5;
  const rawGdpChange = (monetaryStance * 0.4) + fiscalImpulse + globalDrag + randomShock(0.4);
  
  // "Rubber Band" effect
  // If we are in deep depression (GDP < -2), recovery force is stronger (Dead cat bounce)
  let recoveryStrength = 0.2;
  if (s.gdpGrowth < -2) recoveryStrength = 0.4;

  const recoveryForce = (potentialGrowth - s.gdpGrowth) * recoveryStrength; 
  
  s.gdpGrowth = s.gdpGrowth + rawGdpChange + recoveryForce;
  s.gdpGrowth = Math.max(-8, Math.min(12, s.gdpGrowth));

  // --- 3. UNEMPLOYMENT ---
  const growthGap = potentialGrowth - s.gdpGrowth;
  
  // Stickiness: It takes time to hire/fire
  const unempChange = (growthGap * 0.3) + randomShock(0.1); 
  
  s.unemployment = s.unemployment + unempChange;
  
  // Natural rate anchor
  const nairuPull = (4.5 - s.unemployment) * 0.05;
  s.unemployment += nairuPull;
  s.unemployment = Math.max(2, Math.min(40, s.unemployment));

  // --- 4. INFLATION (CPI & PPI) ---
  const oilPriceProxy = randomShock(0.5); 
  const currencyImportCost = (1.5 - s.forexRate) * 2;
  
  // Wage Spiral
  const wagePressure = s.unemployment < 4.0 ? (4.0 - s.unemployment) * 0.8 : 0;

  s.ppi = s.ppi + oilPriceProxy + currencyImportCost + wagePressure;
  
  // CPI 
  const costPush = (s.ppi - s.inflation) * 0.2; 
  
  // Demand Pull - POWERED UP
  // Now highly sensitive to Money Supply > 10T
  const demandPull = Math.max(-2, (moneyPressure - 1.0) * 2.5) + (fiscalImpulse * 0.3);

  // Natural Price Floor (Bargain Hunting)
  // If prices drop too fast, people eventually buy.
  const deflationBounce = s.inflation < -2 ? 0.5 : 0;

  s.inflation = s.inflation + costPush + demandPull + deflationBounce + randomShock(0.2);
  
  if (s.inflation > 20) s.inflation -= 1.0; // Hyperinflation dampener

  // --- 5. FOREX ---
  const globalRates = 3.0;
  const rateDifferential = s.interestRate - globalRates;
  const tradeBalance = (s.globalGrowth * 0.1) - (s.gdpGrowth * 0.1); 
  
  s.forexRate = s.forexRate + (rateDifferential * 0.05) + tradeBalance + randomShock(0.05);
  s.forexRate = Math.max(0.5, Math.min(3.0, s.forexRate));

  // --- 6. DEBT DYNAMICS ---
  const taxRevenue = s.taxRate * 0.25; 
  const govtOutlays = s.govtSpending * 0.25;
  const debtServiceCost = (s.nationalDebt * (s.treasuryYield10y / 100)) / 4; 
  
  const quarterlyDeficit = (govtOutlays - taxRevenue) + debtServiceCost;
  
  // Nominal GDP Growth Factor
  const annualizedNominalGrowth = s.gdpGrowth + s.inflation;
  const quarterlyNominalFactor = 1 + (annualizedNominalGrowth / 400); 

  s.nationalDebt = (s.nationalDebt + quarterlyDeficit) / quarterlyNominalFactor;
  s.nationalDebt = Math.max(0, s.nationalDebt);

  // --- 7. STABILITY & APPROVAL ---
  const miseryIndex = s.inflation + s.unemployment;
  
  const targetApproval = 100 - (miseryIndex * 2.5) + (s.gdpGrowth * 3);
  s.publicApproval = (s.publicApproval * 0.9) + (targetApproval * 0.1);
  s.publicApproval = Math.max(0, Math.min(100, s.publicApproval));

  // Stability
  let stabilityPenalty = 0;
  if (s.inflation > 15) stabilityPenalty += (s.inflation - 15) * 2;
  if (s.unemployment > 15) stabilityPenalty += (s.unemployment - 15) * 2;
  if (s.nationalDebt > 150) stabilityPenalty += (s.nationalDebt - 150) * 0.2;
  
  const eventPenalty = activeEvents.length * 10;
  
  s.stability = Math.max(0, 100 - stabilityPenalty - eventPenalty);

  // Apply Event Effects
  activeEvents.forEach(e => {
    const changes = e.effect(s);
    Object.assign(s, changes);
  });

  s.turn += 1;
  return s;
};

// Potential Random Events
export const POSSIBLE_EVENTS: GameEvent[] = [
  {
    id: 'war',
    name: 'Geopolitical Conflict',
    description: 'Tensions flare in the strait. Shipping insurance costs triple.',
    severity: EventSeverity.HIGH,
    newsHeadline: 'Warships Deployed! Imports Halted!',
    effect: (s) => ({
      ppi: s.ppi + 4.0, 
      gdpGrowth: s.gdpGrowth - 1.5,
      govtSpending: s.govtSpending + 8.0,
      globalGrowth: s.globalGrowth - 1.0, 
      stability: s.stability - 10
    })
  },
  {
    id: 'tech_boom',
    name: 'AI Productivity Boom',
    description: 'Generative AI solves fusion energy. Energy costs plummet.',
    severity: EventSeverity.MEDIUM,
    newsHeadline: 'Energy Too Cheap to Meter!',
    effect: (s) => ({
      gdpGrowth: s.gdpGrowth + 3.0,
      ppi: s.ppi - 2.0,
      unemployment: s.unemployment - 0.5,
      globalGrowth: s.globalGrowth + 1.0
    })
  },
  {
    id: 'bond_vigilantes',
    name: 'Bond Market Revolt',
    description: 'Investors lose faith in your ability to pay debts. Yields spike.',
    severity: EventSeverity.HIGH,
    newsHeadline: 'Treasury Auction Fails! Yields Scream Higher!',
    effect: (s) => ({
      treasuryYield10y: s.treasuryYield10y + 2.5,
      forexRate: s.forexRate - 0.3,
      stability: s.stability - 15,
      publicApproval: s.publicApproval - 8
    })
  },
  {
    id: 'recession',
    name: 'Global Recession',
    description: 'Major economies are contracting.',
    severity: EventSeverity.HIGH,
    newsHeadline: 'Global Markets Crash!',
    effect: (s) => ({
      globalGrowth: s.globalGrowth - 4.0,
      gdpGrowth: s.gdpGrowth - 2.0,
      ppi: s.ppi - 1.0, 
      inflation: s.inflation - 1.5
    })
  },
  {
    id: 'trade_deal',
    name: 'Major Trade Deal',
    description: 'New markets open up for our exports.',
    severity: EventSeverity.LOW,
    newsHeadline: 'Export Boom!',
    effect: (s) => ({
      globalGrowth: s.globalGrowth + 1.0,
      gdpGrowth: s.gdpGrowth + 1.5,
      forexRate: s.forexRate + 0.1
    })
  }
];

export const generateRandomEvent = (state: EconomicState): GameEvent | null => {
  let eventChance = 0.12; 
  if (state.stability < 70) eventChance += 0.08;

  if (Math.random() > eventChance) {
    return null;
  }

  const pool = POSSIBLE_EVENTS.filter(e => {
    if (e.id === 'bond_vigilantes' && state.nationalDebt < 80) return false;
    return true;
  });
  
  if (pool.length === 0) return null;

  return pool[Math.floor(Math.random() * pool.length)];
};