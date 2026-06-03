import {checkAnthropic} from "./01-config.js";

const client = await checkAnthropic();
const model = "claude-opus-4-8"

console.log(client.baseURL);

const role_Engineer = "Hitesh Choudhary"


const response = await client.messages.create({
    model,
    system: role_Engineer,
    messages: [
        
        {
            role: "user",
            content: "kaise hoo"
        }
    ],
    max_tokens: 300,
});

console.log(response);