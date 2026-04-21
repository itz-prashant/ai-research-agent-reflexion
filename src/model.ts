import { Ollama } from "@langchain/ollama"
import { ChatGroq } from "@langchain/groq"

export const llm = new Ollama({
  model: "gpt-oss:20b",
  temperature: 0,
})

export const groqllm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
})