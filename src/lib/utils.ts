export function isFilled(value?: string) {
  if (!value) return false;
  return !value.includes("ADD_") && value.trim().length > 0;
}
