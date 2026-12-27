"use client"

import React from "react"
import CheckoutStepper from "@/components/CheckoutStepper"

const Step1 = () => React.createElement("div", null, "Step 1: Select Product")
const Step2 = () => React.createElement("div", null, "Step 2: Enter Shipping Details")
const Step3 = () => React.createElement("div", null, "Step 3: Payment")
const Step4 = () => React.createElement("div", null, "Step 4: Confirmation")

const stepsConfig = [
  { name: "Product", Component: Step1 },
  { name: "Shipping", Component: Step2 },
  { name: "Payment", Component: Step3 },
  { name: "Confirm", Component: Step4 },
]

export default function Home() {
  return React.createElement(
    "main",
    { className: "container mx-auto p-4" },
    React.createElement("h1", { className: "text-2xl font-bold mb-4" }, "Checkout Process"),
    React.createElement(CheckoutStepper, { stepsConfig }),
  )
}

