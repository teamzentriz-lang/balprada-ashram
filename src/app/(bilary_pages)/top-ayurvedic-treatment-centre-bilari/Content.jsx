import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Trusted Ayurvedic Treatment Centre in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center is an Ayurvedic treatment centre in Tehsil Bilari, District Moradabad, with 35 years of experience in Ayurvedic care, research and compassionate service.",
    "Families searching for a top Ayurvedic treatment centre in Bilari usually want to know what they will find on the ground, so this page explains the care process, facilities, timings and how to start in plain words.",
    "The Main Branch OPD runs daily from 10:00 AM to 2:00 PM, the ashram and clinic stay open 7 days a week, and free OPD consultation is available on the 15th of every month.",
    "Care combines in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up in a peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "What to Look for in an Ayurvedic Treatment Centre",
    points: [
      "A clear process that starts with understanding the patient history, symptoms, current treatment, food habits, sleep, stress and daily routine before any medicine is suggested.",
      "Medicines that come from a trusted source, with clear guidance on how and when to take them.",
      "Supportive facilities such as panchakarma, yoga, naturopathy, meditation and physiotherapy, so that care is not limited to medicines alone.",
      "Diagnostic support, so that reports can be reviewed along with symptoms and progress can be tracked over time.",
      "Honest communication about what care can and cannot do, with no fixed promises about results.",
      "Easy access, clear timings and simple ways to book an appointment and ask questions before visiting.",
      "Balprada works on each of these points, and the sections below explain how.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital and Research Center",
    points: [
      "Balprada began in 1991 with a vision of Ayurvedic healing and social service, and it has grown into a care ecosystem with consultation, medicines, therapies and pathology support.",
      "The mission is to provide reliable Ayurvedic care for chronic and serious conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "The institution describes itself as built on discipline, hope, natural healing and a service-first spirit, and it works in the tradition of seva.",
      "The Main Branch is in Village Bhidwari, Tehsil Bilari, and the Moradabad Branch on Delhi Road serves patients in the city on Sundays.",
      "Patient reviews and stories of trust are shared on the home page of the website, and visitors can read them before planning a visit.",
      "Balprada does not claim awards or rankings on its website, and it lets its 35 years of experience and its care process speak for themselves.",
    ],
  },
  {
    title: "Treatment Areas Supported at Balprada",
    points: [
      "Kidney and urinary care: Ayurvedic consultation and lifestyle care for kidney function, swelling, stones and diabetes linked kidney concerns.",
      "Liver and digestive care: medicine, diet and routine based care for liver health, fatty liver, jaundice and weak digestion.",
      "Cancer supportive care: sensitive supportive care for strength, recovery, diet guidance and stress support during serious illness.",
      "Heart and lifestyle care: integrated Ayurvedic and lifestyle care for heart, blood pressure, diabetes, weight and stress concerns.",
      "Diabetes and thyroid care: personalized support for blood sugar, thyroid function, energy, weight and metabolic balance.",
      "Women wellness: private and personalized care for hormonal balance, menstrual health and weakness.",
      "Every plan is made after understanding the patient history, so no two care plans are exactly the same.",
    ],
  },
  {
    title: "Care Process From Consultation to Follow-Up",
    points: [
      "Consultation: the team reviews the concern, medical history, current treatment, food habits, sleep, stress and daily routine before suggesting the next step.",
      "Ayurvedic plan: care is planned with Balprada medicines, diet discipline and lifestyle correction where suitable.",
      "Supportive facilities: yoga, naturopathy, panchakarma and pathology support help make the journey more complete.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and support long-term discipline.",
      "Report review: diagnostic reports may be reviewed where relevant, so that the plan can be made with clear information.",
      "Honest expectations: improvement depends on the condition, its duration, the patient routine and response to care, and no fixed result is promised.",
    ],
  },
  {
    title: "Facilities at the Treatment Centre",
    points: [
      "Panchakarma: therapies planned to support cleansing, balance and recovery according to individual assessment, with food, rest and daily routine guidance.",
      "Yoga: supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
      "Naturopathy: works with the natural healing capacity of the body through simple, nature-led practices and supportive routines.",
      "Meditation: guided meditation and breath awareness support emotional steadiness, restorative rest and a calmer healing journey.",
      "Physiotherapy: supports safe movement, mobility, strength and recovery alongside the wider care plan.",
      "Balprada Pathology Lab: provides blood, urine and diagnostic testing support for a more complete care journey.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "In-House Herbal Medicines",
    points: [
      "Balprada prepares and supplies its own herbal medicines, and the Herbal Wellness arm of Balprada works on traditional Ayurvedic medicine preparation with organized pharmacy processes at the main branch.",
      "Medicines are suggested only after assessment, and patients should never start or stop a medicine on their own.",
      "Patients should share every current medicine, including regular tablets, so that the team can plan safely.",
      "Product inquiries for herbal tea, spices, oils, avaleh and other products from Balprada Enterprises can be shared through the contact form or phone.",
      "Self-medication with mixed home remedies or strong herbal powders can hide the real problem, so a guided consultation is always better.",
    ],
  },
  {
    title: "Pathology Lab Support",
    points: [
      "Balprada Pathology Lab supports blood, urine and diagnostic testing, so the team can review health details more clearly.",
      "Common tests include CBC, thyroid profile, liver function test, kidney function test, diabetes profile, lipid profile, urine routine and vitamin B12 and D.",
      "Patients should call before visiting to confirm test details, preparation, price and reporting time.",
      "Having reports in one place helps the team compare progress during follow-up visits.",
      "Patients can bring recent reports from outside, so that repeat testing is done only where needed.",
    ],
  },
  {
    title: "Learn More Before You Visit",
    points: [
      "The website shares insights on the importance of holistic healing in Ayurveda, which explains why diet, routine and surroundings matter along with symptoms.",
      "The insight on lifestyle in kidney and liver health explains why diet discipline and timely tests are important for long-term care.",
      "The Panchakarma and Naturopathy insight explains how guided traditional practices support balance and recovery.",
      "The FAQ page answers common questions about consultation, OPD, reports, follow-up, pathology support and product inquiries.",
      "Patients can read these pages at home and bring their questions to the consultation.",
    ],
  },
  {
    title: "Service Beyond Treatment",
    points: [
      "Balprada Jansewa Sansthan carries out social service work, including elder care, residential support initiatives and Gaushala based service.",
      "Balprada Vridhashram is described as a place for elderly and unsupported people, and Balprada Navtarun Ashram as a place for children in need.",
      "The Jansewa page mentions free and subsidised Ayurvedic healthcare for underprivileged patients, and patients can ask the team how it applies.",
      "Free OPD consultation on the 15th of every month is another way Balprada supports families.",
      "This service-first spirit shapes how patients are welcomed and treated at the centre.",
    ],
  },
  {
    title: "Timings and Booking",
    points: [
      "Main Branch in Bilari: open daily, 10:00 AM to 2:00 PM, with the ashram and clinic open 7 days a week.",
      "Moradabad Branch: Sunday availability, and patients are asked to call 9410447000 before visiting.",
      "Book through the Book Appointment option, where you choose your preferred branch and your health concern.",
      "WhatsApp or call 8126364606 to confirm the day, timing and what to carry.",
      "Branch specific availability and consultation flow can be confirmed by phone, so patients should call before traveling from far.",
      "Emergency or night time services are not listed, so patients who need urgent help should go to the nearest emergency hospital first.",
    ],
  },
  {
    title: "What to Bring to Your First Visit",
    points: [
      "Previous prescriptions, recent reports and details of current medicines, including regular tablets and supplements.",
      "A clear note of symptoms, how long they have lasted and what makes them better or worse.",
      "A short note of daily diet, sleep and water routine.",
      "A family member, especially if the patient is elderly, weak or traveling from far.",
      "A written list of questions, so that nothing is forgotten during the consultation.",
    ],
  },
  {
    title: "Why Choose Balprada in Bilari",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "A full care ecosystem with consultation, in-house herbal medicines, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support.",
      "Located in Tehsil Bilari, so patients from nearby villages do not need to travel far for a proper Ayurvedic consultation.",
      "Free OPD consultation on the 15th of every month, and easy booking by phone, WhatsApp or the website.",
      "Honest communication, careful guidance and respect for each patient privacy and comfort.",
      "Two branches, one in Bilari and one in Moradabad, so patients can choose the location that suits them.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is Balprada a trusted Ayurvedic treatment centre in Bilari?",
    a: "Balprada has 35 years of experience and runs its Main Branch in Tehsil Bilari with in-house medicines and supportive facilities.",
  },
  {
    q: "Q2. Which conditions can I discuss at the centre?",
    a: "You can discuss kidney, liver, cancer supportive care, heart, diabetes, thyroid and women health concerns.",
  },
  {
    q: "Q3. Are medicines made in-house?",
    a: "Yes, Balprada prepares and supplies its own herbal medicines, which are suggested only after assessment.",
  },
  {
    q: "Q4. Are therapies like panchakarma available?",
    a: "Yes, panchakarma, yoga, naturopathy, meditation and physiotherapy are available as supportive facilities.",
  },
  {
    q: "Q5. What are the OPD timings?",
    a: "The Main Branch OPD runs daily from 10:00 AM to 2:00 PM.",
  },
  {
    q: "Q6. Is there a free OPD?",
    a: "Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Q7. Is a pathology lab available?",
    a: "Yes, Balprada Pathology Lab supports blood, urine and diagnostic testing.",
  },
  {
    q: "Q8. How can I book an appointment?",
    a: "Call or WhatsApp 8126364606 or use the Book Appointment option on the website.",
  },
];

const closingPoints = [
  "If you are looking for a trusted Ayurvedic treatment centre in Bilari, visit Balprada Ayurvedic Hospital and Research Center for a guided consultation.",
  "Call or WhatsApp 8126364606 to confirm the day, timing and branch before your visit.",
  "Medical emergencies need urgent care at the nearest emergency hospital first.",
];

function BulletList({ points }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default function AyurvedicTreatmentCentreBilari() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                {intro.title}
              </h1>
              <BulletList points={intro.points} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>
                <BulletList points={section.points} />
              </section>
            ))}

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Frequently Asked Questions
              </h2>

              <div className="space-y-5">
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-lg border border-gray-200 p-5"
                  >
                    <h3 className="mb-2 font-semibold text-gray-900">
                      {faq.q}
                    </h3>
                    <p className="text-gray-700">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Visit Balprada Ayurvedic Treatment Centre Today
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {closingPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="mb-6 flex flex-wrap items-center gap-3 text-black">
                <Phone size={20} className="shrink-0" />
                <a href="tel:8126364606" className="hover:underline">
                  8126364606
                </a>
                <span className="text-gray-400">|</span>
                <a href="tel:9410447000" className="hover:underline">
                  9410447000
                </a>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <button className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 transition hover:bg-blue-50">
                    <Phone className="mr-2 inline" size={18} />
                    Contact Us
                  </button>
                </Link>

                <Link href="/treatments">
                  <button className="rounded-lg border-2 border-white px-6 py-3 font-semibold transition hover:bg-blue-800">
                    Explore Treatments
                  </button>
                </Link>
              </div>
            </section>
          </div>

          <div className="order-2 w-full lg:w-[380px] xl:w-[420px]">
            <div className="space-y-6 lg:sticky lg:top-28">
              <LandingEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}