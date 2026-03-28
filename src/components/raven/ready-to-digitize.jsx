import React from "react";
import { cn } from "../../util";
import RavenBg from "../../assets/bg.svg?react";

const ReadyToDigitize = () => {
  return (
    <div
      className={cn(
        "h-[80vh] w-full bg-[linear-gradient(180deg,#000000_13.43%,#0A0716_23.67%,#110C26_35.82%)]",
        "relative",
      )}
    >
      {/* <RavenBg className="absolute top-0 left-0 h-full w-full object-cover" /> */}
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-4",
          `bg-[url(/raven-bg.svg)] bg-cover bg-no-repeat`,
        )}
      >
        <p className="text-sm tracking-widest text-[#808080]">
          RETAIL • MICROPAYMENTS • ENTERPRISE
        </p>
        <p
          className={cn(
            "text-[60px] leading-[130%] text-white",
            "bg-[linear-gradient(90deg,#AC9CEE_25.48%,#D6ACAC_76.44%)] bg-clip-text",
            "text-transparent",
          )}
        >
          Ready to Digitise
        </p>
        <h1 className="text-[80px] leading-[100%] font-bold text-white">
          Your Payments?
        </h1>
        <p className="text-center text-sm tracking-wide text-[#808080]">
          Simplify how you send, receive, and manage money across Africa.
          <br /> Want to power your payments with Raven?
        </p>
        <div className="flex items-center gap-4">
          <button
            className={cn(
              "rounded-full bg-[linear-gradient(182.31deg,#917BE8_34.54%,#755AE2_98.06%)]",
              "px-6 py-3 text-base text-white",
            )}
          >
            Get started
          </button>
          <button
            className={cn(
              "rounded-full bg-[#FFFFFF14]",
              "px-6 py-3 text-base text-[#AC9CEE]",
            )}
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadyToDigitize;
