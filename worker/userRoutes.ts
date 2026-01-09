import { Hono } from "hono";
import { Env } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    app.get('/api/test', (c) => c.json({ success: true, data: { name: 'this works' }}));
    // Handle portfolio contact form submissions
    app.post('/api/contact', async (c) => {
        try {
            const body = await c.req.json();
            const { name, email, message } = body;
            // Simple server-side validation
            if (!name || !email || !message) {
                return c.json({ 
                    success: false, 
                    error: "Missing required fields: name, email, and message are all required." 
                }, 400);
            }
            // In a real production app, you would integrate with SendGrid, Resend, or EmailJS here.
            // For this portfolio, we simulate a successful submission and log the data.
            console.log(`[CONTACT FORM SUBMISSION] From: ${name} (${email})`);
            console.log(`[MESSAGE]: ${message}`);
            return c.json({ 
                success: true, 
                message: "Thank you for reaching out! Your message has been received." 
            });
        } catch (error) {
            console.error('[CONTACT API ERROR]', error);
            return c.json({ 
                success: false, 
                error: "Failed to process the message. Please try again later." 
            }, 500);
        }
    });
}