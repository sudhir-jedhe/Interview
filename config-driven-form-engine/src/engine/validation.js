import { z } from "zod";
import { flattenFields } from "./config";

export function buildZodSchema(config, visibleNames) {
  const shape = {};

  for (const field of flattenFields(config)) {
    if (!visibleNames.has(field.name)) continue;

    const rules = field.validation ?? {};
    let schema;

    if (field.type === "checkbox") {
      schema = z.boolean();
      if (field.required) {
        schema = schema.refine(Boolean, `${field.label} must be selected`);
      }
    } else if (field.type === "number") {
      const numberSchema = z.number({
        error: field.required ? `${field.label} is required` : "Enter a valid number"
      });
      schema = z.preprocess(
        (value) => value === "" || value === undefined || value === null
          ? undefined
          : Number(value),
        field.required ? numberSchema : numberSchema.optional()
      );
      if (rules.min !== undefined) {
        schema = schema.refine(
          (value) => value === undefined || value >= rules.min,
          `Minimum value is ${rules.min}`
        );
      }
      if (rules.max !== undefined) {
        schema = schema.refine(
          (value) => value === undefined || value <= rules.max,
          `Maximum value is ${rules.max}`
        );
      }
    } else {
      schema = z.string();
      if (field.required) {
        schema = schema.trim().min(1, `${field.label} is required`);
      } else {
        schema = schema.optional();
      }
      if (rules.minLength !== undefined) {
        schema = schema.refine(
          (value) => value === undefined || value.length >= rules.minLength,
          `Minimum ${rules.minLength} characters required`
        );
      }
      if (rules.maxLength !== undefined) {
        schema = schema.refine(
          (value) => value === undefined || value.length <= rules.maxLength,
          `Maximum ${rules.maxLength} characters allowed`
        );
      }
      if (rules.pattern) {
        const regex = new RegExp(rules.pattern);
        schema = schema.refine(
          (value) => value === undefined || value === "" || regex.test(value),
          rules.patternMessage ?? "Invalid format"
        );
      }
      if (field.type === "email") {
        schema = schema.refine(
          (value) => value === undefined || value === "" || z.email().safeParse(value).success,
          "Enter a valid email address"
        );
      }
    }

    shape[field.name] = schema;
  }

  return z.object(shape);
}
