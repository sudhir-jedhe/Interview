# How does npm resolve package execution in npm scripts?

**5. How does npm resolve package execution in npm scripts?**

* When running `npm run <script>`, npm automatically prefixes the system `PATH` with `./node_modules/.bin`, allowing direct access to locally installed CLI binaries without global installation.

