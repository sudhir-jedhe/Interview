# Method 2: Native Radix CSS Variables

### Method 2: Native Radix CSS Variables

Radix UI automatically measures the DOM content and injects custom properties `--radix-accordion-content-height` and `--radix-accordion-content-width` directly on the element.

#### In `globals.css`

```css
@keyframes radix-accordion-down {
  from {
    height: 0;
  }
  to {
    height: var(--radix-accordion-content-height);
  }
}

@keyframes radix-accordion-up {
  from {
    height: var(--radix-accordion-content-height);
  }
  to {
    height: 0;
  }
}

@utility animate-radix-accordion-down {
  animation: radix-accordion-down 200ms ease-out forwards;
}

@utility animate-radix-accordion-up {
  animation: radix-accordion-up 200ms ease-out forwards;
}
```

---

### Usage in an FAQ Section

```js
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/Accordion";

export function FAQSection() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
        Frequently Asked Questions
      </h2>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>What is Tailwind CSS v4?</AccordionTrigger>
          <AccordionContent>
            Tailwind CSS v4 is a high-performance, CSS-first rebuild of the
            framework featuring native theme configuration, instant compilation,
            and zero-JS configuration overhead.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger>How does Grid animation work?</AccordionTrigger>
          <AccordionContent>
            CSS Grid animates from 0fr to 1fr, allowing the browser to
            interpolate smoothly between zero height and dynamic child content
            without guessing max-height.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
```

---

### Key Technical Details

- **`min-h-0` is Essential:** CSS Grid items have `min-height: auto` by default. Without `min-h-0` on the direct child wrapper inside the grid, the row will refuse to shrink down to `0fr`.
- **`overflow-hidden`:** Ensures that text content does not spill over during the height transition.
- **Chevron Rotation:** Target child SVG rotation using `[&[data-state=open]>svg]:rotate-180` to keep the trigger icon in sync with the disclosure state.
