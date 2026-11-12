import z from "zod"

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Select your date of birth"),
})


export type ProfileFormValues = z.infer<typeof profileSchema>