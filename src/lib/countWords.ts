const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
] as const;

const TENS = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
] as const;

export function countWord(value: number): string {
  if (!Number.isFinite(value)) {
    return "0";
  }

  const count = Math.max(0, Math.trunc(value));

  if (count < 20) {
    return ONES[count];
  }

  if (count < 100) {
    const tens = Math.floor(count / 10);
    const ones = count % 10;
    return ones === 0 ? TENS[tens] : `${TENS[tens]} ${ONES[ones]}`;
  }

  return String(count);
}

export function capitalizeFirst(value: string): string {
  return value.length === 0 ? value : value.charAt(0).toUpperCase() + value.slice(1);
}

const KANJI_DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"] as const;

function kanjiBelowTenThousand(value: number): string {
  if (value < 10) {
    return KANJI_DIGITS[value];
  }

  if (value < 20) {
    return `十${KANJI_DIGITS[value % 10]}`;
  }

  if (value < 100) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    return `${KANJI_DIGITS[tens]}十${KANJI_DIGITS[ones]}`;
  }

  if (value < 1000) {
    const hundreds = Math.floor(value / 100);
    const rest = value % 100;
    return `${KANJI_DIGITS[hundreds]}百${kanjiBelowTenThousand(rest)}`;
  }

  const thousands = Math.floor(value / 1000);
  const rest = value % 1000;
  return `${KANJI_DIGITS[thousands]}千${kanjiBelowTenThousand(rest)}`;
}

export function kanjiCount(value: number): string {
  if (!Number.isFinite(value)) {
    return "0";
  }

  const count = Math.max(0, Math.trunc(value));

  if (count === 0) {
    return "零";
  }

  if (count >= 10000) {
    return String(count);
  }

  return kanjiBelowTenThousand(count);
}
