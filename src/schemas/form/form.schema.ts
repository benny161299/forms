import { z } from "zod";
import { SectionSchema } from "./section.schema";
export const FormsSchema = z.object({
	id: z.string().min(1, { message: "Form ID is required" }),
	title: z.string().min(1, { message: "Form title is required" }),
	description: z.string().optional(),
	isDraft: z.boolean(),
	sections: z
		.array(SectionSchema)
		.min(1, { message: "At least one section is required in a form" }),
	creatorId: z.string().optional(),
});
export type IForm = z.infer<typeof FormsSchema>;
