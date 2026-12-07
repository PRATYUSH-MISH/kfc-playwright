import dotenv from 'dotenv';
dotenv.config();

const phone = process.env.TEST_PHONE ?? '6000000001';
if (!/^6\d{9}$/.test(phone)) {
  throw new Error(`TEST_PHONE must be 10 digits starting with 6, got "${phone}"`);
}

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://uat-dc-kfc-in-olo-ui.dilcomcognizantnxtgen.com',
  phone,
  otp: process.env.TEST_OTP ?? '3487',
  email: process.env.TEST_EMAIL ?? 'testexample@yopmail.com',
};
