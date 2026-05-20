import { z } from "zod";

// סכימה של תשובות עם תשובות פשוטות (טקסט קצר, פסקה, בחירה אחת, תאריך, זמן)
const SimpleTextAnswer = z.object({
	questionId: z.string().min(1, { message: "Question ID is required" }),
	type: z.enum([
		"short_answer",
		"paragraph",
		"radio",
		"dropdown",
		"date",
		"time",
	]),
	value: z.string(),
});
// סכימה של תשובות עם בחירה מרובה
const MultipleChoiceAnswer = z.object({
	questionId: z.string().min(1),
	type: z.literal("multiple_choice"),
	value: z.array(z.string()),
});
// סכימה של תשובות עם סקלה לינארית
const LinearScaleAnswer = z.object({
	questionId: z.string().min(1),
	type: z.literal("linear_scale"),
	value: z.number().nullable(),
});
// סכימה של טבלת בחירות Radio

const RadioGridAnswer = z.object({
	questionId: z.string().min(1),
	type: z.literal("radio_grid"),
	value: z.record(z.string(), z.string()),
});

// סכימה של טבלת בחירות Checkbox
const CheckboxGridAnswer = z.object({
	questionId: z.string().min(1),
	type: z.literal("checkbox_grid"),
	value: z.record(z.string(), z.array(z.string())),
});
// סכימה כללית של תשובות, עם בדיקת סוג דינמית על פי שדה ה-type
export const AnswerSchema = z.discriminatedUnion("type", [
	SimpleTextAnswer,
	MultipleChoiceAnswer,
	LinearScaleAnswer,
	RadioGridAnswer,
	CheckboxGridAnswer,
]);

export type IAnswer = z.infer<typeof AnswerSchema>;

//
export const InstanceSchemaDefinition = z.object({
	id: z.string().min(1, { message: "Instance ID is required" }),
	schemaId: z.string().min(1),
	fillerId: z.string().min(1),
	answers: z.array(AnswerSchema),
	currentSectionIndex: z.number().int().min(0),
	isDraft: z.boolean(),
	updatedAt: z.date().default(() => new Date()),
});

export type IInstance = z.infer<typeof InstanceSchemaDefinition>;
