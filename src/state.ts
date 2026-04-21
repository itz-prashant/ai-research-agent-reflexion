import { Annotation, MessagesAnnotation } from "@langchain/langgraph";
import z from "zod";


const critiqueSchema = z.object({
    missing: z.string().describe('Critique of what is missing'),
    superfluous: z.string().describe('Critique of what is superfluous'),
})

export const questionAnswerSchema = z.object({
    answer: z.string().describe('~250 word detailed answer to the question.'),
    reflexion: critiqueSchema,
    searchQuery: z.array(z.string()).describe('1-3 search queries for researching improvements to address the critique of your current answer.')
})

export type QusetionAnswer = z.infer<typeof questionAnswerSchema>

export const graphState = Annotation.Root({
    ...MessagesAnnotation.spec,
    iteration: Annotation<number>
})