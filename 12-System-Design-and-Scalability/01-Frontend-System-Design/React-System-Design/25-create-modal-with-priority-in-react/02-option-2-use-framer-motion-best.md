# Option 2: Use Framer Motion (Best)

## Option 2: Use Framer Motion (Best)

Install:

```bash
npm install framer-motion
```

Example:

```js
import { motion, AnimatePresence } from "framer-motion";

<AnimatePresence>
  {isOpen && (
    <motion.div
      className="backdrop"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
    >
      <motion.div
        className="modal"
        initial={{
          scale: 0.9,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        exit={{
          scale: 0.9,
          opacity: 0,
        }}
      >
        Modal Content
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>;
```

---

### Framer Motion Benefits

✅ Automatic mount/unmount transitions

✅ Physics-based animations

✅ Better performance

✅ Sequenced animations

✅ Reduced motion accessibility

---
