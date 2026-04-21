import type { GraphNode } from "@langchain/langgraph"
import type { graphState, QusetionAnswer } from "./state"
import { TavilySearch } from "@langchain/tavily"
import { HumanMessage, type AIMessage } from "@langchain/core/messages"

const tavilySearch = new TavilySearch({
    maxResults: 2
})

export const searchExecutor: GraphNode<typeof graphState> = async (state)=>{

    const lastMessage = state.messages.at(-1) as AIMessage
    const parsed = JSON.parse(lastMessage.content as string) as QusetionAnswer

    const searchResult = await tavilySearch.batch(parsed.searchQuery.map((query) => ({query})))

    const cleanedResult = []

    for (let i = 0; i<parsed.searchQuery.length; i++){
        const query = parsed.searchQuery[i]
        const searchInput = searchResult[i]

        const results = searchInput?.results || []

        for (const result of results){
            cleanedResult.push({
                query: query,
                cotent: result.content || [],
                url: result.url || ""
            })
        }
    }

    return {
        messages : [new HumanMessage(JSON.stringify({searchResults: cleanedResult}))]
    }
}