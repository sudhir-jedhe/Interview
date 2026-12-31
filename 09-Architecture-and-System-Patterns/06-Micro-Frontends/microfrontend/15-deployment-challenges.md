# Deployment Challenges

### Version Mismatch

A real-world issue recorded internally involved different React versions between host and remote MFEs causing rendering and hook failures.

Typical fix:

shared: {

  react: {

    singleton: true

  }

}

---

### Shared Libraries

Problems:

Duplicate React

Duplicate UI Library

Bundle Bloat

Teams often solve this using shared dependency strategies and Module Federation configuration.

---

