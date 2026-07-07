
import { MailKite } from 'mailkite'
import 'dotenv/config'

const mailKite = new MailKite({
  apiKey: process.env.MAILKITE_API_KEY || ''
})

const emailProps = {
    to: 'bucabay@gmail.com',
    from: 'bucabay@gmail.com',
    subject: 'Hello from Hono and MailKite',
    text: 'This is a test email sent from Hono and MailKite.'
  }
  const result = await mailKite.send(emailProps) 

  console.log('Email sent:', {
    emailProps,
    result
  })
