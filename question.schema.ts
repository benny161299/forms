import { z } from "zod";

export const QuestionType = z.enum([
	"short_answer",
	"paragraph",
	"radio",
	"multiple_choice",
	"dropdown",
	"linear_scale",
	"radio_grid",
	"checkbox_grid",
	"date",
	"time",
]);
export type QuestionType = z.infer<typeof QuestionType>;

// שאלה לינארית
export const LinearScaleQuestion = z.object({
	min: z.union([z.literal(0), z.literal(1)]),
	max: z.number().int().min(5).max(10),
});
export type ILinearScaleQuestion = z.infer<typeof LinearScaleQuestion>;

// שאלה טבלאית
export const GridQuestion = z.object({
	rows: z
		.array(z.string().min(1, { message: "Row name cannot be empty string" }))
		.min(1, { message: "You must add at least one row" }),
	columns: z
		.array(z.string().min(1, { message: "Column name cannot be empty string" }))
		.min(1, { message: "You must add at least one column" }),
});
export type IGridQuestion = z.infer<typeof GridQuestion>;
// מבנה בסיסי לשאלות, עם שדות משותפים לכל סוגי השאלות

export const BaseQuestion = z.object({
	id: z.string().min(1, { message: "Question ID is required" }),
	type: QuestionType,
	title: z.string().min(1, { message: "Question title is required" }),
	isRequired: z.boolean(),
	options: z
		.array(z.string().min(1, { message: "Option cannot be empty" }))
		.optional(),
	linearConfig: LinearScaleQuestion.optional(),
	gridConfig: GridQuestion.optional(),
});
// סכימה כוללת לכל סוגי השאלות, עם בדיקות מותאמות לסוג השאלה
export const QuestionSchema = BaseQuestion.superRefine((data, ctx) => {
	if (["radio", "multiple_choice", "dropdown"].includes(data.type)) {
		if (!data.options || data.options.length === 0) {
			ctx.addIssue({
				code: z.ZodIssueCode.custom,
				message: `Options are required for ${data.type} questions`,
				path: ["options"],
			});
		}
	}

	if (data.type === "linear_scale" && !data.linearConfig) {
		ctx.addIssue({
			code: z.ZodIssueCode.custom,
			message: "Linear scale configuration is required",
			path: ["linearConfig"],
		});
	}

	if (["radio_grid", "checkbox_grid"].includes(data.type) && !data.gridConfig) {
		ctx.addIssue({
			code: z.ZodIssueCode.custom,
			message: "Grid configuration (rows and columns) is required",
			path: ["gridConfig"],
		});
	}
});

export type IQuestion = z.infer<typeof QuestionSchema>;
// מבנה לסעיף, שכולל רשימת שאלות
export const SectionSchema = z.object({
	id: z.string().min(1, { message: "Section ID is required" }),
	title: z.string().min(1, { message: "Section title is required" }),
	description: z.string().optional(),
	questions: z
		.array(QuestionSchema)
		.min(1, { message: "At least one question is required in a section" }),
});
export type ISection = z.infer<typeof SectionSchema>;

export const FormSchema = z.object({
	id: z.string().min(1, { message: "Form ID is required" }),
	title: z.string().min(1, { message: "Form title is required" }),
	description: z.string().optional(),
	isDraft: z.boolean(),
	sections: z
		.array(SectionSchema)
		.min(1, { message: "At least one section is required in a form" }),
	creatorId: z.string().optional(),
});
export type IForm = z.infer<typeof FormSchema>;
