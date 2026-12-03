/** A short temporary password. Left out letters and digits that look alike (0, o, 1, l, i). */
export function makeTempPassword() {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  return Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => alphabet[b % alphabet.length]).join("");
}
