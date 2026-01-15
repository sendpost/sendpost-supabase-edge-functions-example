import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const SENDPOST_API_URL = 'https://api.sendpost.io/api/v1';
const SENDPOST_API_KEY = Deno.env.get('SENDPOST_API_KEY') || '';
const SENDPOST_FROM_EMAIL = Deno.env.get('SENDPOST_FROM_EMAIL') || 'hello@playwithsendpost.io';
const SENDPOST_FROM_NAME = Deno.env.get('SENDPOST_FROM_NAME') || 'SendPost';

interface EmailRequest {
  to: string;
  subject: string;
  htmlBody: string;
  textBody?: string;
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { to, subject, htmlBody, textBody }: EmailRequest = await req.json();

    if (!to || !subject || !htmlBody) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Missing required fields: to, subject, htmlBody',
        }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (!SENDPOST_API_KEY) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'SENDPOST_API_KEY not configured',
        }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    // Prepare email message
    const emailMessage = {
      from: {
        email: SENDPOST_FROM_EMAIL,
        name: SENDPOST_FROM_NAME,
      },
      to: [{ email: to }],
      subject,
      htmlBody,
      textBody: textBody || htmlBody.replace(/<[^>]*>/g, ''),
      trackOpens: true,
      trackClicks: true,
    };

    // Send email via SendPost API
    const response = await fetch(`${SENDPOST_API_URL}/subaccount/email/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-SubAccount-ApiKey': SENDPOST_API_KEY,
      },
      body: JSON.stringify(emailMessage),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`SendPost API error: ${error}`);
    }

    const result: any = await response.json();

    return new Response(
      JSON.stringify({
        success: true,
        messageId: result[0]?.messageId || result.messageId,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  } catch (error) {
    console.error('SendPost error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }
});
