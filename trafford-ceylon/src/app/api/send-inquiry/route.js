import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();

  const { name, company, email, phone, inquiry, message } = body;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"Trafford Inquiry" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_RECEIVER,
    subject: "🔔 New Inquiry Alert - Trafford Ceylon",
    html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Inquiry Modal - Trafford Ceylon</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          margin: 0;
          padding: 20px;
         
          min-height: 100vh;
        }
        .modal-overlay {
          background: transparent;
          padding: 40px 20px;
          border-radius: 15px;
          max-width: 650px;
          margin: 0 auto;
        }
        .modal-container {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border: 2px solid #E2CB29;
          position: relative;
        }
        .modal-header {
          background: linear-gradient(135deg, #3A6802 0%, #4a7a02 100%);
          color: white;
          padding: 15px 20px;
          position: relative;
          text-align: center;
        }
       
        .modal-title {
          margin: 0;
          font-size: 24px;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .modal-subtitle {
          margin: 8px 0 0 0;
          font-size: 14px;
          opacity: 0.9;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .modal-body {
          padding: 30px;
          background: #fafbfc;
        }
        .alert-banner {
          background: linear-gradient(90deg, #E2CB29 0%, #f4d03f 100%);
          color: #333;
          padding: 12px 20px;
          border-radius: 8px;
          margin-bottom: 25px;
          text-align: center;
          font-weight: bold;
          box-shadow: 0 2px 8px rgba(226, 203, 41, 0.3);
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        .form-field {
          background: #f3f4f6; 
          border-radius: 8px;
          padding: 15px;
          border: 1px solid #e1e8ed;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }
        .form-field:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transform: translateY(-1px);
        }
        .form-field.full-width {
          grid-column: 1 / -1;
        }
        .field-label {
          font-size: 12px;
          font-weight: bold;
          color: #3A6802;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
          display: block;
        
        }
        .field-value {
          font-size: 16px;
          color: #2c3e50;
          font-weight: 500;
          word-wrap: break-word;
        }
        .field-value.email {
          color: #3A6802;
          text-decoration: none;
        }
        .field-value.phone {
          color: #3A6802;
          text-decoration: none;
        }
        .message-box {
          background: white;
          border-radius: 8px;
          padding: 20px;
          border: 1px solid #e1e8ed;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          margin-top: 10px;
        }
        .message-content {
          font-size: 15px;
          line-height: 1.6;
          color: #2c3e50;
          white-space: pre-wrap;
          word-wrap: break-word;
          min-height: 60px;
          background: #f8f9fa;
          padding: 15px;
          border-radius: 6px;
          border-left: 4px solid #E2CB29;
        }
        .priority-tag {
          display: inline-block;
          background: #dc3545;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: bold;
          text-transform: uppercase;
          margin-left: 10px;
          animation: pulse 2s infinite;
        }
        .inquiry-type {
          background: #3A6802;
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: bold;
          text-transform: capitalize;
          display: inline-block;
        }
        .timestamp-box {
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          margin-bottom: 25px;
          font-size: 14px;
        }
        .action-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 2px dashed #e1e8ed;
        }
        .btn {
          padding: 12px 24px;
          border-radius: 25px;
          text-decoration: none;
          font-weight: bold;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
        }
        .btn-primary {
          background: transparent;
          color: white;
          border: 2px solid #3A6802;
        }
        .btn-secondary {
          background: transparent;
          color: #3A6802;
          border: 2px solid #3A6802;
        }
        .modal-footer {
          background: #2c3e50;
          color: white;
          padding: 20px 30px;
          text-align: center;
          font-size: 13px;
        }
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
        @media only screen and (max-width: 600px) {
          .modal-overlay {
            padding: 20px 10px;
          }
          .form-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }
          .modal-body {
            padding: 20px 15px;
          }
          .action-buttons {
            flex-direction: column;
          }
        }
      </style>
    </head>
    <body>
      <div class="modal-overlay">
        <div class="modal-container">
          <!-- Modal Header -->
          <div class="modal-header">
            <h1 class="modal-title">
              🔔 New Inquiry Alert
            </h1>
          </div>

          <!-- Modal Body -->
          <div class="modal-body">

            <!-- Timestamp -->
            <div class="timestamp-box">
              <strong>📅 Received:</strong> ${new Date().toLocaleString(
                "en-US",
                {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZoneName: "short",
                }
              )}
            </div>

            <!-- Contact Information Grid -->
            <div class="form-grid">
                <div class="form-field">
                    <div style="display: grid; grid-template-columns: 160px 1fr;">
                    <div style="background: #f3f4f6; padding: 10px 12px; border-radius: 6px 0 0 6px;">
                        <span class="field-label">👤 Full Name</span>
                    </div>
                    <div style="background: white; padding: 10px 12px; border-radius: 0 6px 6px 0;">
                        <div class="field-value">${name || "Not provided"}</div>
                    </div>
                    </div>
                </div>

                <div class="form-field">
                    <div style="display: grid; grid-template-columns: 160px 1fr;">
                    <div style="background: #f3f4f6; padding: 10px 12px; border-radius: 6px 0 0 6px;">
                        <span class="field-label">🏢 Company</span>
                    </div>
                    <div style="background: white; padding: 10px 12px; border-radius: 0 6px 6px 0;">
                        <div class="field-value">${company || "Not provided"}</div>
                    </div>
                    </div>
                </div>

                <div class="form-field">
                    <div style="display: grid; grid-template-columns: 160px 1fr;">
                    <div style="background: #f3f4f6; padding: 10px 12px; border-radius: 6px 0 0 6px;">
                        <span class="field-label">📧 Email Address</span>
                    </div>
                    <div style="background: white; padding: 10px 12px; border-radius: 0 6px 6px 0;">
                        <a href="mailto:${email}" class="field-value email">${email}</a>
                    </div>
                    </div>
                </div>

                <div class="form-field">
                    <div style="display: grid; grid-template-columns: 160px 1fr;">
                    <div style="background: #f3f4f6; padding: 10px 12px; border-radius: 6px 0 0 6px;">
                        <span class="field-label">📞 Phone Number</span>
                    </div>
                    <div style="background: white; padding: 10px 12px; border-radius: 0 6px 6px 0;">
                        <a href="tel:${phone}" class="field-value phone">${phone}</a>
                    </div>
                    </div>
                </div>
                </div>

              <div class="form-field full-width">
                <span class="field-label"> Nature of Inquiry</span>
                <div class="field-value">
                  <span class="inquiry-type">${
                    inquiry || "General Inquiry"
                  }</span>
                </div>
              </div>
            </div>

            <!-- Message Section -->
            <div class="form-field full-width">
              <span class="field-label">💬 Customer Message</span>
              <div class="message-box">
                <div class="message-content">
                  ${message || "No message provided"}
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="action-buttons">
              <a href="mailto:${email}" class="btn btn-primary">
                📧 Reply Now
              </a>
              <a href="tel:${phone}" class="btn btn-secondary">
                📞 Call Customer
              </a>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="modal-footer">
            <p style="margin: 0;">
              <strong>🍃 Trafford Ceylon</strong> | Premium Ceylon Tea Supplier<br>
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `,
  };
  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending mail:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
