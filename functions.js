import {inngest} from "./inngest-client.js";
import {greeting, aicall} from "./store.js";


export const greetingFunction = inngest.createFunction(
    {
        id: "greeting-function",
        triggers: [{event: "/api/greeting"}]
    },
    async ({event, step}) => {
        await step.run("greeting", async () => {
            return greeting();
        })
    }
)

export const aiFunction = inngest.createFunction(
    {
        id: "ai-function",
        triggers: [{event: "/api/aicall"}]
    },
    async ({event, step}) => {
        await step.run("aicall", async () => {
            return aicall();
        })
    }
)