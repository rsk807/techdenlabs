export const siteConfig = {
  CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "inquiry@techdenlab.com",
  LINKEDIN_URL: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/nishant-kumar-59203a77/",
  COMPANY_LINKEDIN_URL: process.env.NEXT_PUBLIC_COMPANY_LINKEDIN_URL || "https://www.linkedin.com/company/techdenlab/",
  TRAINING_FORM_URL: process.env.NEXT_PUBLIC_TRAINING_FORM_URL || "https://docs.google.com/forms/d/e/1FAIpQLScZ78aVF3rdUPctoWWzItx-KYk1mQp7vWLLZQnz-eLPjmyBYA/viewform?usp=header",
};

/**
 * Validates whether a given URL is a secure HTTPS link.
 */
export function isValidSecureUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}
