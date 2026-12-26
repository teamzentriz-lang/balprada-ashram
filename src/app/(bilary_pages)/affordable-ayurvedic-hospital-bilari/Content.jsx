import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Affordable Ayurvedic Hospital in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center is an Ayurvedic hospital in Tehsil Bilari, District Moradabad, built on a service-first spirit that has guided its work for 35 years.",
    "Families searching for an affordable Ayurvedic hospital in Bilari often want clear information before they travel, so this page explains what Balprada offers, which services are free on fixed days and how to ask about costs.",
    "Free OPD consultation is available on the 15th of every month, and the ashram and clinic are open 7 days a week for guided consultation and follow-up care.",
    "Care combines in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up, so patients get a complete plan from one place.",
  ],
};

const sections = [
  {
    title: "What Affordable Care Means at Balprada",
    points: [
      "Balprada works in the spirit of seva, and its Jansewa work includes free and subsidised Ayurvedic healthcare for underprivileged patients, as described on the Jansewa page.",
      "Free OPD consultation on the 15th of every month helps patients who want a first consultation without a consultation fee on that day.",
      "Medicines are prepared in-house, which lets Balprada manage the supply of its own herbal formulations instead of depending on outside sources.",
      "Care is planned according to the individual, so patients are guided towards what is actually needed instead of a fixed and heavy package.",
      "Pathology tests, consultation and supportive therapies are available on one campus, which can save travel time and repeated visits.",
      "Prices and fees are not fixed in a public list on the website, so patients should call 8126364606 to ask about consultation, medicines and tests before visiting.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers a free OPD consultation on the 15th of every month at the Main Branch in Bilari.",
      "The OPD runs from 10:00 AM to 2:00 PM, so patients should reach early on that day, since many families come together.",
      "Patients should call or WhatsApp 8126364606 a day before, to confirm the arrangements and understand what to carry.",
      "Carry earlier prescriptions, recent reports and details of current medicines, so that the consultation can be made useful in the time available.",
      "The free consultation is a good first step for patients who are unsure about Ayurvedic care and want to understand the process.",
      "Medicines, tests and therapies are planned separately after the consultation, so patients should ask about them clearly.",
    ],
  },
  {
    title: "Jansewa and Seva Initiatives",
    points: [
      "Jansewa is the service wing of Balprada and describes service beyond treatment, including elder care, residential support initiatives and Gaushala based service.",
      "The Jansewa page mentions free and subsidised Ayurvedic healthcare for underprivileged patients, and patients can ask the team how this applies to their situation.",
      "Balprada Vridhashram is described as a place for elderly and unsupported people, which shows the community focus of the institution.",
      "Balprada Navtarun Ashram is described as a place for children in need, along with residential school support.",
      "These initiatives reflect the service-first spirit that shapes how patients are welcomed and treated.",
      "Patients can read more on the Jansewa and Ashram pages of the website, and call the team for any question about eligibility.",
    ],
  },
  {
    title: "How Balprada Helps Families Plan Their Care",
    points: [
      "Consultation first: the team reviews symptoms, medical history, current treatment, food habits, sleep, stress and daily routine before suggesting any plan.",
      "Report review: patients can bring recent reports from outside, so that repeated testing is done only where it is really needed.",
      "Clear communication: patients can ask about medicines, tests and therapies before starting and decide at their own pace.",
      "Step by step plan: care is planned in stages, with regular follow-up to adjust the plan according to progress.",
      "Family involvement: relatives are welcome to join the consultation so that diet and routine changes are understood at home.",
      "Honest expectations: improvement depends on the condition, its duration, the patient routine and response to care, and no fixed result is promised.",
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
    ],
  },
  {
    title: "In-House Herbal Medicines",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Medicines are suggested only after assessment, and patients should never start or stop a medicine on their own.",
      "Patients should share every current medicine, including regular tablets, so that the team can plan safely.",
      "Product inquiries for herbal tea, spices, oils, avaleh and other Balprada products can be shared through the contact form or phone.",
      "Patients should ask the team about the cost of each medicine before purchase, so that they can plan for the full course.",
      "Self-medication with mixed home remedies or strong herbal powders can hide the real problem, so a guided consultation is always better.",
    ],
  },
  {
    title: "Pathology Lab and Supportive Facilities",
    points: [
      "Balprada Pathology Lab supports blood, urine and diagnostic testing, so the team can review health details more clearly.",
      "Common tests include CBC, thyroid profile, liver function test, kidney function test, diabetes profile, lipid profile, urine routine and vitamin B12 and D.",
      "Patients should call before visiting to confirm test details, preparation, price and reporting time.",
      "Panchakarma is planned to support cleansing, balance and recovery according to individual assessment.",
      "Yoga, naturopathy and meditation support routine, calmness and the general healing capacity of the body.",
      "Physiotherapy supports safe movement, mobility and strength alongside the wider care plan.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Simple Ways to Keep Care Practical",
    points: [
      "Bring earlier reports, so that unnecessary repeat tests can be avoided.",
      "Ask the team to explain the full plan, including medicines, tests and follow-up, before you begin.",
      "Follow the diet and routine advice carefully, since daily habits are a major part of Ayurvedic care.",
      "Attend follow-up visits as advised, so that the plan can be adjusted early instead of restarting later.",
      "Cook simple, seasonal home food as guided, which supports treatment without extra expense.",
      "Plan visits on the free OPD day if you are coming for a first consultation.",
      "Call before traveling, so that no trip is wasted because of timing or availability.",
    ],
  },
  {
    title: "Diet and Lifestyle Support at Home",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times and avoid eating again until the previous meal is digested.",
      "Include seasonal vegetables, moong dal, whole grains and green leafy vegetables, which are light and easy to digest.",
      "Drink warm water through the day and ask about herbal drinks only after consultation.",
      "Reduce fried food, sweets, bakery items, cold drinks and packaged snacks that may disturb digestion.",
      "Wake up early, keep fixed sleep timings and avoid daytime sleep unless advised.",
      "Take a daily walk or practice gentle yoga to improve circulation and calmness.",
      "Manage stress through slow breathing, meditation and enough sleep.",
    ],
  },
  {
    title: "Questions to Ask Before You Start Treatment",
    points: [
      "Ask which medicines are suggested, how long each course may run and what each one costs, so that you can plan with confidence.",
      "Ask which tests are really needed now and which can wait, especially if you already carry recent reports.",
      "Ask whether panchakarma or other therapies are advised for your condition, and what the full course involves.",
      "Ask how often follow-up visits are needed and what the team will review at each visit.",
      "Ask what diet and routine changes can be started at home, since these are a major part of care.",
      "Ask about free OPD and Jansewa support if cost is a concern, and share your situation openly with the team.",
    ],
  },
  {
    title: "Why Choose Balprada in Bilari",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "Free OPD consultation on the 15th of every month and Jansewa initiatives that include free and subsidised care for underprivileged patients.",
      "In-house herbal medicines, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support in one place.",
      "Located in Tehsil Bilari, so patients do not need to travel far for a proper Ayurvedic consultation.",
      "Ashram and clinic open 7 days a week, with easy booking by phone, WhatsApp or the website.",
      "Clear communication, careful guidance and respect for each patient privacy and comfort.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is Balprada an affordable Ayurvedic hospital in Bilari?",
    a: "Balprada offers free OPD on the 15th of every month and Jansewa support, and patients can call 8126364606 to ask about costs.",
  },
  {
    q: "Q2. Is consultation free?",
    a: "Free OPD consultation is available on the 15th of every month, and other days can be confirmed by phone.",
  },
  {
    q: "Q3. What are the treatment charges?",
    a: "Charges are not listed on the website, so please call 8126364606 to ask about medicines, tests and therapies.",
  },
  {
    q: "Q4. Who can get free or subsidised care?",
    a: "The Jansewa page mentions free and subsidised care for underprivileged patients, and the team can explain how it applies.",
  },
  {
    q: "Q5. Are medicines made in-house?",
    a: "Yes, Balprada prepares and supplies its own herbal medicines, which are suggested only after assessment.",
  },
  {
    q: "Q6. Can I use my old reports?",
    a: "Yes, please bring recent reports so that repeat tests are done only where needed.",
  },
  {
    q: "Q7. What are the OPD timings?",
    a: "OPD runs daily from 10:00 AM to 2:00 PM, and the ashram and clinic are open 7 days a week.",
  },
  {
    q: "Q8. How can I book an appointment?",
    a: "Call or WhatsApp 8126364606 or use the Book Appointment option on the website.",
  },
];

const closingPoints = [
  "If you are looking for a trusted Ayurvedic hospital in Bilari with a service-first approach, visit Balprada Ayurvedic Hospital and Research Center for a guided consultation.",
  "Call or WhatsApp 8126364606 today to ask about costs, free OPD and the best day to visit.",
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

export default function AffordableAyurvedicHospitalBilari() {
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
                Take the First Step Towards Trusted Ayurvedic Care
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