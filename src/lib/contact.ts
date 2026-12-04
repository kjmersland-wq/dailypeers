import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name").max(100, "Please keep your name under 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  message: z.string().trim().min(1, "Please write a short message").max(1000, "Please keep your message under 1000 characters"),
});
