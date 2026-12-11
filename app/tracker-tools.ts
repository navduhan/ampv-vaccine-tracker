import { useState } from 'react';
import { biosecurityChecks } from './dashboard-data';

export const formatNumber = new Intl.NumberFormat('en-US').format;
export const formatMoney = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
}).format;

const exampleDosing = { birds: '2500', vial: '1000', perBird: '1' };
const exampleEconomic = {
  birds: '2500', revenue: '20', mortality: '5', production: '10', cost: '0.50', avoided: '20',
};

function matchesExample<T extends Record<string, string>>(inputs: T, example: T) {
  return Object.keys(example).every((key) => inputs[key] === example[key]);
}

export function numericField(value: string, min: number, max: number, whole = false) {
  const number = Number(value);
  return value.trim() && Number.isFinite(number) && number >= min && number <= max && (!whole || Number.isSafeInteger(number))
    ? number
    : null;
}

export function saveTextFile(contents: string, name: string, mime: string) {
  const url = URL.createObjectURL(new Blob([contents], { type: mime }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function useTrackerTools() {
  const [dosing, setDosing] = useState(exampleDosing);
  const birds = numericField(dosing.birds, 1, 10_000_000, true);
  const vial = numericField(dosing.vial, 1, 1_000_000, true);
  const perBird = numericField(dosing.perBird, 1, 100, true);
  const doses = birds !== null && perBird !== null ? birds * perBird : null;
  const vials = doses !== null && vial !== null ? Math.ceil(doses / vial) : null;

  const [cold, setCold] = useState({ min: '2', max: '8', current: 5 });
  const low = numericField(cold.min, -30, 30);
  const high = numericField(cold.max, -30, 30);
  const temperatureStatus = low === null || high === null || low > high
    ? 'Enter a valid storage range'
    : cold.current < low
      ? 'Below selected range'
      : cold.current > high
        ? 'Above selected range'
        : 'Within selected range';

  const [economic, setEconomic] = useState(exampleEconomic);
  const flock = numericField(economic.birds, 1, 10_000_000, true);
  const revenue = numericField(economic.revenue, 0, 100_000);
  const mortality = numericField(economic.mortality, 0, 100);
  const production = numericField(economic.production, 0, 100);
  const cost = numericField(economic.cost, 0, 100_000);
  const avoided = numericField(economic.avoided, 0, 100);
  const losses = flock !== null && revenue !== null && mortality !== null && production !== null
    ? {
      mortality: flock * revenue * mortality / 100,
      production: flock * revenue * (1 - mortality / 100) * production / 100,
    }
    : null;
  const vaccination = flock !== null && cost !== null ? flock * cost : null;
  const totalLoss = losses ? losses.mortality + losses.production : null;
  const net = totalLoss !== null && avoided !== null && vaccination !== null
    ? totalLoss * avoided / 100 - vaccination
    : null;

  const [confirmed, setConfirmed] = useState<number[]>([]);
  function toggleCheck(index: number) {
    setConfirmed((checks) => checks.includes(index) ? checks.filter((check) => check !== index) : [...checks, index]);
  }

  return {
    dosing, setDosing, doses, vials, dosingIsExample: matchesExample(dosing, exampleDosing),
    cold, setCold, temperatureStatus,
    economic, setEconomic, losses, vaccination, totalLoss, net, economicIsExample: matchesExample(economic, exampleEconomic),
    confirmed, toggleCheck, openChecks: biosecurityChecks.length - confirmed.length,
  };
}

export type TrackerTools = ReturnType<typeof useTrackerTools>;
