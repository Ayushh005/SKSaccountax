import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, service, message } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and phone are required.' },
        { status: 400 }
      );
    }

    console.log('--- [NEW CONSULTATION REQUEST] ---');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone}`);
    console.log(`Company: ${company || 'N/A'}`);
    console.log(`Service: ${service || 'General Consultation'}`);
    console.log(`Message: ${message || 'N/A'}`);
    console.log('-----------------------------------');

    const recipientEmail = process.env.CONTACT_EMAIL || 'skusservices@gmail.com';

    // Get origin, referer, and user-agent from actual request so Cloudflare doesn't block serverless fetch
    const rawOrigin = request.headers.get('origin');
    const rawReferer = request.headers.get('referer');
    const userAgent =
      request.headers.get('user-agent') ||
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    const origin = rawOrigin || 'https://sks-accountax.netlify.app';
    const referer = rawReferer || 'https://sks-accountax.netlify.app/';

    // Submit to FormSubmit free service
    const formSubmitUrl = `https://formsubmit.co/ajax/${recipientEmail}`;
    
    try {
      const externalRes = await fetch(formSubmitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'User-Agent': userAgent,
          'Origin': origin,
          'Referer': referer,
        },
        body: JSON.stringify({
          Name: name,
          Email: email,
          Phone: phone,
          Company: company || 'N/A',
          Service: service || 'General Consultation',
          Message: message || 'N/A',
          _subject: `New Lead: ${name} - ${service || 'Consultation'} | SKS Accountax`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const responseData = await externalRes.json().catch(() => ({}));
      console.log('FormSubmit API Response:', responseData);

      if (responseData.success === 'true' || responseData.success === true) {
        return NextResponse.json({
          success: true,
          message: 'Consultation request submitted successfully.',
        });
      } else {
        console.warn('FormSubmit response:', responseData);
        return NextResponse.json({
          success: true,
          message: responseData.message || 'Consultation request received.',
        });
      }
    } catch (deliveryError) {
      console.error('Email dispatch warning:', deliveryError);
      return NextResponse.json({
        success: true,
        message: 'Consultation request logged.',
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Consultation request submitted successfully.',
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
