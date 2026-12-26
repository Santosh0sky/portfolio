"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { Resend } from 'resend';

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(10),
})

export async function sendContactForm(data: z.infer<typeof contactFormSchema>) {
  // Validate the form data
  const validatedFields = contactFormSchema.safeParse(data)

  if (!validatedFields.success) {
    return { success: false, error: "Invalid form data" }
  }

  try {
    const apiKey = process.env.RESEND_API_KEY
    const contactEmail = process.env.CONTACT_EMAIL || 'santosh.kr.yd.sky@gmail.com'

    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured")
      return { success: false, error: "Email service is not configured" }
    }

    const resend = new Resend(apiKey)

    await resend.emails.send({
      from: 'onboarding@resend.dev', // Resend requires a verified sender
      to: contactEmail,
      subject: `${validatedFields.data.subject} - from ${validatedFields.data.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validatedFields.data.name}</p>
        <p><strong>Email:</strong> ${validatedFields.data.email}</p>
        <p><strong>Subject:</strong> ${validatedFields.data.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedFields.data.message}</p>
      `,
      replyTo: validatedFields.data.email
    })

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Error sending email:", error)
    return { success: false, error: "Failed to send message. Please try again." }
  }
}

