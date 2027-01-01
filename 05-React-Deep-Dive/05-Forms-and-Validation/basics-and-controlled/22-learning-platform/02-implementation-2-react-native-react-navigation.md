# Implementation 2: React Native & React Navigation

### Implementation 2: React Native & React Navigation

If building a cross-platform mobile/tablet version using `@react-navigation`:

#### 1. Dependencies

```bash
npm install @react-navigation/native @react-navigation/drawer @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated

```

#### 2. Root Navigation Setup (`App.js`)

```js
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from "@react-navigation/drawer";

const Drawer = createDrawerNavigator();

const TOPICS = [
  { id: "react-guide", title: "React Guide" },
  { id: "react-perf", title: "React Performance & Internals" },
  { id: "react-19-patterns", title: "React — React 19 & Patterns" },
  { id: "react-interview", title: "React Interview Questions" },
  { id: "react-router", title: "React Router" },
];

function DocScreen({ route }) {
  const { title } = route.params || { title: "React — React 19 & Patterns" };

  return (
    <ScrollView
      style={styles.contentContainer}
      contentContainerStyle={{ padding: 20 }}
    >
      <Text style={styles.breadcrumb}>Front End / React & State</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.readTime}>~66 min read · React 19</Text>

      <View style={styles.divider} />

      <Text style={styles.sectionHeader}>15. Patterns and Best Practices</Text>
      <Text style={styles.bodyText}>
        This section is the React how-to. For the general theory and which
        pattern to pick when, see the Design Patterns guide.
      </Text>

      <Text style={styles.subHeader}>15.1 Compound Components</Text>
      <Text style={styles.bodyText}>
        A compound component is a set of components used together, like
        &lt;select&gt; and &lt;option&gt; in HTML.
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
            onPress={() =>
              props.navigation.navigate(topic.id, { title: topic.title })
            }
            style={[styles.navItem, isActive && styles.navItemActive]}
          >
            <Text
              style={[styles.navItemText, isActive && styles.navItemTextActive]}
            >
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
          headerStyle: { backgroundColor: "#0b1613" },
          headerTintColor: "#e8c872",
          drawerStyle: { width: 300, backgroundColor: "#0b1613" },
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
  drawerContainer: { backgroundColor: "#0b1613" },
  brandContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1a2924",
  },
  brandTitle: { fontSize: 20, fontWeight: "bold", color: "#f4efe6" },
  categoryTitle: {
    color: "#6d8078",
    fontSize: 11,
    fontWeight: "700",
    padding: 16,
    paddingBottom: 6,
  },
  navItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    borderRadius: 4,
  },
  navItemActive: {
    backgroundColor: "#183127",
    borderLeftWidth: 3,
    borderLeftColor: "#e8c872",
  },
  navItemText: { color: "#97aba3", fontSize: 13 },
  navItemTextActive: { color: "#e8c872", fontWeight: "bold" },
  contentContainer: { flex: 1, backgroundColor: "#fcfbf7" },
  breadcrumb: { color: "#72857e", fontSize: 12, marginBottom: 8 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a2320",
    marginBottom: 6,
  },
  readTime: { color: "#72857e", fontSize: 12 },
  divider: { height: 1, backgroundColor: "#e5e1d7", marginVertical: 18 },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2d27",
    marginTop: 12,
    marginBottom: 8,
  },
  subHeader: {
    fontSize: 16,
    fontWeight: "600",
    color: "#24362f",
    marginTop: 12,
    marginBottom: 6,
  },
  bodyText: { fontSize: 14, color: "#46544e", lineHeight: 22 },
});
```
