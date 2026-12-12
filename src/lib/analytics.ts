// Google Analytics runs only on the production deployment, never in local dev or Vercel previews.
export const GA_ID = process.env.VERCEL_ENV === 'production' ? 'G-6CBB2M6CTJ' : undefined;
