import { z } from "zod";
import type { AssignableRole } from "./permissions";

/** Error messages are message keys under staffForm.*, resolved by the form. */
export type StaffFormErrorKey = "required" | "phoneInvalid" | "emailInvalid";

const schema = z.object({
  name: z.string().trim().min(2, "required"),
  phone: z.string().regex(/^\d{10}$/, "phoneInvalid"),
  email: z.string().trim().min(1, "required").pipe(z.email("emailInvalid")),
});

export type StaffFormDetails = { name: string; phone: string; email: string; role: AssignableRole };
export type StaffFormErrors = Partial<Record<keyof StaffFormDetails, StaffFormErrorKey>>;

export function validateStaffDetails(values: StaffFormDetails): StaffFormErrors {
  const result = schema.safeParse(values);
  if (result.success) return {};
  const errors: StaffFormErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof StaffFormDetails;
    if (!errors[field]) errors[field] = issue.message as StaffFormErrorKey;
  }
  return errors;
}
