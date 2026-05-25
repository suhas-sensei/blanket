import jwt from "jsonwebtoken";

import { prisma } from "../lib/prisma";
import { redis } from "../lib/redis";

export async function sendOtp(phone: string) {
  const otp = Math.floor(
    100000 + Math.random() * 900000
  ).toString();

  console.log(`[AUTH] Sending OTP to ${phone}`);

  await redis.set(
    `otp:${phone}`,
    otp,
    "EX",
    300
  );

  console.log(`[AUTH] OTP for ${phone}: ${otp}`);

  return true;
}

export async function verifyOtp(
  phone: string,
  otp: string
) {
  console.log(`[AUTH] Verifying OTP for ${phone}`);

  const storedOtp = await redis.get(`otp:${phone}`);

  if (!storedOtp) {
    console.log(
      `[AUTH] OTP expired for ${phone}`
    );

    throw new Error("OTP expired");
  }

  if (storedOtp !== otp) {
    console.log(
      `[AUTH] Invalid OTP attempt for ${phone}`
    );

    throw new Error("Invalid OTP");
  }

  let user = await prisma.user.findUnique({
    where: {
      phone
    }
  });

  if (!user) {
    console.log(
      `[AUTH] Creating new user for ${phone}`
    );

    user = await prisma.user.create({
      data: {
        phone
      }
    });
  }

  await redis.del(`otp:${phone}`);

  const token = jwt.sign(
    {
      userId: user.id,
      phone: user.phone
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d"
    }
  );

  console.log(
    `[AUTH] Login successful for ${phone}`
  );

  return {
    token,
    user
  };
}