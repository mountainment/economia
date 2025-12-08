import { EconomicState, GameEvent } from "../types";

// NEWS SERVICE (LOCAL ONLY)
// No external API calls. Purely local string templates.

export const generateMarketCommentary = (state: EconomicState, lastEvent: GameEvent | null): string => {
  // 1. Event Commentary
  if (lastEvent) {
    return `${lastEvent.newsHeadline} ${getEmojiForEvent(lastEvent.severity)}`;
  }

  // 2. High Inflation
  if (state.inflation > 8.0) {
    return getRandom([
      "Prices are skyrocketing! Consumers are panic buying! 🛒🔥",
      "Inflation Alert: Money is losing value fast! 💸",
      "Central Bank under pressure to crush inflation! 🔨",
      "Cost of living crisis intensifies! 🏠📈"
    ]);
  }

  // 3. Deflation
  if (state.inflation < 0) {
    return getRandom([
      "Deflationary spiral? Prices are falling! ❄️",
      "Consumers delaying purchases waiting for lower prices. 📉",
      "Economy is freezing up! We need stimulus! 🥶",
      "Merchants slashing prices to move inventory! 🏷️"
    ]);
  }

  // 4. Recession
  if (state.gdpGrowth < -2.0) {
    return getRandom([
      "Recession confirmed! GDP is shrinking! 📉",
      "Factories are closing down. Dark days ahead. 🏭🚫",
      "Economic contraction accelerates. 📉",
      "Business confidence hits all-time low. 📉"
    ]);
  }

  // 5. Unemployment
  if (state.unemployment > 10.0) {
    return getRandom([
      "Unemployment crisis! Job lines are growing. 👷‍♂️📉",
      "Labor market collapses. People need work! 🪧",
      "Mass layoffs reported in tech and manufacturing. 📉",
      "Youth unemployment hits record highs. 😟"
    ]);
  }

  // 6. Boom
  if (state.gdpGrowth > 5.0 && state.inflation < 4.0) {
    return getRandom([
      "Economic Boom! The good times are rolling! 🚀",
      "Goldilocks Economy: High growth, low inflation! 🐻🥣",
      "Stock market hits all-time highs! 📈💰",
      "Productivity is soaring! 🦅"
    ]);
  }

  // 7. Debt
  if (state.nationalDebt > 150) {
    return getRandom([
      "Debt Crisis looming? Bond markets are nervous. 📜😰",
      "National Debt is unsustainable! 📉",
      "Credit rating agencies warn of downgrade. 📉",
      "Interest payments are eating the budget! 💸"
    ]);
  }

  // 8. Default / Boring
  return getRandom([
    "Markets are mixed today. ⚖️",
    "Traders await the next Central Bank decision. 🏦",
    "Economy is holding steady. 🐢",
    "Analysts project stable growth. 📊",
    "Quiet day on the trading floor. ☕"
  ]);
};

const getRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

const getEmojiForEvent = (severity: string) => {
  switch(severity) {
    case 'LOW': return '🗞️';
    case 'MEDIUM': return '📢';
    case 'HIGH': return '🚨';
    case 'CATASTROPHIC': return '☠️';
    default: return '📰';
  }
};