import React from "react";
import { Check } from "lucide-react";

interface StepperProps {
  currentStep: 1 | 2 | 3;
}

export function Stepper({ currentStep }: StepperProps) {
  const steps = [
    { number: 1, label: "Cart", href: "/cart" },
    { number: 2, label: "Pay", href: "/checkout" },
    { number: 3, label: "Download", href: "/download" },
  ];

  return (
    <div className="flex items-center justify-center my-8">
      <div className="flex items-center gap-2 sm:gap-4 text-sm font-medium">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;

          return (
            <React.Fragment key={step.number}>
              <div
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[#1E1E1E] transition-all ${
                  isActive
                    ? "bg-[#2B84C7] text-white shadow-[2px_2px_0px_#1E1E1E] font-bold"
                    : isCompleted
                    ? "bg-[#FDF1EE] text-[#1E1E1E] font-semibold"
                    : "text-[#737373] bg-white"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold border border-[#1E1E1E] ${
                    isActive
                      ? "bg-white text-[#2B84C7]"
                      : isCompleted
                      ? "bg-[#E56B55] text-white"
                      : "bg-[#F8FAFC] text-[#525252]"
                  }`}
                >
                  {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : step.number}
                </span>
                <span>{step.label}</span>
              </div>

              {index < steps.length - 1 && (
                <span className="text-[#E56B55] font-bold">—</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
