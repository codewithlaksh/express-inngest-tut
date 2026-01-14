import { Inngest } from "inngest";
import { sendWelcomeEmail } from "../lib/send-welcome-email.js";

export const inngest = new Inngest({
    id: "express-inngest-tut"
});

const apiHello = inngest.createFunction(
    { id: "express-inngest-tut-fn1" },
    { event: "test/api.hello" },
    async ({ event, step }) => {
        await step.sleep("wait-a-moment", "1s");
        return { message: "Subscribe to " + event.data.channel_name };
    }
);

const sendWelcomeEmailEvent = inngest.createFunction(
    { id: "express-inngest-tut-fn2" },
    { event: "auth/api.signup" },
    async ({ event, step }) => {
        await step.run("send-the-user-a-welcome-email", async () => {
            try {
                await sendWelcomeEmail(event.data.email);
            } catch (error) {
                throw error;
            }
        })
    }
)

export const functions = [apiHello, sendWelcomeEmailEvent];