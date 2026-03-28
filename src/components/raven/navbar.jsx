import React from "react";
import RavenLogo from "../../assets/raven-logo.svg?react";
import { cn } from "../../util";

const links = [
  "Company",
  "For Individuals",
  "For Merchants",
  "For Enterprises",
];

const Navbar = () => {
  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full bg-amber-50 p-4">
      <RavenLogo />
      <div className="flex items-center gap-8">
        {links.map((link) => (
          <button className="text-xs text-[#322665] uppercase" key={link}>
            {link}
          </button>
        ))}
      </div>
      <div className="">
        <button
          className={cn(
            "rounded-full bg-[linear-gradient(182.31deg,#917BE8_34.54%,#755AE2_98.06%)]",
            "px-4 py-1.5 text-xs text-white",
          )}
        >
          Download the App
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
