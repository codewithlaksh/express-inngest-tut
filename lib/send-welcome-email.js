import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email) {
    const { data, error } = await resend.emails.send({
        from: "Lakshyaraj <ytvideo@resend.dev>",
        to: [email],
        subject: "Welcome email",
        html: `<h3>Hey ${email}, welcome to the website!</h3>`
    });

    if (error) {
        throw error;
    } else {
        return data;
    }
}