import { z } from "zod";
import { ageFromDob } from "@/lib/dates";

/** Error messages here are message keys under memberForm.*, resolved by the form. */
export type MemberFormErrorKey = "required" | "phoneInvalid" | "tooYoung" | "consentRequired";

export const memberFormSchema = (today: string) =>
  z
    .object({
      name: z.string().trim().min(2, "required"),
      phone: z.string().regex(/^\d{10}$/, "phoneInvalid"),
      dob: z.string().min(1, "required"),
      heightCm: z.string().min(1, "required"),
      weightKg: z.string().min(1, "required"),
      goal: z.string().min(1, "required"),
      planId: z.string().min(1, "required"),
      startDate: z.string().min(1, "required"),
      guardianName: z.string().trim(),
      guardianPhone: z.string(),
      guardianConsent: z.boolean(),
      health: z.string(),
    })
    .superRefine((v, ctx) => {
      if (!v.dob) return;
      const age = ageFromDob(v.dob, today);
      if (age < 14) ctx.addIssue({ code: "custom", path: ["dob"], message: "tooYoung" });
      if (age < 18) {
        if (v.guardianName.length < 2) ctx.addIssue({ code: "custom", path: ["guardianName"], message: "required" });
        if (!/^\d{10}$/.test(v.guardianPhone)) ctx.addIssue({ code: "custom", path: ["guardianPhone"], message: "phoneInvalid" });
        if (!v.guardianConsent) ctx.addIssue({ code: "custom", path: ["guardianConsent"], message: "consentRequired" });
      }
    });

export type MemberFormValues = z.infer<ReturnType<typeof memberFormSchema>>;
export type MemberFormErrors = Partial<Record<keyof MemberFormValues, MemberFormErrorKey>>;

export const emptyMemberForm = (today: string): MemberFormValues => ({
  name: "", phone: "", dob: "", heightCm: "", weightKg: "", goal: "", planId: "",
  startDate: today, guardianName: "", guardianPhone: "", guardianConsent: false, health: "",
});

export function validateMemberForm(values: MemberFormValues, today: string): MemberFormErrors {
  const result = memberFormSchema(today).safeParse(values);
  if (result.success) return {};
  const errors: MemberFormErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof MemberFormValues;
    if (!errors[field]) errors[field] = issue.message as MemberFormErrorKey;
  }
  return errors;
}
