export const calculateScore = (val, target, inverse, max) => {
  const value = parseFloat(val);
  if (isNaN(value)) return 0;

  if (inverse) {
    // For "Lower is Better" (e.g., Response Time)
    if (value <= target) return 100;
    if (value >= max) return 0;
    return 100 - ((value - target) / (max - target)) * 100;
  } else {
    // For "Higher is Better" (e.g., Availability)
    if (value >= target) return 100;
    return (value / target) * 100;
  }
};

export const getInterpretation = (score) => {
  if (score >= 80) return { label: 'Strong', color: 'text-green-600', bg: 'bg-green-100' };
  if (score >= 60) return { label: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-100' };
  return { label: 'Weak', color: 'text-red-600', bg: 'bg-red-100' };
};