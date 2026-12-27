const supportedTypes = new Set(["text", "email", "number", "select", "checkbox", "date"]);

export function validateConfig(config) {
  if (!config || typeof config !== "object") throw new Error("Configuration must be an object.");
  if (!Array.isArray(config.sections)) throw new Error("Configuration must contain a sections array.");

  const names = new Set();
  for (const section of config.sections) {
    if (!section.id || !Array.isArray(section.fields)) {
      throw new Error("Every section needs an id and a fields array.");
    }
    for (const field of section.fields) {
      if (!field.name || !supportedTypes.has(field.type)) {
        throw new Error(`Invalid field definition: ${field.name ?? "unnamed"}.`);
      }
      if (names.has(field.name)) throw new Error(`Duplicate field name: ${field.name}.`);
      names.add(field.name);
      if (field.type === "select" && !field.options && !field.optionsSource) {
        throw new Error(`Select field "${field.name}" needs options or optionsSource.`);
      }
    }
  }
  return config;
}

export function flattenFields(config) {
  return config.sections.flatMap((section) => section.fields);
}

export function getDefaultValues(config) {
  return Object.fromEntries(
    flattenFields(config).map((field) => [
      field.name,
      field.defaultValue ?? (field.type === "checkbox" ? false : "")
    ])
  );
}

export function evaluateCondition(condition, values) {
  if (!condition) return true;
  const actual = values[condition.field];

  switch (condition.operator) {
    case "equals": return actual === condition.value;
    case "notEquals": return actual !== condition.value;
    case "in": return Array.isArray(condition.value) && condition.value.includes(actual);
    case "isTruthy": return Boolean(actual);
    case "isEmpty": return actual === "" || actual === null || actual === undefined;
    default: return false;
  }
}
