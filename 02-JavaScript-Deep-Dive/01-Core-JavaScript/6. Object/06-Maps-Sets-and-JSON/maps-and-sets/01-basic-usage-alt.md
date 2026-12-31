# Basic Usage

A **`Set`** in JavaScript is a built-in collection of **unique values** of any type (primitives or object references) that remembers **insertion order**. Unlike an array, a `Set` automatically ignores duplicate values—if you try to add a value that already exists, nothing changes.

### Basic Usage

```javascript
const tags = new Set();

// 1. Add values (.add) — returns the Set, so calls can be chained
tags.add("react").add("typescript").add("react");

console.log(tags.size);            // 2 ("react" wasn't duplicated)
console.log(tags.has("react"));    // true

// 2. Remove values (.delete / .clear)
tags.delete("react");
console.log(tags.has("react"));    // false

// tags.clear();                   // removes all items

```

---

### Creating & Converting `Set`s

```javascript
// From an Array (great for deduplicating)
const numbers = [1, 2, 2, 3, 4, 4];
const uniqueSet = new Set(numbers);

// Back to an Array
const uniqueArray = [...uniqueSet];          // [1, 2, 3, 4]
const uniqueArray2 = Array.from(uniqueSet);  // [1, 2, 3, 4]

```

---

### Iterating Over a `Set`

`Set`s are directly iterable in insertion order:

```javascript
for (const item of uniqueSet) {
  console.log(item);
}

uniqueSet.forEach((value) => {
  console.log(value);
});

```

*(Note: `set.forEach((value, valueAgain, set) => ...)` passes the value twice so its signature matches `Map.forEach()`.)*

---

### Set Operations (Union, Intersection, Difference)

Modern JavaScript supports built-in `Set` methods (`union`, `intersection`, `difference`, `isSubsetOf`, etc.):

```javascript
const frontend = new Set(["React", "TypeScript", "Playwright"]);
const backend = new Set(["Node.js", "TypeScript", "AWS"]);

const allSkills = frontend.union(backend);           // Set { "React", "TypeScript", "Playwright", "Node.js", "AWS" }
const sharedSkills = frontend.intersection(backend);  // Set { "TypeScript" }
const onlyFrontend = frontend.difference(backend);    // Set { "React", "Playwright" }

```

---

### `Set` vs. `Array`

| Feature                                      | `Set`                               | `Array`                                                   |
| -------------------------------------------- | ----------------------------------- | --------------------------------------------------------- |
| **Duplicates**                               | Automatically prevented             | Allowed                                                   |
| **Lookup Speed (`.has()` vs `.includes()`)** | Fast ($O(1)$ average)               | Slower ($O(n)$ scan)                                      |
| **Index Access (`[0]`)**                     | Not supported (`undefined`)         | Supported (`arr[0]`)                                      |
| **Deletion by Value**                        | `set.delete(val)` in $O(1)$ average | Requires finding index first + shifting elements ($O(n)$) |

### Important Caveat with Objects

Uniqueness in a `Set` uses **`SameValueZero`** equality—meaning two distinct object literals with identical properties are treated as **different** entries:

```javascript
const s = new Set();
s.add({ id: 1 });
s.add({ id: 1 });
console.log(s.size); // 2 (different references)

const ref = { id: 1 };
s.add(ref);
s.add(ref);
console.log(s.size); // still 2 (same reference)

```

Are you looking into `Set` for deduplication, membership checks, or set algebra operations in your code?

Here are practical examples of using a `Set` for deduplication, fast membership checks, and set operations in JavaScript:

### 1. Deduplicating an Array of Primitives

```javascript
const rawIds = [101, 102, 101, 105, 102, 109];
const uniqueIds = [...new Set(rawIds)];
// [101, 102, 105, 109]

```

### 2. Fast Membership Checks (`.has()` vs `.includes()`)

If you check membership repeatedly inside a loop or filter, a `Set` gives $O(1)$ average lookup time instead of scanning an array every time:

```javascript
const allowedRoles = new Set(["ADMIN", "EDITOR", "REVIEWER"]);
const users = [
  { name: "Asha", role: "ADMIN" },
  { name: "Rohan", role: "GUEST" },
  { name: "Meera", role: "EDITOR" },
];

const authorizedUsers = users.filter((user) => allowedRoles.has(user.role));
// [{ name: "Asha", role: "ADMIN" }, { name: "Meera", role: "EDITOR" }]

```

### 3. Deduplicating Objects by a Key (e.g., `id`)

Since a `Set` compares object references rather than property values, use a `Map` (or filter while tracking seen keys in a `Set`) when deduplicating objects by field:

```javascript
const items = [
  { id: 1, label: "First" },
  { id: 2, label: "Second" },
  { id: 1, label: "Duplicate First" },
];

const seenIds = new Set();
const uniqueItems = items.filter((item) => {
  if (seenIds.has(item.id)) return false;
  seenIds.add(item.id);
  return true;
});
// [{ id: 1, label: "First" }, { id: 2, label: "Second" }]

```

### 4. Filtering Lists with Set Operations

```javascript
const completedTasks = new Set(["setup", "auth", "db"]);
const allTasks = new Set(["setup", "auth", "db", "tests", "deploy"]);

const remainingTasks = [...allTasks.difference(completedTasks)];
// ["tests", "deploy"]

```

Do you have a specific scenario or dataset you're working with where you'd like to apply `Set`?

Here is a handy JavaScript cheat sheet combining **`Set`** (deduplication, membership checks, and set operations) with **`Map`** conversions so you can keep it right beside your code:

```javascript
// 1. Deduplicate an array & check membership in O(1)
const rawTags = ["react", "ts", "react", "node"];
const tagSet = new Set(rawTags);
const uniqueTags = [...tagSet]; // ["react", "ts", "node"]
const hasTs = tagSet.has("ts"); // true

// 2. Deduplicate an array of objects by a unique field (e.g., `id`)
const records = [
  { id: 1, title: "A" },
  { id: 2, title: "B" },
  { id: 1, title: "A dup" },
];
const uniqueById = [...new Map(records.map((r) => [r.id, r])).values()];
// [{ id: 1, title: "A" }, { id: 2, title: "B" }]

// 3. Set operations (union, intersection, difference)
const setA = new Set([1, 2, 3]);
const setB = new Set([2, 3, 4]);

const unionArr = [...setA.union(setB)];              // [1, 2, 3, 4]
const intersectionArr = [...setA.intersection(setB)]; // [2, 3]
const differenceArr = [...setA.difference(setB)];   // [1]

// 4. Convert between Array, Map, and Plain Object
const mapFromObj = new Map(Object.entries({ a: 1, b: 2 }));
const objFromMap = Object.fromEntries(mapFromObj); // { a: 1, b: 2 }
const entriesFromMap = [...mapFromObj];             // [["a", 1], ["b", 2]]

```

Would you like to test this pattern on a real problem—such as grouping items with a `Map` or filtering a list with a `Set`?
Here is a practical example that combines **grouping with a `Map**` and**deduplicating / filtering with a `Set**`, such as organizing job postings or tasks by stack/category:

```javascript
const postings = [
  { id: "J1", role: "Frontend Engineer", stack: "React", skills: ["React", "TypeScript", "React"] },
  { id: "J2", role: "Backend Engineer", stack: "Node.js", skills: ["Node.js", "AWS", "TypeScript"] },
  { id: "J3", role: "UI Lead", stack: "React", skills: ["React", "Playwright", "TypeScript"] },
  { id: "J1", role: "Frontend Engineer", stack: "React", skills: ["React", "TypeScript"] }, // duplicate id
];

// 1. Deduplicate postings by `id` using a Map
const uniquePostings = [...new Map(postings.map((p) => [p.id, p])).values()];

// 2. Group postings by `stack` using a Map, while collecting unique skills per group via a Set
const byStack = new Map();

for (const job of uniquePostings) {
  if (!byStack.has(job.stack)) {
    byStack.set(job.stack, { jobs: [], uniqueSkills: new Set() });
  }

  const group = byStack.get(job.stack);
  group.jobs.push(job.role);
  job.skills.forEach((skill) => group.uniqueSkills.add(skill));
}

// 3. Filter skills against a required set using Set.prototype.intersection()
const coreSkills = new Set(["React", "TypeScript", "Node.js"]);

for (const [stack, data] of byStack) {
  console.log({
    stack,
    jobs: data.jobs,
    allUniqueSkills: [...data.uniqueSkills],
    matchedCoreSkills: [...data.uniqueSkills.intersection(coreSkills)],
  });
}

```

### Why This Pattern Works Well

* **`Map` for grouping:** Avoids prototype key collisions and keeps groups in insertion order while letting you store rich objects (`{ jobs, uniqueSkills }`) per key.
* **`Set` for unique collections & fast checks:** Deduplicates skills automatically and lets you compare skill sets directly with `.intersection()`.

Want to try writing the solution for a specific case yourself—like counting occurrences of items with a `Map` or removing blocked IDs with a `Set`—and review it together?

Awesome! Let's start with a quick two-part practice exercise—paste your code whenever you're ready and we'll review it together.

### Exercise 1: Count Occurrences with a `Map`

Given a list of applications/items, count how many times each status appears using a `Map`:

```javascript
const statuses = ["applied", "interview", "applied", "shortlisted", "applied", "interview"];

function countStatuses(list) {
  const counts = new Map();
  // TODO: loop through `list` and update `counts`
  return counts;
}

// Expected Map entries: "applied" => 3, "interview" => 2, "shortlisted" => 1

```

---

### Exercise 2: Filter Out Blocked Items with a `Set`

Given a list of `blockedIds` and `listings`, return only the listings whose `id` is **not** in `blockedIds`:

```javascript
const blockedIds = new Set(["L2", "L4"]);
const listings = [
  { id: "L1", title: "Listing 1" },
  { id: "L2", title: "Listing 2" },
  { id: "L3", title: "Listing 3" },
  { id: "L4", title: "Listing 4" },
];

function getActiveListings(items, blockedSet) {
  // TODO: filter `items` using `blockedSet.has(...)`
}

// Expected output: [{ id: "L1", title: "Listing 1" }, { id: "L3", title: "Listing 3" }]

```

Give one or both a shot and share your solution here!

Here is a clear look at **Union**, **Intersection**, and **Difference** using JavaScript `Set`s—including the modern built-in methods and fallback logic in case you support older runtimes.

### 1. Using Built-in `Set` Methods (Modern JS)

```javascript
const setA = new Set(["React", "TypeScript", "Node.js", "Playwright"]);
const setB = new Set(["TypeScript", "AWS", "Node.js", "Docker"]);

// Union: all unique items in A OR B
const union = setA.union(setB);
// Set { "React", "TypeScript", "Node.js", "Playwright", "AWS", "Docker" }

// Intersection: items present in BOTH A AND B
const intersection = setA.intersection(setB);
// Set { "TypeScript", "Node.js" }

// Difference: items in A that are NOT in B
const difference = setA.difference(setB);
// Set { "React", "Playwright" }

// Convert back to an array whenever needed
const unionArray = [...union];
const intersectionArray = [...intersection];
const differenceArray = [...difference];

```

---

### 2. Equivalent Helper Functions (Works in Any Environment)

If your target runtime or bundler doesn't include the newer `Set` algebra methods yet, these equivalents are easy to write:

```javascript
function setUnion(a, b) {
  return new Set([...a, ...b]);
}

function setIntersection(a, b) {
  return new Set([...a].filter((item) => b.has(item)));
}

function setDifference(a, b) {
  return new Set([...a].filter((item) => !b.has(item)));
}

```

---

### Quick Visual / Meaning Check

* **Union (`A ∪ B`):** Combine everything, no duplicates.
* **Intersection (`A ∩ B`):** Keep only the overlap (`b.has(item)` is `true`).
* **Difference (`A − B`):** Start with `A` and drop anything found in `B` (`!b.has(item)`). Notice order matters—`setA.difference(setB)` is not the same as `setB.difference(setA)`.

Want to try a quick task using one of these—such as finding skills you have that aren't in a job description (`difference`) or common skills (`intersection`)?

Here is the implementation of `analyzeSkills` using `Set` **intersection** and **difference**, along with a fallback for older environments:

```javascript
const candidateSkills = new Set(["React", "TypeScript", "Node.js", "Playwright", "GraphQL"]);
const jobRequirements = new Set(["React", "TypeScript", "Node.js", "AWS", "Docker"]);

function analyzeSkills(haveSet, requiredSet) {
  const matched = [...haveSet.intersection(requiredSet)];
  const missing = [...requiredSet.difference(haveSet)];
  const extra = [...haveSet.difference(requiredSet)];

  return { matched, missing, extra };
}

console.log(analyzeSkills(candidateSkills, jobRequirements));
// {
//   matched: ["React", "TypeScript", "Node.js"],
//   missing: ["AWS", "Docker"],
//   extra: ["Playwright", "GraphQL"]
// }

```

### Fallback Version (If Older JS Runtime Without Built-in Set Methods)

```javascript
function analyzeSkillsCompat(haveSet, requiredSet) {
  const matched = [...haveSet].filter((skill) => requiredSet.has(skill));
  const missing = [...requiredSet].filter((skill) => !haveSet.has(skill));
  const extra = [...haveSet].filter((skill) => !requiredSet.has(skill));

  return { matched, missing, extra };
}

```

### Why the Direction Matters for Difference

* `requiredSet.difference(haveSet)` answers: *"What do I still need to learn for this role?"*
* `haveSet.difference(requiredSet)` answers: *"What extra skills do I bring beyond the job description?"*

Want to extend this so it calculates a match percentage or checks if **all** required skills are covered (`requiredSet.isSubsetOf(haveSet)`)?

Here is `analyzeSkills` extended with **match percentage** and **full-match check** using `isSubsetOf()` (plus a compatibility helper if needed):

```javascript
const candidateSkills = new Set(["React", "TypeScript", "Node.js", "Playwright", "GraphQL"]);
const jobRequirements = new Set(["React", "TypeScript", "Node.js", "AWS", "Docker"]);

function analyzeSkills(haveSet, requiredSet) {
  const matched = [...haveSet.intersection(requiredSet)];
  const missing = [...requiredSet.difference(haveSet)];
  const extra = [...haveSet.difference(requiredSet)];
  const allRequiredMet = requiredSet.isSubsetOf(haveSet);

  const matchPercentage =
    requiredSet.size === 0
      ? 100
      : Math.round((matched.length / requiredSet.size) * 100);

  return {
    matched,
    missing,
    extra,
    allRequiredMet,
    matchPercentage,
  };
}

console.log(analyzeSkills(candidateSkills, jobRequirements));
// {
//   matched: ["React", "TypeScript", "Node.js"],
//   missing: ["AWS", "Docker"],
//   extra: ["Playwright", "GraphQL"],
//   allRequiredMet: false,
//   matchPercentage: 60
// }

```

### Compatibility Version (Older Runtimes)

```javascript
function analyzeSkillsCompat(haveSet, requiredSet) {
  const matched = [...haveSet].filter((skill) => requiredSet.has(skill));
  const missing = [...requiredSet].filter((skill) => !haveSet.has(skill));
  const extra = [...haveSet].filter((skill) => !requiredSet.has(skill));
  const allRequiredMet = [...requiredSet].every((skill) => haveSet.has(skill));

  const matchPercentage =
    requiredSet.size === 0
      ? 100
      : Math.round((matched.length / requiredSet.size) * 100);

  return {
    matched,
    missing,
    extra,
    allRequiredMet,
    matchPercentage,
  };
}

```

### Key Takeaways

* **`requiredSet.isSubsetOf(haveSet)`** returns `true` only when every item in `requiredSet` is present in `haveSet`.
* **Division by zero guard:** Checking `requiredSet.size === 0` avoids `NaN` when a role lists no required skills.

Would you like to rank multiple job postings by `matchPercentage` next using sorting and a `Map` or `Set`?

Here is how you can evaluate and rank multiple job roles by `matchPercentage` using a `Set` for fast lookups/set operations and a `Map` to store each role's analysis by role ID:

```javascript
const candidateSkills = new Set(["React", "TypeScript", "Node.js", "Playwright", "GraphQL"]);

const jobs = [
  { id: "role-1", title: "Senior Frontend Engineer", required: ["React", "TypeScript", "Playwright"] },
  { id: "role-2", title: "Full Stack Engineer", required: ["React", "TypeScript", "Node.js", "AWS", "Docker"] },
  { id: "role-3", title: "UI Architect", required: ["React", "TypeScript", "GraphQL", "Design Systems"] },
];

function scoreRole(haveSet, requiredList) {
  const requiredSet = new Set(requiredList);
  const matched = [...haveSet.intersection(requiredSet)];
  const missing = [...requiredSet.difference(haveSet)];
  const allRequiredMet = requiredSet.isSubsetOf(haveSet);
  const matchPercentage =
    requiredSet.size === 0 ? 100 : Math.round((matched.length / requiredSet.size) * 100);

  return { matched, missing, allRequiredMet, matchPercentage };
}

// 1. Store detailed analysis keyed by job id in a Map
const analysisById = new Map();

for (const job of jobs) {
  analysisById.set(job.id, {
    ...job,
    ...scoreRole(candidateSkills, job.required),
  });
}

// 2. Rank jobs from highest to lowest matchPercentage (tie-break by allRequiredMet, then fewer missing skills)
const rankedJobs = [...analysisById.values()].sort((a, b) => {
  if (b.matchPercentage !== a.matchPercentage) {
    return b.matchPercentage - a.matchPercentage;
  }
  if (b.allRequiredMet !== a.allRequiredMet) {
    return Number(b.allRequiredMet) - Number(a.allRequiredMet);
  }
  return a.missing.length - b.missing.length;
});

console.log(rankedJobs);

```

### How the Ranking Works

* **`Map` by `id` (`analysisById`):** Keeps every role's computed breakdown (`matched`, `missing`, `allRequiredMet`, `matchPercentage`) cleanly indexed so you can look up any role in $O(1)$ without searching the array again.
* **Multi-level `.sort()`:**

1. Higher `matchPercentage` comes first.
2. If percentages tie, a role where `allRequiredMet` is `true` ranks higher.
3. If still tied, fewer `missing` skills wins.

Would you like to filter the ranked results (for example, keeping only roles with `matchPercentage >= 60`) or group them into tiers like `"Strong Match"`, `"Partial Match"`, and `"Stretch"` using a `Map`?

Here is how you can **filter** ranked roles by a minimum `matchPercentage` (such as `>= 60`) and **group** them into tiers (`"Strong Match"`, `"Partial Match"`, and `"Stretch"`) using a `Map`:

```javascript
// Assuming `rankedJobs` from the previous step is available
const MIN_MATCH_PERCENTAGE = 60;

// 1. Filter roles meeting the threshold
const qualifiedJobs = rankedJobs.filter(
  (job) => job.matchPercentage >= MIN_MATCH_PERCENTAGE
);

// 2. Group roles into tiers using a Map (preserving tier order)
function getTier(matchPercentage) {
  if (matchPercentage >= 80) return "Strong Match";
  if (matchPercentage >= 60) return "Partial Match";
  return "Stretch";
}

const tiersMap = new Map([
  ["Strong Match", []],
  ["Partial Match", []],
  ["Stretch", []],
]);

for (const job of rankedJobs) {
  const tier = getTier(job.matchPercentage);
  tiersMap.get(tier).push(job);
}

// Convert Map to a plain object if you need JSON/logging output
const groupedByTier = Object.fromEntries(tiersMap);

console.log("Qualified (>= 60%):", qualifiedJobs);
console.log("Grouped by Tier:", groupedByTier);

```

### Why Pre-Populating Keys in the `Map` Helps

* Initializing `"Strong Match"`, `"Partial Match"`, and `"Stretch"` upfront guarantees every tier key exists in `tiersMap` in a predictable order—even if a tier currently has `0` matching roles.
* Keeping `tiersMap` as a `Map` makes it easy to iterate (`for (const [tier, jobs] of tiersMap)`) or check `tiersMap.get("Strong Match").length`.

Would you like to write a helper that turns the top tier's missing skills into a prioritized learning checklist using a `Set`?

Here is a helper that collects missing skills across target roles using a `Set` (so each skill appears once) and ranks them by **how many roles require each missing skill** using a `Map`:

```javascript
// Assuming `rankedJobs` has `{ title, matchPercentage, missing }` from the earlier step
function buildLearningChecklist(jobsList, { minMatchPercentage = 50 } = {}) {
  // 1. Focus on roles within the target match threshold
  const targetJobs = jobsList.filter(
    (job) => job.matchPercentage >= minMatchPercentage
  );

  // 2. Count demand frequency per missing skill using a Map
  const demandMap = new Map();
  const uniqueMissingSet = new Set();

  for (const job of targetJobs) {
    for (const skill of job.missing) {
      uniqueMissingSet.add(skill);
      demandMap.set(skill, (demandMap.get(skill) ?? 0) + 1);
    }
  }

  // 3. Build a prioritized checklist sorted by highest demand count, then alphabetically
  const checklist = [...uniqueMissingSet]
    .map((skill) => ({
      skill,
      rolesAsking: demandMap.get(skill),
      done: false,
    }))
    .sort((a, b) => {
      if (b.rolesAsking !== a.rolesAsking) {
        return b.rolesAsking - a.rolesAsking;
      }
      return a.skill.localeCompare(b.skill);
    });

  return {
    totalUniqueSkills: uniqueMissingSet.size,
    checklist,
  };
}

// Example usage
const sampleRankedJobs = [
  { title: "Senior Frontend Engineer", matchPercentage: 100, missing: [] },
  { title: "UI Architect", matchPercentage: 75, missing: ["Design Systems"] },
  { title: "Full Stack Engineer", matchPercentage: 60, missing: ["AWS", "Docker"] },
  { title: "Cloud UI Lead", matchPercentage: 50, missing: ["AWS", "Design Systems", "Kubernetes"] },
];

console.log(buildLearningChecklist(sampleRankedJobs, { minMatchPercentage: 50 }));
// {
//   totalUniqueSkills: 4,
//   checklist: [
//     { skill: "AWS", rolesAsking: 2, done: false },
//     { skill: "Design Systems", rolesAsking: 2, done: false },
//     { skill: "Docker", rolesAsking: 1, done: false },
//     { skill: "Kubernetes", rolesAsking: 1, done: false },
//   ]
// }

```

### How `Set` and `Map` Work Together Here

* **`Set` (`uniqueMissingSet`):** Guarantees no duplicate skill items enter the checklist, and `.size` gives the exact count of distinct skills to cover.
* **`Map` (`demandMap`):** Tracks how many target roles ask for each missing skill so high-leverage skills (like `AWS` or `Design Systems` appearing across two roles) rise to the top of your study order.

Would you like to group this checklist by priority level (`"High Priority"`, `"Medium Priority"`) or mark completed skills off using a `Set` of finished topics?

Here is how you can **mark completed skills off using a `Set**` and**group the remaining checklist into priority buckets using a `Map**`:

```javascript
const completedSkills = new Set(["Design Systems"]);

function organizeChecklistByPriority(checklist, doneSet) {
  // 1. Filter out skills already marked done in `doneSet` (or keep `done` flag updated)
  const remaining = checklist.map((item) => ({
    ...item,
    done: doneSet.has(item.skill),
  }));

  // 2. Classify into priority tiers using a Map (preserving tier order)
  const priorityMap = new Map([
    ["High Priority", []],
    ["Medium Priority", []],
    ["Low Priority", []],
  ]);

  for (const item of remaining) {
    if (item.done) continue; // skip completed skills

    let tier = "Low Priority";
    if (item.rolesAsking >= 2) {
      tier = "High Priority";
    } else if (item.rolesAsking === 1) {
      tier = "Medium Priority";
    }

    priorityMap.get(tier).push(item);
  }

  return {
    completedCount: remaining.filter((item) => item.done).length,
    remainingCount: remaining.filter((item) => !item.done).length,
    byPriority: Object.fromEntries(priorityMap),
  };
}

// Example using the checklist from the previous step
const sampleChecklist = [
  { skill: "AWS", rolesAsking: 2, done: false },
  { skill: "Design Systems", rolesAsking: 2, done: false },
  { skill: "Docker", rolesAsking: 1, done: false },
  { skill: "Kubernetes", rolesAsking: 1, done: false },
];

console.log(organizeChecklistByPriority(sampleChecklist, completedSkills));
// {
//   completedCount: 1,
//   remainingCount: 3,
//   byPriority: {
//     "High Priority": [{ skill: "AWS", rolesAsking: 2, done: false }],
//     "Medium Priority": [
//       { skill: "Docker", rolesAsking: 1, done: false },
//       { skill: "Kubernetes", rolesAsking: 1, done: false }
//     ],
//     "Low Priority": []
//   }
// }

```

### Why This Combo Works Cleanly

* **`Set` (`completedSkills`):** Gives $O(1)$ lookup (`doneSet.has(item.skill)`) and makes adding newly finished topics (`completedSkills.add("Docker")`) effortless without duplicates.
* **`Map` (`priorityMap`):** Keeps `"High Priority"`, `"Medium Priority"`, and `"Low Priority"` in a fixed order and makes it easy to read a specific bucket via `priorityMap.get("High Priority")`.

Would you like to turn this into a small state-helper class or set of pure functions (like `toggleSkill`, `getRemainingByPriority`, and `exportState`) that you can drop straight into a project?

Here is a clean set of **pure helper functions** (`toggleSkill`, `getRemainingByPriority`, and `exportState`) backed by a `Set` for completed skills and a `Map` for priority grouping, so you don't mutate state unexpectedly:

```javascript
function createChecklistState(initialChecklist = [], initialCompleted = []) {
  return {
    checklist: initialChecklist.map((item) => ({ ...item })),
    completedSet: new Set(initialCompleted),
  };
}

// 1. Toggle a skill's completion status without mutating the original Set or list
function toggleSkill(state, skillName) {
  const nextCompleted = new Set(state.completedSet);

  if (nextCompleted.has(skillName)) {
    nextCompleted.delete(skillName);
  } else {
    nextCompleted.add(skillName);
  }

  const nextChecklist = state.checklist.map((item) =>
    item.skill === skillName
      ? { ...item, done: nextCompleted.has(item.skill) }
      : { ...item, done: nextCompleted.has(item.skill) }
  );

  return {
    checklist: nextChecklist,
    completedSet: nextCompleted,
  };
}

// 2. Group remaining skills by priority tier using a Map
function getRemainingByPriority(state) {
  const priorityMap = new Map([
    ["High Priority", []],
    ["Medium Priority", []],
    ["Low Priority", []],
  ]);

  for (const item of state.checklist) {
    if (state.completedSet.has(item.skill)) continue;

    const tier =
      item.rolesAsking >= 2
        ? "High Priority"
        : item.rolesAsking === 1
          ? "Medium Priority"
          : "Low Priority";

    priorityMap.get(tier).push({ ...item, done: false });
  }

  return priorityMap;
}

// 3. Export a serializable snapshot (converting Set & Map to plain structures)
function exportState(state) {
  const priorityMap = getRemainingByPriority(state);

  return {
    completedSkills: [...state.completedSet],
    summary: {
      total: state.checklist.length,
      completed: state.completedSet.size,
      remaining: state.checklist.length - state.completedSet.size,
    },
    remainingByPriority: Object.fromEntries(priorityMap),
    checklist: state.checklist.map((item) => ({
      ...item,
      done: state.completedSet.has(item.skill),
    })),
  };
}

// --- Example Usage ---
let state = createChecklistState([
  { skill: "AWS", rolesAsking: 2, done: false },
  { skill: "Design Systems", rolesAsking: 2, done: false },
  { skill: "Docker", rolesAsking: 1, done: false },
]);

state = toggleSkill(state, "Design Systems"); // mark complete
state = toggleSkill(state, "Design Systems"); // unmark (toggle back)
state = toggleSkill(state, "AWS");            // mark complete

console.log("High Priority Map bucket:", getRemainingByPriority(state).get("High Priority"));
console.log("Exported Snapshot:", exportState(state));

```

### Why Pure Functions + `Set` / `Map` Work Well Here

* **Predictable updates:** `toggleSkill` clones the `Set` (`new Set(state.completedSet)`) and maps over items instead of mutating in place, making it easy to wire into React state or reducers.
* **Clean serialization:** `exportState` converts `completedSet` into an array and `priorityMap` via `Object.fromEntries()` so it is ready for `localStorage` or API payloads.

Would you like to add a function to **merge new missing skills** from newly fetched job listings into `state.checklist` without duplicating existing skills?
Here is `mergeNewSkills` using a **`Map`** to index existing checklist items by `skill` name and a **`Set`** to avoid duplicates while preserving completion state:

```javascript
// Assuming `createChecklistState`, `toggleSkill`, and `exportState` from the previous step

function mergeNewSkills(state, incomingItems = []) {
  // 1. Index existing checklist items by skill name in a Map for O(1) lookup & update
  const checklistMap = new Map(
    state.checklist.map((item) => [
      item.skill,
      { ...item, done: state.completedSet.has(item.skill) },
    ])
  );

  // 2. Track seen skills in a Set to deduplicate incoming items cleanly
  const seenIncoming = new Set();

  for (const incoming of incomingItems) {
    if (!incoming?.skill || seenIncoming.has(incoming.skill)) continue;
    seenIncoming.add(incoming.skill);

    const addedDemand = incoming.rolesAsking ?? 1;

    if (checklistMap.has(incoming.skill)) {
      const existing = checklistMap.get(incoming.skill);
      checklistMap.set(incoming.skill, {
        ...existing,
        rolesAsking: existing.rolesAsking + addedDemand,
      });
    } else {
      checklistMap.set(incoming.skill, {
        skill: incoming.skill,
        rolesAsking: addedDemand,
        done: state.completedSet.has(incoming.skill),
      });
    }
  }

  return {
    checklist: [...checklistMap.values()],
    completedSet: new Set(state.completedSet),
  };
}

// --- Example Usage ---
let state = createChecklistState(
  [
    { skill: "AWS", rolesAsking: 2, done: false },
    { skill: "Docker", rolesAsking: 1, done: false },
  ],
  ["AWS"] // AWS already completed
);

// Newly fetched job listings bring additional missing skills (including duplicates)
const newJobMissingSkills = [
  { skill: "Docker", rolesAsking: 2 },     // existing -> increments rolesAsking to 3
  { skill: "Kubernetes", rolesAsking: 1 }, // new -> added to checklist
  { skill: "Terraform", rolesAsking: 1 },  // new -> added to checklist
  { skill: "Kubernetes", rolesAsking: 1 }, // duplicate in batch -> increments rolesAsking to 2
];

state = mergeNewSkills(state, newJobMissingSkills);

console.log(exportState(state));

```

### How `Map` and `Set` Handle the Merge

* **`Map` (`checklistMap`):** Lets you update `rolesAsking` on an existing skill in $O(1)$ without scanning the array each time, while keeping insertion order.
* **`Set` (`seenIncoming`):** Prevents double-counting if the same skill appears more than once inside a single batch of newly fetched listings.
* **Completion preserved:** Any skill already present in `state.completedSet` keeps `done: true` even if new roles ask for it.

Would you like to sort the merged checklist by `rolesAsking` descending (keeping completed items at the bottom) or filter by a minimum demand count?

Here is how you can **sort** the checklist by `rolesAsking` descending (pushing completed skills to the bottom) and **filter** by a minimum demand threshold using a `Map` and a `Set`:

```javascript
// Assuming `state` has `{ checklist, completedSet }` from previous steps

function getActionableChecklist(state, { minDemand = 1, hideCompleted = false } = {}) {
  // 1. Track seen skills via Set so we only process each skill once
  const seenSkills = new Set();

  // 2. Build a Map of filtered items with current `done` status
  const filteredMap = new Map();

  for (const item of state.checklist) {
    if (!item?.skill || seenSkills.has(item.skill)) continue;
    seenSkills.add(item.skill);

    const isDone = state.completedSet.has(item.skill);
    if (hideCompleted && isDone) continue;
    if ((item.rolesAsking ?? 0) < minDemand) continue;

    filteredMap.set(item.skill, {
      ...item,
      done: isDone,
    });
  }

  // 3. Sort: incomplete items first, then higher `rolesAsking`, then alphabetical
  return [...filteredMap.values()].sort((a, b) => {
    if (a.done !== b.done) {
      return Number(a.done) - Number(b.done); // false (0) before true (1)
    }
    if (b.rolesAsking !== a.rolesAsking) {
      return b.rolesAsking - a.rolesAsking;
    }
    return a.skill.localeCompare(b.skill);
  });
}

// --- Example Usage ---
const sampleState = {
  completedSet: new Set(["AWS"]),
  checklist: [
    { skill: "Docker", rolesAsking: 3, done: false },
    { skill: "AWS", rolesAsking: 4, done: true },
    { skill: "Kubernetes", rolesAsking: 2, done: false },
    { skill: "Terraform", rolesAsking: 1, done: false },
  ],
};

// All items with demand >= 2, completed items pushed to bottom
console.log(getActionableChecklist(sampleState, { minDemand: 2 }));
// [
//   { skill: "Docker", rolesAsking: 3, done: false },
//   { skill: "Kubernetes", rolesAsking: 2, done: false },
//   { skill: "AWS", rolesAsking: 4, done: true }
// ]

// Only active (incomplete) items with demand >= 2
console.log(getActionableChecklist(sampleState, { minDemand: 2, hideCompleted: true }));
// [
//   { skill: "Docker", rolesAsking: 3, done: false },
//   { skill: "Kubernetes", rolesAsking: 2, done: false }
// ]

```

### How It Works

* **`Set` (`seenSkills`):** Ensures duplicate entries in `state.checklist` are skipped cleanly in $O(1)$.
* **`Map` (`filteredMap`):** Stores only the qualifying skills keyed by `skill` name before converting to an array for sorting.
* **Comparator order:** `Number(a.done) - Number(b.done)` puts active (`done: false`) skills ahead of finished (`done: true`) ones, followed by highest `rolesAsking` count.

Would you like to wrap all of these helpers (`createChecklistState`, `toggleSkill`, `mergeNewSkills`, `getRemainingByPriority`, `getActionableChecklist`, and `exportState`) into a single cohesive module you can import?

Here is the complete, cohesive JavaScript module combining all of the `Map` and `Set` helpers we built into one clean file you can import directly:

```javascript
// skillChecklist.js

export function createChecklistState(initialChecklist = [], initialCompleted = []) {
  const completedSet = new Set(initialCompleted);

  return {
    checklist: initialChecklist.map((item) => ({
      ...item,
      rolesAsking: item.rolesAsking ?? 1,
      done: completedSet.has(item.skill),
    })),
    completedSet,
  };
}

export function toggleSkill(state, skillName) {
  const nextCompleted = new Set(state.completedSet);

  if (nextCompleted.has(skillName)) {
    nextCompleted.delete(skillName);
  } else {
    nextCompleted.add(skillName);
  }

  const nextChecklist = state.checklist.map((item) => ({
    ...item,
    done: nextCompleted.has(item.skill),
  }));

  return {
    checklist: nextChecklist,
    completedSet: nextCompleted,
  };
}

export function mergeNewSkills(state, incomingItems = []) {
  const checklistMap = new Map(
    state.checklist.map((item) => [
      item.skill,
      { ...item, done: state.completedSet.has(item.skill) },
    ])
  );

  const seenIncoming = new Set();

  for (const incoming of incomingItems) {
    if (!incoming?.skill || seenIncoming.has(incoming.skill)) continue;
    seenIncoming.add(incoming.skill);

    const addedDemand = incoming.rolesAsking ?? 1;

    if (checklistMap.has(incoming.skill)) {
      const existing = checklistMap.get(incoming.skill);
      checklistMap.set(incoming.skill, {
        ...existing,
        rolesAsking: existing.rolesAsking + addedDemand,
      });
    } else {
      checklistMap.set(incoming.skill, {
        skill: incoming.skill,
        rolesAsking: addedDemand,
        done: state.completedSet.has(incoming.skill),
      });
    }
  }

  return {
    checklist: [...checklistMap.values()],
    completedSet: new Set(state.completedSet),
  };
}

export function getRemainingByPriority(state) {
  const priorityMap = new Map([
    ["High Priority", []],
    ["Medium Priority", []],
    ["Low Priority", []],
  ]);

  for (const item of state.checklist) {
    if (state.completedSet.has(item.skill)) continue;

    const tier =
      item.rolesAsking >= 2
        ? "High Priority"
        : item.rolesAsking === 1
          ? "Medium Priority"
          : "Low Priority";

    priorityMap.get(tier).push({ ...item, done: false });
  }

  return priorityMap;
}

export function getActionableChecklist(
  state,
  { minDemand = 1, hideCompleted = false } = {}
) {
  const seenSkills = new Set();
  const filteredMap = new Map();

  for (const item of state.checklist) {
    if (!item?.skill || seenSkills.has(item.skill)) continue;
    seenSkills.add(item.skill);

    const isDone = state.completedSet.has(item.skill);
    if (hideCompleted && isDone) continue;
    if ((item.rolesAsking ?? 0) < minDemand) continue;

    filteredMap.set(item.skill, {
      ...item,
      done: isDone,
    });
  }

  return [...filteredMap.values()].sort((a, b) => {
    if (a.done !== b.done) {
      return Number(a.done) - Number(b.done);
    }
    if (b.rolesAsking !== a.rolesAsking) {
      return b.rolesAsking - a.rolesAsking;
    }
    return a.skill.localeCompare(b.skill);
  });
}

export function exportState(state) {
  const priorityMap = getRemainingByPriority(state);

  return {
    completedSkills: [...state.completedSet],
    summary: {
      total: state.checklist.length,
      completed: state.completedSet.size,
      remaining: state.checklist.length - state.completedSet.size,
    },
    remainingByPriority: Object.fromEntries(priorityMap),
    checklist: state.checklist.map((item) => ({
      ...item,
      done: state.completedSet.has(item.skill),
    })),
  };
}

```

### Example Usage

```javascript
import {
  createChecklistState,
  toggleSkill,
  mergeNewSkills,
  getRemainingByPriority,
  getActionableChecklist,
  exportState,
} from "./skillChecklist.js";

let state = createChecklistState(
  [
    { skill: "AWS", rolesAsking: 2 },
    { skill: "Design Systems", rolesAsking: 2 },
    { skill: "Docker", rolesAsking: 1 },
  ],
  ["Design Systems"]
);

state = mergeNewSkills(state, [
  { skill: "AWS", rolesAsking: 1 },
  { skill: "Kubernetes", rolesAsking: 2 },
]);

state = toggleSkill(state, "AWS");

console.log("Actionable:", getActionableChecklist(state, { minDemand: 2 }));
console.log("Priority Map keys:", [...getRemainingByPriority(state).keys()]);
console.log("Snapshot:", exportState(state));

```

Would you like to add unit tests (e.g., using Node's built-in `node:test` and `node:assert/strict`) for this module?
