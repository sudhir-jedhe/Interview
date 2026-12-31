# Key OpenType Font Metrics

Show me the mathematical formula to calculate size-adjust and ascent-override directly from font units.

To calculate `@font-face` metric overrides, you compare the font metrics defined in the OpenType font tables—specifically the **`OS/2`** or **`hhea`** tables and the **`head`** table—of both the **web font** and the **local fallback font** (e.g., Arial, Times New Roman).

---

### Key OpenType Font Metrics

From each font's metadata, extract the following values:

* $\text{UPM}$ (Units Per Em) — stored in the `head` table (`unitsPerEm`). Standard values are typically $1000$ (PostScript/CFF) or $2048$ (TrueType).
* $\text{Ascent}$ — stored in `hhea.ascent` or `OS/2.sTypoAscender`.
* $\text{Descent}$ — stored in `hhea.descent` or `OS/2.sTypoDescender` (usually negative in TrueType/OpenType files; take the absolute value for calculation).
* $\text{LineGap}$ — stored in `hhea.lineGap` or `OS/2.sTypoLineGap`.
* $\text{AvgCharWidth}$ — stored in `OS/2.xAvgCharWidth` (represents the weighted average character width).

To compare fonts with differing internal grid coordinate systems ($\text{UPM}$), all values must first be normalized to a standard scale of $1.0$:

$$\text{Normalized Metric} = \frac{\text{Metric}}{\text{UPM}}$$

---

### 1. `size-adjust` Formula

The goal of `size-adjust` is to ensure horizontal glyph widths match so words and lines do not wrap prematurely. This is computed by taking the ratio of the normalized average character widths:

$$\text{size-adjust} = \frac{\left( \frac{\text{AvgCharWidth}_{\text{web}}}{\text{UPM}_{\text{web}}} \right)}{\left( \frac{\text{AvgCharWidth}_{\text{fallback}}}{\text{UPM}_{\text{fallback}}} \right)} \times 100\%$$

> **Note on scaling:** When the browser applies `size-adjust`, it scales the entire fallback coordinate grid—including its vertical metrics—by this factor:
> $$S = \frac{\text{size-adjust}}{100}$$
>
>

---

### 2. `ascent-override` Formula

`ascent-override` sets the height above the baseline. Because the fallback font will already be scaled by $S$ (`size-adjust`), the override must counter-scale the target web font's normalized ascent to produce the exact target height:

$$\text{ascent-override} = \frac{\left( \frac{\text{Ascent}_{\text{web}}}{\text{UPM}_{\text{web}}} \right)}{S} \times 100\%$$

---

### 3. `descent-override` Formula

`descent-override` sets the depth below the baseline. Taking absolute values for descenders:

$$\text{descent-override} = \frac{\left( \frac{\vert{}\text{Descent}_{\text{web}}\vert{}}{\text{UPM}_{\text{web}}} \right)}{S} \times 100\%$$

---

### 4. `line-gap-override` Formula

If you want to match the web font's line gap exactly (or eliminate excess line gaps across operating systems):

$$\text{line-gap-override} = \frac{\left( \frac{\text{LineGap}_{\text{web}}}{\text{UPM}_{\text{web}}} \right)}{S} \times 100\%$$

*(Often set explicitly to `0%` if using CSS `line-height` normalizations).*

---

### Worked Example: Inter $\to$ Arial

Suppose you extract the following metrics from font files:

| Metric           | Target (Inter) | Fallback (Arial) |
| ---------------- | -------------- | ---------------- |
| **UPM**          | $2048$         | $2048$           |
| **AvgCharWidth** | $1168$         | $1087$           |
| **Ascent**       | $1984$         | $1854$           |
| **Descent**      | $-494$ ($494$) | $-434$ ($434$)   |

#### Step 1: Compute `size-adjust`

$$\text{Normalized Width}_{\text{web}} = \frac{1168}{2048} \approx 0.5703$$

$$\text{Normalized Width}_{\text{fallback}} = \frac{1087}{2048} \approx 0.5308$$

$$\text{size-adjust} = \frac{0.5703}{0.5308} \times 100\% \approx \mathbf{107.4\%} \quad (S = 1.0744)$$

#### Step 2: Compute `ascent-override`

$$\text{Normalized Ascent}_{\text{web}} = \frac{1984}{2048} \approx 0.9688$$

$$\text{ascent-override} = \frac{0.9688}{1.0744} \times 100\% \approx \mathbf{90.2\%}$$

#### Step 3: Compute `descent-override`

$$\text{Normalized Descent}_{\text{web}} = \frac{494}{2048} \approx 0.2412$$

$$\text{descent-override} = \frac{0.2412}{1.0744} \times 100\% \approx \mathbf{22.5\%}$$

#### Resulting CSS Declaration

```css
@font-face {
  font-family: 'Inter-Fallback';
  src: local('Arial');
  size-adjust: 107.4%;
  ascent-override: 90.2%;
  descent-override: 22.5%;
  line-gap-override: 0%;
}

```
