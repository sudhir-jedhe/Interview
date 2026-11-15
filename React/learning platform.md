### Project Architecture Overview

A documentation learning platform like the PrepHub layout shown in the screenshot requires a 3-pane responsive layout:

1. **Collapsible Sidebar Navigation**: Categorized nested routes (e.g., *Front End* $\rightarrow$ *React & State* $\rightarrow$ *React 19 & Patterns*), route search, and auth status.
2. **Main Reader View**: Dynamic page routing driven by URL slugs, breadcrumbs, reading time indicators, and markdown/component rendering.
3. **Table of Contents (On this page)**: Active heading observation synced with window scroll and URL fragment anchors.

---

### Implementation 1: React & React Router (Web App)

#### 1. Directory Structure

```text
src/
├── components/
│   ├── Layout.jsx
│   ├── Sidebar.jsx
│   └── TableOfContents.jsx
├── data/
│   └── docsData.js
├── pages/
│   ├── DocViewer.jsx
│   └── NotFound.jsx
├── App.jsx
├── index.css
└── main.jsx

```

#### 2. Dependencies

```bash
npm install react-router-dom lucide-react

```

#### 3. Route & Content Schema (`src/data/docsData.js`)

```javascript
export const DOCS_SECTIONS = [
  {
    category: "Front End",
    subcategories: [
      {
        name: "React & State",
        items: [
          { slug: "react-guide", title: "React Guide", readTime: "45 min" },
          { slug: "react-performance", title: "React Performance & Internals", readTime: "50 min" },
          {
            slug: "react-19-patterns",
            title: "React — React 19 & Patterns",
            readTime: "66 min",
            officialDocs: "https://react.dev",
            subtitle:
              "Component patterns that hold up in real codebases, and what React 19 added: Actions, new hooks, Server Components and the compiler.",
            series: [
              "React Guide",
              "React Performance & Internals",
              "React 19 & Patterns",
              "React Interview Questions",
              "React Tricky Questions"
            ],
            sections: [
              {
                id: "patterns-best-practices",
                title: "15. Patterns and Best Practices",
                content:
                  "This section is the React how-to. For the general theory and which pattern to pick when, see the Design Patterns guide.",
                subsections: [
                  {
                    id: "compound-components",
                    title: "15.1 Compound Components",
                    body: "A compound component is a set of components used together, like <select> and <option> in HTML. The parent (Tabs) holds the state and shares it through Context, so the caller never passes activeTab around and can arrange Tabs.Tab and Tabs.Panel in any markup."
                  },
                  {
                    id: "render-props",
                    title: "15.2 Render Props",
                    body: "A technique for sharing code between React components using a prop whose value is a function."
                  },
                  {
                    id: "custom-hooks",
                    title: "15.3 Custom Hook Pattern",
                    body: "Extract component logic into reusable functions that can call other built-in React hooks."
                  }
                ]
              },
              {
                id: "react-19-features",
                title: "16. React 19 Features",
                content: "An overview of all additions shipping in React 19.",
                subsections: [
                  {
                    id: "react-compiler",
                    title: "16.1 React Compiler (stable)",
                    body: "An optimizing compiler that automatically memoizes values and functions without manual useMemo/useCallback."
                  },
                  {
                    id: "actions-useactionstate",
                    title: "16.2 Actions and useActionState",
                    body: "Simplifies asynchronous transitions and pending state management for forms and mutative operations."
                  }
                ]
              }
            ]
          },
          { slug: "react-interview-questions", title: "React Interview Questions", readTime: "35 min" },
          { slug: "react-tricky-questions", title: "React Tricky Questions", readTime: "40 min" },
          { slug: "nextjs-rsc", title: "Next.js & RSC", readTime: "55 min" },
          { slug: "react-router", title: "React Router", readTime: "30 min" },
          { slug: "global-state", title: "Global State Management", readTime: "45 min" }
        ]
      }
    ]
  }
];

```

#### 4. Shared Shell Layout (`src/components/Layout.jsx`)

```jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-full bg-[#fcfbf7] text-[#2c3330] antialiased overflow-hidden">
      {/* Dark Navigation Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setSidebarOpen(!isSidebarOpen)} />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto flex justify-center px-6 lg:px-12 py-10">
        <div className="w-full max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

```

#### 5. Sidebar Navigation Component (`src/components/Sidebar.jsx`)

```jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { BookOpen, Search, ChevronDown, ChevronRight, LogIn, ExternalLink } from "lucide-react";
import { DOCS_SECTIONS } from "../data/docsData";

export default function Sidebar({ isOpen, onToggle }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openSections, setOpenSections] = useState({ "Front End": true });

  const toggleSection = (cat) => {
    setOpenSections((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  return (
    <aside
      className={`${
        isOpen ? "w-72" : "w-16"
      } transition-all duration-200 flex flex-col bg-[#0b1613] text-[#cfd7d3] border-r border-[#1a2924] select-none`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-[#182621]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-[#234338] text-[#9ae6b4] flex items-center justify-center font-bold text-sm">
            P
          </div>
          {isOpen && <span className="font-serif font-bold text-lg text-[#f4efe6]">PrepHub</span>}
        </div>
        <button
          onClick={onToggle}
          className="text-xs text-[#7c8d86] hover:text-[#dbe3df] p-1.5 rounded bg-[#13221d]"
          title="Toggle Sidebar"
        >
          {isOpen ? "◀" : "▶"}
        </button>
      </div>

      {isOpen && (
        <>
          {/* Quick Search */}
          <div className="px-4 py-3">
            <div className="relative flex items-center bg-[#13221d] rounded-md border border-[#1f332c] px-2.5 py-1.5">
              <Search className="w-4 h-4 text-[#72857e] mr-2" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm w-full outline-none text-[#e2e8e5] placeholder-[#5d7069]"
              />
              <span className="text-[10px] bg-[#1d3129] text-[#8ea39b] px-1.5 py-0.5 rounded border border-[#2b443a]">
                ⌘K
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-3 space-y-4">
            <div className="flex items-center gap-2.5 px-3 py-1.5 text-sm text-[#94a8a0] hover:text-[#f4efe6] cursor-pointer">
              <BookOpen className="w-4 h-4 text-[#5f746c]" />
              <span>Home</span>
            </div>

            {DOCS_SECTIONS.map((sec) => (
              <div key={sec.category} className="space-y-1">
                <button
                  onClick={() => toggleSection(sec.category)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-semibold tracking-wider text-[#799087] uppercase hover:text-[#f4efe6]"
                >
                  <span>{sec.category}</span>
                  {openSections[sec.category] ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>

                {openSections[sec.category] && (
                  <div className="pl-2 space-y-3">
                    {sec.subcategories.map((sub) => (
                      <div key={sub.name}>
                        <div className="px-3 py-1 text-xs text-[#5e746c] font-medium">{sub.name}</div>
                        <ul className="space-y-0.5">
                          {sub.items
                            .filter((item) =>
                              item.title.toLowerCase().includes(searchQuery.toLowerCase())
                            )
                            .map((item) => (
                              <li key={item.slug}>
                                <NavLink
                                  to={`/docs/${item.slug}`}
                                  className={({ isActive }) =>
                                    `flex items-center px-3 py-1.5 text-xs rounded transition-colors ${
                                      isActive
                                        ? "bg-[#183127] text-[#e8c872] border-l-2 border-[#e8c872] font-semibold"
                                        : "text-[#97aba3] hover:text-[#e4ece8] hover:bg-[#12221c]"
                                    }`
                                  }
                                >
                                  {item.title}
                                </NavLink>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-3 border-t border-[#182621] space-y-2 text-[11px] text-[#6d8078]">
            <button className="flex items-center gap-2 text-xs text-[#a0b3ac] hover:text-white px-2 py-1.5 rounded hover:bg-[#13221d] w-full">
              <LogIn className="w-4 h-4" /> Sign in with Google
            </button>
            <div className="flex justify-between px-2 pt-1 border-t border-[#14201b]">
              <span>v2.0.4</span>
              <div className="space-x-2">
                <a href="#privacy" className="hover:underline">Privacy</a>
                <a href="#terms" className="hover:underline">Terms</a>
              </div>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}

```

#### 6. Table of Contents Component (`src/components/TableOfContents.jsx`)

```jsx
import React, { useEffect, useState } from "react";

export default function TableOfContents({ sections }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "0px 0px -60% 0px" }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
      sec.subsections?.forEach((sub) => {
        const subEl = document.getElementById(sub.id);
        if (subEl) observer.observe(subEl);
      });
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="sticky top-10 space-y-3 text-xs w-64 pl-6 border-l border-[#e7e3d8]">
      <div className="font-semibold text-xs tracking-wider text-[#54625b] uppercase">On this page</div>
      <ul className="space-y-1.5 text-[#6c7d75]">
        {sections.map((sec) => (
          <React.Fragment key={sec.id}>
            <li>
              <a
                href={`#${sec.id}`}
                className={`block hover:text-[#183127] ${
                  activeId === sec.id ? "font-bold text-[#183127]" : ""
                }`}
              >
                {sec.title}
              </a>
            </li>
            {sec.subsections?.map((sub) => (
              <li key={sub.id} className="pl-3">
                <a
                  href={`#${sub.id}`}
                  className={`block truncate hover:text-[#183127] ${
                    activeId === sub.id ? "font-bold text-[#183127] border-l-2 border-[#183127] pl-1.5" : ""
                  }`}
                >
                  {sub.title}
                </a>
              </li>
            ))}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );
}

```

#### 7. Dynamic Doc Viewer Page (`src/pages/DocViewer.jsx`)

```jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Clock, CheckCircle, ExternalLink } from "lucide-react";
import { DOCS_SECTIONS } from "../data/docsData";
import TableOfContents from "../components/TableOfContents";

export default function DocViewer() {
  const { slug } = useParams();
  const [completed, setCompleted] = useState(false);

  // Flatten and lookup active document
  const currentDoc = DOCS_SECTIONS.flatMap((c) =>
    c.subcategories.flatMap((s) => s.items)
  ).find((item) => item.slug === slug);

  if (!currentDoc) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-bold">Document not found</h2>
        <Link to="/docs/react-19-patterns" className="text-emerald-700 underline mt-2 block">
          Return to React 19 Patterns
        </Link>
      </div>
    );
  }

  return (
    <div className="flex justify-between gap-12">
      {/* Article Body */}
      <article className="flex-1 max-w-3xl space-y-6">
        {/* Breadcrumb & Metadata */}
        <div className="space-y-3">
          <div className="text-xs text-[#72857e]">
            <span>Front End</span> / <span className="text-[#3b4742]">React & State</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#72857e]">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> ~{currentDoc.readTime}
            </span>
            <button
              onClick={() => setCompleted(!completed)}
              className="flex items-center gap-1 hover:text-[#183127]"
            >
              <CheckCircle className={`w-3.5 h-3.5 ${completed ? "text-emerald-600 fill-emerald-100" : ""}`} />
              <span>{completed ? "Completed" : "Mark Complete"}</span>
            </button>
            {currentDoc.officialDocs && (
              <a
                href={currentDoc.officialDocs}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-emerald-800 hover:underline"
              >
                Official docs <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-4xl font-serif font-extrabold text-[#1a2320] tracking-tight">
          {currentDoc.title}
        </h1>

        {currentDoc.subtitle && (
          <p className="text-base text-[#52635c] leading-relaxed">{currentDoc.subtitle}</p>
        )}

        {/* Series Nav links */}
        {currentDoc.series && (
          <div className="text-xs text-[#72857e] pt-1">
            <span className="font-medium text-[#404f49]">Part of the React series:</span>{" "}
            {currentDoc.series.map((title, i) => (
              <span key={title}>
                <a href="#series" className="text-[#2d594b] hover:underline">
                  {title}
                </a>
                {i < currentDoc.series.length - 1 && " · "}
              </span>
            ))}
          </div>
        )}

        <hr className="border-[#e5e1d7] my-6" />

        {/* Render Doc Sections */}
        {currentDoc.sections?.map((section) => (
          <section key={section.id} id={section.id} className="space-y-4 pt-4">
            <h2 className="text-2xl font-serif font-bold text-[#1f2d27]">{section.title}</h2>
            <p className="text-sm text-[#46544e] leading-relaxed">{section.content}</p>

            {section.subsections?.map((sub) => (
              <div key={sub.id} id={sub.id} className="space-y-2 pt-3">
                <h3 className="text-lg font-serif font-semibold text-[#24362f]">{sub.title}</h3>
                <p className="text-sm text-[#4b5953] leading-relaxed">{sub.body}</p>
              </div>
            ))}
          </section>
        ))}
      </article>

      {/* Right Table of Contents */}
      {currentDoc.sections && (
        <aside className="hidden xl:block">
          <TableOfContents sections={currentDoc.sections} />
        </aside>
      )}
    </div>
  );
}

```

#### 8. Application Router Root (`src/App.jsx`)

```jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import DocViewer from "./pages/DocViewer";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/docs/react-19-patterns" replace />} />
          <Route path="docs/:slug" element={<DocViewer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

```

---

### Implementation 2: React Native & React Navigation

If building a cross-platform mobile/tablet version using `@react-navigation`:

#### 1. Dependencies

```bash
npm install @react-navigation/native @react-navigation/drawer @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated

```

#### 2. Root Navigation Setup (`App.js`)

```jsx
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

const TOPICS = [
  { id: 'react-guide', title: 'React Guide' },
  { id: 'react-perf', title: 'React Performance & Internals' },
  { id: 'react-19-patterns', title: 'React — React 19 & Patterns' },
  { id: 'react-interview', title: 'React Interview Questions' },
  { id: 'react-router', title: 'React Router' },
];

function DocScreen({ route }) {
  const { title } = route.params || { title: 'React — React 19 & Patterns' };

  return (
    <ScrollView style={styles.contentContainer} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.breadcrumb}>Front End / React & State</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.readTime}>~66 min read · React 19</Text>

      <View style={styles.divider} />

      <Text style={styles.sectionHeader}>15. Patterns and Best Practices</Text>
      <Text style={styles.bodyText}>
        This section is the React how-to. For the general theory and which pattern to pick when, see the Design Patterns guide.
      </Text>

      <Text style={styles.subHeader}>15.1 Compound Components</Text>
      <Text style={styles.bodyText}>
        A compound component is a set of components used together, like &lt;select&gt; and &lt;option&gt; in HTML.
      </Text>
    </ScrollView>
  );
}

function CustomDrawerContent(props) {
  const activeRouteName = props.state.routes[props.state.index].name;

  return (
    <DrawerContentScrollView {...props} style={styles.drawerContainer}>
      <View style={styles.brandContainer}>
        <Text style={styles.brandTitle}>PrepHub</Text>
      </View>

      <Text style={styles.categoryTitle}>FRONT END / REACT & STATE</Text>

      {TOPICS.map((topic) => {
        const isActive = activeRouteName === topic.id;
        return (
          <TouchableOpacity
            key={topic.id}
            onPress={() => props.navigation.navigate(topic.id, { title: topic.title })}
            style={[styles.navItem, isActive && styles.navItemActive]}
          >
            <Text style={[styles.navItemText, isActive && styles.navItemTextActive]}>
              {topic.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </DrawerContentScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: '#0b1613' },
          headerTintColor: '#e8c872',
          drawerStyle: { width: 300, backgroundColor: '#0b1613' },
        }}
      >
        {TOPICS.map((topic) => (
          <Drawer.Screen
            key={topic.id}
            name={topic.id}
            component={DocScreen}
            initialParams={{ title: topic.title }}
            options={{ title: topic.title }}
          />
        ))}
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: { backgroundColor: '#0b1613' },
  brandContainer: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#1a2924' },
  brandTitle: { fontSize: 20, fontWeight: 'bold', color: '#f4efe6' },
  categoryTitle: { color: '#6d8078', fontSize: 11, fontWeight: '700', padding: 16, paddingBottom: 6 },
  navItem: { paddingVertical: 10, paddingHorizontal: 16, marginHorizontal: 8, borderRadius: 4 },
  navItemActive: { backgroundColor: '#183127', borderLeftWidth: 3, borderLeftColor: '#e8c872' },
  navItemText: { color: '#97aba3', fontSize: 13 },
  navItemTextActive: { color: '#e8c872', fontWeight: 'bold' },
  contentContainer: { flex: 1, backgroundColor: '#fcfbf7' },
  breadcrumb: { color: '#72857e', fontSize: 12, marginBottom: 8 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a2320', marginBottom: 6 },
  readTime: { color: '#72857e', fontSize: 12 },
  divider: { height: 1, backgroundColor: '#e5e1d7', marginVertical: 18 },
  sectionHeader: { fontSize: 20, fontWeight: 'bold', color: '#1f2d27', marginTop: 12, marginBottom: 8 },
  subHeader: { fontSize: 16, fontWeight: '600', color: '#24362f', marginTop: 12, marginBottom: 6 },
  bodyText: { fontSize: 14, color: '#46544e', lineHeight: 22 },
});

```
