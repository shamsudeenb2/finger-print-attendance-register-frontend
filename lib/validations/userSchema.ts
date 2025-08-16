import { email, z } from "zod";

export const userSchema = z.object({
  fullName: z.string().min(3),
  phoneNumber: z.string().min(10),
  employeeId: z.string().min(3),
  role: z.enum(["admin", "supervisor", "employee"]),
  department: z.string().min(2),
  password: z.string().min(3), 
  email: z.string().min(3), // For now, this will be base64 or serialized string
});
