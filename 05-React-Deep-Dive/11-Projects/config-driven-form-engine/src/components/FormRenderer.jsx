import React, { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FieldRenderer from "./FieldRenderer";
import { evaluateCondition, flattenFields, getDefaultValues } from "../engine/config";
import { buildZodSchema, getVisibleFieldNames } from "../engine/validation";

function Section({ section, children }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>{section.title}</h2>
        {section.description && <p>{section.description}</p>}
      </div>
      <div className="field-grid">{children}</div>
    </section>
  );
}

export default function FormRenderer({ config, userPermissions, onSubmit }) {
  const defaultValues = useMemo(() => getDefaultValues(config), [config]);
  const allFields = useMemo(() => flattenFields(config), [config]);

  const form = useForm({
    defaultValues,
    mode: "onBlur",
    shouldUnregister: false,
    resolver: async (values, context, options) => {
      const currentlyVisible = getVisibleFieldNames(config, values);
      const dynamicSchema = buildZodSchema(config, currentlyVisible);
      return zodResolver(dynamicSchema)(values, context, options);
    }
  });

  const values = useWatch({ control: form.control });
  const visibleNames = useMemo(
    () => getVisibleFieldNames(config, values ?? defaultValues),
    [config, values, defaultValues]
  );

  useEffect(() => {
    form.clearErrors();
  }, [visibleNames, form]);

  const permissionAllowed = (field) =>
    !field.permissions ||
    field.permissions.some((permission) => userPermissions.includes(permission));

  const handleValidSubmit = async (submittedValues) => {
    const payload = Object.fromEntries(
      allFields
        .filter((field) => visibleNames.has(field.name) && permissionAllowed(field))
        .map((field) => [field.name, submittedValues[field.name]])
    );
    await onSubmit(payload);
  };

  return (
    <form className="form-card" onSubmit={form.handleSubmit(handleValidSubmit)} noValidate>
      <div className="form-title">
        <div>
          <p className="eyebrow">CONFIG-DRIVEN FORM ENGINE · v{config.version}</p>
          <h1>{config.title}</h1>
          {config.description && <p>{config.description}</p>}
        </div>
        <span className="status-pill">Draft</span>
      </div>

      {config.sections.map((section) => (
        <Section key={section.id} section={section}>
          {section.fields.map((field) => {
            if (!visibleNames.has(field.name) || !permissionAllowed(field)) return null;
            if (!evaluateCondition(field.visibleWhen, values ?? defaultValues)) return null;

            return (
              <FieldRenderer
                key={field.name}
                field={field}
                control={form.control}
                errors={form.formState.errors}
                getValues={form.getValues}
                setValue={form.setValue}
              />
            );
          })}
        </Section>
      ))}

      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Submitting..." : config.submitLabel ?? "Submit"}
        </button>
        <button className="secondary-button" type="button" onClick={() => form.reset(defaultValues)}>
          Reset form
        </button>
      </div>
    </form>
  );
}
