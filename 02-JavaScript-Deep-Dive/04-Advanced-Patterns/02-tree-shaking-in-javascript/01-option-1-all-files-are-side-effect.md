# Option 1: All files are side-effect-free

### **Option 1: All files are side-effect-free**

```json
{
  "sideEffects": false
}
```

This tells webpack that modules in the package can be safely skipped when their exports aren't needed, subject to the bundler's analysis.

Be careful: this is a promise about module behavior, not a command to blindly remove all unused code.

If your package has CSS imports or initialization modules, marking everything as side-effect-free can break functionality.

