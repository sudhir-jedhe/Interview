import sampleConfig from "../config/customerOnboarding.json";

// Demo API adapter. Replace these functions with fetch/axios calls in production.
export async function fetchFormConfig(formId, signal) {
  await delay(350, signal);
  if (formId !== sampleConfig.id) throw new Error("Form configuration not found.");
  return structuredClone(sampleConfig);
}

export async function fetchOptions(source, parentValue, signal) {
  await delay(250, signal);

  const data = {
    states: {
      IN: [
        { label: "Maharashtra", value: "MH" },
        { label: "Gujarat", value: "GJ" },
        { label: "Karnataka", value: "KA" }
      ],
      US: [
        { label: "California", value: "CA" },
        { label: "Texas", value: "TX" },
        { label: "New York", value: "NY" }
      ]
    },
    cities: {
      MH: [
        { label: "Pune", value: "PUNE" },
        { label: "Mumbai", value: "MUMBAI" }
      ],
      GJ: [
        { label: "Ahmedabad", value: "AHMEDABAD" },
        { label: "Surat", value: "SURAT" }
      ],
      KA: [
        { label: "Bengaluru", value: "BENGALURU" },
        { label: "Mysuru", value: "MYSURU" }
      ],
      CA: [
        { label: "Los Angeles", value: "LA" },
        { label: "San Francisco", value: "SF" }
      ],
      TX: [
        { label: "Austin", value: "AUSTIN" },
        { label: "Dallas", value: "DALLAS" }
      ],
      NY: [
        { label: "New York City", value: "NYC" },
        { label: "Buffalo", value: "BUFFALO" }
      ]
    }
  };

  return data[source]?.[parentValue] ?? [];
}

export async function submitApplication(values) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  // Replace with POST /api/applications and handle real server errors.
  return { applicationId: `APP-${Date.now()}`, received: values };
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException("Aborted", "AbortError"));
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    }, { once: true });
  });
}
