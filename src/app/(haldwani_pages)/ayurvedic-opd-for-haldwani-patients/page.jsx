import React from "react";
import Content from "./Content";

// SEO METADATA – AYURVEDIC OPD FOR HALDWANI PATIENTS
export const metadata = {
  title: "Ayurvedic OPD for Haldwani Patients | Balprada",

  description:
    "Ayurvedic OPD for Haldwani patients at Balprada, Moradabad. Daily 10 AM to 2 PM, free OPD on the 15th. See booking, documents and visit steps.",

  keywords: [
    "ayurvedic OPD for Haldwani patients",
    "ayurvedic OPD Haldwani",
    "ayurveda OPD near Haldwani",
    "ayurvedic consultation for Haldwani patients",
    "free ayurvedic OPD",
    "free OPD on 15th",
    "ayurvedic OPD timings",
    "ayurvedic OPD booking",
    "ayurvedic appointment Haldwani",
    "ayurvedic OPD Uttarakhand patients",
    "kidney OPD ayurvedic",
    "liver OPD ayurvedic",
    "diabetes OPD ayurvedic",
    "thyroid OPD ayurvedic",
    "women health ayurvedic OPD",
    "heart lifestyle ayurvedic OPD",
    "ayurvedic follow up Haldwani",
    "Sunday ayurvedic OPD Moradabad",
    "daily ayurvedic OPD Bilari",
    "ayurvedic hospital Moradabad",
    "ayurvedic treatment Haldwani",
    "Balprada Ayurvedic OPD",
  ],

  alternates: {
    canonical:
      "https://www.balpradaindia.com/ayurvedic-opd-for-haldwani-patients",
  },

  openGraph: {
    title: "Ayurvedic OPD for Haldwani Patients | Balprada",
    description:
      "Ayurvedic OPD for Haldwani patients at Balprada, Moradabad. Daily 10 AM to 2 PM, free OPD on the 15th. See booking, documents and visit steps.",
    url: "https://www.balpradaindia.com/ayurvedic-opd-for-haldwani-patients",
    siteName: "Balprada India",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.balpradaindia.com/icon.png",
        width: 1200,
        height: 630,
        alt: "Ayurvedic OPD for Haldwani Patients | Balprada",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ayurvedic OPD for Haldwani Patients | Balprada",
    description:
      "Ayurvedic OPD for Haldwani patients at Balprada, Moradabad. Daily 10 AM to 2 PM, free OPD on the 15th. See booking, documents and visit steps.",
    images: ["https://www.balpradaindia.com/icon.png"],
  },

  icons: {
    icon: "/icon.png",
  },
};

const Page = () => {
  return (
    <div>
      <Content />
    </div>
  );
};

export default Page;