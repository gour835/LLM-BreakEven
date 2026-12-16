"use server";

import { extractWorkload, type IntakeResponse } from "@/lib/intake";

export async function submitIntake(description: string): Promise<IntakeResponse> {
  if (typeof description !== "string") {
    return { success: false, reason: "invalid_output" };
  }
  return await extractWorkload(description);
}