import { site } from "@/lib/site";

// Government registrations shown on the About page. The images in public/images/certificates/
// are page 1 of each certificate only. Do not add the other pages: the GST annexure has the
// proprietor's photo, and page 2 of the Udyam certificate has the bank account, PAN and
// turnover. On the Udyam page the email (a tax consultant's) and social category are
// blacked out.
export type Certificate = {
  slug: string;
  title: string;
  number: string;
  issuer: string;
  detail: string;
  image: string;
  width: number;
  height: number;
  verifyHref: string;
  verifyLabel: string;
};

export const certificates: Certificate[] = [
  {
    slug: "gst",
    title: "GST Registration",
    number: site.facts.gstNumber,
    issuer: "Goods and Services Tax, Government of India",
    detail: "Regular registration, valid from 15 March 2018",
    image: "/images/certificates/gst-certificate.webp",
    width: 1400,
    height: 1981,
    verifyHref: "https://services.gst.gov.in/services/searchtp",
    verifyLabel: "Verify on the GST portal",
  },
  {
    slug: "iec",
    title: "Importer-Exporter Code (IEC)",
    number: site.facts.iec,
    issuer: "Directorate General of Foreign Trade, Ministry of Commerce and Industry",
    detail: "Issued 10 April 2024",
    image: "/images/certificates/iec-certificate.webp",
    width: 1400,
    height: 2000,
    verifyHref: "https://www.dgft.gov.in/CP/?opt=view-any-ice",
    verifyLabel: "Verify on the DGFT portal",
  },
  {
    slug: "udyam",
    title: "Udyam (MSME) Registration",
    number: site.facts.udyam,
    issuer: "Ministry of Micro, Small and Medium Enterprises",
    detail: "Micro enterprise, manufacturing, registered 13 December 2021",
    image: "/images/certificates/udyam-certificate.webp",
    width: 1400,
    height: 1981,
    verifyHref: "https://udyamregistration.gov.in/Udyam_Verify.aspx",
    verifyLabel: "Verify on the Udyam portal",
  },
];
