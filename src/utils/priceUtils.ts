export const getSalePrice = (price: number): number => {
  const discount = Math.floor(Math.random() * 11) + 10; // 10–20%
  return Math.round(price - (price * discount) / 100);
};
