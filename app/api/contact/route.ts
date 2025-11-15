import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create transporter using SMTP
    // Note: For production, use environment variables for credentials
    // Gmail requires an App Password (not regular password)
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER || 'futuretechsystemsltd@gmail.com',
        pass: process.env.SMTP_PASSWORD || process.env.APP_PASSWORD, // Use Gmail App Password
      },
    });

    // Format subject for better readability
    const formattedSubject = subject.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase());

    // Email content
    const mailOptions = {
      from: process.env.SMTP_USER || 'futuretechsystemsltd@gmail.com',
      to: 'futuretechsystemsltd@gmail.com',
      cc: 'miannavid131@yahoo.com',
      subject: `Future Tech Systems Ltd: ${formattedSubject}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Contact Form Submission</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f5f5;">
            <tr>
              <td align="center" style="padding: 40px 20px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #a5228e 0%, #8b1a77 100%); padding: 40px 30px; text-align: center;">
                      <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; letter-spacing: 0.5px;">
                        Future Tech Systems Limited
                      </h1>
                      <p style="margin: 10px 0 0 0; color: #f0f0f0; font-size: 16px;">
                        New Contact Form Submission
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px 30px;">
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                        <!-- Service/Subject -->
                        <tr>
                          <td style="padding-bottom: 25px;">
                            <div style="background-color: #f8f4f7; border-left: 4px solid #a5228e; padding: 15px 20px; border-radius: 4px;">
                              <p style="margin: 0; color: #666; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">
                                Service / Subject
                              </p>
                              <p style="margin: 5px 0 0 0; color: #333; font-size: 18px; font-weight: 600;">
                                ${formattedSubject}
                              </p>
                            </div>
                          </td>
                        </tr>
                        
                        <!-- Contact Information -->
                        <tr>
                          <td style="padding-bottom: 30px;">
                            <h2 style="margin: 0 0 20px 0; color: #333; font-size: 20px; font-weight: 600; border-bottom: 2px solid #e5e5e5; padding-bottom: 10px;">
                              Contact Information
                            </h2>
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                              <tr>
                                <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
                                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                    <tr>
                                      <td width="120" style="padding-right: 15px; vertical-align: top;">
                                        <p style="margin: 0; color: #666; font-size: 14px; font-weight: 600;">
                                          Name:
                                        </p>
                                      </td>
                                      <td style="vertical-align: top;">
                                        <p style="margin: 0; color: #333; font-size: 14px;">
                                          ${name}
                                        </p>
                                      </td>
                                    </tr>
                                  </table>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
                                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                    <tr>
                                      <td width="120" style="padding-right: 15px; vertical-align: top;">
                                        <p style="margin: 0; color: #666; font-size: 14px; font-weight: 600;">
                                          Email:
                                        </p>
                                      </td>
                                      <td style="vertical-align: top;">
                                        <p style="margin: 0; color: #333; font-size: 14px;">
                                          <a href="mailto:${email}" style="color: #a5228e; text-decoration: none;">${email}</a>
                                        </p>
                                      </td>
                                    </tr>
                                  </table>
                                </td>
                              </tr>
                              ${phone ? `
                              <tr>
                                <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
                                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                    <tr>
                                      <td width="120" style="padding-right: 15px; vertical-align: top;">
                                        <p style="margin: 0; color: #666; font-size: 14px; font-weight: 600;">
                                          Phone:
                                        </p>
                                      </td>
                                      <td style="vertical-align: top;">
                                        <p style="margin: 0; color: #333; font-size: 14px;">
                                          <a href="tel:${phone.replace(/\s/g, '')}" style="color: #a5228e; text-decoration: none;">${phone}</a>
                                        </p>
                                      </td>
                                    </tr>
                                  </table>
                                </td>
                              </tr>
                              ` : ''}
                            </table>
                          </td>
                        </tr>
                        
                        <!-- Message -->
                        <tr>
                          <td>
                            <h2 style="margin: 0 0 20px 0; color: #333; font-size: 20px; font-weight: 600; border-bottom: 2px solid #e5e5e5; padding-bottom: 10px;">
                              Message
                            </h2>
                            <div style="background-color: #fafafa; border: 1px solid #e5e5e5; border-radius: 6px; padding: 20px;">
                              <p style="margin: 0; color: #333; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f8f8f8; padding: 25px 30px; text-align: center; border-top: 1px solid #e5e5e5;">
                      <p style="margin: 0; color: #999; font-size: 12px; line-height: 1.5;">
                        This email was automatically sent from the<br>
                        <strong style="color: #a5228e;">Future Tech Systems Limited</strong> contact form.<br>
                        <span style="color: #bbb;">Please reply directly to this email to contact the sender.</span>
                      </p>
                      <p style="margin: 15px 0 0 0; color: #999; font-size: 11px;">
                        Suite No.6, 1st Floor 161-163 Staines Rd, Hounslow, TW3 3JZ
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
      replyTo: email,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}

