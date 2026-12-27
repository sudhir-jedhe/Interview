import React, { useEffect, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { fetchOptions } from "../services/formApi";

function FieldShell({ field, error, children }) {
  return (
    <div className="field">
      {field.type !== "checkbox" && (
        <label htmlFor={field.name}>
          {field.label}{field.required && <span className="required"> *</span>}
        </label>
      )}
      {children}
      {error && <p className="field-error" role="alert">{error.message}</p>}
    </div>
  );
}

function TextControl({ field, control, error }) {
  return (
    <Controller
      name={field.name}
      control={control}
      render={({ field: input }) => (
        <FieldShell field={field} error={error}>
          <input
            {...input}
            id={field.name}
            type={field.type}
            placeholder={field.placeholder ?? ""}
            value={input.value ?? ""}
            onChange={(event) => input.onChange(
              field.type === "number" && event.target.value !== ""
                ? Number(event.target.value)
                : event.target.value
            )}
          />
        </FieldShell>
      )}
    />
  );
}

function CheckboxControl({ field, control, error }) {
  return (
    <Controller
      name={field.name}
      control={control}
      render={({ field: input }) => (
        <FieldShell field={field} error={error}>
          <label className="checkbox-label" htmlFor={field.name}>
            <input
              id={field.name}
              type="checkbox"
              checked={Boolean(input.value)}
              onChange={(event) => input.onChange(event.target.checked)}
            />
            {field.label}{field.required && <span className="required"> *</span>}
          </label>
        </FieldShell>
      )}
    />
  );
}

function SelectControl({ field, control, error, getValues, setValue }) {
  const parentValue = useWatch({ control, name: field.dependsOn });
  const [remoteOptions, setRemoteOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const options = field.options ?? remoteOptions;

  useEffect(() => {
    if (!field.optionsSource) return;
    if (!parentValue) {
      setRemoteOptions([]);
      setValue(field.name, "", { shouldValidate: true });
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    fetchOptions(field.optionsSource, parentValue, controller.signal)
      .then((items) => {
        setRemoteOptions(items);
        const current = getValues(field.name);
        if (current && !items.some((item) => item.value === current)) {
          setValue(field.name, "", { shouldValidate: true });
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") setRemoteOptions([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [field.name, field.optionsSource, parentValue, getValues, setValue]);

  return (
    <Controller
      name={field.name}
      control={control}
      render={({ field: input }) => (
        <FieldShell field={field} error={error}>
          <select
            {...input}
            id={field.name}
            value={input.value ?? ""}
            disabled={Boolean(field.dependsOn && !parentValue) || loading}
          >
            <option value="">{loading ? "Loading..." : `Select ${field.label.toLowerCase()}`}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </FieldShell>
      )}
    />
  );
}

const registry = {
  text: TextControl,
  email: TextControl,
  number: TextControl,
  date: TextControl,
  select: SelectControl,
  checkbox: CheckboxControl
};

export default function FieldRenderer({ field, control, errors, getValues, setValue }) {
  const Component = registry[field.type];
  if (!Component) return <p className="config-error">Unsupported field type: {field.type}</p>;

  return (
    <Component
      field={field}
      control={control}
      error={errors[field.name]}
      getValues={getValues}
      setValue={setValue}
    />
  );
}
