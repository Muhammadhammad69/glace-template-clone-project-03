function extractDatePart(
  dateString: string,
  part: "day" | "month" | "year"
): string | number {
  const date = new Date(dateString);

  switch (part) {
    case "day":
      return date.getDate();
    case "month":
      return date.toLocaleString("en-US", { month: "long" });
    case "year":
      return date.getFullYear();
    default:
      return "";
  }
}



function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  const truncated = text.slice(0, maxLength);

  // remove last incomplete word
  const lastSpaceIndex = truncated.lastIndexOf(" ");
  if (lastSpaceIndex === -1) return truncated;

  return truncated.slice(0, lastSpaceIndex);
}
// utils/colorUtils.ts

function getTailwindColor(
  hex: string,
  percent: number,
  type: 'bg' | 'text'
): string {
  // Remove # if present
  hex = hex.replace(/^#/, '');

  // Convert hex to RGB
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  // Lighten the color
  r = Math.min(255, Math.floor(r + (255 - r) * (percent / 100)));
  g = Math.min(255, Math.floor(g + (255 - g) * (percent / 100)));
  b = Math.min(255, Math.floor(b + (255 - b) * (percent / 100)));

  // Convert back to hex
  const newHex =
    '#' +
    [r, g, b]
      .map(x => {
        const hexPart = x.toString(16);
        return hexPart.length === 1 ? '0' + hexPart : hexPart;
      })
      .join('');

  // Return Tailwind-style class string
  if (type === 'bg') {
    return `bg-[${newHex}]`;
  } else {
    return `text-[${newHex}]`;
  }
}

const slug = (s: string) => {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
};



export { extractDatePart, truncateText, getTailwindColor, slug };