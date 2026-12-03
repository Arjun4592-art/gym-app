export const CODE_WINDOW_SECONDS = 60;

/** The minute number the front-desk code is made from. */
export const minuteOf = (ms: number) => Math.floor(ms / (CODE_WINDOW_SECONDS * 1000));

/**
 * Six digits that change every minute. A real server makes this with a secret key, so it cannot be worked out.
 * Here it is a plain formula, which is enough to try the screens.
 */
export const codeFor = (minute: number) => String(((minute * 7919 + 104729) % 900000) + 100000);

/** A code is accepted for the current minute and the one before, so a slow typist is not locked out. */
export const isValidCode = (input: string, ms = Date.now()) => {
  const clean = input.replace(/\D/g, "");
  const minute = minuteOf(ms);
  return clean === codeFor(minute) || clean === codeFor(minute - 1);
};
