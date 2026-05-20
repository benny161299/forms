import { z } from "zod";
import { QuestionSchema } from "./question.schema";

export const SectionSchema = z.object({
	id: z.string().min(1, { message: "Section ID is required" }),
	title: z.string().min(1, { message: "Section title is required" }),
	description: z.string().optional(),
	questions: z
		.array(QuestionSchema)
		.min(1, { message: "At least one question is required in a section" }),
});
export type ISection = z.infer<typeof SectionSchema>;
