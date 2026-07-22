import { NextResponse } from 'next/server';

const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const response = await fetch(`${backendUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, company, message }),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: result?.error || 'Failed to save contact message' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thanks! Your message was saved successfully.',
      data: result?.data || null,
    });
  } catch (error) {
    console.error('Contact form forwarding failed:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to save the message right now. Please try again later.' },
      { status: 500 }
    );
  }
}
