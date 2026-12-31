# components/TransactionConfirmation.tsx

```tsx
import {
  useRef,
  useState,
} from "react";

import {
  createTransaction,
  getTransactionStatus,
} from "../api/transactionApi";

import StatusMessage from "./StatusMessage";
import TransactionReceipt from "./TransactionReceipt";
import TransactionSummary from "./TransactionSummary";

type Status =
  | "IDLE"
  | "PENDING"
  | "SUCCESS"
  | "FAILED";

export default function TransactionConfirmation() {
  const [status, setStatus] =
    useState<Status>("IDLE");

  const [
    transactionId,
    setTransactionId,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const amount = 5000;
  const recipient =
    "John Smith";

  const idempotencyRef =
    useRef(
      crypto.randomUUID()
    );

  const pollStatus =
    async (id: string) => {
      let attempts = 0;

      const interval =
        setInterval(
          async () => {
            attempts++;

            const result =
              await getTransactionStatus(
                id
              );

            if (
              result.status ===
              "SUCCESS"
            ) {
              setStatus(
                "SUCCESS"
              );

              clearInterval(
                interval
              );

              return;
            }

            if (
              result.status ===
              "FAILED"
            ) {
              setStatus(
                "FAILED"
              );

              clearInterval(
                interval
              );

              return;
            }

            if (
              attempts >= 5
            ) {
              setStatus(
                "FAILED"
              );
              clearInterval(
                interval
              );
            }
          },
          2000
        );
    };

  const handleConfirm =
    async () => {
      if (loading) return;

      try {
        setLoading(true);
        setStatus("PENDING");

        console.log(
          "Idempotency Key:",
          idempotencyRef.current
        );

        const response =
          await createTransaction();

        setTransactionId(
          response.transactionId
        );

        pollStatus(
          response.transactionId
        );
      } catch {
        setStatus("FAILED");
      } finally {
        setLoading(false);
      }
    };

  const retry =
    () => {
      setStatus("IDLE");
      setTransactionId("");
    };

  return (
    <div className="container">
      <TransactionSummary
        amount={amount}
        recipient={recipient}
      />

      {status === "IDLE" && (
        <button
          onClick={
            handleConfirm
          }
          disabled={
            loading
          }
        >
          Confirm
          Transaction
        </button>
      )}

      {status ===
        "PENDING" && (
        <StatusMessage
          type="PENDING"
        />
      )}

      {status ===
        "SUCCESS" && (
        <>
          <StatusMessage
            type="SUCCESS"
          />

          <TransactionReceipt
            transactionId={
              transactionId
            }
            amount={amount}
            recipient={
              recipient
            }
          />
        </>
      )}

      {status ===
        "FAILED" && (
        <>
          <StatusMessage
            type="FAILED"
          />

          <button
            onClick={
              retry
            }
          >
            Retry
          </button>
        </>
      )}
    </div>
  );
}
```

***

