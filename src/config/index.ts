import { idData, subsidiary } from "@/types";
import * as z from "zod";

export const signInSchema = z.object({
  email: z
    .string()
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Invalid email address",
    ),
  password: z.string().length(6, "Password must be exactly 6 characters"),
});

export const gender = ["Male", "Female"];

export const staffDepartmentSlug: Record<
  subsidiary,
  { title: string; code: string }
> = {
  IT: {
    title: "IT department",
    code: "IT",
  },
  Sales: {
    title: "Sales and Marketing",
    code: "S&M",
  },
  "Customer support": {
    title: "Customer Support",
    code: "CSP",
  },
  Media: {
    title: "Media Department",
    code: "MED",
  },
  Emisson: {
    title: "Emisson Department",
    code: "EMS",
  },
  "Royal Crest": {
    title: "Royal Crest Homes",
    code: "RYC",
  },
  Digikolo: {
    title: "Digikolo",
    code: "DGK",
  },
  "HR & Admin": {
    title: "Human Resource and Admin",
    code: "HRA",
  },
  Legal: {
    title: "Legal Department",
    code: "LGL",
  },
  Naingate: {
    title: "Naingate Insurance",
    code: "NGI",
  },
  "Client Operations": {
    title: "Client Operations",
    code: "CLO",
  },
  Finance: {
    title: "Finance Department",
    code: "FIN",
  },
  Compliance: {
    title: "Compliance Department",
    code: "CPL",
  },
};

export const departments: subsidiary[] = Object.keys(
  staffDepartmentSlug,
) as subsidiary[];

export const idKey = "ID";
export const f_loginKey = "FAILED_LOGIN";

export const signUpSchema = z
  .object({
    fullname: z.string().min(6, "fullname must be at least 6 charcters"),
    email: z
      .string()
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email address",
      ),
    password: z.string().length(6, "Password must be exactly 6 characters"),
    confirmPassword: z.string(),
    department: z.enum(departments).refine((val) => val.length >= 2),
    phoneNo: z
      .string()
      .regex(
        /^(0|\+?234)(70|80|90|91|81|71)\d{8}$/,
        "Invalid Nigerian phone number",
      ),
    gender: z.enum(gender).refine((val) => val.length >= 4),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Password mismatch",
    path: ["confirmPassword"],
  });
