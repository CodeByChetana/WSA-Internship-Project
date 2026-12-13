import Groq from "groq-sdk";
import dotenv from "dotenv"

dotenv.config();

let groq;

const getGroqClient = () => {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        throw new Error("GROQ_API_KEY is missing. Add it to backend/.env to use AI features.");
    }

    if (!groq) {
        groq = new Groq({ apiKey });
    }

    return groq;
};

export default getGroqClient;