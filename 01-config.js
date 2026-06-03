import dotenv from "dotenv"; 
dotenv.config();
import Anthropic from "@anthropic-ai/sdk";
const API = process.env.ANTHROPIC_API_KEY;


export const apiChecker = () => {
    if (!API) {
        throw new Error("API key is missing. Please set the ANTHROPIC_API_KEY environment variable.");
        console.error("API key is missing. Please set the ANTHROPIC_API_KEY environment variable.");

    }
};


export const checkAnthropic = async () => {
    const anthropic = (await import("@anthropic-ai/sdk")).default;
    const client = new Anthropic({
        apiKey: API,
    })

    if (!client) {
        throw new Error("Failed to initialize the Anthropic client. Please check your API key and network connection.");
    }
    console.log("Anthropic client initialized successfully.");
    return client;
}

