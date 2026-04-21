import { HumanMessage } from "@langchain/core/messages";
import { workFlow } from "./src/graph";
import readline from "node:readline/promises";

async function main() {
  const app = workFlow.compile();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  while (true) {
    const query = await rl.question("you: ");
    if (query === "bye") break;

    console.log('\n🤔 Thinking....')
    const response = await app.invoke({
        messages: new HumanMessage(query)
    });

    console.log("=".repeat(80))
    console.log('Final answer')
    console.log("=".repeat(80))
    const lastMessage = response.messages.at(-1)?.content;
    console.log("Ai: ",JSON.parse(lastMessage as string).answer)
  }
  rl.close()
}

main();
