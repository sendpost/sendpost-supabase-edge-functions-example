# SendPost Supabase Edge Functions Example

A Supabase Edge Functions example demonstrating how to send emails using the SendPost API with Deno runtime.

## Prerequisites

- Supabase account (free tier works)
- Supabase CLI
- SendPost Sub-Account API Key

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/sendpost/sendpost-supabase-edge-functions-example.git
   cd sendpost-supabase-edge-functions-example
   ```

2. **Install Supabase CLI (if not installed)**
   ```bash
   npm install -g supabase
   ```

3. **Login to Supabase**
   ```bash
   supabase login
   ```

4. **Link to your Supabase project**
   ```bash
   supabase link --project-ref your-project-ref
   ```

5. **Set environment variables**
   ```bash
   supabase secrets set SENDPOST_API_KEY=your_api_key
   ```

6. **Run locally**
   ```bash
   supabase functions serve send-email
   ```

7. **Test the API**
   ```bash
   curl -X POST http://localhost:54321/functions/v1/send-email \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_ANON_KEY" \
     -d '{
       "to": "recipient@example.com",
       "subject": "Hello from Supabase Edge Functions",
       "htmlBody": "<h1>Hello World!</h1><p>This email was sent from Supabase Edge Functions.</p>"
     }'
   ```

8. **Deploy to production**
   ```bash
   supabase functions deploy send-email
   ```

## Project Structure

```
supabase-edge-functions/
├── supabase/
│   └── functions/
│       └── send-email/
│           └── index.ts
└── README.md
```

## API Endpoint

### POST /functions/v1/send-email
Send an email using SendPost.

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Email Subject",
  "htmlBody": "<h1>HTML content</h1>",
  "textBody": "Plain text content (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "messageId": "msg_xxx"
}
```

## Environment Variables (Secrets)

| Variable | Description |
|----------|-------------|
| `SENDPOST_API_KEY` | Your SendPost Sub-Account API Key |
| `SENDPOST_FROM_EMAIL` | Default sender email (optional) |
| `SENDPOST_FROM_NAME` | Default sender name (optional) |

## Documentation

- [SendPost Documentation](https://sendpost.io/docs)
- [Supabase Edge Functions Documentation](https://supabase.com/docs/guides/functions)
- [Deno Documentation](https://deno.land/manual)

## License

MIT
