"use server"

import { EmailContent, EmailProductInfo, NotificationType } from '@/types';
import nodemailer from 'nodemailer';

const Notification = {
  WELCOME: 'WELCOME',
  CHANGE_OF_STOCK: 'CHANGE_OF_STOCK',
  LOWEST_PRICE: 'LOWEST_PRICE',
  THRESHOLD_MET: 'THRESHOLD_MET',
}

export async function generateEmailBody(
  product: EmailProductInfo,
  type: NotificationType
) {
  const THRESHOLD_PERCENTAGE = 40;
  // Shorten the product title
  const shortenedTitle =
    product.title.length > 20
      ? `${product.title.substring(0, 20)}...`
      : product.title;

  let subject = "";
  let body = "";

  switch (type) {
    case Notification.WELCOME:
      subject = `Welcome to Price Tracking for ${shortenedTitle}`;
      body = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 30px; border-radius: 15px 15px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🦅 Welcome to PriceHawk!</h1>
          </div>
          <div style="background-color: #f8f9fa; padding: 30px; border-radius: 0 0 15px 15px;">
            <p style="font-size: 16px; color: #333;">You are now tracking <strong>${product.title}</strong>.</p>
            <p style="font-size: 14px; color: #666;">We'll notify you when:</p>
            <ul style="color: #555; line-height: 1.8;">
              <li>📉 The price drops to its lowest</li>
              <li>🏷️ There's a significant discount</li>
              <li>📦 The product is back in stock</li>
            </ul>
            <div style="text-align: center; margin-top: 25px;">
              <a href="${product.url}" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">View Product</a>
            </div>
          </div>
        </div>
      `;
      break;

    case Notification.CHANGE_OF_STOCK:
      subject = `🎉 ${shortenedTitle} is now back in stock!`;
      body = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); padding: 30px; border-radius: 15px 15px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">📦 Back in Stock!</h1>
          </div>
          <div style="background-color: #f8f9fa; padding: 30px; border-radius: 0 0 15px 15px;">
            <h2 style="color: #333; margin-top: 0;">${product.title}</h2>
            <p style="font-size: 16px; color: #555;">Great news! This product is now available again. Grab yours before they run out!</p>
            <div style="text-align: center; margin-top: 25px;">
              <a href="${product.url}" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">Buy Now</a>
            </div>
          </div>
        </div>
      `;
      break;

    case Notification.LOWEST_PRICE:
      subject = `🔥 Lowest Price Alert for ${shortenedTitle}`;
      body = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 30px; border-radius: 15px 15px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">📉 Lowest Price Ever!</h1>
          </div>
          <div style="background-color: #f8f9fa; padding: 30px; border-radius: 0 0 15px 15px;">
            <h2 style="color: #333; margin-top: 0;">${product.title}</h2>
            <p style="font-size: 16px; color: #555;">This product has reached its <strong>all-time lowest price</strong>! Don't miss this opportunity!</p>
            <div style="text-align: center; margin-top: 25px;">
              <a href="${product.url}" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">Grab the Deal</a>
            </div>
          </div>
        </div>
      `;
      break;

    case Notification.THRESHOLD_MET:
      subject = `💰 Discount Alert for ${shortenedTitle}`;
      body = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); padding: 30px; border-radius: 15px 15px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🏷️ Big Discount Alert!</h1>
          </div>
          <div style="background-color: #f8f9fa; padding: 30px; border-radius: 0 0 15px 15px;">
            <h2 style="color: #333; margin-top: 0;">${product.title}</h2>
            <p style="font-size: 16px; color: #555;">Amazing! This product now has a discount of more than <strong>${THRESHOLD_PERCENTAGE}%</strong>!</p>
            <div style="text-align: center; margin-top: 25px;">
              <a href="${product.url}" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">Shop Now</a>
            </div>
          </div>
        </div>
      `;
      break;

    default:
      throw new Error("Invalid notification type.");
  }

  return { subject, body };
}

// Create transporter with environment variables
const createTransporter = () => {
  const emailUser = process.env.EMAIL_USER;
  const emailPassword = process.env.EMAIL_PASSWORD;

  if (!emailUser || !emailPassword) {
    console.warn('⚠️ Email credentials not configured. Email notifications will not work.');
    return null;
  }

  // Detect email service based on email domain
  const emailDomain = emailUser.split('@')[1]?.toLowerCase() || '';

  let service = 'gmail'; // Default to Gmail
  if (emailDomain.includes('outlook') || emailDomain.includes('hotmail')) {
    service = 'hotmail';
  } else if (emailDomain.includes('yahoo')) {
    service = 'yahoo';
  }

  return nodemailer.createTransport({
    pool: true,
    service,
    auth: {
      user: emailUser,
      pass: emailPassword,
    },
    maxConnections: 1,
  });
};

export const sendEmail = async (emailContent: EmailContent, sendTo: string[]) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.error('❌ Email transporter not configured. Skipping email send.');
    return;
  }

  const emailUser = process.env.EMAIL_USER;

  const mailOptions = {
    from: `PriceHawk <${emailUser}>`,
    to: sendTo,
    html: emailContent.body,
    subject: emailContent.subject,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', info.messageId);
    return info;
  } catch (error: any) {
    console.error('❌ Failed to send email:', error.message);
    throw error;
  }
};