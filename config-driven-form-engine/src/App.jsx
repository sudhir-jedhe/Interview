import React, { useEffect, useState } from "react";
import { fetchFormConfig, submitApplication } from "./services/formApi";
import { validateConfig } from "./engine/config";
import FormRenderer from "./components/FormRenderer";

export default function App() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitResult, setSubmitResult] = useState(null);
  const [submitError, setSubmitError] = useState("");

  // Demo role. In production, obtain permissions from authenticated session data.
  const userPermissions = ["CUSTOMER"];

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await fetchFormConfig("customer-onboarding", controller.signal);
        validateConfig(data);
        setConfig(data);
      } catch (error) {
        if (error.name !== "AbortError") setLoadError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  async function handleSubmit(values) {
    setSubmitResult(null);
    setSubmitError("");
    try {
      const result = await submitApplication(values);
      setSubmitResult(result);
    } catch (error) {
      setSubmitError(error.message || "Unable to submit application.");
    }
  }

  if (loading) return <main className="page"><div className="notice">Loading form configuration…</div></main>;
  if (loadError) return <main className="page"><div className="notice error">{loadError}</div></main>;
  if (!config) return <main className="page"><div className="notice">No form configuration found.</div></main>;

  return (
    <main className="page">
      <div className="intro">
        <span className="eyebrow">REACT · SENIOR ENGINEERING DEMO</span>
        <h1>Dynamic form platform</h1>
        <p>One renderer. API-driven configuration. Reusable fields and rules.</p>
      </div>

      {submitResult && (
        <div className="notice success">
          <strong>Application submitted.</strong> Reference: {submitResult.applicationId}
          <details>
            <summary>View submitted payload</summary>
            <pre>{JSON.stringify(submitResult.received, null, 2)}</pre>
          </details>
        </div>
      )}
      {submitError && <div className="notice error">{submitError}</div>}

      <FormRenderer
        config={config}
        userPermissions={userPermissions}
        onSubmit={handleSubmit}
      />

      <p className="footnote">
        Demo only: the API adapter uses local sample data. Replace it with authenticated backend endpoints.
      </p>
    </main>
  );
}
