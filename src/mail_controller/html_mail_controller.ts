import nodemailer from 'nodemailer';
import { configs } from '../config';

const { APP_PASSWORD, USER_EMAIL } = configs;

export const send_email_html = async (
  to: string,
  subject: string,
  html: string
): Promise<any> => {
  try {
    const transporter: any = nodemailer.createTransport({
      service: 'gmail',
      port: 465,
      secure: true,
      auth: {
        user: USER_EMAIL as string,
        pass: APP_PASSWORD as string,
      },
    });

    const sentMailResponse = await transporter.sendMail({
      from: `"Esim'" <${USER_EMAIL}>`,
      to,
      subject,
      html,
    });

    console.log('📧 Email sent:', sentMailResponse.messageId);
    return sentMailResponse;
  } catch (error) {
    console.error('❌ Email not sent', error);
    throw error;
  }
};
