export function parseAmount(rawText: string): number {
  const cleaned = rawText.replace(/[^0-9.]/g, '');
  const value = Number(cleaned);
  if (Number.isNaN(value)) {
    throw new Error(`Could not parse amount from: "${rawText}"`);
  }
  return value;
}

export function expectedLineTotal(unitPrice: number, quantity: number): number {
  return Number((unitPrice * quantity).toFixed(2));
}
