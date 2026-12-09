interface Budget {
  budgetActive?: boolean;
  currency?: string;
  minFee: number;
  maxFee: number;
}

const currencyCodes: Record<string, string> = {
  '$': 'USD', '€': 'EUR', '£': 'GBP', '₹': 'INR', RUB: 'RUB',
};

/** Compare fees in their stated currency; never imply a live conversion. */
export function matchesUniversityBudget(
  fee: { amount: number; currency: string } | undefined,
  budget: Budget,
): boolean {
  if (!budget.budgetActive) return true;
  if (!fee) return false;
  return fee.currency === currencyCodes[budget.currency || '$']
    && fee.amount >= budget.minFee && fee.amount <= budget.maxFee;
}
