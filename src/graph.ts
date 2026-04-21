import { StateGraph, type GraphNode } from "@langchain/langgraph";
import { graphState, questionAnswerSchema } from "./state";
import { groqllm } from "./model";
import { AIMessage, SystemMessage } from "@langchain/core/messages";
import { searchExecutor } from "./tools";

const responder: GraphNode<typeof graphState> = async (state) => {
  const currentDateTime = new Date().toLocaleString("sv-SE");

  const SYSTEM_PROMPT = `You are an expert researcher.
Current time: ${currentDateTime}

1. Provide a detailed ~250 word answer.
2. Reflect and critique your answer. Be severe to maximize improvement.
3. Recommend max 3 search queries to research information and improve your answer.`;

    // const llmStructure = llm.withStructuredOutput(questionAnswerSchema)
    const llmStructure = groqllm.withStructuredOutput(questionAnswerSchema)

    const repsonse = await llmStructure.invoke([
        new SystemMessage(SYSTEM_PROMPT),
        ...state.messages,
        new SystemMessage(`Reflect on the user's original question and the action taken thus far. Respond using structured output`),
    ])
  return {
    messages: [new AIMessage(JSON.stringify(repsonse))]
  };
};


const workFlow = new StateGraph(graphState)
    .addNode('responder', responder)
    .addNode('searchExecutor', searchExecutor)