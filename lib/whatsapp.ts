// WhatsApp contact information and utilities
export const WHATSAPP_NUMBER = "8172919444"
export const WHATSAPP_COUNTRY_CODE = "+91"

// Professional message templates for different contexts
export const WHATSAPP_MESSAGES = {
  general: "Hello, I'm interested in learning more about HypeSkill and would like to connect.",
  jobSeeker: "Hello, I'm interested in registering as a job seeker on HypeSkill. Can you help me get started?",
  employer: "Hello, I'm interested in registering as an employer on HypeSkill. Can you provide more information?",
  freelancer: "Hello, I'm interested in registering as a freelancer on HypeSkill. Can you help me?",
  support: "Hello, I have a question about HypeSkill. Can you help me?",
}

/**
 * Generate WhatsApp link with message
 * @param message - The message template key or custom message
 * @returns Full WhatsApp URL
 */
export function getWhatsAppLink(
  messageKey: keyof typeof WHATSAPP_MESSAGES | "custom" = "general",
  customMessage?: string
): string {
  const message =
    messageKey === "custom" && customMessage
      ? customMessage
      : WHATSAPP_MESSAGES[messageKey as keyof typeof WHATSAPP_MESSAGES] || WHATSAPP_MESSAGES.general

  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${encodedMessage}`
}
