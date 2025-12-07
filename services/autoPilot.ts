import { EconomicState } from '../types';

export const getOptimalPolicy = (state: EconomicState) => {
  // 1. Taylor Rule Baseline
  const targetInflation = 2.0;
  const targetGDP = 2.5;
  const neutralRate = 1.0; 

  const inflationGap = state.inflation - targetInflation;
  const outputGap = state.gdpGrowth - targetGDP;

  // Standard Taylor Rule
  let recommendedRate = neutralRate + state.inflation + (0.5 * inflationGap) + (0.5 * outputGap);

  // --- 2. DEBT CRISIS OVERRIDE (The "Inflation Tax" Strategy) ---
  if (state.nationalDebt > 120) {
      const debtServiceBurden = state.nationalDebt * (state.treasuryYield10y / 100);
      
      if (debtServiceBurden > 5) { 
          // Force rates slightly below inflation to reduce real debt burden
          recommendedRate = Math.min(recommendedRate, state.inflation - 0.5);
      }
  }

  // --- 3. RECESSION RESCUE ---
  // If GDP is crashing hard, abandon inflation targets temporarily
  if (state.gdpGrowth < -2.0) {
      recommendedRate = Math.max(0, recommendedRate - 1.5);
  }

  // --- 4. DEFLATION EMERGENCY ---
  // If we are in a deflationary loop, Rate MUST go to 0. No debate.
  if (state.inflation < -1.0) {
      recommendedRate = 0;
  }

  // Smooth changes
  const maxChange = 1.5; // Increased responsiveness
  const change = recommendedRate - state.interestRate;
  if (Math.abs(change) > maxChange) {
    recommendedRate = state.interestRate + (Math.sign(change) * maxChange);
  }
  
  // Cap
  recommendedRate = Math.max(0, Math.min(20, recommendedRate));


  // --- FISCAL POLICY ---
  let recTax = state.taxRate;
  let recSpending = state.govtSpending;
  let reason = "Stabilizing.";

  // SCENARIO 1: Stagflation (Low Growth + High Inflation)
  if (state.inflation > 5 && state.gdpGrowth < 1) {
      recTax = state.taxRate + 1; 
      recSpending = state.govtSpending; 
      reason = "Stagflation detected. Proceeding with caution.";
  }
  // SCENARIO 2: Depression / Deflation Loop (EMERGENCY)
  else if (state.gdpGrowth < -3 || state.inflation < -1) {
      recTax = 10; // CUT TAXES TO MINIMUM
      recSpending = Math.max(state.govtSpending, 50); // SPEND AGGRESSIVELY
      reason = "DEPRESSION DETECTED! Emergency Stimulus Package Deployed!";
  }
  // SCENARIO 3: Overheating
  else if (state.inflation > 6) {
      recTax = state.taxRate + 2;
      recSpending = state.govtSpending - 2;
      reason = "Cooling down the economy.";
  }
  // SCENARIO 4: Debt Crisis
  else if (state.nationalDebt > 130) {
      recTax = state.taxRate + 1;
      recSpending = state.govtSpending - 1;
      reason = "Debt is critical. Implementing austerity.";
  }
  else {
      // Revert to mean (20%)
      if (recTax < 20) recTax += 0.5;
      if (recTax > 20) recTax -= 0.5; // Auto-normalize taxes
      if (recSpending > 20) recSpending -= 0.5;
      reason = "Economy stable. Maintaining steady course.";
  }

  return {
    interestRate: Number(recommendedRate.toFixed(2)),
    taxRate: Number(recTax.toFixed(0)),
    govtSpending: Number(recSpending.toFixed(0)),
    reason
  };
}