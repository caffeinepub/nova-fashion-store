// Fashion-forward placeholder color palettes for products
export const productColorPalettes = [
  { bg: "#C8B8A8", accent: "#8B7355" }, // warm taupe
  { bg: "#9DB5A8", accent: "#5A7A6E" }, // sage green
  { bg: "#D4A9A1", accent: "#A06B60" }, // dusty rose
  { bg: "#4A4A52", accent: "#2C2C34" }, // charcoal
  { bg: "#C5A882", accent: "#9A7A52" }, // warm sand
  { bg: "#8A9BB0", accent: "#5A6E85" }, // slate blue
  { bg: "#C2875A", accent: "#9A6035" }, // terracotta
  { bg: "#B8B0A4", accent: "#8A8278" }, // warm gray
  { bg: "#7A9A8A", accent: "#4A7060" }, // muted green
  { bg: "#C4A8C0", accent: "#9A789A" }, // mauve
  { bg: "#A8C4C8", accent: "#789AA0" }, // dusty teal
  { bg: "#D4C0A0", accent: "#A89070" }, // cream gold
];

export const categoryColors = {
  women: { from: "#C8B8A8", to: "#A89878", text: "#FFFFFF" },
  men: { from: "#4A4A52", to: "#2C2C34", text: "#FFFFFF" },
  accessories: { from: "#9DB5A8", to: "#5A7A6E", text: "#FFFFFF" },
  shoes: { from: "#C5A882", to: "#9A7A52", text: "#FFFFFF" },
};

export function getProductColor(index: number) {
  return productColorPalettes[index % productColorPalettes.length];
}
