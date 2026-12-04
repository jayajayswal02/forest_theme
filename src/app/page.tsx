import React, { Suspense } from "react";
import { EnchantedForestExperience } from "@/components/EnchantedForestExperience";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#071C1B] text-[#B8E6F0]">
          Entering the enchanted forest...
        </div>
      }
    >
      <EnchantedForestExperience />
    </Suspense>
  );
}
