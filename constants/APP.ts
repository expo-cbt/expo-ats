export const APP_NAME = "ExpoATS"
export const APP_DOMAIN = "expoats.vercel.app"
export const APP_ADDRESS = "P.M.B. 1154, Ugbowo, Benin City, Edo State, Nigeria"
export const APP_DIRECTIONS_URL = `https://google.com/maps/search/?api=1&query=${encodeURIComponent(APP_ADDRESS)}`

export const APP = {
  name: APP_NAME,
  shortName: "ExpoATS",
  slug: "expo-ats",
  tenant: {
    name: "University of Benin (UNIBEN)",
    shortName: "UNIBEN",
    slug: "uniben",
    website: `https://uniben.edu/`,
    email: `registrar@uniben.edu`,
  },
  title: `${APP_NAME} - UNIBEN Applicant Tracking System`,
  description: `The unofficial Job Recruitment Portal and Applicant Tracking System
        (ATS) of University of Benin (UNIBEN). Our hiring process is completely FREE. No staff
        or "job agent" is authorize to collect money from any candidate to
        process applications.`,
  keywords: [
    "university of benin",
    "uniben",
    "uniben jobs",
    "uniben vacancies",
    "uniben careers",
    "uniben recruitment",
  ],
  owner: "HWP Labs",
  creator: "Emmanuel Tugbeh",
  colors: {
    purple: "#8c008c",
    purpleDark: "#632e5a",
    yellow: "#fff112",
    pink: "#e42886",
  },
  domain: APP_DOMAIN,
  website: `https://${APP_DOMAIN}`,
  email: `info@${APP_DOMAIN}`,
  emailNoReply: `no-reply@${APP_DOMAIN}`,
  tel: "2348169960927",
  telDisplay: "(234)81-6996-0927",
  telWhatsApp: "https://wa.me/2348169960927",
  address: APP_ADDRESS,
  openingHours: "Monday to Friday, 9.00 - 17.00",
  channels: {
    facebook: "https://facebook.com/share/15AmteEmS2/",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com/UniversityofBen",
    youtube: "https://youtube.com/channel/UCc35qNqGy0dAcH1TCzQbMSQ",
    linkedIn: "https://www.linkedin.com/school/1483270/admin/",
  },
  startDate: "2026-12-03",
  launchDate: "2027-01-04",
}
