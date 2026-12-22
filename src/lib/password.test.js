/** @jest-environment node */
import { webcrypto } from "crypto";
import { TextEncoder } from "util";
import { hashPassword, verifyPassword } from "./password";

beforeAll(() => {
  if (!global.crypto) global.crypto = webcrypto;
  if (!global.TextEncoder) global.TextEncoder = TextEncoder;
});

it("verifies the right password only, and salts every hash", async () => {
  const first = await hashPassword("Passw0rd!");
  const second = await hashPassword("Passw0rd!");

  expect(JSON.stringify(first)).not.toContain("Passw0rd!");
  expect(first.passwordHash).not.toBe(second.passwordHash);
  expect(await verifyPassword("Passw0rd!", first)).toBe(true);
  expect(await verifyPassword("passw0rd!", first)).toBe(false);
});
