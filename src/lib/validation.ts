import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters for your name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(120, 'Email must be 120 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(140, 'Subject must be 140 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters so I have enough context.')
    .max(2500, 'Message must be 2500 characters or fewer.'),
  // Hidden honeypot field for automated spam bots
  website: z.string().max(0, 'Spam detected.').optional().or(z.literal('')),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
