# Generateotp

```js
// Function to generate OTP
// one-time password (OTP) Only Numeric
function generateNumericOtp() {
  // Declare an allowedCharacters variable
  // which stores all digits
  let allowedCharacters = "0123456789abcdefghijklmnopqrstuvwxyz";
  let generatedOtp = "";
  for (let digitIndex = 0; digitIndex < 6; digitIndex++) {
    generatedOtp += allowedCharacters[Math.floor(Math.random() * 10)];
  }
  return generatedOtp;
}

console.log("OTP of 6 digits: ");
console.log(generateNumericOtp());

/*************************************************************** */

// Function to generate OTP one-time password (OTP) with Alphanumeric
function generateAlphanumericOtp() {
  // Declare an allowedCharacters variable
  // which stores all digits
  let allowedCharacters = "0123456789abcdefghijklmnopqrstuvwxyz";
  let generatedOtp = "";
  for (let charIndex = 0; charIndex < 6; charIndex++) {
    generatedOtp += allowedCharacters[Math.floor(Math.random() * 10)];
  }
  return generatedOtp;
}

console.log("OTP of 6 digits: ");
console.log(generateAlphanumericOtp());

/************************************************ */
// Function to generate OTP one-time password (OTP) with Special Characters
function generateComplexOtp() {
  // Declare an allowedCharacters variable
  // which stores all digits
  let allowedCharacters =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+";
  let generatedOtp = "";
  for (let charIndex = 0; charIndex < 6; charIndex++) {
    generatedOtp += allowedCharacters[Math.floor(Math.random() * 10)];
  }
  return generatedOtp;
}

console.log("OTP of 6 digits: ");
console.log(generateComplexOtp());



Here is a clean, production-minded **TypeScript/Node.js** implementation of the OTP logic discussed in the post you're viewing—reusing the same active OTP on resend, enforcing an expiration window, and locking out after too many wrong attempts.

### 1. OTP Service (In-Memory Example)

In production, swap the `Map` for **Redis** (with a TTL of 5 minutes) or a database table.

```typescript
import crypto from "crypto";

interface OtpRecord {
  code: string;
  expiresAt: number;
  attempts: number;
}

const otpStore = new Map<string, OtpRecord>();

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_ATTEMPTS = 3;

function generateSixDigitOtp(): string {
  // Cryptographically secure 6-digit number (100000 - 999999)
  return crypto.randomInt(100000, 1000000).toString();
}

/**
 * Sends a new OTP or resends the existing active one.
 */
export async function sendOrResendOtp(phoneNumber: string): Promise<void> {
  const currentTimestamp = Date.now();
  let otpRecord = otpStore.get(phoneNumber);

  // Create a new OTP only if none exists or the old one has expired
  if (!otpRecord || otpRecord.expiresAt <= currentTimestamp) {
    otpRecord = {
      code: generateSixDigitOtp(),
      expiresAt: currentTimestamp + OTP_TTL_MS,
      attempts: 0,
    };
    otpStore.set(phoneNumber, otpRecord);
  }

  // Replace with your SMS provider (e.g., Twilio, AWS SNS, MSG91)
  console.log(`[SMS to ${phoneNumber}] Your OTP is ${otpRecord.code}`);
}

/**
 * Verifies the user-submitted OTP and locks out after MAX_ATTEMPTS.
 */
export function verifyOtp(phoneNumber: string, inputCode: string): {
  success: boolean;
  message: string;
} {
  const otpRecord = otpStore.get(phoneNumber);

  if (!otpRecord) {
    return { success: false, message: "No active OTP found. Please request one." };
  }

  if (Date.now() > otpRecord.expiresAt) {
    otpStore.delete(phoneNumber);
    return { success: false, message: "OTP has expired. Please request a new one." };
  }

  if (otpRecord.attempts >= MAX_ATTEMPTS) {
    otpStore.delete(phoneNumber);
    return { success: false, message: "Too many wrong attempts. Please request a new OTP." };
  }

  if (otpRecord.code !== inputCode.trim()) {
    otpRecord.attempts += 1;
    const remainingAttempts = MAX_ATTEMPTS - otpRecord.attempts;

    if (remainingAttempts === 0) {
      otpStore.delete(phoneNumber);
      return { success: false, message: "Too many wrong attempts. OTP invalidated." };
    }

    return {
      success: false,
      message: `Invalid OTP. ${remainingAttempts} attempt(s) remaining.`,
    };
  }

  // Success: delete OTP so it cannot be reused
  otpStore.delete(phoneNumber);
  return { success: true, message: "OTP verified successfully." };
}

```

### 2. Why this handles the edge cases well

* **Reuses active OTP on resend:** If SMS #1 is delayed and the user taps **Resend**, both messages contain the exact same code—whichever arrives first works.
* **Uses `crypto.randomInt`:** Avoids `Math.random()`, which isn't cryptographically secure.
* **Brute-force protection:** Caps wrong guesses at **3 attempts**, then deletes the record.
* **Single-use:** Deletes the OTP immediately upon successful verification.

Here is the updated TypeScript implementation adding both a **30-second resend cooldown** and an **hourly send limit** (e.g., 5 OTP sends per hour) to `sendOrResendOtp`.

Using a sliding window of timestamps (`sendHistory`) keeps the hourly cap accurate regardless of when the OTP expires or gets deleted.

### Updated OTP Service (TypeScript)

```typescript
import crypto from "crypto";

interface OtpRecord {
  code: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
}

const otpStore = new Map<string, OtpRecord>();
const sendHistory = new Map<string, number[]>(); // Tracks send timestamps per phone

const OTP_TTL_MS = 5 * 60 * 1000;      // 5 minutes
const MAX_ATTEMPTS = 3;
const RESEND_COOLDOWN_MS = 30 * 1000;  // 30 seconds
const HOURLY_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_SENDS_PER_HOUR = 5;

function generateSixDigitOtp(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export interface SendOtpResult {
  success: boolean;
  message: string;
  retryAfterSeconds?: number;
}

/**
 * Sends a new OTP or resends the existing active one, enforcing:
 * 1. A 30-second cooldown between sends.
 * 2. A maximum of 5 sends per hour (sliding window).
 */
export async function sendOrResendOtp(phoneNumber: string): Promise<SendOtpResult> {
  const currentTimestamp = Date.now();
  let otpRecord = otpStore.get(phoneNumber);

  // 1. Check 30-second resend cooldown
  if (otpRecord && currentTimestamp - otpRecord.lastSentAt < RESEND_COOLDOWN_MS) {
    const retryAfterSeconds = Math.ceil(
      (RESEND_COOLDOWN_MS - (currentTimestamp - otpRecord.lastSentAt)) / 1000
    );
    return {
      success: false,
      message: `Please wait ${retryAfterSeconds}s before requesting another OTP.`,
      retryAfterSeconds,
    };
  }

  // 2. Check hourly send limit (sliding 60-minute window)
  const recentSendTimestamps = (sendHistory.get(phoneNumber) ?? []).filter(
    (sendTimestamp) => currentTimestamp - sendTimestamp < HOURLY_WINDOW_MS
  );

  if (recentSendTimestamps.length >= MAX_SENDS_PER_HOUR) {
    const oldestTimestampInWindow = recentSendTimestamps[0];
    const retryAfterSeconds = Math.ceil(
      (HOURLY_WINDOW_MS - (currentTimestamp - oldestTimestampInWindow)) / 1000
    );
    return {
      success: false,
      message: "Hourly OTP limit reached. Please try again later.",
      retryAfterSeconds,
    };
  }

  // 3. Reuse active OTP if not expired; otherwise generate a new one
  if (!otpRecord || otpRecord.expiresAt <= currentTimestamp) {
    otpRecord = {
      code: generateSixDigitOtp(),
      expiresAt: currentTimestamp + OTP_TTL_MS,
      attempts: 0,
      lastSentAt: currentTimestamp,
    };
    otpStore.set(phoneNumber, otpRecord);
  } else {
    otpRecord.lastSentAt = currentTimestamp;
  }

  // Record this send in history
  recentSendTimestamps.push(currentTimestamp);
  sendHistory.set(phoneNumber, recentSendTimestamps);

  // Replace with your SMS provider (e.g., Twilio, AWS SNS, MSG91)
  console.log(`[SMS to ${phoneNumber}] Your OTP is ${otpRecord.code}`);

  return {
    success: true,
    message: "OTP sent successfully.",
    retryAfterSeconds: Math.ceil(RESEND_COOLDOWN_MS / 1000),
  };
}

```

### What changed

* **Separate `sendHistory` map:** Even if a user verifies and deletes their OTP from `otpStore`, their send count for the hour stays intact so they can't bypass the hourly cap.
* **Sliding window pruning:** `.filter((sendTimestamp) => currentTimestamp - sendTimestamp < HOURLY_WINDOW_MS)` automatically drops timestamps older than 1 hour.
* **`retryAfterSeconds` field:** Returned on both success (so your frontend can start a 30-second countdown timer immediately) and rate-limit errors (so you can show the exact wait time or pass it in an HTTP `Retry-After` header).

Here is the Express.js route handler using the `sendOrResendOtp` function. When rate-limited, it sets the standard `Retry-After` HTTP header (in seconds) and responds with `429 Too Many Requests`.

```typescript
import express, { Request, Response } from "express";
import { sendOrResendOtp, verifyOtp } from "./otpService";

const app = express();
app.use(express.json());

/**
 * POST /api/otp/send
 * Body: { "phone": "+919876543210" }
 */
app.post("/api/otp/send", async (request: Request, response: Response) => {
  try {
    const phoneNumber = request.body?.phone?.trim();

    if (!phoneNumber) {
      response.status(400).json({
        success: false,
        message: "Phone number is required.",
      });
      return;
    }

    const sendResult = await sendOrResendOtp(phoneNumber);

    if (!sendResult.success) {
      if (sendResult.retryAfterSeconds) {
        response.setHeader("Retry-After", sendResult.retryAfterSeconds.toString());
      }

      response.status(429).json({
        success: false,
        message: sendResult.message,
        retryAfterSeconds: sendResult.retryAfterSeconds,
      });
      return;
    }

    response.status(200).json({
      success: true,
      message: sendResult.message,
      retryAfterSeconds: sendResult.retryAfterSeconds,
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    response.status(500).json({
      success: false,
      message: "Internal server error while sending OTP.",
    });
  }
});

/**
 * POST /api/otp/verify
 * Body: { "phone": "+919876543210", "code": "123456" }
 */
app.post("/api/otp/verify", (request: Request, response: Response) => {
  const phoneNumber = request.body?.phone?.trim();
  const otpCode = request.body?.code?.trim();

  if (!phoneNumber || !otpCode) {
    response.status(400).json({
      success: false,
      message: "Phone number and OTP code are required.",
    });
    return;
  }

  const verificationResult = verifyOtp(phoneNumber, otpCode);

  if (!verificationResult.success) {
    response.status(400).json(verificationResult);
    return;
  }

  response.status(200).json(verificationResult);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

```

### Example `429` Response

When a user taps **Resend** too quickly, Express returns:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 24
Content-Type: application/json

{
  "success": false,
  "message": "Please wait 24s before requesting another OTP.",
  "retryAfterSeconds": 24
}

```

### Key Details

* **Standard `Retry-After` header:** Clients, API gateways, and CDNs understand this header natively and know exactly how many seconds to wait before retrying.
* **Consistent JSON payload:** Both `200` and `429` responses include `retryAfterSeconds` so your frontend can sync its countdown timer without parsing the header manually.
* **Clean async error handling:** Wrapping `sendOrResendOtp` in `try/catch` prevents unhandled rejections if your SMS provider (e.g., Twilio, AWS SNS) throws an error.
