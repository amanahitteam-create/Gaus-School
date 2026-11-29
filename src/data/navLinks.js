import { PATHS } from "../routes/paths";

export const navLinks = [
  { label: "Home", to: PATHS.home },
  { label: "About Us", to: PATHS.about },
  { label: "Academics", to: PATHS.academics },
  { label: "Admissions", to: PATHS.admissions },
  { label: "Notice Board", to: PATHS.notices },
  { label: "Contact", to: PATHS.contact },
];

export const admissionInfoLink = { label: "Admission Info", to: PATHS.admissionInfo };

export const footerColumns = [
  { title: "Explore", links: [
    { label: "About Us", to: PATHS.about },
    { label: "Academics", to: PATHS.academics },
    { label: "Admissions", to: PATHS.admissions },
  ]},
  { title: "Information", links: [
    { label: "Notice Board", to: PATHS.notices },
    { label: "Latest Events", to: PATHS.events },
    { label: "Contact Us", to: PATHS.contact },
  ]},
];