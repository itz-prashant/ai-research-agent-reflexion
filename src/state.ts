import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

export const grphState = Annotation.Root({
    ...MessagesAnnotation.spec
})