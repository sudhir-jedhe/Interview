# Recommended Project Structure

To organize the **OmniMetric** React application into a clean, modular component architecture, split the single-file code into logical modules across `src/utils/`, `src/data/`, `src/hooks/`, and `src/components/`.

### Recommended Project Structure

```text
src/
├── utils/
│   └── precisionDecimal.js      # Zero-dependency 45-digit BigInt math engine & scientific formatter
├── data/
│   └── categories.js            # All 17 measurement domains, conversion formulas, and FX constants
├── hooks/
│   └── useCurrencyRates.js      # Live HTTPS FX fetcher with localStorage offline fallback & auto-refresh
├── components/
│   ├── Header.jsx               # Top bar with branding, precision selector, and reset button
│   ├── CategorySidebar.jsx      # Searchable 17-domain navigation sidebar & mobile drawer
│   ├── ConverterWorkspace.jsx   # Main input, From/To dropdowns, Swap utility, DPI/Acoustic controls & formula bar
│   ├── AllUnitsMatrix.jsx       # Instant simultaneous conversion grid with unit filter & one-click copy
│   └── RecentConversionsBar.jsx # Quick-access history pills for recent calculations
└── App.jsx                      # Main state coordinator connecting hooks and UI components

```

---

### 1. `src/utils/precisionDecimal.js`

Handles arbitrary-precision arithmetic (45 internal decimal places, ES2015-compatible `BigInt`) and automatic superscript scientific notation.

```javascript
const SCALE = 45;
const ZERO = BigInt(0);
const ONE = BigInt(1);
const TWO = BigInt(2);
const TEN = BigInt(10);

function pow10Big(exp) {
  if (exp <= 0) return ONE;
  return BigInt("1" + "0".repeat(exp));
}

const SCALE_FACTOR = pow10Big(SCALE);
const HALF_SCALE = SCALE_FACTOR / TWO;

const SUPERSCRIPTS = {
  "-": "⁻",
  0: "⁰",
  1: "¹",
  2: "²",
  3: "³",
  4: "⁴",
  5: "⁵",
  6: "⁶",
  7: "⁷",
  8: "⁸",
  9: "⁹",
};

export function toSuperscript(numStr) {
  return String(numStr)
    .split("")
    .map((ch) => SUPERSCRIPTS[ch] || ch)
    .join("");
}

export class PrecisionDecimal {
  constructor(value) {
    if (value instanceof PrecisionDecimal) {
      this.scaled = value.scaled;
      return;
    }
    if (typeof value === "bigint") {
      this.scaled = value * SCALE_FACTOR;
      return;
    }
    const str = String(value ?? "0").trim();
    if (!str || str === "-" || str === "." || str === "-.") {
      this.scaled = ZERO;
      return;
    }
    this.scaled = PrecisionDecimal._parseToScaled(str);
  }

  static _parseToScaled(str) {
    const match = str.match(/^([+-])?(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/);
    if (!match) return ZERO;

    const sign = match[1] === "-" ? BigInt(-1) : ONE;
    const intPart = match[2] || "0";
    const fracPart = match[3] || "";
    const exp = match[4] ? parseInt(match[4], 10) : 0;

    const digits = intPart + fracPart;
    if (/^0+$/.test(digits)) return ZERO;

    const shift = SCALE + exp - fracPart.length;
    const raw = BigInt(digits);

    if (shift >= 0) {
      return sign * raw * pow10Big(shift);
    } else {
      const div = pow10Big(-shift);
      const q = raw / div;
      const r = raw % div;
      const rounded = r * TWO >= div ? q + ONE : q;
      return sign * rounded;
    }
  }

  static fromScaled(scaledBigInt) {
    const d = new PrecisionDecimal(0);
    d.scaled = scaledBigInt;
    return d;
  }

  add(other) {
    const o = new PrecisionDecimal(other);
    return PrecisionDecimal.fromScaled(this.scaled + o.scaled);
  }

  sub(other) {
    const o = new PrecisionDecimal(other);
    return PrecisionDecimal.fromScaled(this.scaled - o.scaled);
  }

  mul(other) {
    const o = new PrecisionDecimal(other);
    const prod = this.scaled * o.scaled;
    const isNeg = prod < ZERO;
    const absProd = isNeg ? -prod : prod;
    const q = absProd / SCALE_FACTOR;
    const r = absProd % SCALE_FACTOR;
    const rounded = r >= HALF_SCALE ? q + ONE : q;
    return PrecisionDecimal.fromScaled(isNeg ? -rounded : rounded);
  }

  div(other) {
    const o = new PrecisionDecimal(other);
    if (o.scaled === ZERO) return PrecisionDecimal.fromScaled(ZERO);
    const isNeg = this.scaled < ZERO !== o.scaled < ZERO;
    const absA = this.scaled < ZERO ? -this.scaled : this.scaled;
    const absB = o.scaled < ZERO ? -o.scaled : o.scaled;
    const num = absA * SCALE_FACTOR;
    const q = num / absB;
    const r = num % absB;
    const rounded = r * TWO >= absB ? q + ONE : q;
    return PrecisionDecimal.fromScaled(isNeg ? -rounded : rounded);
  }

  isZero() {
    return this.scaled === ZERO;
  }

  format(sigDigits = 12) {
    if (this.scaled === ZERO) return "0";
    const isNeg = this.scaled < ZERO;
    const abs = isNeg ? -this.scaled : this.scaled;

    const padded = abs.toString().padStart(SCALE + 1, "0");
    const intRaw = padded.slice(0, padded.length - SCALE);
    const fracRaw = padded.slice(padded.length - SCALE);

    const firstNonZeroInt = intRaw.search(/[1-9]/);
    let exponent;
    let sigStr;

    if (firstNonZeroInt !== -1) {
      const cleanInt = intRaw.slice(firstNonZeroInt);
      exponent = cleanInt.length - 1;
      sigStr = cleanInt + fracRaw;
    } else {
      const firstNonZeroFrac = fracRaw.search(/[1-9]/);
      if (firstNonZeroFrac === -1) return "0";
      exponent = -(firstNonZeroFrac + 1);
      sigStr = fracRaw.slice(firstNonZeroFrac);
    }

    const totalLen = Math.max(sigDigits + 2, sigStr.length);
    sigStr = sigStr.padEnd(totalLen, "0");

    const roundedDigits = sigStr.slice(0, sigDigits).split("").map(Number);
    const nextDigit = Number(sigStr[sigDigits] || "0");

    if (nextDigit >= 5) {
      let carry = 1;
      for (let i = roundedDigits.length - 1; i >= 0 && carry; i--) {
        const sum = roundedDigits[i] + carry;
        if (sum === 10) {
          roundedDigits[i] = 0;
        } else {
          roundedDigits[i] = sum;
          carry = 0;
        }
      }
      if (carry) {
        roundedDigits.unshift(1);
        roundedDigits.pop();
        exponent += 1;
      }
    }

    const useScientific = exponent < -6 || exponent >= 12;
    const signStr = isNeg ? "-" : "";

    if (useScientific) {
      const trimmed = roundedDigits.join("").replace(/0+$/, "");
      const mantissa =
        trimmed.length > 1 ? `${trimmed[0]}.${trimmed.slice(1)}` : trimmed[0];
      return `${signStr}${mantissa} × 10${toSuperscript(exponent)}`;
    }

    if (exponent >= 0) {
      const intLen = exponent + 1;
      const digitsFull = roundedDigits
        .join("")
        .padEnd(Math.max(intLen, roundedDigits.length), "0");
      const intOut = digitsFull.slice(0, intLen);
      const fracOut = digitsFull.slice(intLen).replace(/0+$/, "");
      const formattedInt = intOut.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return fracOut
        ? `${signStr}${formattedInt}.${fracOut}`
        : `${signStr}${formattedInt}`;
    } else {
      const leadingZeros = "0".repeat(-exponent - 1);
      const fracOut = (leadingZeros + roundedDigits.join("")).replace(
        /0+$/,
        "",
      );
      return `${signStr}0.${fracOut}`;
    }
  }
}

export const PD = (val) => new PrecisionDecimal(val);
```

---

### 2. `src/data/categories.js`

Centralizes the 17 measurement domains, linear factors, non-linear temperature formulas, DPI/PPI scaling, and acoustic decibel ratios.

```javascript
import { PD } from "../utils/precisionDecimal";

export const PI_40 = "3.1415926535897932384626433832795028841971";
export const LN10_40 = "2.3025850929940456840179914546843642076011";

export const FALLBACK_FX_RATES = {
  USD: "1",
  EUR: "0.9412",
  GBP: "0.7885",
  INR: "84.9250",
  JPY: "153.6500",
  CAD: "1.4180",
  AUD: "1.5640",
  CHF: "0.8895",
  CNY: "7.2650",
  SGD: "1.3450",
};

export const CATEGORIES = [
  {
    id: "temperature",
    name: "Temperature",
    shortName: "Temp",
    description: "Non-linear thermal scale equations",
    defaultFrom: "C",
    defaultTo: "F",
    isNonLinear: true,
    units: [
      { id: "C", name: "Celsius", symbol: "°C" },
      { id: "F", name: "Fahrenheit", symbol: "°F" },
      { id: "K", name: "Kelvin", symbol: "K" },
      { id: "R", name: "Rankine", symbol: "°R" },
    ],
  },
  {
    id: "weight",
    name: "Weight / Mass",
    shortName: "Mass",
    description: "Metric, avoirdupois, and imperial mass units",
    defaultFrom: "kg",
    defaultTo: "lb",
    units: [
      { id: "kg", name: "Kilogram", symbol: "kg", toBase: "1" },
      { id: "g", name: "Gram", symbol: "g", toBase: "0.001" },
      { id: "mg", name: "Milligram", symbol: "mg", toBase: "0.000001" },
      { id: "lb", name: "Pound", symbol: "lb", toBase: "0.45359237" },
      { id: "oz", name: "Ounce", symbol: "oz", toBase: "0.028349523125" },
      { id: "st", name: "Stone", symbol: "st", toBase: "6.35029318" },
      { id: "t", name: "Metric Ton", symbol: "t", toBase: "1000" },
    ],
  },
  {
    id: "length",
    name: "Length / Distance",
    shortName: "Length",
    description: "SI meters, imperial lengths, and nautical miles",
    defaultFrom: "m",
    defaultTo: "ft",
    units: [
      { id: "m", name: "Meter", symbol: "m", toBase: "1" },
      { id: "km", name: "Kilometer", symbol: "km", toBase: "1000" },
      { id: "cm", name: "Centimeter", symbol: "cm", toBase: "0.01" },
      { id: "mm", name: "Millimeter", symbol: "mm", toBase: "0.001" },
      { id: "mi", name: "Mile", symbol: "mi", toBase: "1609.344" },
      { id: "yd", name: "Yard", symbol: "yd", toBase: "0.9144" },
      { id: "ft", name: "Foot", symbol: "ft", toBase: "0.3048" },
      { id: "in", name: "Inch", symbol: "in", toBase: "0.0254" },
      { id: "nmi", name: "Nautical Mile", symbol: "nmi", toBase: "1852" },
    ],
  },
  {
    id: "speed",
    name: "Speed",
    shortName: "Speed",
    description: "Terrestrial, aviation, and maritime velocity",
    defaultFrom: "kmh",
    defaultTo: "mph",
    units: [
      { id: "ms", name: "Meters per second", symbol: "m/s", toBase: "1" },
      {
        id: "kmh",
        name: "Kilometers per hour",
        symbol: "km/h",
        toBase: "0.27777777777777777777777777777777777778",
      },
      { id: "mph", name: "Miles per hour", symbol: "mph", toBase: "0.44704" },
      {
        id: "kt",
        name: "Knots",
        symbol: "kt",
        toBase: "0.51444444444444444444444444444444444444",
      },
    ],
  },
  {
    id: "currency",
    name: "Currency",
    shortName: "FX",
    description: "Live global exchange rates with offline cache",
    defaultFrom: "USD",
    defaultTo: "INR",
    isLiveCurrency: true,
    units: [
      { id: "USD", name: "US Dollar", symbol: "USD" },
      { id: "EUR", name: "Euro", symbol: "EUR" },
      { id: "GBP", name: "British Pound", symbol: "GBP" },
      { id: "INR", name: "Indian Rupee", symbol: "INR" },
      { id: "JPY", name: "Japanese Yen", symbol: "JPY" },
      { id: "CAD", name: "Canadian Dollar", symbol: "CAD" },
      { id: "AUD", name: "Australian Dollar", symbol: "AUD" },
      { id: "CHF", name: "Swiss Franc", symbol: "CHF" },
      { id: "CNY", name: "Chinese Yuan", symbol: "CNY" },
      { id: "SGD", name: "Singapore Dollar", symbol: "SGD" },
    ],
  },
  {
    id: "volume",
    name: "Volume",
    shortName: "Volume",
    description: "Metric liters alongside US Customary & UK Imperial",
    defaultFrom: "L",
    defaultTo: "gal_us",
    units: [
      { id: "L", name: "Liter", symbol: "L", toBase: "1" },
      { id: "mL", name: "Milliliter", symbol: "mL", toBase: "0.001" },
      { id: "m3", name: "Cubic Meter", symbol: "m³", toBase: "1000" },
      {
        id: "gal_us",
        name: "Gallon (US)",
        symbol: "gal (US)",
        toBase: "3.785411784",
      },
      {
        id: "gal_uk",
        name: "Gallon (UK)",
        symbol: "gal (UK)",
        toBase: "4.54609",
      },
      {
        id: "qt_us",
        name: "Quart (US)",
        symbol: "qt (US)",
        toBase: "0.946352946",
      },
      {
        id: "qt_uk",
        name: "Quart (UK)",
        symbol: "qt (UK)",
        toBase: "1.1365225",
      },
      {
        id: "pt_us",
        name: "Pint (US)",
        symbol: "pt (US)",
        toBase: "0.473176473",
      },
      {
        id: "pt_uk",
        name: "Pint (UK)",
        symbol: "pt (UK)",
        toBase: "0.56826125",
      },
      { id: "cup", name: "Cup (US)", symbol: "cup", toBase: "0.2365882365" },
      {
        id: "floz_us",
        name: "Fluid Ounce (US)",
        symbol: "fl oz (US)",
        toBase: "0.0295735295625",
      },
      {
        id: "floz_uk",
        name: "Fluid Ounce (UK)",
        symbol: "fl oz (UK)",
        toBase: "0.0284130625",
      },
    ],
  },
  {
    id: "time",
    name: "Time",
    shortName: "Time",
    description: "Sub-second intervals through Gregorian years",
    defaultFrom: "hr",
    defaultTo: "s",
    units: [
      { id: "ns", name: "Nanosecond", symbol: "ns", toBase: "0.000000001" },
      { id: "us", name: "Microsecond", symbol: "μs", toBase: "0.000001" },
      { id: "ms", name: "Millisecond", symbol: "ms", toBase: "0.001" },
      { id: "s", name: "Second", symbol: "s", toBase: "1" },
      { id: "min", name: "Minute", symbol: "min", toBase: "60" },
      { id: "hr", name: "Hour", symbol: "hr", toBase: "3600" },
      { id: "d", name: "Day", symbol: "d", toBase: "86400" },
      { id: "wk", name: "Week", symbol: "wk", toBase: "604800" },
      {
        id: "mo",
        name: "Month (Avg Gregorian)",
        symbol: "mo",
        toBase: "2629746",
      },
      {
        id: "yr",
        name: "Year (Gregorian 365.2425d)",
        symbol: "yr",
        toBase: "31556952",
      },
    ],
  },
  {
    id: "area",
    name: "Area",
    shortName: "Area",
    description: "Land surveying, architectural, and metric surface area",
    defaultFrom: "m2",
    defaultTo: "ft2",
    units: [
      { id: "m2", name: "Square Meter", symbol: "m²", toBase: "1" },
      { id: "km2", name: "Square Kilometer", symbol: "km²", toBase: "1000000" },
      {
        id: "mi2",
        name: "Square Mile",
        symbol: "mi²",
        toBase: "2589988.110336",
      },
      { id: "ac", name: "Acre", symbol: "ac", toBase: "4046.8564224" },
      { id: "ha", name: "Hectare", symbol: "ha", toBase: "10000" },
      { id: "ft2", name: "Square Foot", symbol: "ft²", toBase: "0.09290304" },
      { id: "in2", name: "Square Inch", symbol: "in²", toBase: "0.00064516" },
    ],
  },
  {
    id: "pressure",
    name: "Pressure",
    shortName: "Pressure",
    description: "Atmospheric, barometric, and mechanical stress units",
    defaultFrom: "bar",
    defaultTo: "psi",
    units: [
      { id: "Pa", name: "Pascal", symbol: "Pa", toBase: "1" },
      { id: "kPa", name: "Kilopascal", symbol: "kPa", toBase: "1000" },
      { id: "bar", name: "Bar", symbol: "bar", toBase: "100000" },
      {
        id: "psi",
        name: "Pound per square inch",
        symbol: "psi",
        toBase: "6894.757293168361",
      },
      {
        id: "atm",
        name: "Standard Atmosphere",
        symbol: "atm",
        toBase: "101325",
      },
      {
        id: "mmHg",
        name: "Millimeter of Mercury",
        symbol: "mmHg",
        toBase: "133.322387415",
      },
    ],
  },
  {
    id: "energy",
    name: "Energy",
    shortName: "Energy",
    description: "Thermodynamic, nutritional, electrical, and quantum energy",
    defaultFrom: "kWh",
    defaultTo: "J",
    units: [
      { id: "J", name: "Joule", symbol: "J", toBase: "1" },
      { id: "kJ", name: "Kilojoule", symbol: "kJ", toBase: "1000" },
      {
        id: "cal",
        name: "Thermochemical Calorie",
        symbol: "cal",
        toBase: "4.184",
      },
      {
        id: "kcal",
        name: "Kilocalorie (Food Cal)",
        symbol: "kcal",
        toBase: "4184",
      },
      { id: "Wh", name: "Watt-hour", symbol: "Wh", toBase: "3600" },
      { id: "kWh", name: "Kilowatt-hour", symbol: "kWh", toBase: "3600000" },
      {
        id: "BTU",
        name: "British Thermal Unit (IT)",
        symbol: "BTU",
        toBase: "1055.05585262",
      },
      {
        id: "eV",
        name: "Electronvolt",
        symbol: "eV",
        toBase: "0.0000000000000000001602176634",
      },
    ],
  },
  {
    id: "data",
    name: "Data Storage",
    shortName: "Data",
    description: "Explicit SI Decimal (10³) and IEC Binary (2¹⁰) standards",
    defaultFrom: "GB",
    defaultTo: "GiB",
    isDataCategory: true,
    units: [
      { id: "b", name: "Bit", symbol: "b", standard: "Base", toBase: "0.125" },
      { id: "B", name: "Byte", symbol: "B", standard: "Base", toBase: "1" },
      {
        id: "KB",
        name: "Kilobyte (Decimal)",
        symbol: "KB",
        standard: "SI (10³)",
        toBase: "1000",
      },
      {
        id: "KiB",
        name: "Kibibyte (Binary)",
        symbol: "KiB",
        standard: "IEC (2¹⁰)",
        toBase: "1024",
      },
      {
        id: "MB",
        name: "Megabyte (Decimal)",
        symbol: "MB",
        standard: "SI (10⁶)",
        toBase: "1000000",
      },
      {
        id: "MiB",
        name: "Mebibyte (Binary)",
        symbol: "MiB",
        standard: "IEC (2²⁰)",
        toBase: "1048576",
      },
      {
        id: "GB",
        name: "Gigabyte (Decimal)",
        symbol: "GB",
        standard: "SI (10⁹)",
        toBase: "1000000000",
      },
      {
        id: "GiB",
        name: "Gibibyte (Binary)",
        symbol: "GiB",
        standard: "IEC (2³⁰)",
        toBase: "1073741824",
      },
      {
        id: "TB",
        name: "Terabyte (Decimal)",
        symbol: "TB",
        standard: "SI (10¹²)",
        toBase: "1000000000000",
      },
      {
        id: "TiB",
        name: "Tebibyte (Binary)",
        symbol: "TiB",
        standard: "IEC (2⁴⁰)",
        toBase: "1099511627776",
      },
      {
        id: "PB",
        name: "Petabyte (Decimal)",
        symbol: "PB",
        standard: "SI (10¹⁵)",
        toBase: "1000000000000000",
      },
      {
        id: "PiB",
        name: "Pebibyte (Binary)",
        symbol: "PiB",
        standard: "IEC (2⁵⁰)",
        toBase: "1125899906842624",
      },
    ],
  },
  {
    id: "current",
    name: "Electric Current",
    shortName: "Current",
    description: "SI base ampere and scaled electrical current units",
    defaultFrom: "A",
    defaultTo: "mA",
    units: [
      { id: "A", name: "Ampere", symbol: "A", toBase: "1" },
      { id: "mA", name: "Milliampere", symbol: "mA", toBase: "0.001" },
      { id: "uA", name: "Microampere", symbol: "μA", toBase: "0.000001" },
      { id: "kA", name: "Kiloampere", symbol: "kA", toBase: "1000" },
    ],
  },
  {
    id: "force",
    name: "Force",
    shortName: "Force",
    description: "Newtonian mechanics, CGS dynes, and gravitational force",
    defaultFrom: "N",
    defaultTo: "lbf",
    units: [
      { id: "N", name: "Newton", symbol: "N", toBase: "1" },
      { id: "kN", name: "Kilonewton", symbol: "kN", toBase: "1000" },
      { id: "dyn", name: "Dyne", symbol: "dyn", toBase: "0.00001" },
      {
        id: "lbf",
        name: "Pound-force",
        symbol: "lbf",
        toBase: "4.4482216152605",
      },
      { id: "kgf", name: "Kilogram-force", symbol: "kgf", toBase: "9.80665" },
    ],
  },
  {
    id: "frequency",
    name: "Frequency",
    shortName: "Freq",
    description: "Periodic cycles per second across RF and clock spectra",
    defaultFrom: "MHz",
    defaultTo: "GHz",
    units: [
      { id: "Hz", name: "Hertz", symbol: "Hz", toBase: "1" },
      { id: "kHz", name: "Kilohertz", symbol: "kHz", toBase: "1000" },
      { id: "MHz", name: "Megahertz", symbol: "MHz", toBase: "1000000" },
      { id: "GHz", name: "Gigahertz", symbol: "GHz", toBase: "1000000000" },
    ],
  },
  {
    id: "resolution",
    name: "Image / Digital Resolution",
    shortName: "DPI/PX",
    description: "Pixel-to-physical print dimensions scaled by DPI / PPI",
    defaultFrom: "px",
    defaultTo: "in",
    hasDpiParam: true,
    units: [
      { id: "px", name: "Pixels", symbol: "px" },
      { id: "in", name: "Inches", symbol: "in" },
      { id: "cm", name: "Centimeters", symbol: "cm" },
    ],
  },
  {
    id: "angle",
    name: "Angle",
    shortName: "Angle",
    description: "Planar geometry, radians, gradians, and arc subdivisions",
    defaultFrom: "deg",
    defaultTo: "rad",
    units: [
      { id: "deg", name: "Degree", symbol: "°", toBase: "1" },
      {
        id: "rad",
        name: "Radian",
        symbol: "rad",
        toBase: PD("180").div(PD(PI_40)).scaled,
      },
      { id: "grad", name: "Gradian", symbol: "grad", toBase: "0.9" },
      {
        id: "arcmin",
        name: "Arcminute",
        symbol: "'",
        toBase: "0.01666666666666666666666666666666666667",
      },
      {
        id: "arcsec",
        name: "Arcsecond",
        symbol: '"',
        toBase: "0.00027777777777777777777777777777777778",
      },
    ],
  },
  {
    id: "acoustic",
    name: "Sound / Acoustic Level",
    shortName: "Acoustic",
    description: "Logarithmic ratios in Decibels, Bels, and Nepers",
    defaultFrom: "dB",
    defaultTo: "Np",
    hasAcousticMode: true,
    units: [
      { id: "dB", name: "Decibel", symbol: "dB" },
      { id: "B", name: "Bel", symbol: "B" },
      { id: "Np", name: "Neper", symbol: "Np" },
    ],
  },
];

export function evaluateConversion(
  category,
  valueStr,
  fromUnitId,
  toUnitId,
  options,
) {
  if (
    valueStr === "" ||
    valueStr === "-" ||
    valueStr === "." ||
    valueStr === "-."
  ) {
    return PD(0);
  }
  const val = PD(valueStr);
  if (fromUnitId === toUnitId) return val;

  if (category.id === "temperature") {
    let celsius;
    if (fromUnitId === "C") celsius = val;
    else if (fromUnitId === "F")
      celsius = val.sub(PD(32)).mul(PD(5)).div(PD(9));
    else if (fromUnitId === "K") celsius = val.sub(PD("273.15"));
    else if (fromUnitId === "R")
      celsius = val.sub(PD("491.67")).mul(PD(5)).div(PD(9));
    else celsius = val;

    if (toUnitId === "C") return celsius;
    if (toUnitId === "F") return celsius.mul(PD(9)).div(PD(5)).add(PD(32));
    if (toUnitId === "K") return celsius.add(PD("273.15"));
    if (toUnitId === "R")
      return celsius.add(PD("273.15")).mul(PD(9)).div(PD(5));
    return celsius;
  }

  if (category.id === "resolution") {
    const dpiVal = Math.max(1, Number(options.dpi) || 300);
    const dpi = PD(dpiVal);
    const cmPerInch = PD("2.54");

    let inches;
    if (fromUnitId === "in") inches = val;
    else if (fromUnitId === "px") inches = val.div(dpi);
    else if (fromUnitId === "cm") inches = val.div(cmPerInch);
    else inches = val;

    if (toUnitId === "in") return inches;
    if (toUnitId === "px") return inches.mul(dpi);
    if (toUnitId === "cm") return inches.mul(cmPerInch);
    return inches;
  }

  if (category.id === "acoustic") {
    const ln10 = PD(LN10_40);
    const npPerBel = options.acousticMode === "power" ? ln10.div(PD(2)) : ln10;

    let bels;
    if (fromUnitId === "B") bels = val;
    else if (fromUnitId === "dB") bels = val.div(PD(10));
    else if (fromUnitId === "Np") bels = val.div(npPerBel);
    else bels = val;

    if (toUnitId === "B") return bels;
    if (toUnitId === "dB") return bels.mul(PD(10));
    if (toUnitId === "Np") return bels.mul(npPerBel);
    return bels;
  }

  if (category.id === "currency") {
    const rates = options.fxRates || FALLBACK_FX_RATES;
    const fromRate = PD(rates[fromUnitId] || "1");
    const toRate = PD(rates[toUnitId] || "1");
    const usdAmount = val.div(fromRate);
    return usdAmount.mul(toRate);
  }

  const fromUnit = category.units.find((u) => u.id === fromUnitId);
  const toUnit = category.units.find((u) => u.id === toUnitId);
  if (!fromUnit || !toUnit) return val;

  const fromFactor =
    typeof fromUnit.toBase === "bigint"
      ? (() => {
          const d = PD(0);
          d.scaled = fromUnit.toBase;
          return d;
        })()
      : PD(fromUnit.toBase);

  const toFactor =
    typeof toUnit.toBase === "bigint"
      ? (() => {
          const d = PD(0);
          d.scaled = toUnit.toBase;
          return d;
        })()
      : PD(toUnit.toBase);

  return val.mul(fromFactor).div(toFactor);
}

export function getConversionFormulaText(category, fromUnit, toUnit, options) {
  if (!fromUnit || !toUnit) return "";
  if (fromUnit.id === toUnit.id)
    return `1 ${fromUnit.symbol} = 1 ${toUnit.symbol}`;

  if (category.id === "temperature") {
    const map = {
      "C->F": "°F = (°C × 9/5) + 32",
      "F->C": "°C = (°F − 32) × 5/9",
      "C->K": "K = °C + 273.15",
      "K->C": "°C = K − 273.15",
      "C->R": "°R = (°C + 273.15) × 9/5",
      "R->C": "°C = (°R − 491.67) × 5/9",
      "F->K": "K = (°F − 32) × 5/9 + 273.15",
      "K->F": "°F = (K − 273.15) × 9/5 + 32",
      "F->R": "°R = °F + 459.67",
      "R->F": "°F = °R − 459.67",
      "K->R": "°R = K × 9/5",
      "R->K": "K = °R × 5/9",
    };
    return map[`${fromUnit.id}->${toUnit.id}`] || "";
  }

  if (category.id === "resolution") {
    const dpi = Math.max(1, Number(options.dpi) || 300);
    const unitRate = evaluateConversion(
      category,
      "1",
      fromUnit.id,
      toUnit.id,
      options,
    );
    return `1 ${fromUnit.symbol} = ${unitRate.format(8)} ${toUnit.symbol} (at ${dpi} DPI)`;
  }

  if (category.id === "acoustic") {
    const modeLabel =
      options.acousticMode === "power"
        ? "Power ratio (10 log₁₀)"
        : "Field/Pressure ratio (20 log₁₀)";
    const unitRate = evaluateConversion(
      category,
      "1",
      fromUnit.id,
      toUnit.id,
      options,
    );
    return `1 ${fromUnit.symbol} = ${unitRate.format(8)} ${toUnit.symbol} • ${modeLabel}`;
  }

  const unitRate = evaluateConversion(
    category,
    "1",
    fromUnit.id,
    toUnit.id,
    options,
  );
  return `1 ${fromUnit.symbol} = ${unitRate.format(10)} ${toUnit.symbol}`;
}
```

---

### 3. `src/hooks/useCurrencyRates.js`

Encapsulates live HTTPS FX fetching, configurable polling intervals, and `localStorage` offline caching.

```javascript
import { useState, useEffect, useCallback } from "react";
import { FALLBACK_FX_RATES } from "../data/categories";

const FX_STORAGE_KEY = "omnimetric_fx_cache_v1";

export function useCurrencyRates() {
  const [fxRates, setFxRates] = useState(() => {
    try {
      const cached = localStorage.getItem(FX_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.rates) return parsed.rates;
      }
    } catch (_) {}
    return FALLBACK_FX_RATES;
  });

  const [fxStatus, setFxStatus] = useState({
    mode: "cached",
    lastUpdated: "Dec 2026 Baseline",
    loading: false,
  });

  const [fxRefreshInterval, setFxRefreshInterval] = useState(3600000);

  const fetchLiveFxRates = useCallback(async () => {
    setFxStatus((prev) => ({ ...prev, loading: true }));
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      const res = await fetch("https://open.er-api.com/v6/latest/USD", {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error("FX API unavailable");
      const data = await res.json();
      if (data && data.rates) {
        const merged = { ...FALLBACK_FX_RATES };
        Object.keys(FALLBACK_FX_RATES).forEach((code) => {
          if (data.rates[code]) {
            merged[code] = String(data.rates[code]);
          }
        });
        const timestamp = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        setFxRates(merged);
        setFxStatus({
          mode: "live",
          lastUpdated: `Live • ${timestamp}`,
          loading: false,
        });
        try {
          localStorage.setItem(
            FX_STORAGE_KEY,
            JSON.stringify({ rates: merged, updatedAt: Date.now() }),
          );
        } catch (_) {}
      }
    } catch (_) {
      setFxStatus((prev) => ({
        mode: "offline",
        lastUpdated: prev.lastUpdated || "Offline Cache",
        loading: false,
      }));
    }
  }, []);

  useEffect(() => {
    fetchLiveFxRates();
    if (fxRefreshInterval <= 0) return;
    const timer = setInterval(fetchLiveFxRates, fxRefreshInterval);
    return () => clearInterval(timer);
  }, [fetchLiveFxRates, fxRefreshInterval]);

  return {
    fxRates,
    fxStatus,
    fxRefreshInterval,
    setFxRefreshInterval,
    fetchLiveFxRates,
  };
}
```

---

### 4. `src/components/Header.jsx`

Displays the application branding, mobile sidebar toggle, significant-digit precision selector, and reset button.

```js
import React from "react";
import { Calculator, Menu, X, RotateCcw } from "lucide-react";

export default function Header({
  mobileMenuOpen,
  setMobileMenuOpen,
  precision,
  setPrecision,
  onReset,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle category menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  OmniMetric
                </h1>
                <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 sm:inline-block">
                  17 Domains
                </span>
              </div>
              <p className="hidden text-xs text-slate-500 sm:block">
                45-digit arbitrary-precision unit conversion engine
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
            <label
              htmlFor="precision-select"
              className="text-xs font-medium text-slate-600"
            >
              Precision
            </label>
            <select
              id="precision-select"
              value={precision}
              onChange={(e) => setPrecision(Number(e.target.value))}
              className="bg-transparent text-xs font-semibold text-slate-900 focus:outline-none"
            >
              <option value={6}>6 sig. digits</option>
              <option value={9}>9 sig. digits</option>
              <option value={12}>12 sig. digits</option>
              <option value={15}>15 sig. digits</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onReset}
            title="Reset value to 1"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
}
```

---

### 5. `src/components/CategorySidebar.jsx`

Provides the persistent desktop sidebar and responsive mobile slide-over menu with domain search.

```js
import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "../data/categories";

export default function CategorySidebar({
  selectedCategoryId,
  onSelectCategory,
  categorySearch,
  setCategorySearch,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const filteredCategories = CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(categorySearch.toLowerCase()) ||
      c.units.some(
        (u) =>
          u.name.toLowerCase().includes(categorySearch.toLowerCase()) ||
          u.symbol.toLowerCase().includes(categorySearch.toLowerCase()),
      ),
  );

  const renderList = (isMobile = false) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="relative mb-2.5">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={categorySearch}
          onChange={(e) => setCategorySearch(e.target.value)}
          placeholder="Search domains or units..."
          aria-label="Search measurement categories or units"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
        />
      </div>

      <nav
        aria-label="Conversion categories"
        className={
          isMobile
            ? "space-y-1"
            : "max-h-[calc(100vh-11rem)] space-y-1 overflow-y-auto pr-1"
        }
      >
        {filteredCategories.map((cat) => {
          const isSelected = cat.id === selectedCategoryId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat);
                if (isMobile) setMobileMenuOpen(false);
              }}
              aria-current={isSelected ? "page" : undefined}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                isSelected
                  ? "bg-indigo-600 font-semibold text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <span
                className={`ml-2 shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
                  isSelected
                    ? "bg-indigo-500 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {cat.units.length}
              </span>
            </button>
          );
        })}
        {filteredCategories.length === 0 && (
          <p className="py-6 text-center text-xs text-slate-500">
            No matching domains found.
          </p>
        )}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden w-72 shrink-0 lg:block">
        <div className="sticky top-20">{renderList(false)}</div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-80 max-w-[85vw] flex-col bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="flex items-center gap-2 font-bold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
                17 Conversion Domains
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto">{renderList(true)}</div>
          </div>
        </div>
      )}
    </>
  );
}
```

---

### 6. `src/components/ConverterWorkspace.jsx`

Contains the sanitized input field, From/To unit selectors, Swap utility, domain-specific parameters (Currency status/polling, DPI/PPI presets, Acoustic mode), and the active formula strip.

```js
import React from "react";
import {
  ArrowLeftRight,
  Copy,
  Check,
  RefreshCw,
  Wifi,
  WifiOff,
  SlidersHorizontal,
  Info,
} from "lucide-react";

export default function ConverterWorkspace({
  currentCategory,
  inputValue,
  onInputChange,
  fromUnitId,
  setFromUnitId,
  toUnitId,
  setToUnitId,
  fromUnit,
  toUnit,
  formattedPrimaryResult,
  formulaText,
  onSwap,
  copiedKey,
  onCopy,
  // Currency props
  fxStatus,
  fxRefreshInterval,
  setFxRefreshInterval,
  onRefreshFx,
  // DPI props
  dpi,
  setDpi,
  // Acoustic props
  acousticMode,
  setAcousticMode,
}) {
  return (
    <section
      aria-labelledby="active-category-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      {/* Category Title & Domain Controls */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2
              id="active-category-heading"
              className="text-xl font-bold text-slate-900"
            >
              {currentCategory.name}
            </h2>
            {currentCategory.isDataCategory && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 border border-amber-200">
                SI Base-10 & IEC Base-2
              </span>
            )}
            {currentCategory.isNonLinear && (
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                Exact Non-Linear
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-slate-600">
            {currentCategory.description}
          </p>
        </div>

        {/* Live Currency Controls */}
        {currentCategory.id === "currency" && (
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                fxStatus.mode === "live"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {fxStatus.mode === "live" ? (
                <Wifi className="h-3.5 w-3.5" />
              ) : (
                <WifiOff className="h-3.5 w-3.5" />
              )}
              {fxStatus.lastUpdated}
            </span>

            <select
              aria-label="Currency auto-refresh frequency"
              value={fxRefreshInterval}
              onChange={(e) => setFxRefreshInterval(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700"
            >
              <option value={300000}>Refresh: 5m</option>
              <option value={3600000}>Refresh: 1h</option>
              <option value={0}>Manual only</option>
            </select>

            <button
              type="button"
              onClick={onRefreshFx}
              disabled={fxStatus.loading}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${fxStatus.loading ? "animate-spin" : ""}`}
              />
              Sync
            </button>
          </div>
        )}

        {/* DPI / PPI Parameter Control */}
        {currentCategory.hasDpiParam && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
            <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
            <label
              htmlFor="dpi-input"
              className="text-xs font-semibold text-slate-700"
            >
              DPI / PPI:
            </label>
            <input
              id="dpi-input"
              type="number"
              min="1"
              max="10000"
              value={dpi}
              onChange={(e) => setDpi(e.target.value)}
              className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
            <div className="flex gap-1">
              {[72, 96, 150, 300, 600].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDpi(preset)}
                  className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                    Number(dpi) === preset
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Acoustic Mode Selector */}
        {currentCategory.hasAcousticMode && (
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setAcousticMode("field")}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                acousticMode === "field"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              Field / Pressure (20 log₁₀)
            </button>
            <button
              type="button"
              onClick={() => setAcousticMode("power")}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                acousticMode === "power"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              Power Ratio (10 log₁₀)
            </button>
          </div>
        )}
      </div>

      {/* Bidirectional Input & Output Controls */}
      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
        {/* Source Panel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="from-value-input"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500"
            >
              From Value
            </label>
            <span className="text-xs font-medium text-slate-500">
              {fromUnit?.standard || fromUnit?.symbol}
            </span>
          </div>

          <input
            id="from-value-input"
            type="text"
            inputMode="decimal"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="Enter numerical value..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-xl font-semibold text-slate-900 shadow-2xs transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
          />

          <select
            id="from-unit-select"
            aria-label="From Unit"
            value={fromUnitId}
            onChange={(e) => setFromUnitId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-indigo-600 focus:bg-white focus:outline-none"
          >
            {currentCategory.units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name} ({unit.symbol})
                {unit.standard ? ` — ${unit.standard}` : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Single-Click Swap Button */}
        <div className="flex justify-center md:pb-1">
          <button
            type="button"
            onClick={onSwap}
            title="Swap source and target units (Alt + S)"
            aria-label="Swap source and target units"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 shadow-2xs transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white active:scale-95"
          >
            <ArrowLeftRight className="h-5 w-5 transition-transform group-hover:rotate-180" />
          </button>
        </div>

        {/* Target Panel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Converted Result
            </span>
            <span className="text-xs font-medium text-slate-500">
              {toUnit?.standard || toUnit?.symbol}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/60 px-4 py-3">
            <output
              htmlFor="from-value-input from-unit-select to-unit-select"
              className="truncate font-mono text-xl font-bold text-indigo-950"
              title={formattedPrimaryResult}
            >
              {formattedPrimaryResult}
            </output>
            <button
              type="button"
              onClick={() => onCopy(formattedPrimaryResult, "primary")}
              aria-label="Copy converted result"
              className="ml-2 shrink-0 rounded-lg border border-indigo-200 bg-white p-1.5 text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
            >
              {copiedKey === "primary" ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>

          <select
            id="to-unit-select"
            aria-label="To Unit"
            value={toUnitId}
            onChange={(e) => setToUnitId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-indigo-600 focus:bg-white focus:outline-none"
          >
            {currentCategory.units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name} ({unit.symbol})
                {unit.standard ? ` — ${unit.standard}` : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Formula & Conversion Basis Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
        <div className="flex items-center gap-2 font-mono">
          <Info className="h-4 w-4 shrink-0 text-indigo-600" />
          <span>{formulaText}</span>
        </div>
        <span className="text-[11px] text-slate-500">
          Shortcut:{" "}
          <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono">
            Alt + S
          </kbd>{" "}
          to swap
        </span>
      </div>
    </section>
  );
}
```

---

### 7. `src/components/AllUnitsMatrix.jsx`

Renders the simultaneous conversion grid across all units in the selected domain, complete with unit filtering and one-click target selection or clipboard copy.

```js
import React from "react";
import { Search, Copy, Check } from "lucide-react";

export default function AllUnitsMatrix({
  categoryName,
  inputValue,
  fromUnitSymbol,
  toUnitId,
  onSelectTargetUnit,
  allUnitsResults,
  unitFilter,
  setUnitFilter,
  copiedKey,
  onCopy,
}) {
  return (
    <section
      aria-labelledby="all-units-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3
            id="all-units-heading"
            className="text-base font-bold text-slate-900"
          >
            All-Units Simultaneous Matrix
          </h3>
          <p className="text-xs text-slate-500">
            Instantaneous conversion of{" "}
            <span className="font-mono font-semibold text-slate-800">
              {inputValue || "0"} {fromUnitSymbol}
            </span>{" "}
            across all {categoryName} units
          </p>
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value)}
            placeholder="Filter units in matrix..."
            aria-label="Filter units in matrix"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {allUnitsResults.map((item) => {
          const isTarget = item.id === toUnitId;
          return (
            <div
              key={item.id}
              onClick={() => onSelectTargetUnit(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectTargetUnit(item.id);
                }
              }}
              className={`group cursor-pointer rounded-xl border p-3.5 transition ${
                isTarget
                  ? "border-indigo-500 bg-indigo-50/40 ring-1 ring-indigo-500"
                  : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/70"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-xs font-semibold text-slate-800">
                      {item.name}
                    </span>
                    {item.standard && (
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.2 text-[10px] font-semibold ${
                          item.standard.startsWith("IEC")
                            ? "bg-purple-100 text-purple-800"
                            : item.standard.startsWith("SI")
                              ? "bg-sky-100 text-sky-800"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {item.standard}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {item.symbol}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCopy(item.formatted, `matrix-${item.id}`);
                  }}
                  aria-label={`Copy ${item.name} value`}
                  className="rounded-lg p-1.5 text-slate-400 opacity-80 transition hover:bg-slate-200/70 hover:text-slate-800 group-hover:opacity-100"
                >
                  {copiedKey === `matrix-${item.id}` ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div
                className="mt-2 truncate font-mono text-sm font-bold text-slate-900"
                title={item.formatted}
              >
                {item.formatted}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
```

---

### 8. `src/components/RecentConversionsBar.jsx`

Displays the quick-restore chips for the user's most recent conversions.

```js
import React from "react";
import { History } from "lucide-react";

export default function RecentConversionsBar({ history, onRestoreHistory }) {
  if (!history || history.length === 0) return null;

  return (
    <section
      aria-label="Recent conversions"
      className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm"
    >
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-600">
        <History className="h-3.5 w-3.5 text-indigo-600" />
        <span>Recent Conversions</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((item, idx) => (
          <button
            key={`${item.catId}-${item.from}-${item.to}-${idx}`}
            type="button"
            onClick={() => onRestoreHistory(item)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
          >
            <span className="font-semibold text-indigo-700">
              {item.catName}:
            </span>
            <span className="font-mono">
              {item.val} {item.fromSym} → {item.res} {item.toSym}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
```

---

### 9. `src/App.jsx`

Coordinates application state, input sanitization, keyboard shortcuts, and passes props down to the modular components.

```js
import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  CATEGORIES,
  evaluateConversion,
  getConversionFormulaText,
} from "./data/categories";
import { useCurrencyRates } from "./hooks/useCurrencyRates";
import Header from "./components/Header";
import CategorySidebar from "./components/CategorySidebar";
import ConverterWorkspace from "./components/ConverterWorkspace";
import AllUnitsMatrix from "./components/AllUnitsMatrix";
import RecentConversionsBar from "./components/RecentConversionsBar";

export default function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState("temperature");
  const [categorySearch, setCategorySearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategoryId) || CATEGORIES[0],
    [selectedCategoryId],
  );

  const [inputValue, setInputValue] = useState("100");
  const [fromUnitId, setFromUnitId] = useState(currentCategory.defaultFrom);
  const [toUnitId, setToUnitId] = useState(currentCategory.defaultTo);
  const [precision, setPrecision] = useState(12);
  const [dpi, setDpi] = useState(300);
  const [acousticMode, setAcousticMode] = useState("field");
  const [unitFilter, setUnitFilter] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);
  const [history, setHistory] = useState([]);

  const {
    fxRates,
    fxStatus,
    fxRefreshInterval,
    setFxRefreshInterval,
    fetchLiveFxRates,
  } = useCurrencyRates();

  const handleSelectCategory = useCallback((cat) => {
    setSelectedCategoryId(cat.id);
    setFromUnitId(cat.defaultFrom);
    setToUnitId(cat.defaultTo);
    setUnitFilter("");
  }, []);

  // Input Sanitization (NFR-4)
  const handleInputChange = (raw) => {
    let cleaned = raw.replace(/[^0-9eE.+-]/g, "");
    if (cleaned.length > 42) cleaned = cleaned.slice(0, 42);
    setInputValue(cleaned);
  };

  const handleSwap = useCallback(() => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
  }, [fromUnitId, toUnitId]);

  // Keyboard Shortcut (Alt + S)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        handleSwap();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSwap]);

  const conversionOptions = useMemo(
    () => ({ dpi, acousticMode, fxRates }),
    [dpi, acousticMode, fxRates],
  );

  const primaryResult = useMemo(
    () =>
      evaluateConversion(
        currentCategory,
        inputValue,
        fromUnitId,
        toUnitId,
        conversionOptions,
      ),
    [currentCategory, inputValue, fromUnitId, toUnitId, conversionOptions],
  );

  const formattedPrimaryResult = useMemo(
    () => primaryResult.format(precision),
    [primaryResult, precision],
  );

  const fromUnit = useMemo(
    () =>
      currentCategory.units.find((u) => u.id === fromUnitId) ||
      currentCategory.units[0],
    [currentCategory, fromUnitId],
  );

  const toUnit = useMemo(
    () =>
      currentCategory.units.find((u) => u.id === toUnitId) ||
      currentCategory.units[1] ||
      currentCategory.units[0],
    [currentCategory, toUnitId],
  );

  const formulaText = useMemo(
    () =>
      getConversionFormulaText(
        currentCategory,
        fromUnit,
        toUnit,
        conversionOptions,
      ),
    [currentCategory, fromUnit, toUnit, conversionOptions],
  );

  const allUnitsResults = useMemo(() => {
    return currentCategory.units
      .filter(
        (u) =>
          u.name.toLowerCase().includes(unitFilter.toLowerCase()) ||
          u.symbol.toLowerCase().includes(unitFilter.toLowerCase()),
      )
      .map((u) => {
        const res = evaluateConversion(
          currentCategory,
          inputValue,
          fromUnitId,
          u.id,
          conversionOptions,
        );
        return {
          ...u,
          formatted: res.format(precision),
        };
      });
  }, [
    currentCategory,
    inputValue,
    fromUnitId,
    conversionOptions,
    precision,
    unitFilter,
  ]);

  const handleCopy = (text, key) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  // Record recent conversions (debounced)
  useEffect(() => {
    if (!inputValue || inputValue === "-" || inputValue === ".") return;
    const timer = setTimeout(() => {
      setHistory((prev) => {
        const entry = {
          catId: currentCategory.id,
          catName: currentCategory.shortName,
          val: inputValue,
          from: fromUnit.id,
          fromSym: fromUnit.symbol,
          to: toUnit.id,
          toSym: toUnit.symbol,
          res: formattedPrimaryResult,
        };
        const filtered = prev.filter(
          (item) =>
            !(
              item.catId === entry.catId &&
              item.val === entry.val &&
              item.from === entry.from &&
              item.to === entry.to
            ),
        );
        return [entry, ...filtered].slice(0, 6);
      });
    }, 900);
    return () => clearTimeout(timer);
  }, [currentCategory, inputValue, fromUnit, toUnit, formattedPrimaryResult]);

  const handleRestoreHistory = (item) => {
    setSelectedCategoryId(item.catId);
    setFromUnitId(item.from);
    setToUnitId(item.to);
    setInputValue(item.val);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        precision={precision}
        setPrecision={setPrecision}
        onReset={() => setInputValue("1")}
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        <CategorySidebar
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={handleSelectCategory}
          categorySearch={categorySearch}
          setCategorySearch={setCategorySearch}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <main className="min-w-0 flex-1 space-y-6">
          <ConverterWorkspace
            currentCategory={currentCategory}
            inputValue={inputValue}
            onInputChange={handleInputChange}
            fromUnitId={fromUnitId}
            setFromUnitId={setFromUnitId}
            toUnitId={toUnitId}
            setToUnitId={setToUnitId}
            fromUnit={fromUnit}
            toUnit={toUnit}
            formattedPrimaryResult={formattedPrimaryResult}
            formulaText={formulaText}
            onSwap={handleSwap}
            copiedKey={copiedKey}
            onCopy={handleCopy}
            fxStatus={fxStatus}
            fxRefreshInterval={fxRefreshInterval}
            setFxRefreshInterval={setFxRefreshInterval}
            onRefreshFx={fetchLiveFxRates}
            dpi={dpi}
            setDpi={setDpi}
            acousticMode={acousticMode}
            setAcousticMode={setAcousticMode}
          />

          <AllUnitsMatrix
            categoryName={currentCategory.name}
            inputValue={inputValue}
            fromUnitSymbol={fromUnit?.symbol}
            toUnitId={toUnitId}
            onSelectTargetUnit={setToUnitId}
            allUnitsResults={allUnitsResults}
            unitFilter={unitFilter}
            setUnitFilter={setUnitFilter}
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />

          <RecentConversionsBar
            history={history}
            onRestoreHistory={handleRestoreHistory}
          />
        </main>
      </div>
    </div>
  );
}
```
