import {Inngest} from "inngest";
import {anthropic} from "@inngest/ai/models";

export const inngest = new Inngest({
    id: "inngest-ai",
    isDev: true,              // ✅ Add this
    devServerHost: "http://localhost:8288",  
})

// export const anthropicClient = anthropic({
//     apiKey: process.env.ANTHROPIC_API_KEY,
//     model: "claude-2",
//     maxTokens: 300,
// })