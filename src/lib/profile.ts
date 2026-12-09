/** The JSON the site serves at /api/hafeez/<view>, and that the hero's API card fetches. */

export const EMAIL = "mahhmmedhafeez@gmail.com"
export const PHONE = "+91 80737 37525"
export const LINKEDIN = "https://linkedin.com/in/mahhmmed-hafeez-mulla-5605621a2/"
export const CV = "/assets/Hafeez_mulla_CV.pdf"

export const API_VIEWS = {
  profile: {
    name: "Mahhmmed Hafeez Mulla",
    role: "Backend Developer",
    experience: "3+ years",
    based_in: "India",
    current: "Tullu Technologies LLC",
    open_to_work: "freelance",
    building: "Sahaya 24x7",
  },
  stack: {
    runtime: "Node.js",
    framework: "Express.js",
    databases: ["MongoDB", "Firestore"],
    cloud: ["Firebase", "Azure"],
    tools: ["Git", "Postman", "Hoppscotch"],
  },
  contact: {
    email: EMAIL,
    phone: PHONE,
    linkedin: "in/mahhmmed-hafeez-mulla",
    cv: CV,
  },
} as const

export type ApiView = keyof typeof API_VIEWS
