import {checkAnthropic} from "./01-config.js";

const client = await checkAnthropic();
const model = "claude-opus-4-8"

const role_Engineer = "Hitesh Choudhary"



export function greeting() {
    console.log("Hello from the greeting function!");
    return "Hello from the greeting function!";
}

export async function aicall() {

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
    return response;
}
