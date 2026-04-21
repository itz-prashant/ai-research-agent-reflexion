import { Ollama } from "@langchain/ollama"

export const llm = new Ollama({
  model: "gpt-oss:20b",
  temperature: 0,
})