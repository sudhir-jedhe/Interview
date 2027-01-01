# Hook Implementation

Here is the complete implementation of `useStepFlow` matching your exact interface and argument specifications.

### Hook Implementation

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';

export interface StepFlowStepProps<TStepData = unknown> {
  stepIndex: number;
  isLastStep: boolean;
  onNext: (stepData?: TStepData) => void;
  onCancel: () => void;
}

export interface UseStepFlowReturn<TStepData> {
  /** Starts from step 0. Resolves with collected step data, or null on cancel. */
  next: () => Promise<Array<TStepData | undefined> | null>;
  /** Aborts, resets the index, resolves next() with null. */
  cancel: () => void;
  /** Records data and advances. Same function passed to each step as onNext. */
  completeStep: (stepData?: TStepData) => void;
  /** The active step, or null when the flow is inactive. extraProps are spread onto the step. */
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  /** Zero-based index of the visible step. */
  currentStepIndex: number;
  /** True between next() and finish/cancel. */
  isActive: boolean;
}

export function useStepFlow<TStepData = unknown>(
  steps: Array<ComponentType<StepFlowStepProps<TStepData>>>
): UseStepFlowReturn<TStepData> {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // Buffer collected outputs across steps
  const collectedDataRef = useRef<Array<TStepData | undefined>>([]);
  const resolverRef = useRef<((value: Array<TStepData | undefined> | null) => void) | null>(null);

  const cancel = useCallback(() => {
    if (!isActive && !resolverRef.current) return;

    setIsActive(false);
    setCurrentStepIndex(0);
    collectedDataRef.current = [];

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [isActive]);

  const completeStep = useCallback(
    (stepData?: TStepData) => {
      if (!resolverRef.current) return;

      collectedDataRef.current.push(stepData);

      setCurrentStepIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;

        // If all steps have finished
        if (nextIndex >= steps.length) {
          setIsActive(false);
          const results = [...collectedDataRef.current];
          collectedDataRef.current = [];

          if (resolverRef.current) {
            resolverRef.current(results);
            resolverRef.current = null;
          }
          return 0;
        }

        return nextIndex;
      });
    },
    [steps.length]
  );

  const next = useCallback((): Promise<Array<TStepData | undefined> | null> => {
    // If a previous flow is actively waiting, abort it with null
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    collectedDataRef.current = [];
    setCurrentStepIndex(0);
    setIsActive(true);

    return new Promise<Array<TStepData | undefined> | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || steps.length === 0) return null;

      const StepComponent = steps[currentStepIndex];
      if (!StepComponent) return null;

      const isLastStep = currentStepIndex === steps.length - 1;

      return (
        <StepComponent
          stepIndex={currentStepIndex}
          isLastStep={isLastStep}
          onNext={completeStep}
          onCancel={cancel}
          {...extraProps}
        />
      );
    },
    [isActive, steps, currentStepIndex, completeStep, cancel]
  );

  return {
    next,
    cancel,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    isActive,
  };
}

```

---

### Usage Example

#### 1. Define Step Components

Each step component receives `stepIndex`, `isLastStep`, `onNext`, and `onCancel`:

```js
import React, { useState } from 'react';
import { StepFlowStepProps } from './useStepFlow';

export const StepOneAccount = ({ onNext, onCancel }: StepFlowStepProps<{ email: string }>) => {
  const [email, setEmail] = useState('');

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Step 1: Account Info</h3>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-1.5 border rounded">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onNext({ email })}
          className="px-3 py-1.5 bg-blue-600 text-white rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export const StepTwoPreferences = ({
  isLastStep,
  onNext,
  onCancel,
}: StepFlowStepProps<{ plan: string }>) => {
  const [plan, setPlan] = useState('pro');

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Step 2: Choose Plan</h3>
      <select
        value={plan}
        onChange={(e) => setPlan(e.target.value)}
        className="border p-2 rounded w-full"
      >
        <option value="starter">Starter</option>
        <option value="pro">Pro</option>
        <option value="enterprise">Enterprise</option>
      </select>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-1.5 border rounded">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onNext({ plan })}
          className="px-3 py-1.5 bg-green-600 text-white rounded"
        >
          {isLastStep ? 'Finish Setup' : 'Next'}
        </button>
      </div>
    </div>
  );
};

```

---

#### 2. Orchestrate Flow with `await next()`

```js
import React from "react";
import { useStepFlow } from "./useStepFlow";
import { StepOneAccount, StepTwoPreferences } from "./Steps";

const wizardSteps = [StepOneAccount, StepTwoPreferences];

export const OnboardingWizard = () => {
  const { next, renderCurrentStep, currentStepIndex, isActive } =
    useStepFlow(wizardSteps);

  const startOnboarding = async () => {
    // Blocks execution until all steps complete or user cancels
    const result = await next();

    if (result) {
      const [accountData, planData] = result;
      console.log("Onboarding complete:", { accountData, planData });
    } else {
      console.log("Onboarding cancelled by user");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto border rounded-lg shadow-sm">
      {!isActive ? (
        <button
          type="button"
          onClick={startOnboarding}
          className="w-full bg-blue-600 text-white py-2 rounded font-medium"
        >
          Start Onboarding Wizard
        </button>
      ) : (
        <div>
          <div className="text-xs uppercase text-gray-400 font-semibold mb-2">
            Step {currentStepIndex + 1} of {wizardSteps.length}
          </div>
          {renderCurrentStep()}
        </div>
      )}
    </div>
  );
};
```

---

### Key Architectural Behaviors

- **Promise-Driven Workflow:** Callers can `await next()` directly in event handlers or parent hooks; all sequential step transitions happen synchronously without manual boolean state tracking in the parent.
- **Deterministic Output Array:** The fulfilled array indices match the `steps` array index order (i.e. `result[0]` contains the data returned from Step 0, `result[1]` from Step 1, etc.).
- **Preemption & Abort Handling:** Calling `cancel()` or re-triggering `next()` while an existing wizard is running safely resolves the pending promise with `null` and frees memory references.

Show me how to update useStepFlow to support navigating back to previous steps while preserving earlier inputs.

To support back-navigation while preserving earlier inputs, `useStepFlow` needs to:

1. **Persist step history in state or ref:** Store collected answers indexed by step number (`dataByStep[stepIndex]`), so previously submitted values persist when the user returns.
2. **Inject `onBack`, `canGoBack`, and `savedData`:** Pass navigation controls and previously submitted step data directly into each active step component.
3. **Expose `previousStep()` from the hook:** Allow the parent or step component to step back without aborting the flow or losing progress.

---

### 1. Updated `useStepFlow.tsx`

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';

export interface StepFlowStepProps<TStepData = unknown> {
  stepIndex: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canGoBack: boolean;
  /** Previously saved data for this specific step (if revisited) */
  savedData?: TStepData;
  onNext: (stepData?: TStepData) => void;
  onBack: () => void;
  onCancel: () => void;
}

export interface UseStepFlowReturn<TStepData> {
  /** Starts from step 0. Resolves with collected step data, or null on cancel. */
  next: () => Promise<Array<TStepData | undefined> | null>;
  /** Aborts, resets the index, resolves next() with null. */
  cancel: () => void;
  /** Navigates back one step, preserving recorded data. */
  previousStep: () => void;
  /** Records data and advances to the next step. */
  completeStep: (stepData?: TStepData) => void;
  /** Renders the active step component. */
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  /** Zero-based index of the visible step. */
  currentStepIndex: number;
  /** True between next() and finish/cancel. */
  isActive: boolean;
  /** All data recorded so far across steps. */
  collectedData: Array<TStepData | undefined>;
}

export function useStepFlow<TStepData = unknown>(
  steps: Array<ComponentType<StepFlowStepProps<TStepData>>>
): UseStepFlowReturn<TStepData> {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [collectedData, setCollectedData] = useState<Array<TStepData | undefined>>([]);

  const dataMapRef = useRef<Array<TStepData | undefined>>([]);
  const resolverRef = useRef<((value: Array<TStepData | undefined> | null) => void) | null>(null);

  const cancel = useCallback(() => {
    if (!isActive && !resolverRef.current) return;

    setIsActive(false);
    setCurrentStepIndex(0);
    dataMapRef.current = [];
    setCollectedData([]);

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [isActive]);

  const previousStep = useCallback(() => {
    if (!isActive || currentStepIndex === 0) return;
    setCurrentStepIndex((prev) => prev - 1);
  }, [isActive, currentStepIndex]);

  const completeStep = useCallback(
    (stepData?: TStepData) => {
      if (!resolverRef.current) return;

      // Update data at current step index without dropping forward steps if revisited
      dataMapRef.current[currentStepIndex] = stepData;
      setCollectedData([...dataMapRef.current]);

      const nextIndex = currentStepIndex + 1;

      // If finished the final step
      if (nextIndex >= steps.length) {
        setIsActive(false);
        const finalResults = [...dataMapRef.current];
        dataMapRef.current = [];
        setCollectedData([]);

        if (resolverRef.current) {
          resolverRef.current(finalResults);
          resolverRef.current = null;
        }
        return;
      }

      setCurrentStepIndex(nextIndex);
    },
    [currentStepIndex, steps.length]
  );

  const next = useCallback((): Promise<Array<TStepData | undefined> | null> => {
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    dataMapRef.current = [];
    setCollectedData([]);
    setCurrentStepIndex(0);
    setIsActive(true);

    return new Promise<Array<TStepData | undefined> | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || steps.length === 0) return null;

      const StepComponent = steps[currentStepIndex];
      if (!StepComponent) return null;

      const isFirstStep = currentStepIndex === 0;
      const isLastStep = currentStepIndex === steps.length - 1;
      const savedData = dataMapRef.current[currentStepIndex];

      return (
        <StepComponent
          stepIndex={currentStepIndex}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canGoBack={!isFirstStep}
          savedData={savedData}
          onNext={completeStep}
          onBack={previousStep}
          onCancel={cancel}
          {...extraProps}
        />
      );
    },
    [isActive, steps, currentStepIndex, completeStep, previousStep, cancel]
  );

  return {
    next,
    cancel,
    previousStep,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    isActive,
    collectedData,
  };
}

```

---

### 2. Example Step Components Using `savedData` and `onBack`

When stepping back, the step component reads `savedData` as its initial state:

```js
import React, { useState } from 'react';
import { StepFlowStepProps } from './useStepFlow';

interface AccountData {
  name: string;
  email: string;
}

export const StepOne = ({
  onNext,
  onCancel,
  savedData,
}: StepFlowStepProps<AccountData>) => {
  // Pre-fill with previously entered values if user stepped back from Step 2
  const [name, setName] = useState(savedData?.name ?? '');
  const [email, setEmail] = useState(savedData?.email ?? '');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Step 1: Account Information</h3>
      <div>
        <label className="block text-sm text-gray-600">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded p-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-sm text-gray-600">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded p-2 text-sm"
        />
      </div>

      <div className="flex justify-between pt-2">
        <button type="button" onClick={onCancel} className="text-sm text-gray-500">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onNext({ name, email })}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium"
        >
          Next
        </button>
      </div>
    </div>
  );
};

interface PlanData {
  tier: string;
}

export const StepTwo = ({
  onNext,
  onBack,
  canGoBack,
  isLastStep,
  savedData,
}: StepFlowStepProps<PlanData>) => {
  const [tier, setTier] = useState(savedData?.tier ?? 'pro');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Step 2: Subscription Plan</h3>
      <select
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        className="w-full border rounded p-2 text-sm"
      >
        <option value="basic">Basic ($10/mo)</option>
        <option value="pro">Pro ($25/mo)</option>
        <option value="enterprise">Enterprise ($99/mo)</option>
      </select>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          className="border border-gray-300 px-4 py-2 rounded text-sm hover:bg-gray-50"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => onNext({ tier })}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium"
        >
          {isLastStep ? 'Complete Setup' : 'Next'}
        </button>
      </div>
    </div>
  );
};

```

---

### 3. Parent Wizard Component

```js
import React from "react";
import { useStepFlow } from "./useStepFlow";
import { StepOne, StepTwo } from "./WizardSteps";

const wizardSteps = [StepOne, StepTwo];

export const OnboardingWizard = () => {
  const { next, renderCurrentStep, currentStepIndex, isActive } =
    useStepFlow(wizardSteps);

  const handleStart = async () => {
    const results = await next();
    if (results) {
      const [accountInfo, planInfo] = results;
      console.log("Wizard finalized:", { accountInfo, planInfo });
    } else {
      console.log("Wizard was cancelled");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-xl shadow-sm bg-white">
      {!isActive ? (
        <button
          type="button"
          onClick={handleStart}
          className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold"
        >
          Begin Onboarding
        </button>
      ) : (
        <div>
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <span className="text-xs uppercase tracking-wide font-medium text-gray-500">
              Step {currentStepIndex + 1} of {wizardSteps.length}
            </span>
            <div className="flex gap-1.5">
              {wizardSteps.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 w-6 rounded-full transition-colors ${
                    i <= currentStepIndex ? "bg-indigo-600" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {renderCurrentStep()}
        </div>
      )}
    </div>
  );
};
```

How can I update useStepFlow with a goToStep(index) method to allow clicking directly on step headers or breadcrumbs?

To allow jumping directly to arbitrary steps via breadcrumbs or header tabs, the hook needs to:

1. **Expose `goToStep(index: number)`:** Verify target bounds ($0 \le \text{targetIndex} < \text{totalSteps}$) and prevent users from jumping ahead to future uncompleted steps (unless configured otherwise).
2. **Track visited/furthest steps:** Maintain a `maxStepReached` index so users can freely navigate between completed/visited steps without skipping prerequisites.
3. **Inject step status metadata:** Give the step header information on each step's status (`isCompleted`, `isCurrent`, `isClickable`).

---

### 1. Updated `useStepFlow.tsx`

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';

export interface StepFlowStepProps<TStepData = unknown> {
  stepIndex: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canGoBack: boolean;
  savedData?: TStepData;
  onNext: (stepData?: TStepData) => void;
  onBack: () => void;
  onCancel: () => void;
  goToStep: (index: number) => void;
}

export interface StepMeta {
  index: number;
  isCurrent: boolean;
  isCompleted: boolean;
  isClickable: boolean;
}

export interface UseStepFlowOptions {
  /** If true, allows jumping to any step regardless of whether preceding steps have completed. Defaults to false. */
  allowSkipAhead?: boolean;
}

export interface UseStepFlowReturn<TStepData> {
  /** Starts from step 0. Resolves with collected step data, or null on cancel. */
  next: () => Promise<Array<TStepData | undefined> | null>;
  /** Aborts, resets the index, resolves next() with null. */
  cancel: () => void;
  /** Navigates directly to a target step index. */
  goToStep: (targetIndex: number) => void;
  /** Navigates back one step. */
  previousStep: () => void;
  /** Records data and advances to the next step. */
  completeStep: (stepData?: TStepData) => void;
  /** Renders the active step component. */
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  /** Zero-based index of the visible step. */
  currentStepIndex: number;
  /** Highest step index the user has unlocked/visited. */
  maxStepReached: number;
  /** Metadata array for rendering breadcrumbs/steppers. */
  stepsMeta: StepMeta[];
  /** True between next() and finish/cancel. */
  isActive: boolean;
  /** All data recorded so far across steps. */
  collectedData: Array<TStepData | undefined>;
}

export function useStepFlow<TStepData = unknown>(
  steps: Array<ComponentType<StepFlowStepProps<TStepData>>>,
  options: UseStepFlowOptions = {}
): UseStepFlowReturn<TStepData> {
  const { allowSkipAhead = false } = options;

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [maxStepReached, setMaxStepReached] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [collectedData, setCollectedData] = useState<Array<TStepData | undefined>>([]);

  const dataMapRef = useRef<Array<TStepData | undefined>>([]);
  const resolverRef = useRef<((value: Array<TStepData | undefined> | null) => void) | null>(null);

  const cancel = useCallback(() => {
    if (!isActive && !resolverRef.current) return;

    setIsActive(false);
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    dataMapRef.current = [];
    setCollectedData([]);

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [isActive]);

  const goToStep = useCallback(
    (targetIndex: number) => {
      if (!isActive) return;
      if (targetIndex < 0 || targetIndex >= steps.length) return;

      // Restrict navigation to steps already unlocked unless allowSkipAhead is enabled
      if (!allowSkipAhead && targetIndex > maxStepReached) return;

      setCurrentStepIndex(targetIndex);
    },
    [isActive, steps.length, allowSkipAhead, maxStepReached]
  );

  const previousStep = useCallback(() => {
    if (!isActive || currentStepIndex === 0) return;
    setCurrentStepIndex((prev) => prev - 1);
  }, [isActive, currentStepIndex]);

  const completeStep = useCallback(
    (stepData?: TStepData) => {
      if (!resolverRef.current) return;

      dataMapRef.current[currentStepIndex] = stepData;
      setCollectedData([...dataMapRef.current]);

      const nextIndex = currentStepIndex + 1;

      // Flow complete
      if (nextIndex >= steps.length) {
        setIsActive(false);
        const finalResults = [...dataMapRef.current];
        dataMapRef.current = [];
        setCollectedData([]);
        setMaxStepReached(0);

        if (resolverRef.current) {
          resolverRef.current(finalResults);
          resolverRef.current = null;
        }
        return;
      }

      // Advance index and unlock next step in history
      setCurrentStepIndex(nextIndex);
      setMaxStepReached((prev) => Math.max(prev, nextIndex));
    },
    [currentStepIndex, steps.length]
  );

  const next = useCallback((): Promise<Array<TStepData | undefined> | null> => {
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    dataMapRef.current = [];
    setCollectedData([]);
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    setIsActive(true);

    return new Promise<Array<TStepData | undefined> | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || steps.length === 0) return null;

      const StepComponent = steps[currentStepIndex];
      if (!StepComponent) return null;

      const isFirstStep = currentStepIndex === 0;
      const isLastStep = currentStepIndex === steps.length - 1;
      const savedData = dataMapRef.current[currentStepIndex];

      return (
        <StepComponent
          stepIndex={currentStepIndex}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canGoBack={!isFirstStep}
          savedData={savedData}
          onNext={completeStep}
          onBack={previousStep}
          onCancel={cancel}
          goToStep={goToStep}
          {...extraProps}
        />
      );
    },
    [isActive, steps, currentStepIndex, completeStep, previousStep, cancel, goToStep]
  );

  // Derive step status array for easy breadcrumb rendering
  const stepsMeta: StepMeta[] = steps.map((_, index) => {
    const isCurrent = index === currentStepIndex;
    const isCompleted = index < maxStepReached || (Boolean(dataMapRef.current[index]) && !isCurrent);
    const isClickable = allowSkipAhead || index <= maxStepReached;

    return {
      index,
      isCurrent,
      isCompleted,
      isClickable,
    };
  });

  return {
    next,
    cancel,
    goToStep,
    previousStep,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    maxStepReached,
    stepsMeta,
    isActive,
    collectedData,
  };
}

```

---

### 2. Breadcrumb Navigation Component

Consume `stepsMeta` and `goToStep` to build clickable stepper navigation:

```js
import React from "react";
import { useStepFlow, StepMeta } from "./useStepFlow";
import { StepOne, StepTwo, StepThree } from "./MyWizardSteps";

const wizardSteps = [StepOne, StepTwo, StepThree];
const stepTitles = ["Personal Details", "Billing Plan", "Confirmation"];

export const InteractiveWizard = () => {
  const { next, goToStep, renderCurrentStep, stepsMeta, isActive } =
    useStepFlow(wizardSteps, { allowSkipAhead: false });

  const handleStart = async () => {
    const results = await next();
    if (results) {
      console.log("Wizard completed with answers:", results);
    }
  };

  if (!isActive) {
    return (
      <button
        type="button"
        onClick={handleStart}
        className="rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
      >
        Start Registration
      </button>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-xl border bg-white p-6 shadow-sm">
      {/* Clickable Stepper / Breadcrumbs */}
      <nav aria-label="Wizard Steps" className="mb-6">
        <ol className="flex items-center justify-between border-b pb-4">
          {stepsMeta.map((step) => {
            return (
              <li key={step.index} className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!step.isClickable}
                  onClick={() => goToStep(step.index)}
                  className={`flex items-center gap-2 text-sm font-medium transition ${
                    step.isCurrent
                      ? "text-indigo-600 font-bold"
                      : step.isClickable
                        ? "text-gray-700 hover:text-indigo-500 cursor-pointer"
                        : "text-gray-300 cursor-not-allowed"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                      step.isCurrent
                        ? "bg-indigo-600 text-white"
                        : step.isCompleted
                          ? "bg-emerald-500 text-white"
                          : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {step.isCompleted && !step.isCurrent ? "✓" : step.index + 1}
                  </span>
                  <span>{stepTitles[step.index]}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Render Current Active Step */}
      <div>{renderCurrentStep()}</div>
    </div>
  );
};
```

---

### Safeguards Built Into This Setup

- **Prerequisite Enforcement:** With `allowSkipAhead: false` (default), clicking step 3 while on step 1 is a no-op until step 1 and step 2 have actually called `completeStep()`.
- **State Preservation on Jump:** Stepping between step 0 and step 2 preserves inputs previously submitted in `collectedData` and passes them back through `savedData`.
- **Index Clamping:** Targets $< 0$ or $\ge \text{steps.length}$ are rejected immediately.

How can I adapt useStepFlow to support dynamic step lists where subsequent steps depend on earlier choices?

To support conditional branching where future steps depend dynamically on earlier choices, you can replace the static `steps` array with a **step generator function** or a **step resolution function**:

$$\text{resolveSteps}: (\text{collectedData: Record<string, any>}) \to \text{StepItem[]}$$

Key design considerations for dynamic branching:

1. **Dynamic Step Resolution:** As each step completes, re-evaluate the active branch to determine the total steps and the next component.
2. **Keyed Step Data:** Instead of indexing by array position (which shifts when branches add or remove steps), key answers by a unique `stepId` (e.g., `{ accountType: 'business', taxInfo: { ... } }`).
3. **Branch Invalidation / Pruning:** If a user navigates back to Step 1 and changes "Individual" to "Business", any downstream data collected on the previously active branch (like "Personal SSN") should be pruned so stale data doesn't persist into the final payload.

---

### 1. Implementation: Dynamic `useStepFlow.tsx`

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';

export interface StepFlowStepProps<TData = any, TAllData = Record<string, any>> {
  stepId: string;
  stepIndex: number;
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canGoBack: boolean;
  /** Previously recorded data for this specific step */
  savedData?: TData;
  /** All data recorded so far across previous steps */
  allData: TAllData;
  onNext: (stepData?: TData) => void;
  onBack: () => void;
  onCancel: () => void;
  goToStep: (index: number) => void;
}

export interface StepDefinition<TData = any> {
  id: string;
  title?: string;
  component: ComponentType<StepFlowStepProps<TData>>;
}

export interface StepMeta {
  id: string;
  index: number;
  title: string;
  isCurrent: boolean;
  isCompleted: boolean;
  isClickable: boolean;
}

export interface UseDynamicStepFlowOptions {
  allowSkipAhead?: boolean;
}

export interface UseDynamicStepFlowReturn<TCollected = Record<string, any>> {
  next: () => Promise<TCollected | null>;
  cancel: () => void;
  goToStep: (targetIndex: number) => void;
  previousStep: () => void;
  completeStep: (stepData?: any) => void;
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  currentStepIndex: number;
  activeSteps: StepDefinition[];
  stepsMeta: StepMeta[];
  isActive: boolean;
  collectedData: TCollected;
}

export function useDynamicStepFlow<TCollected extends Record<string, any> = Record<string, any>>(
  getSteps: (currentData: Partial<TCollected>) => StepDefinition[],
  options: UseDynamicStepFlowOptions = {}
): UseDynamicStepFlowReturn<TCollected> {
  const { allowSkipAhead = false } = options;

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [maxStepReached, setMaxStepReached] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [dataStore, setDataStore] = useState<Partial<TCollected>>({});

  const dataRef = useRef<Partial<TCollected>>({});
  const resolverRef = useRef<((value: TCollected | null) => void) | null>(null);

  // Compute active steps based on current data
  const activeSteps = getSteps(dataStore);

  const cancel = useCallback(() => {
    if (!isActive && !resolverRef.current) return;

    setIsActive(false);
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    dataRef.current = {};
    setDataStore({});

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [isActive]);

  const goToStep = useCallback(
    (targetIndex: number) => {
      if (!isActive) return;
      if (targetIndex < 0 || targetIndex >= activeSteps.length) return;
      if (!allowSkipAhead && targetIndex > maxStepReached) return;

      setCurrentStepIndex(targetIndex);
    },
    [isActive, activeSteps.length, allowSkipAhead, maxStepReached]
  );

  const previousStep = useCallback(() => {
    if (!isActive || currentStepIndex === 0) return;
    setCurrentStepIndex((prev) => prev - 1);
  }, [isActive, currentStepIndex]);

  const completeStep = useCallback(
    (stepData?: any) => {
      if (!resolverRef.current) return;

      const currentStepDef = activeSteps[currentStepIndex];
      if (!currentStepDef) return;

      // 1. Update data for current step
      const updatedData = {
        ...dataRef.current,
        [currentStepDef.id]: stepData,
      } as Partial<TCollected>;

      // 2. Re-evaluate active branch with updated data
      const nextSteps = getSteps(updatedData);

      // 3. Prune obsolete downstream keys if a branch changed
      const validStepIds = new Set(nextSteps.map((s) => s.id));
      const prunedData: Partial<TCollected> = {};
      for (const [k, v] of Object.entries(updatedData)) {
        if (validStepIds.has(k)) {
          (prunedData as any)[k] = v;
        }
      }

      dataRef.current = prunedData;
      setDataStore(prunedData);

      const nextIndex = currentStepIndex + 1;

      // 4. Check if we've reached the end of the dynamically resolved flow
      if (nextIndex >= nextSteps.length) {
        setIsActive(false);
        const finalResults = { ...prunedData } as TCollected;
        dataRef.current = {};
        setDataStore({});
        setMaxStepReached(0);

        if (resolverRef.current) {
          resolverRef.current(finalResults);
          resolverRef.current = null;
        }
        return;
      }

      setCurrentStepIndex(nextIndex);
      setMaxStepReached((prev) => Math.max(prev, nextIndex));
    },
    [activeSteps, currentStepIndex, getSteps]
  );

  const next = useCallback((): Promise<TCollected | null> => {
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    dataRef.current = {};
    setDataStore({});
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    setIsActive(true);

    return new Promise<TCollected | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || activeSteps.length === 0) return null;

      const stepDef = activeSteps[currentStepIndex];
      if (!stepDef) return null;

      const StepComponent = stepDef.component;
      const isFirstStep = currentStepIndex === 0;
      const isLastStep = currentStepIndex === activeSteps.length - 1;
      const savedData = dataStore[stepDef.id as keyof TCollected];

      return (
        <StepComponent
          key={stepDef.id}
          stepId={stepDef.id}
          stepIndex={currentStepIndex}
          totalSteps={activeSteps.length}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canGoBack={!isFirstStep}
          savedData={savedData}
          allData={dataStore}
          onNext={completeStep}
          onBack={previousStep}
          onCancel={cancel}
          goToStep={goToStep}
          {...extraProps}
        />
      );
    },
    [isActive, activeSteps, currentStepIndex, dataStore, completeStep, previousStep, cancel, goToStep]
  );

  const stepsMeta: StepMeta[] = activeSteps.map((step, index) => {
    const isCurrent = index === currentStepIndex;
    const isCompleted = index < maxStepReached || (Boolean(dataStore[step.id as keyof TCollected]) && !isCurrent);
    const isClickable = allowSkipAhead || index <= maxStepReached;

    return {
      id: step.id,
      index,
      title: step.title || `Step ${index + 1}`,
      isCurrent,
      isCompleted,
      isClickable,
    };
  });

  return {
    next,
    cancel,
    goToStep,
    previousStep,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    activeSteps,
    stepsMeta,
    isActive,
    collectedData: dataStore as TCollected,
  };
}

```

---

### 2. Example: Dynamic Account Setup Wizard

In this example, choosing `"business"` dynamically injects **Company Details** and **Tax ID** steps, whereas choosing `"individual"` routes straight to **Personal Details**.

```js
import React, { useState } from 'react';
import { useDynamicStepFlow, StepFlowStepProps, StepDefinition } from './useStepFlow';

// Types for wizard outputs
interface OnboardingFormState {
  accountType: { type: 'individual' | 'business' };
  personalDetails?: { fullName: string };
  businessDetails?: { companyName: string; employeeCount: number };
  taxInfo?: { vatNumber: string };
  summary?: { confirmed: boolean };
}

// Step 1: Branching Trigger
const StepAccountType = ({ onNext, savedData }: StepFlowStepProps<{ type: 'individual' | 'business' }>) => {
  const [type, setType] = useState<'individual' | 'business'>(savedData?.type ?? 'individual');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Select Account Type</h3>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 border p-3 rounded cursor-pointer">
          <input
            type="radio"
            name="accountType"
            checked={type === 'individual'}
            onChange={() => setType('individual')}
          />
          Individual
        </label>
        <label className="flex items-center gap-2 border p-3 rounded cursor-pointer">
          <input
            type="radio"
            name="accountType"
            checked={type === 'business'}
            onChange={() => setType('business')}
          />
          Business / Corporate
        </label>
      </div>
      <button
        type="button"
        onClick={() => onNext({ type })}
        className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium"
      >
        Continue
      </button>
    </div>
  );
};

// Step: Business Details (Only shown if Business)
const StepBusinessDetails = ({ onNext, onBack, savedData }: StepFlowStepProps<{ companyName: string; employeeCount: number }>) => {
  const [companyName, setCompanyName] = useState(savedData?.companyName ?? '');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Company Details</h3>
      <input
        type="text"
        placeholder="Company Name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
        className="w-full border p-2 rounded text-sm"
      />
      <div className="flex justify-between">
        <button type="button" onClick={onBack} className="border px-4 py-2 rounded text-sm">
          Back
        </button>
        <button
          type="button"
          onClick={() => onNext({ companyName, employeeCount: 10 })}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

// Step: Personal Details (Only shown if Individual)
const StepPersonalDetails = ({ onNext, onBack, savedData }: StepFlowStepProps<{ fullName: string }>) => {
  const [fullName, setFullName] = useState(savedData?.fullName ?? '');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Personal Profile</h3>
      <input
        type="text"
        placeholder="Your Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        className="w-full border p-2 rounded text-sm"
      />
      <div className="flex justify-between">
        <button type="button" onClick={onBack} className="border px-4 py-2 rounded text-sm">
          Back
        </button>
        <button
          type="button"
          onClick={() => onNext({ fullName })}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

// Final Step: Common Summary
const StepSummary = ({ onNext, onBack, allData }: StepFlowStepProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Review & Submit</h3>
      <pre className="bg-gray-50 p-3 rounded text-xs">
        {JSON.stringify(allData, null, 2)}
      </pre>
      <div className="flex justify-between">
        <button type="button" onClick={onBack} className="border px-4 py-2 rounded text-sm">
          Back
        </button>
        <button
          type="button"
          onClick={() => onNext({ confirmed: true })}
          className="bg-emerald-600 text-white px-4 py-2 rounded text-sm font-medium"
        >
          Complete Registration
        </button>
      </div>
    </div>
  );
};

```

---

### 3. Orchestration & Dynamic Resolution Function

Define the branch resolution rule in `getSteps`:

```js
export const RegistrationWizard = () => {
  const { next, renderCurrentStep, stepsMeta, isActive, currentStepIndex } =
    useDynamicStepFlow<OnboardingFormState>((data) => {
      // Base step: always present
      const list: StepDefinition[] = [
        { id: 'accountType', title: 'Account Type', component: StepAccountType },
      ];

      // Dynamic conditional steps
      if (data.accountType?.type === 'business') {
        list.push({
          id: 'businessDetails',
          title: 'Company Info',
          component: StepBusinessDetails,
        });
      } else if (data.accountType?.type === 'individual') {
        list.push({
          id: 'personalDetails',
          title: 'Personal Info',
          component: StepPersonalDetails,
        });
      }

      // Final step: always present
      list.push({ id: 'summary', title: 'Review', component: StepSummary });

      return list;
    });

  const handleStart = async () => {
    const result = await next();
    if (result) {
      console.log('Final clean payload ready for API submission:', result);
    }
  };

  if (!isActive) {
    return (
      <button
        type="button"
        onClick={handleStart}
        className="rounded bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-700"
      >
        Start Dynamic Setup
      </button>
    );
  }

  return (
    <div className="max-w-xl mx-auto border rounded-xl p-6 bg-white shadow-sm">
      {/* Stepper automatically expands / contracts based on the active branch */}
      <div className="flex justify-between border-b pb-3 mb-6">
        {stepsMeta.map((s) => (
          <div
            key={s.id}
            className={`text-sm ${
              s.isCurrent
                ? 'text-indigo-600 font-bold'
                : s.isCompleted
                ? 'text-emerald-600'
                : 'text-gray-400'
            }`}
          >
            {s.title}
          </div>
        ))}
      </div>

      <div>{renderCurrentStep()}</div>
    </div>
  );
};

```

---

### Why Key-Based Branching Prevents Common Bugs

- **No Obsolete Form Data in API Payloads:** If a user selects "Business", fills in company info, hits "Back", and switches to "Individual", the internal pruning logic automatically drops `businessDetails` so you never send ghost properties to your backend.
- **Auto-Adjusting Steppers:** `stepsMeta` reflects the active branch length, so if "Individual" has 3 steps and "Business" has 4 steps, the UI breadcrumb count and progress indicators recalculate immediately upon branch selection.
- **Key-Stabilized Mounting:** `<StepComponent key="{stepDef.id}"/>` forces React to cleanly unmount and remount when branch types flip, avoiding DOM or uncontrolled input state bleed-through.

How can I update useDynamicStepFlow to persist partial progress in sessionStorage or URL search params so browser refreshes don't lose data?

To support persistence across page refreshes, update `useDynamicStepFlow` to accept a storage strategy (`'sessionStorage'`, `'localStorage'`, or `'url'`).

Key edge cases to account for:

1. **SSR and Initial Mount Rehydration:** Read from storage on initial state initialization so there is no layout flash or state reset.
2. **Branch Invalidation / Pruning:** When updating storage, obsolete downstream keys from pruned branches must also be purged from storage.
3. **URL Param Size Limits & State Shape:** When using `'url'`, serialize wizard state into a compressed or Base64-encoded search parameter (e.g. `?flow=...`), or use discrete keys.
4. **Teardown / Cleanup:** When `completeStep` finishes the final step or `cancel()` is triggered, wipe the storage entry so subsequent visits start clean.

---

### 1. Storage Helpers (`storageAdapter.ts`)

```ts
export type StorageType = "sessionStorage" | "localStorage" | "url";

export interface PersistedFlowState<T> {
  currentStepIndex: number;
  maxStepReached: number;
  isActive: boolean;
  data: Partial<T>;
}

export function loadFlowState<T>(
  storageKey: string,
  storageType: StorageType,
): PersistedFlowState<T> | null {
  if (typeof window === "undefined") return null;

  try {
    if (storageType === "url") {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get(storageKey);
      if (!raw) return null;
      return JSON.parse(decodeURIComponent(atob(raw)));
    }

    const storage =
      storageType === "localStorage"
        ? window.localStorage
        : window.sessionStorage;
    const raw = storage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn(
      `[useDynamicStepFlow] Failed to load state from ${storageType}:`,
      err,
    );
    return null;
  }
}

export function saveFlowState<T>(
  storageKey: string,
  storageType: StorageType,
  state: PersistedFlowState<T>,
): void {
  if (typeof window === "undefined") return;

  try {
    if (storageType === "url") {
      const url = new URL(window.location.href);
      const encoded = btoa(encodeURIComponent(JSON.stringify(state)));
      url.searchParams.set(storageKey, encoded);
      window.history.replaceState(null, "", url.toString());
      return;
    }

    const storage =
      storageType === "localStorage"
        ? window.localStorage
        : window.sessionStorage;
    storage.setItem(storageKey, JSON.stringify(state));
  } catch (err) {
    console.warn(
      `[useDynamicStepFlow] Failed to save state to ${storageType}:`,
      err,
    );
  }
}

export function clearFlowState(
  storageKey: string,
  storageType: StorageType,
): void {
  if (typeof window === "undefined") return;

  try {
    if (storageType === "url") {
      const url = new URL(window.location.href);
      url.searchParams.delete(storageKey);
      window.history.replaceState(null, "", url.toString());
      return;
    }

    const storage =
      storageType === "localStorage"
        ? window.localStorage
        : window.sessionStorage;
    storage.removeItem(storageKey);
  } catch (err) {
    console.warn(
      `[useDynamicStepFlow] Failed to clear state from ${storageType}:`,
      err,
    );
  }
}
```

---

### 2. Updated `useDynamicStepFlow.tsx`

```js
import React, { useState, useRef, useCallback, useEffect, ReactNode, ComponentType } from 'react';
import {
  StorageType,
  PersistedFlowState,
  loadFlowState,
  saveFlowState,
  clearFlowState,
} from './storageAdapter';

export interface StepFlowStepProps<TData = any, TAllData = Record<string, any>> {
  stepId: string;
  stepIndex: number;
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canGoBack: boolean;
  savedData?: TData;
  allData: TAllData;
  onNext: (stepData?: TData) => void;
  onBack: () => void;
  onCancel: () => void;
  goToStep: (index: number) => void;
}

export interface StepDefinition<TData = any> {
  id: string;
  title?: string;
  component: ComponentType<StepFlowStepProps<TData>>;
}

export interface StepMeta {
  id: string;
  index: number;
  title: string;
  isCurrent: boolean;
  isCompleted: boolean;
  isClickable: boolean;
}

export interface UseDynamicStepFlowOptions {
  allowSkipAhead?: boolean;
  /** Enables persistent storage across reloads. Defaults to undefined (in-memory only). */
  persistKey?: string;
  /** Storage driver: 'sessionStorage' | 'localStorage' | 'url'. Defaults to 'sessionStorage'. */
  persistType?: StorageType;
}

export interface UseDynamicStepFlowReturn<TCollected = Record<string, any>> {
  next: () => Promise<TCollected | null>;
  cancel: () => void;
  goToStep: (targetIndex: number) => void;
  previousStep: () => void;
  completeStep: (stepData?: any) => void;
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  currentStepIndex: number;
  activeSteps: StepDefinition[];
  stepsMeta: StepMeta[];
  isActive: boolean;
  collectedData: TCollected;
  /** Manually wipe persisted data from storage without canceling active promise */
  clearPersistedState: () => void;
}

export function useDynamicStepFlow<TCollected extends Record<string, any> = Record<string, any>>(
  getSteps: (currentData: Partial<TCollected>) => StepDefinition[],
  options: UseDynamicStepFlowOptions = {}
): UseDynamicStepFlowReturn<TCollected> {
  const { allowSkipAhead = false, persistKey, persistType = 'sessionStorage' } = options;

  // Lazy initializer reads persisted data synchronously before first render
  const [persistedSnapshot] = useState<PersistedFlowState<TCollected> | null>(() => {
    if (!persistKey) return null;
    return loadFlowState<TCollected>(persistKey, persistType);
  });

  const [currentStepIndex, setCurrentStepIndex] = useState(
    persistedSnapshot?.currentStepIndex ?? 0
  );
  const [maxStepReached, setMaxStepReached] = useState(
    persistedSnapshot?.maxStepReached ?? 0
  );
  const [isActive, setIsActive] = useState(persistedSnapshot?.isActive ?? false);
  const [dataStore, setDataStore] = useState<Partial<TCollected>>(
    persistedSnapshot?.data ?? {}
  );

  const dataRef = useRef<Partial<TCollected>>(persistedSnapshot?.data ?? {});
  const resolverRef = useRef<((value: TCollected | null) => void) | null>(null);

  // Sync state changes to storage whenever persistence is configured
  const syncToStorage = useCallback(
    (stepIdx: number, maxIdx: number, active: boolean, data: Partial<TCollected>) => {
      if (!persistKey) return;
      saveFlowState<TCollected>(persistKey, persistType, {
        currentStepIndex: stepIdx,
        maxStepReached: maxIdx,
        isActive: active,
        data,
      });
    },
    [persistKey, persistType]
  );

  const clearPersistedState = useCallback(() => {
    if (!persistKey) return;
    clearFlowState(persistKey, persistType);
  }, [persistKey, persistType]);

  const activeSteps = getSteps(dataStore);

  const cancel = useCallback(() => {
    setIsActive(false);
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    dataRef.current = {};
    setDataStore({});
    clearPersistedState();

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [clearPersistedState]);

  const goToStep = useCallback(
    (targetIndex: number) => {
      if (!isActive) return;
      if (targetIndex < 0 || targetIndex >= activeSteps.length) return;
      if (!allowSkipAhead && targetIndex > maxStepReached) return;

      setCurrentStepIndex(targetIndex);
      syncToStorage(targetIndex, maxStepReached, isActive, dataRef.current);
    },
    [isActive, activeSteps.length, allowSkipAhead, maxStepReached, syncToStorage]
  );

  const previousStep = useCallback(() => {
    if (!isActive || currentStepIndex === 0) return;
    const prevIndex = currentStepIndex - 1;
    setCurrentStepIndex(prevIndex);
    syncToStorage(prevIndex, maxStepReached, isActive, dataRef.current);
  }, [isActive, currentStepIndex, maxStepReached, syncToStorage]);

  const completeStep = useCallback(
    (stepData?: any) => {
      const currentStepDef = activeSteps[currentStepIndex];
      if (!currentStepDef) return;

      // 1. Update data for current step
      const updatedData = {
        ...dataRef.current,
        [currentStepDef.id]: stepData,
      } as Partial<TCollected>;

      // 2. Re-resolve dynamic steps with updated data
      const nextSteps = getSteps(updatedData);

      // 3. Prune keys from branches no longer active
      const validStepIds = new Set(nextSteps.map((s) => s.id));
      const prunedData: Partial<TCollected> = {};
      for (const [k, v] of Object.entries(updatedData)) {
        if (validStepIds.has(k)) {
          (prunedData as any)[k] = v;
        }
      }

      dataRef.current = prunedData;
      setDataStore(prunedData);

      const nextIndex = currentStepIndex + 1;

      // 4. Wizard Completed
      if (nextIndex >= nextSteps.length) {
        setIsActive(false);
        const finalResults = { ...prunedData } as TCollected;
        dataRef.current = {};
        setDataStore({});
        setMaxStepReached(0);
        clearPersistedState();

        if (resolverRef.current) {
          resolverRef.current(finalResults);
          resolverRef.current = null;
        }
        return;
      }

      // 5. Advance to next step and persist
      const newMax = Math.max(maxStepReached, nextIndex);
      setCurrentStepIndex(nextIndex);
      setMaxStepReached(newMax);
      syncToStorage(nextIndex, newMax, true, prunedData);
    },
    [activeSteps, currentStepIndex, maxStepReached, getSteps, clearPersistedState, syncToStorage]
  );

  const next = useCallback((): Promise<TCollected | null> => {
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    // If reloading an already active flow, resume from persisted index instead of resetting to 0
    if (!isActive) {
      dataRef.current = {};
      setDataStore({});
      setCurrentStepIndex(0);
      setMaxStepReached(0);
      setIsActive(true);
      syncToStorage(0, 0, true, {});
    }

    return new Promise<TCollected | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, [isActive, syncToStorage]);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || activeSteps.length === 0) return null;

      const stepDef = activeSteps[currentStepIndex];
      if (!stepDef) return null;

      const StepComponent = stepDef.component;
      const isFirstStep = currentStepIndex === 0;
      const isLastStep = currentStepIndex === activeSteps.length - 1;
      const savedData = dataStore[stepDef.id as keyof TCollected];

      return (
        <StepComponent
          key={stepDef.id}
          stepId={stepDef.id}
          stepIndex={currentStepIndex}
          totalSteps={activeSteps.length}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canGoBack={!isFirstStep}
          savedData={savedData}
          allData={dataStore}
          onNext={completeStep}
          onBack={previousStep}
          onCancel={cancel}
          goToStep={goToStep}
          {...extraProps}
        />
      );
    },
    [isActive, activeSteps, currentStepIndex, dataStore, completeStep, previousStep, cancel, goToStep]
  );

  const stepsMeta: StepMeta[] = activeSteps.map((step, index) => {
    const isCurrent = index === currentStepIndex;
    const isCompleted = index < maxStepReached || (Boolean(dataStore[step.id as keyof TCollected]) && !isCurrent);
    const isClickable = allowSkipAhead || index <= maxStepReached;

    return {
      id: step.id,
      index,
      title: step.title || `Step ${index + 1}`,
      isCurrent,
      isCompleted,
      isClickable,
    };
  });

  return {
    next,
    cancel,
    goToStep,
    previousStep,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    activeSteps,
    stepsMeta,
    isActive,
    collectedData: dataStore as TCollected,
    clearPersistedState,
  };
}

```

---

### 3. Usage Example

#### Option A: `sessionStorage` (Standard Multi-Page/Tab Workflows)

Persists across page refreshes, but resets when the user closes the browser tab:

```js
const wizard = useDynamicStepFlow(getSteps, {
  persistKey: "checkout_wizard_state",
  persistType: "sessionStorage",
});
```

#### Option B: URL Search Params (Shareable or Deep-Linkable Flows)

Enables users to copy/paste the URL or bookmark mid-step, keeping the exact step and inputs intact:

```js
const wizard = useDynamicStepFlow(getSteps, {
  persistKey: "wizard",
  persistType: "url", // Writes ?wizard=eyJjdXJyZW50U3RlcEluZGV4Ijox...
});
```

#### Automatic Resume on Mount

If a user refreshes the browser mid-flow, `isActive` automatically initializes to `true`. You can wire a simple mount hook to re-attach the promise or render the active view directly:

```js
export const CheckoutPage = () => {
  const {
    next,
    renderCurrentStep,
    stepsMeta,
    isActive,
    currentStepIndex,
    cancel,
  } = useDynamicStepFlow(getCheckoutSteps, {
    persistKey: "checkout_flow",
    persistType: "sessionStorage",
  });

  // Re-arm promise if the page was refreshed while flow was active
  useEffect(() => {
    if (isActive) {
      next().then((results) => {
        if (results) console.log("Completed restored wizard:", results);
      });
    }
  }, [isActive, next]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white border rounded-xl">
      {isActive ? (
        <div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs text-gray-500 font-mono">
              Step {currentStepIndex + 1} of {stepsMeta.length} (Restored from
              session)
            </span>
            <button onClick={cancel} className="text-xs text-red-500 underline">
              Reset & Start Over
            </button>
          </div>
          {renderCurrentStep()}
        </div>
      ) : (
        <button
          onClick={() => next()}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Begin Checkout
        </button>
      )}
    </div>
  );
};
```

---

### Behavior Matrix

| Driver             | Scope         | Refresh Behavior                       | Tab Close Behavior                        |
| ------------------ | ------------- | -------------------------------------- | ----------------------------------------- |
| `'sessionStorage'` | Active Tab    | Restores step index & input data       | Cleared automatically                     |
| `'localStorage'`   | Entire Origin | Restores across refreshes & tabs       | Retained indefinitely until finish/cancel |
| `'url'`            | Current URL   | Restores across refresh & link sharing | Preserved in browser history              |

Show me how to support async validation (e.g. server-side email verification) in completeStep before useDynamicStepFlow allows advancing.

To support async validation (like checking email availability, verifying credit card details, or authenticating tokens) before advancing:

1. **Step-Level Async Validator:** Allow step definitions to declare an optional `validate?: (data: TData, allData: TAllData) => Promise<string | null | undefined> | string | null | undefined`.
2. **Pending & Error States:** Track `isValidating` (to show spinners, disable buttons, and prevent double-clicks) and `validationError` per active step.
3. **Execution Gate:** Inside `completeStep(stepData)`, run the validator before mutating step index, pruning, or storing data. If validation fails, halt execution and expose the error message to the active step.

---

### 1. Updated `useDynamicStepFlow.tsx`

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';
import {
  StorageType,
  PersistedFlowState,
  loadFlowState,
  saveFlowState,
  clearFlowState,
} from './storageAdapter';

export interface StepFlowStepProps<TData = any, TAllData = Record<string, any>> {
  stepId: string;
  stepIndex: number;
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canGoBack: boolean;
  savedData?: TData;
  allData: TAllData;
  /** True while the step's async validator is executing */
  isValidating: boolean;
  /** Error message returned by the validator if verification failed */
  validationError: string | null;
  /** Clears the current validation error message */
  clearValidationError: () => void;
  onNext: (stepData?: TData) => Promise<boolean>;
  onBack: () => void;
  onCancel: () => void;
  goToStep: (index: number) => void;
}

export interface StepDefinition<TData = any, TAllData = Record<string, any>> {
  id: string;
  title?: string;
  component: ComponentType<StepFlowStepProps<TData, TAllData>>;
  /**
   * Return a string message on failure, or null/undefined to pass.
   * Can be synchronous or return a Promise.
   */
  validate?: (data: TData, allData: TAllData) => Promise<string | null | undefined> | string | null | undefined;
}

export interface StepMeta {
  id: string;
  index: number;
  title: string;
  isCurrent: boolean;
  isCompleted: boolean;
  isClickable: boolean;
}

export interface UseDynamicStepFlowOptions {
  allowSkipAhead?: boolean;
  persistKey?: string;
  persistType?: StorageType;
}

export interface UseDynamicStepFlowReturn<TCollected = Record<string, any>> {
  next: () => Promise<TCollected | null>;
  cancel: () => void;
  goToStep: (targetIndex: number) => void;
  previousStep: () => void;
  /** Records data, runs validator, and advances if valid. Returns false if blocked. */
  completeStep: (stepData?: any) => Promise<boolean>;
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  currentStepIndex: number;
  activeSteps: StepDefinition[];
  stepsMeta: StepMeta[];
  isActive: boolean;
  isValidating: boolean;
  validationError: string | null;
  collectedData: TCollected;
  clearPersistedState: () => void;
}

export function useDynamicStepFlow<TCollected extends Record<string, any> = Record<string, any>>(
  getSteps: (currentData: Partial<TCollected>) => StepDefinition<any, Partial<TCollected>>[],
  options: UseDynamicStepFlowOptions = {}
): UseDynamicStepFlowReturn<TCollected> {
  const { allowSkipAhead = false, persistKey, persistType = 'sessionStorage' } = options;

  const [persistedSnapshot] = useState<PersistedFlowState<TCollected> | null>(() => {
    if (!persistKey) return null;
    return loadFlowState<TCollected>(persistKey, persistType);
  });

  const [currentStepIndex, setCurrentStepIndex] = useState(persistedSnapshot?.currentStepIndex ?? 0);
  const [maxStepReached, setMaxStepReached] = useState(persistedSnapshot?.maxStepReached ?? 0);
  const [isActive, setIsActive] = useState(persistedSnapshot?.isActive ?? false);
  const [dataStore, setDataStore] = useState<Partial<TCollected>>(persistedSnapshot?.data ?? {});

  // Async validation state
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const dataRef = useRef<Partial<TCollected>>(persistedSnapshot?.data ?? {});
  const resolverRef = useRef<((value: TCollected | null) => void) | null>(null);

  const syncToStorage = useCallback(
    (stepIdx: number, maxIdx: number, active: boolean, data: Partial<TCollected>) => {
      if (!persistKey) return;
      saveFlowState<TCollected>(persistKey, persistType, {
        currentStepIndex: stepIdx,
        maxStepReached: maxIdx,
        isActive: active,
        data,
      });
    },
    [persistKey, persistType]
  );

  const clearPersistedState = useCallback(() => {
    if (!persistKey) return;
    clearFlowState(persistKey, persistType);
  }, [persistKey, persistType]);

  const activeSteps = getSteps(dataStore);

  const clearValidationError = useCallback(() => {
    setValidationError(null);
  }, []);

  const cancel = useCallback(() => {
    setIsActive(false);
    setIsValidating(false);
    setValidationError(null);
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    dataRef.current = {};
    setDataStore({});
    clearPersistedState();

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [clearPersistedState]);

  const goToStep = useCallback(
    (targetIndex: number) => {
      if (!isActive || isValidating) return;
      if (targetIndex < 0 || targetIndex >= activeSteps.length) return;
      if (!allowSkipAhead && targetIndex > maxStepReached) return;

      setValidationError(null);
      setCurrentStepIndex(targetIndex);
      syncToStorage(targetIndex, maxStepReached, isActive, dataRef.current);
    },
    [isActive, isValidating, activeSteps.length, allowSkipAhead, maxStepReached, syncToStorage]
  );

  const previousStep = useCallback(() => {
    if (!isActive || isValidating || currentStepIndex === 0) return;
    const prevIndex = currentStepIndex - 1;
    setValidationError(null);
    setCurrentStepIndex(prevIndex);
    syncToStorage(prevIndex, maxStepReached, isActive, dataRef.current);
  }, [isActive, isValidating, currentStepIndex, maxStepReached, syncToStorage]);

  const completeStep = useCallback(
    async (stepData?: any): Promise<boolean> => {
      if (isValidating) return false;

      const currentStepDef = activeSteps[currentStepIndex];
      if (!currentStepDef) return false;

      // 1. Run validation if defined
      if (currentStepDef.validate) {
        setIsValidating(true);
        setValidationError(null);

        try {
          const error = await currentStepDef.validate(stepData, dataRef.current);
          if (error) {
            setValidationError(error);
            setIsValidating(false);
            return false; // Stop progression
          }
        } catch (err) {
          setValidationError(err instanceof Error ? err.message : 'Validation failed.');
          setIsValidating(false);
          return false;
        }

        setIsValidating(false);
      }

      // 2. Clear any previous error
      setValidationError(null);

      // 3. Save current step output
      const updatedData = {
        ...dataRef.current,
        [currentStepDef.id]: stepData,
      } as Partial<TCollected>;

      // 4. Re-evaluate dynamic steps & prune unmounted branches
      const nextSteps = getSteps(updatedData);
      const validStepIds = new Set(nextSteps.map((s) => s.id));
      const prunedData: Partial<TCollected> = {};
      for (const [k, v] of Object.entries(updatedData)) {
        if (validStepIds.has(k)) {
          (prunedData as any)[k] = v;
        }
      }

      dataRef.current = prunedData;
      setDataStore(prunedData);

      const nextIndex = currentStepIndex + 1;

      // 5. Final Step Completed
      if (nextIndex >= nextSteps.length) {
        setIsActive(false);
        const finalResults = { ...prunedData } as TCollected;
        dataRef.current = {};
        setDataStore({});
        setMaxStepReached(0);
        clearPersistedState();

        if (resolverRef.current) {
          resolverRef.current(finalResults);
          resolverRef.current = null;
        }
        return true;
      }

      // 6. Advance index
      const newMax = Math.max(maxStepReached, nextIndex);
      setCurrentStepIndex(nextIndex);
      setMaxStepReached(newMax);
      syncToStorage(nextIndex, newMax, true, prunedData);
      return true;
    },
    [isValidating, activeSteps, currentStepIndex, maxStepReached, getSteps, clearPersistedState, syncToStorage]
  );

  const next = useCallback((): Promise<TCollected | null> => {
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    if (!isActive) {
      dataRef.current = {};
      setDataStore({});
      setCurrentStepIndex(0);
      setMaxStepReached(0);
      setValidationError(null);
      setIsValidating(false);
      setIsActive(true);
      syncToStorage(0, 0, true, {});
    }

    return new Promise<TCollected | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, [isActive, syncToStorage]);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || activeSteps.length === 0) return null;

      const stepDef = activeSteps[currentStepIndex];
      if (!stepDef) return null;

      const StepComponent = stepDef.component;
      const isFirstStep = currentStepIndex === 0;
      const isLastStep = currentStepIndex === activeSteps.length - 1;
      const savedData = dataStore[stepDef.id as keyof TCollected];

      return (
        <StepComponent
          key={stepDef.id}
          stepId={stepDef.id}
          stepIndex={currentStepIndex}
          totalSteps={activeSteps.length}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canGoBack={!isFirstStep}
          savedData={savedData}
          allData={dataStore}
          isValidating={isValidating}
          validationError={validationError}
          clearValidationError={clearValidationError}
          onNext={completeStep}
          onBack={previousStep}
          onCancel={cancel}
          goToStep={goToStep}
          {...extraProps}
        />
      );
    },
    [
      isActive,
      activeSteps,
      currentStepIndex,
      dataStore,
      isValidating,
      validationError,
      clearValidationError,
      completeStep,
      previousStep,
      cancel,
      goToStep,
    ]
  );

  const stepsMeta: StepMeta[] = activeSteps.map((step, index) => {
    const isCurrent = index === currentStepIndex;
    const isCompleted = index < maxStepReached || (Boolean(dataStore[step.id as keyof TCollected]) && !isCurrent);
    const isClickable = !isValidating && (allowSkipAhead || index <= maxStepReached);

    return {
      id: step.id,
      index,
      title: step.title || `Step ${index + 1}`,
      isCurrent,
      isCompleted,
      isClickable,
    };
  });

  return {
    next,
    cancel,
    goToStep,
    previousStep,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    activeSteps,
    stepsMeta,
    isActive,
    isValidating,
    validationError,
    collectedData: dataStore as TCollected,
    clearPersistedState,
  };
}

```

---

### 2. Defining Async Validation on Step Definitions

Attach the asynchronous check directly to the step declaration:

```js
interface AccountStepData {
  email: string;
  username: string;
}

// Simulated backend API check
async function checkEmailAvailability(email: string): Promise<boolean> {
  const res = await fetch(`/api/users/check-email?email=${encodeURIComponent(email)}`);
  const data = await res.json();
  return data.available;
}

export const getRegistrationSteps = () => [
  {
    id: 'account',
    title: 'Account Credentials',
    component: StepAccount,
    validate: async (data: AccountStepData) => {
      if (!data?.email || !data.email.includes('@')) {
        return 'Please enter a valid email address.';
      }

      // Perform server-side unique check
      const isAvailable = await checkEmailAvailability(data.email);
      if (!isAvailable) {
        return 'This email is already associated with an existing account.';
      }

      return null; // Passes validation
    },
  },
  {
    id: 'preferences',
    title: 'Preferences',
    component: StepPreferences,
  },
];

```

---

### 3. Consuming `isValidating` & `validationError` inside Step Component

The component receives `isValidating` to disable buttons/show spinners and `validationError` to render error banners:

```js
import React, { useState } from 'react';
import { StepFlowStepProps } from './useDynamicStepFlow';

export const StepAccount = ({
  onNext,
  onCancel,
  savedData,
  isValidating,
  validationError,
  clearValidationError,
}: StepFlowStepProps<AccountStepData>) => {
  const [email, setEmail] = useState(savedData?.email ?? '');
  const [username, setUsername] = useState(savedData?.username ?? '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onNext({ email, username });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-bold">Create Account</h3>

      {/* Server/Async Error Callout */}
      {validationError && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-700 border border-red-200">
          {validationError}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700">Email Address</label>
        <input
          type="email"
          disabled={isValidating}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (validationError) clearValidationError();
          }}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm focus:ring-2 focus:ring-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Username</label>
        <input
          type="text"
          disabled={isValidating}
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (validationError) clearValidationError();
          }}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm focus:ring-2 focus:ring-indigo-500"
          required
        />
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          disabled={isValidating}
          onClick={onCancel}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isValidating}
          className="inline-flex items-center gap-2 rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60 cursor-pointer disabled:cursor-wait"
        >
          {isValidating && (
            <svg
              className="h-4 w-4 animate-spin text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          )}
          {isValidating ? 'Checking...' : 'Continue'}
        </button>
      </div>
    </form>
  );
};

```

---

### UX Safeguards

- **Double-Submission Prevention:** `completeStep` returns early if `isValidating` is already active, preventing rapid repeated clicks from launching duplicate network requests.
- **Breadcrumb Navigation Lockout:** `goToStep` and `previousStep` are blocked while `isValidating` is `true`, preventing race conditions while an async check is in flight.
- **Inline Error Clearing:** `clearValidationError` lets inputs discard stale error messages as soon as the user starts editing fields again.

How can I integrate Zod schema validation into useDynamicStepFlow to automatically parse and type-check each step?

Integrating Zod into `useDynamicStepFlow` provides two key advantages:

1. **Per-Field Error Maps:** Instead of a single error string, you get structured `{ [field: string]: string }` errors that map directly to input labels.
2. **Type Inference:** Step data shapes can be inferred directly from `z.infer<typeof schema>`, eliminating duplicated TypeScript interfaces.

---

### 1. Updated Hook with Zod Validation

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';
import { z, ZodType } from 'zod';
import {
  StorageType,
  PersistedFlowState,
  loadFlowState,
  saveFlowState,
  clearFlowState,
} from './storageAdapter';

export type FieldErrors = Record<string, string>;

export interface StepFlowStepProps<TData = any, TAllData = Record<string, any>> {
  stepId: string;
  stepIndex: number;
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canGoBack: boolean;
  savedData?: TData;
  allData: TAllData;
  isValidating: boolean;
  /** Granular error map from Zod validation */
  fieldErrors: FieldErrors;
  /** Primary / root error message (if any) */
  rootError: string | null;
  /** Clear errors when user types in a field */
  clearFieldError: (field?: string) => void;
  onNext: (stepData?: unknown) => Promise<boolean>;
  onBack: () => void;
  onCancel: () => void;
  goToStep: (index: number) => void;
}

export interface StepDefinition<TSchema extends ZodType<any> = ZodType<any>, TAllData = Record<string, any>> {
  id: string;
  title?: string;
  /** Optional Zod schema (supports sync & async refine/transform) */
  schema?: TSchema;
  component: ComponentType<StepFlowStepProps<z.infer<TSchema>, TAllData>>;
  /** Optional secondary validator (e.g., cross-step dependencies) */
  customValidate?: (
    data: z.infer<TSchema>,
    allData: TAllData
  ) => Promise<string | null | undefined> | string | null | undefined;
}

export interface StepMeta {
  id: string;
  index: number;
  title: string;
  isCurrent: boolean;
  isCompleted: boolean;
  isClickable: boolean;
}

export interface UseDynamicStepFlowOptions {
  allowSkipAhead?: boolean;
  persistKey?: string;
  persistType?: StorageType;
}

export interface UseDynamicStepFlowReturn<TCollected = Record<string, any>> {
  next: () => Promise<TCollected | null>;
  cancel: () => void;
  goToStep: (targetIndex: number) => void;
  previousStep: () => void;
  completeStep: (stepData?: unknown) => Promise<boolean>;
  renderCurrentStep: (extraProps?: Record<string, unknown>) => ReactNode;
  currentStepIndex: number;
  activeSteps: StepDefinition[];
  stepsMeta: StepMeta[];
  isActive: boolean;
  isValidating: boolean;
  fieldErrors: FieldErrors;
  rootError: string | null;
  collectedData: TCollected;
  clearPersistedState: () => void;
}

export function useDynamicStepFlow<TCollected extends Record<string, any> = Record<string, any>>(
  getSteps: (currentData: Partial<TCollected>) => StepDefinition<any, Partial<TCollected>>[],
  options: UseDynamicStepFlowOptions = {}
): UseDynamicStepFlowReturn<TCollected> {
  const { allowSkipAhead = false, persistKey, persistType = 'sessionStorage' } = options;

  const [persistedSnapshot] = useState<PersistedFlowState<TCollected> | null>(() => {
    if (!persistKey) return null;
    return loadFlowState<TCollected>(persistKey, persistType);
  });

  const [currentStepIndex, setCurrentStepIndex] = useState(persistedSnapshot?.currentStepIndex ?? 0);
  const [maxStepReached, setMaxStepReached] = useState(persistedSnapshot?.maxStepReached ?? 0);
  const [isActive, setIsActive] = useState(persistedSnapshot?.isActive ?? false);
  const [dataStore, setDataStore] = useState<Partial<TCollected>>(persistedSnapshot?.data ?? {});

  const [isValidating, setIsValidating] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [rootError, setRootError] = useState<string | null>(null);

  const dataRef = useRef<Partial<TCollected>>(persistedSnapshot?.data ?? {});
  const resolverRef = useRef<((value: TCollected | null) => void) | null>(null);

  const syncToStorage = useCallback(
    (stepIdx: number, maxIdx: number, active: boolean, data: Partial<TCollected>) => {
      if (!persistKey) return;
      saveFlowState<TCollected>(persistKey, persistType, {
        currentStepIndex: stepIdx,
        maxStepReached: maxIdx,
        isActive: active,
        data,
      });
    },
    [persistKey, persistType]
  );

  const clearPersistedState = useCallback(() => {
    if (!persistKey) return;
    clearFlowState(persistKey, persistType);
  }, [persistKey, persistType]);

  const activeSteps = getSteps(dataStore);

  const clearFieldError = useCallback((field?: string) => {
    if (!field) {
      setFieldErrors({});
      setRootError(null);
      return;
    }
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const cancel = useCallback(() => {
    setIsActive(false);
    setIsValidating(false);
    setFieldErrors({});
    setRootError(null);
    setCurrentStepIndex(0);
    setMaxStepReached(0);
    dataRef.current = {};
    setDataStore({});
    clearPersistedState();

    if (resolverRef.current) {
      resolverRef.current(null);
      resolverRef.current = null;
    }
  }, [clearPersistedState]);

  const goToStep = useCallback(
    (targetIndex: number) => {
      if (!isActive || isValidating) return;
      if (targetIndex < 0 || targetIndex >= activeSteps.length) return;
      if (!allowSkipAhead && targetIndex > maxStepReached) return;

      setFieldErrors({});
      setRootError(null);
      setCurrentStepIndex(targetIndex);
      syncToStorage(targetIndex, maxStepReached, isActive, dataRef.current);
    },
    [isActive, isValidating, activeSteps.length, allowSkipAhead, maxStepReached, syncToStorage]
  );

  const previousStep = useCallback(() => {
    if (!isActive || isValidating || currentStepIndex === 0) return;
    const prevIndex = currentStepIndex - 1;
    setFieldErrors({});
    setRootError(null);
    setCurrentStepIndex(prevIndex);
    syncToStorage(prevIndex, maxStepReached, isActive, dataRef.current);
  }, [isActive, isValidating, currentStepIndex, maxStepReached, syncToStorage]);

  const completeStep = useCallback(
    async (rawStepData?: unknown): Promise<boolean> => {
      if (isValidating) return false;

      const currentStepDef = activeSteps[currentStepIndex];
      if (!currentStepDef) return false;

      setIsValidating(true);
      setFieldErrors({});
      setRootError(null);

      let parsedData: any = rawStepData;

      // 1. Zod Schema Validation (supports safeParseAsync for async .refine())
      if (currentStepDef.schema) {
        const result = await currentStepDef.schema.safeParseAsync(rawStepData);

        if (!result.success) {
          const errors: FieldErrors = {};
          result.error.issues.forEach((issue) => {
            const key = issue.path.join('.') || 'root';
            if (!errors[key]) {
              errors[key] = issue.message;
            }
          });

          setFieldErrors(errors);
          if (errors.root) setRootError(errors.root);
          setIsValidating(false);
          return false;
        }

        // Use parsed/transformed output from Zod
        parsedData = result.data;
      }

      // 2. Custom secondary validator (cross-step context)
      if (currentStepDef.customValidate) {
        try {
          const err = await currentStepDef.customValidate(parsedData, dataRef.current);
          if (err) {
            setRootError(err);
            setIsValidating(false);
            return false;
          }
        } catch (e) {
          setRootError(e instanceof Error ? e.message : 'Validation failed.');
          setIsValidating(false);
          return false;
        }
      }

      setIsValidating(false);

      // 3. Update data & prune unmounted branch steps
      const updatedData = {
        ...dataRef.current,
        [currentStepDef.id]: parsedData,
      } as Partial<TCollected>;

      const nextSteps = getSteps(updatedData);
      const validStepIds = new Set(nextSteps.map((s) => s.id));
      const prunedData: Partial<TCollected> = {};
      for (const [k, v] of Object.entries(updatedData)) {
        if (validStepIds.has(k)) {
          (prunedData as any)[k] = v;
        }
      }

      dataRef.current = prunedData;
      setDataStore(prunedData);

      const nextIndex = currentStepIndex + 1;

      // 4. Flow completion
      if (nextIndex >= nextSteps.length) {
        setIsActive(false);
        const finalResults = { ...prunedData } as TCollected;
        dataRef.current = {};
        setDataStore({});
        setMaxStepReached(0);
        clearPersistedState();

        if (resolverRef.current) {
          resolverRef.current(finalResults);
          resolverRef.current = null;
        }
        return true;
      }

      // 5. Advance
      const newMax = Math.max(maxStepReached, nextIndex);
      setCurrentStepIndex(nextIndex);
      setMaxStepReached(newMax);
      syncToStorage(nextIndex, newMax, true, prunedData);
      return true;
    },
    [isValidating, activeSteps, currentStepIndex, maxStepReached, getSteps, clearPersistedState, syncToStorage]
  );

  const next = useCallback((): Promise<TCollected | null> => {
    if (resolverRef.current) {
      resolverRef.current(null);
    }

    if (!isActive) {
      dataRef.current = {};
      setDataStore({});
      setCurrentStepIndex(0);
      setMaxStepReached(0);
      setFieldErrors({});
      setRootError(null);
      setIsValidating(false);
      setIsActive(true);
      syncToStorage(0, 0, true, {});
    }

    return new Promise<TCollected | null>((resolve) => {
      resolverRef.current = resolve;
    });
  }, [isActive, syncToStorage]);

  const renderCurrentStep = useCallback(
    (extraProps?: Record<string, unknown>): ReactNode => {
      if (!isActive || activeSteps.length === 0) return null;

      const stepDef = activeSteps[currentStepIndex];
      if (!stepDef) return null;

      const StepComponent = stepDef.component;
      const isFirstStep = currentStepIndex === 0;
      const isLastStep = currentStepIndex === activeSteps.length - 1;
      const savedData = dataStore[stepDef.id as keyof TCollected];

      return (
        <StepComponent
          key={stepDef.id}
          stepId={stepDef.id}
          stepIndex={currentStepIndex}
          totalSteps={activeSteps.length}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canGoBack={!isFirstStep}
          savedData={savedData}
          allData={dataStore}
          isValidating={isValidating}
          fieldErrors={fieldErrors}
          rootError={rootError}
          clearFieldError={clearFieldError}
          onNext={completeStep}
          onBack={previousStep}
          onCancel={cancel}
          goToStep={goToStep}
          {...extraProps}
        />
      );
    },
    [
      isActive,
      activeSteps,
      currentStepIndex,
      dataStore,
      isValidating,
      fieldErrors,
      rootError,
      clearFieldError,
      completeStep,
      previousStep,
      cancel,
      goToStep,
    ]
  );

  const stepsMeta: StepMeta[] = activeSteps.map((step, index) => {
    const isCurrent = index === currentStepIndex;
    const isCompleted = index < maxStepReached || (Boolean(dataStore[step.id as keyof TCollected]) && !isCurrent);
    const isClickable = !isValidating && (allowSkipAhead || index <= maxStepReached);

    return {
      id: step.id,
      index,
      title: step.title || `Step ${index + 1}`,
      isCurrent,
      isCompleted,
      isClickable,
    };
  });

  return {
    next,
    cancel,
    goToStep,
    previousStep,
    completeStep,
    renderCurrentStep,
    currentStepIndex,
    activeSteps,
    stepsMeta,
    isActive,
    isValidating,
    fieldErrors,
    rootError,
    collectedData: dataStore as TCollected,
    clearPersistedState,
  };
}

```

---

### 2. Defining Zod Schemas with Async `.refine()`

You can use standard Zod schemas, transforms, and asynchronous refinements (e.g., verifying usernames with your database) directly in the step definitions:

```js
import { z } from 'zod';
import { StepDefinition } from './useDynamicStepFlow';
import { StepProfile, StepAccount } from './FormSteps';

export const accountSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username cannot exceed 20 characters'),
  email: z
    .string()
    .email('Please enter a valid email address')
    // Async database check directly in Zod:
    .refine(async (email) => {
      const res = await fetch(`/api/check-email?email=${encodeURIComponent(email)}`);
      const { available } = await res.json();
      return available;
    }, 'This email address is already in use'),
});

export const profileSchema = z.object({
  age: z.coerce.number().min(18, 'You must be at least 18 years old'),
  newsletter: z.boolean().default(false),
});

export type WizardData = {
  account: z.infer<typeof accountSchema>;
  profile: z.infer<typeof profileSchema>;
};

export const wizardStepDefs: StepDefinition[] = [
  {
    id: 'account',
    title: 'Account Credentials',
    schema: accountSchema,
    component: StepAccount,
  },
  {
    id: 'profile',
    title: 'Personal Info',
    schema: profileSchema,
    component: StepProfile,
  },
];

```

---

### 3. Step Component Consuming Field-Level Errors

Field errors map directly to individual inputs by property name:

```js
import React, { useState } from 'react';
import { z } from 'zod';
import { StepFlowStepProps } from './useDynamicStepFlow';
import { accountSchema } from './schemas';

type AccountData = z.infer<typeof accountSchema>;

export const StepAccount = ({
  savedData,
  onNext,
  isValidating,
  fieldErrors,
  rootError,
  clearFieldError,
}: StepFlowStepProps<AccountData>) => {
  const [username, setUsername] = useState(savedData?.username ?? '');
  const [email, setEmail] = useState(savedData?.email ?? '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onNext({ username, email });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {rootError && (
        <div className="rounded bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
          {rootError}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-gray-700">Username</label>
        <input
          type="text"
          value={username}
          disabled={isValidating}
          onChange={(e) => {
            setUsername(e.target.value);
            if (fieldErrors.username) clearFieldError('username');
          }}
          className={`mt-1 w-full rounded border px-3 py-2 text-sm outline-none ${
            fieldErrors.username ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {fieldErrors.username && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.username}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700">Email Address</label>
        <input
          type="email"
          value={email}
          disabled={isValidating}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) clearFieldError('email');
          }}
          className={`mt-1 w-full rounded border px-3 py-2 text-sm outline-none ${
            fieldErrors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {fieldErrors.email && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isValidating}
        className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {isValidating ? 'Validating...' : 'Continue'}
      </button>
    </form>
  );
};

```

---

### Key Safeguards

- **Data Coercion & Stripping:** Calling `result.data` preserves Zod transforms (such as `z.coerce.number()`, `.trim()`, or default values) so the stored state contains clean, parsed data rather than raw strings.
- **Safe Async Resolving:** Uses `safeParseAsync` so both sync rules and server-side `.refine()` checks work interchangeably without crashing sync flows.
- **Granular Input Feedback:** Path issues are formatted as dotted strings (`user.address.zip`) so nested sub-objects map to their corresponding form inputs.

Show me how to connect React Hook Form with useDynamicStepFlow using this Zod schema setup.

To connect **React Hook Form (RHF)** with `useDynamicStepFlow`, you let RHF handle local step field state, form submission, and client validation via `@hookform/resolvers/zod`, while `useDynamicStepFlow` manages the multi-step queue, cross-step persistence, branch transitions, and final submission resolution.

### 1. Installation

```bash
npm install react-hook-form @hookform/resolvers zod

```

---

### 2. Zod Schemas & Types

Define the schemas for each step. Each schema infers its own local form type:

```js
// schemas.ts
import { z } from 'zod';

export const accountSchema = z.object({
  accountType: z.enum(['individual', 'business'], {
    required_error: 'Please choose an account type',
  }),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    // Async uniqueness check
    .refine(async (val) => {
      // e.g. await fetch(`/api/check-email?email=${val}`)
      return val !== 'taken@example.com';
    }, 'This email address is already in use'),
});

export const businessDetailsSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  taxId: z
    .string()
    .regex(/^[A-Z0-9]{8,12}$/i, 'Tax ID must be 8-12 alphanumeric characters'),
  employeeCount: z.coerce.number().min(1, 'Must have at least 1 employee'),
});

export const personalDetailsSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  birthYear: z.coerce
    .number()
    .min(1900, 'Invalid year')
    .max(new Date().getFullYear() - 18, 'You must be at least 18 years old'),
});

export const reviewSchema = z.object({
  agreedToTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms to continue' }),
  }),
});

export type AccountFormValues = z.infer<typeof accountSchema>;
export type BusinessDetailsValues = z.infer<typeof businessDetailsSchema>;
export type PersonalDetailsValues = z.infer<typeof personalDetailsSchema>;
export type ReviewValues = z.infer<typeof reviewSchema>;

export interface FullWizardPayload {
  account: AccountFormValues;
  businessDetails?: BusinessDetailsValues;
  personalDetails?: PersonalDetailsValues;
  review: ReviewValues;
}

```

---

### 3. Step Components Using `useForm`

Inside each step component, instantiate `useForm` with `@hookform/resolvers/zod`. Preload `defaultValues` using `savedData` so inputs remain populated when navigating backwards:

#### Step 1: Account Step (Branch Driver)

```js
// StepAccount.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { accountSchema, AccountFormValues } from './schemas';
import { StepFlowStepProps } from './useDynamicStepFlow';

export const StepAccount = ({
  onNext,
  onCancel,
  savedData,
}: StepFlowStepProps<AccountFormValues>) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: savedData ?? {
      accountType: 'individual',
      email: '',
    },
  });

  const onSubmit = async (values: AccountFormValues) => {
    // onNext advances useDynamicStepFlow
    await onNext(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Step 1: Account Details</h3>

      {/* Account Type Radio */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Account Category
        </label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 border rounded-md p-3 cursor-pointer">
            <input type="radio" value="individual" {...register('accountType')} />
            <span className="text-sm">Individual</span>
          </label>
          <label className="flex items-center gap-2 border rounded-md p-3 cursor-pointer">
            <input type="radio" value="business" {...register('accountType')} />
            <span className="text-sm">Business</span>
          </label>
        </div>
        {errors.accountType && (
          <p className="mt-1 text-xs text-red-600">{errors.accountType.message}</p>
        )}
      </div>

      {/* Email Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Work or Personal Email
        </label>
        <input
          type="email"
          placeholder="alex@example.com"
          {...register('email')}
          className={`w-full rounded-md border px-3 py-2 text-sm outline-none ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Validating...' : 'Next'}
        </button>
      </div>
    </form>
  );
};

```

---

#### Step 2A: Business Details (Conditional Branch)

```js
// StepBusinessDetails.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { businessDetailsSchema, BusinessDetailsValues } from './schemas';
import { StepFlowStepProps } from './useDynamicStepFlow';

export const StepBusinessDetails = ({
  onNext,
  onBack,
  savedData,
}: StepFlowStepProps<BusinessDetailsValues>) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BusinessDetailsValues>({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: savedData ?? {
      companyName: '',
      taxId: '',
      employeeCount: 1,
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => onNext(data))} className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Step 2: Business Information</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700">Company Name</label>
        <input
          {...register('companyName')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
        />
        {errors.companyName && (
          <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Tax ID / EIN</label>
        <input
          {...register('taxId')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm uppercase"
        />
        {errors.taxId && (
          <p className="mt-1 text-xs text-red-600">{errors.taxId.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Employee Count</label>
        <input
          type="number"
          {...register('employeeCount')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
        />
        {errors.employeeCount && (
          <p className="mt-1 text-xs text-red-600">{errors.employeeCount.message}</p>
        )}
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded border border-gray-300 px-4 py-2 text-sm"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </form>
  );
};

```

---

#### Step 2B: Personal Details (Conditional Branch)

```js
// StepPersonalDetails.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { personalDetailsSchema, PersonalDetailsValues } from './schemas';
import { StepFlowStepProps } from './useDynamicStepFlow';

export const StepPersonalDetails = ({
  onNext,
  onBack,
  savedData,
}: StepFlowStepProps<PersonalDetailsValues>) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PersonalDetailsValues>({
    resolver: zodResolver(personalDetailsSchema),
    defaultValues: savedData ?? {
      fullName: '',
      birthYear: 2000,
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => onNext(data))} className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Step 2: Personal Profile</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700">Full Name</label>
        <input
          {...register('fullName')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Birth Year</label>
        <input
          type="number"
          {...register('birthYear')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
        />
        {errors.birthYear && (
          <p className="mt-1 text-xs text-red-600">{errors.birthYear.message}</p>
        )}
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded border border-gray-300 px-4 py-2 text-sm"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Next
        </button>
      </div>
    </form>
  );
};

```

---

#### Step 3: Review & Submit (Accessing Prior Step Answers)

`allData` provides typed access to all earlier step outputs to show a complete summary before final submission:

```js
// StepReview.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reviewSchema, ReviewValues, FullWizardPayload } from './schemas';
import { StepFlowStepProps } from './useDynamicStepFlow';

export const StepReview = ({
  onNext,
  onBack,
  allData,
  savedData,
}: StepFlowStepProps<ReviewValues, Partial<FullWizardPayload>>) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: savedData ?? { agreedToTerms: false as any },
  });

  return (
    <form onSubmit={handleSubmit((data) => onNext(data))} className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Step 3: Review & Confirm</h3>

      <div className="rounded-md bg-gray-50 p-3 text-xs font-mono text-gray-700 border">
        <pre>{JSON.stringify(allData, null, 2)}</pre>
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register('agreedToTerms')} />
          <span className="text-sm text-gray-700">I confirm the above information is accurate</span>
        </label>
        {errors.agreedToTerms && (
          <p className="mt-1 text-xs text-red-600">{errors.agreedToTerms.message}</p>
        )}
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded border border-gray-300 px-4 py-2 text-sm"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Submit Setup
        </button>
      </div>
    </form>
  );
};

```

---

### 4. Dynamic Step Definitions & Flow Runner

Define the branch routing rules in `getSteps` and start the flow:

```js
// RegistrationWizard.tsx
import React from 'react';
import { useDynamicStepFlow, StepDefinition } from './useDynamicStepFlow';
import {
  FullWizardPayload,
  accountSchema,
  businessDetailsSchema,
  personalDetailsSchema,
  reviewSchema,
} from './schemas';
import { StepAccount } from './StepAccount';
import { StepBusinessDetails } from './StepBusinessDetails';
import { StepPersonalDetails } from './StepPersonalDetails';
import { StepReview } from './StepReview';

export const RegistrationWizard = () => {
  const {
    next,
    renderCurrentStep,
    stepsMeta,
    isActive,
    currentStepIndex,
    goToStep,
  } = useDynamicStepFlow<FullWizardPayload>(
    (collected) => {
      const steps: StepDefinition[] = [
        {
          id: 'account',
          title: 'Account',
          schema: accountSchema,
          component: StepAccount,
        },
      ];

      // Dynamic branch injection based on Step 1 choice
      if (collected.account?.accountType === 'business') {
        steps.push({
          id: 'businessDetails',
          title: 'Company',
          schema: businessDetailsSchema,
          component: StepBusinessDetails,
        });
      } else if (collected.account?.accountType === 'individual') {
        steps.push({
          id: 'personalDetails',
          title: 'Profile',
          schema: personalDetailsSchema,
          component: StepPersonalDetails,
        });
      }

      steps.push({
        id: 'review',
        title: 'Review',
        schema: reviewSchema,
        component: StepReview,
      });

      return steps;
    },
    {
      persistKey: 'reg_wizard_v1',
      persistType: 'sessionStorage',
    }
  );

  const handleStart = async () => {
    const finalPayload = await next();
    if (finalPayload) {
      console.log('Wizard finalized. Clean payload:', finalPayload);
      // await api.submit(finalPayload);
    }
  };

  if (!isActive) {
    return (
      <button
        type="button"
        onClick={handleStart}
        className="rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
      >
        Start Registration
      </button>
    );
  }

  return (
    <div className="mx-auto max-w-lg rounded-xl border bg-white p-6 shadow-sm">
      {/* Header Stepper Navigation */}
      <ol className="mb-6 flex justify-between border-b pb-3">
        {stepsMeta.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              disabled={!s.isClickable}
              onClick={() => goToStep(s.index)}
              className={`text-xs font-semibold uppercase tracking-wider ${
                s.isCurrent
                  ? 'text-indigo-600'
                  : s.isCompleted
                  ? 'text-emerald-600 cursor-pointer'
                  : 'text-gray-300 cursor-not-allowed'
              }`}
            >
              {s.title}
            </button>
          </li>
        ))}
      </ol>

      {/* Render Active Step with React Hook Form mounted */}
      <div>{renderCurrentStep()}</div>
    </div>
  );
};

```

---

### Architectural Highlights

- **Separation of Concerns:** React Hook Form manages live keystrokes, form resets, and synchronous/asynchronous field dirtiness per step. `useDynamicStepFlow` manages the branch logic, history indices, and persistence across refreshes.
- **Double Validation Defense:** Validation happens first within RHF via `zodResolver` when submitting the form, and is confirmed by the step flow's `completeStep` runner before any navigation occurs.
- **Auto-Prefill on Back Navigation:** Passing `defaultValues: savedData` ensures that when a user clicks "Back", all previously typed inputs and dropdown selections are restored immediately.

Show me how to add a debounced auto-save draft indicator to React Hook Form within each step.

Here is how to add a debounced auto-saving draft indicator to React Hook Form inside your wizard steps.

The pattern relies on two core parts:

1. **`useAutoSaveDraft` Hook**: Observes form values via RHF's `watch()`, debounces saves, skips pristine states via `isDirty`, and tracks status (`idle`, `saving`, `saved`, `error`).
2. **`DraftStatusBadge` Component**: Renders accessible status states (spinner while saving, checkmark when saved, last saved timestamp, or retry on error).

---

### 1. The `useAutoSaveDraft` Hook

```js
// useAutoSaveDraft.ts
import { useEffect, useRef, useState, useCallback } from 'react';
import { UseFormReturn, FieldValues } from 'react-hook-form';

export type AutoSaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export interface UseAutoSaveDraftOptions<T extends FieldValues> {
  form: UseFormReturn<T>;
  /** Async or sync callback that stores the draft (e.g., API call or localStorage update) */
  onSave: (data: T) => Promise<void> | void;
  /** Debounce delay in milliseconds. Defaults to 800ms. */
  delay?: number;
}

export function useAutoSaveDraft<T extends FieldValues>({
  form,
  onSave,
  delay = 800,
}: UseAutoSaveDraftOptions<T>) {
  const { watch, formState: { isDirty, isValid } } = form;

  const [status, setStatus] = useState<AutoSaveStatus>('idle');
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestValuesRef = useRef<T | null>(null);

  const executeSave = useCallback(
    async (values: T) => {
      setStatus('saving');
      setSaveError(null);

      try {
        await onSave(values);
        setStatus('saved');
        setLastSavedAt(new Date());
      } catch (err) {
        setStatus('error');
        setSaveError(err instanceof Error ? err.message : 'Draft save failed');
      }
    },
    [onSave]
  );

  useEffect(() => {
    // Watch entire form stream
    const subscription = watch((values) => {
      latestValuesRef.current = values as T;

      // Only auto-save if user modified fields
      if (!isDirty) return;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setStatus('idle');

      timeoutRef.current = setTimeout(() => {
        if (latestValuesRef.current) {
          executeSave(latestValuesRef.current);
        }
      }, delay);
    });

    return () => {
      subscription.unsubscribe();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [watch, isDirty, delay, executeSave]);

  const saveImmediately = useCallback(async () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (latestValuesRef.current) {
      await executeSave(latestValuesRef.current);
    }
  }, [executeSave]);

  return {
    status,
    lastSavedAt,
    saveError,
    saveImmediately,
  };
}

```

---

### 2. Draft Status Indicator Component

```js
// DraftStatusBadge.tsx
import React from 'react';
import { AutoSaveStatus } from './useAutoSaveDraft';

interface DraftStatusBadgeProps {
  status: AutoSaveStatus;
  lastSavedAt: Date | null;
  errorMessage?: string | null;
  onRetry?: () => void;
}

export const DraftStatusBadge = ({
  status,
  lastSavedAt,
  errorMessage,
  onRetry,
}: DraftStatusBadgeProps) => {
  if (status === 'idle' && !lastSavedAt) return null;

  return (
    <div className="flex items-center gap-1.5 text-xs text-gray-500 transition-opacity duration-200">
      {status === 'saving' && (
        <>
          <svg
            className="h-3.5 w-3.5 animate-spin text-indigo-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          <span className="text-gray-600">Saving draft...</span>
        </>
      )}

      {status === 'saved' && (
        <>
          <svg className="h-3.5 w-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-gray-500">
            Saved {lastSavedAt ? lastSavedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : ''}
          </span>
        </>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-1 text-red-600">
          <span>Failed to save draft</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="font-medium underline hover:text-red-700 ml-1"
            >
              Retry
            </button>
          )}
        </div>
      )}
    </div>
  );
};

```

---

### 3. Integrating into a Wizard Step

Attach the hook to your form instance inside the step component. It can update server drafts via API or write to the step flow's persistence buffer:

```js
// StepBusinessDetails.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { businessDetailsSchema, BusinessDetailsValues } from './schemas';
import { StepFlowStepProps } from './useDynamicStepFlow';
import { useAutoSaveDraft } from './useAutoSaveDraft';
import { DraftStatusBadge } from './DraftStatusBadge';

export const StepBusinessDetails = ({
  onNext,
  onBack,
  savedData,
}: StepFlowStepProps<BusinessDetailsValues>) => {
  const form = useForm<BusinessDetailsValues>({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: savedData ?? {
      companyName: '',
      taxId: '',
      employeeCount: 1,
    },
  });

  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

  // Auto-save hook
  const { status, lastSavedAt, saveError, saveImmediately } = useAutoSaveDraft({
    form,
    delay: 600,
    onSave: async (draftData) => {
      // Example 1: Sync to API draft endpoint
      // await fetch('/api/wizard/draft', { method: 'POST', body: JSON.stringify(draftData) });

      // Example 2: Store in local/session storage
      sessionStorage.setItem('draft_businessDetails', JSON.stringify(draftData));
    },
  });

  const onSubmit = async (values: BusinessDetailsValues) => {
    // Flush any pending auto-save, then proceed
    await saveImmediately();
    await onNext(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Header with live draft indicator */}
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="text-base font-semibold text-gray-900">Business Profile</h3>
        <DraftStatusBadge
          status={status}
          lastSavedAt={lastSavedAt}
          errorMessage={saveError}
          onRetry={saveImmediately}
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700">Company Legal Name</label>
        <input
          {...register('companyName')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
        {errors.companyName && (
          <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700">Tax ID</label>
        <input
          {...register('taxId')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm uppercase focus:border-indigo-500 focus:outline-none"
        />
        {errors.taxId && (
          <p className="mt-1 text-xs text-red-600">{errors.taxId.message}</p>
        )}
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded border border-gray-300 px-3.5 py-1.5 text-sm font-medium hover:bg-gray-50"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Continuing...' : 'Next Step'}
        </button>
      </div>
    </form>
  );
};

```

---

### Key Technical Safeguards

- **`isDirty` Check**: Does not run auto-save when the step mounts with pre-filled `defaultValues`, preventing pointless network or storage writes before the user has touched any input.
- **`saveImmediately` on Step Submit**: Flushes uncompleted debounce timers before navigating to ensure the final typed character is guaranteed to be saved before changing steps.
- **Subscription Cleanup**: Uses `watch((values) => ...)` subscription rather than standard React state watches to avoid re-rendering the parent component on every keystroke.

How can I warn users before leaving the page if a form has pending unsaved draft changes in React Hook Form?

To warn users before leaving with unsaved changes in React Hook Form, you need to guard against two distinct navigation paths:

1. **Browser-level navigation:** Refreshing the tab, closing the browser, or entering a new URL (handled via the native `beforeunload` event).
2. **SPA / Client-side navigation:** Clicking internal links or navigating using your client router (handled via React Router's `useBlocker` or equivalent router navigation guards).

---

### 1. The `useUnsavedChangesWarning` Hook

This hook checks both RHF's `isDirty` state and any active background saving state.

```js
// useUnsavedChangesWarning.ts
import { useEffect } from 'react';
import { useBlocker } from 'react-router-dom';

interface UseUnsavedChangesWarningOptions {
  /** Usually `formState.isDirty` from React Hook Form */
  isDirty: boolean;
  /** True while an auto-save request is currently in-flight */
  isSaving?: boolean;
  /** Custom confirmation message (for SPA navigation dialogs) */
  message?: string;
}

export function useUnsavedChangesWarning({
  isDirty,
  isSaving = false,
  message = 'You have unsaved changes. Are you sure you want to leave?',
}: UseUnsavedChangesWarningOptions) {
  // Should we block? Yes if form is modified or actively sending data
  const shouldBlock = isDirty || isSaving;

  // 1. Browser-level navigation (tab close, page refresh, external URL)
  useEffect(() => {
    if (!shouldBlock) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      // Standard spec requires returnValue to be set
      e.returnValue = message;
      return message;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [shouldBlock, message]);

  // 2. React Router v6.4+ SPA navigation blocker
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      shouldBlock && currentLocation.pathname !== nextLocation.pathname
  );

  useEffect(() => {
    if (blocker.state === 'blocked') {
      const confirmLeave = window.confirm(message);
      if (confirmLeave) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }
  }, [blocker, message]);

  return { isBlocked: shouldBlock };
}

```

---

### 2. Integration with React Hook Form

In your form component, pass `formState.isDirty` and any draft saving state to the hook. Once the form is submitted, call `reset(values)` with the newly saved values to mark the form as clean:

```js
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUnsavedChangesWarning } from './useUnsavedChangesWarning';
import { useAutoSaveDraft } from './useAutoSaveDraft';
import { DraftStatusBadge } from './DraftStatusBadge';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  bio: z.string().max(200, 'Bio cannot exceed 200 characters'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export const EditProfileForm = () => {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: 'Alex Doe',
      bio: '',
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = form;

  // Debounced auto-save hook
  const { status, lastSavedAt, saveError, saveImmediately } = useAutoSaveDraft({
    form,
    delay: 800,
    onSave: async (data) => {
      // Mock API draft save
      await new Promise((res) => setTimeout(res, 400));
      sessionStorage.setItem('profile_draft', JSON.stringify(data));
    },
  });

  // Warn on uncommitted changes
  useUnsavedChangesWarning({
    isDirty,
    isSaving: status === 'saving',
    message: 'You have unsaved form edits. If you leave now, these changes will be discarded.',
  });

  const onSubmit = async (values: ProfileFormValues) => {
    // 1. Flush any pending draft timer
    await saveImmediately();

    // 2. Perform final submit
    await fetch('/api/profile', {
      method: 'POST',
      body: JSON.stringify(values),
    });

    // 3. Mark form clean by resetting with saved data (clears isDirty)
    reset(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4 p-4 border rounded-lg">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-base font-semibold">Edit Profile</h2>
        <DraftStatusBadge status={status} lastSavedAt={lastSavedAt} errorMessage={saveError} />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700">Full Name</label>
        <input
          {...register('fullName')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700">Bio</label>
        <textarea
          rows={3}
          {...register('bio')}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting || !isDirty}
        className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {isSubmitting ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
};

```

---

### 3. Alternative: Next.js App Router (13 / 14 / 15)

In Next.js App Router, router transitions don't emit a global blocker event like React Router. Intercept anchor clicks at the container boundary while still listening to `beforeunload`:

```js
// useNextUnsavedWarning.ts
import { useEffect } from 'react';

export function useNextUnsavedWarning(shouldWarn: boolean, message?: string) {
  const warningText = message || 'You have unsaved changes. Are you sure you want to leave?';

  // Native tab close / refresh
  useEffect(() => {
    if (!shouldWarn) return;

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = warningText;
      return warningText;
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [shouldWarn, warningText]);

  // Intercept internal next/link clicks
  useEffect(() => {
    if (!shouldWarn) return;

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target || !target.href) return;

      const isExternal = target.target === '_blank' || target.origin !== window.location.origin;
      const isSamePage = target.href === window.location.href;

      if (!isExternal && !isSamePage) {
        const confirmed = window.confirm(warningText);
        if (!confirmed) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [shouldWarn, warningText]);
}

```

---

### Key Browser Constraints

- **Browser String Stripping:** Modern browsers (Chrome, Safari, Firefox, Edge) no longer display custom strings inside the `beforeunload` dialog for anti-phishing reasons. They show generic system text (e.g., _"Leave site? Changes that you made may not be saved."_). The custom `message` only renders during in-app SPA transitions.
- **Always call `reset(submittedValues)` on success:** Calling `reset(values)` with the newly submitted values updates RHF's internal baseline to the current values, which sets `isDirty` back to `false` and releases the blocker immediately.
