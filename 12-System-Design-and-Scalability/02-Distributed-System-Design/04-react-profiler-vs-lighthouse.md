# React Profiler vs Lighthouse

𝗛𝗲𝗿𝗲'𝘀 𝘄𝗵𝗮𝘁 𝗮𝗰𝘁𝘂𝗮𝗹𝗹𝘆 𝗶𝗺𝗽𝗿𝗲𝘀𝘀𝗲𝘀 𝗶𝗻𝘁𝗲𝗿𝘃𝗶𝗲𝘄𝗲𝗿𝘀:
𝟭.𝗥𝗲𝗮𝗰𝘁 𝗣𝗿𝗼𝗳𝗶𝗹𝗲𝗿
 • When to mention: "I'd use Profiler when components are re-rendering unnecessarily. It helps me identify which components are slow and why."
 • Real scenario: Debugging why your dashboard feels sluggish even though Lighthouse scores are green.

𝟮. 𝗟𝗶𝗴𝗵𝘁𝗵𝗼𝘂𝘀𝗲
 • When to mention: "Lighthouse is my go-to for auditing overall page performance, accessibility, and SEO before production."
 • Real scenario: You need hard metrics on Core Web Vitals to justify optimization work to stakeholders.

𝟯. 𝗖𝗵𝗿𝗼𝗺𝗲 𝗗𝗲𝘃𝗧𝗼𝗼𝗹𝘀 𝗣𝗲𝗿𝗳𝗼𝗿𝗺𝗮𝗻𝗰𝗲 𝗧𝗮𝗯
 • When to mention: "When I need to analyze the main thread and see exactly what's blocking the UI during interactions."
 • Real scenario: Users report janky scrolling, and you need to find the long-running JavaScript tasks.

𝟰. 𝗡𝗲𝘁𝘄𝗼𝗿𝗸 𝗧𝗮𝗯
 • When to mention: "I check this first when investigating slow load times—waterfall analysis shows me bundling issues and slow API calls."
 • Real scenario: Your app loads fine locally but crawls in production.

𝟱. 𝗕𝘂𝗻𝗱𝗹𝗲 𝗔𝗻𝗮𝗹𝘆𝘇𝗲𝗿
 • When to mention: "Before optimizing, I run webpack-bundle-analyzer to see which dependencies are bloating my bundle."
 • Real scenario: Your initial bundle is 500KB and you need to get it under 200KB.
