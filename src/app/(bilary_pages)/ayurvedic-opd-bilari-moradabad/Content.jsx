import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic OPD in Bilari and Moradabad at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center runs an Ayurvedic OPD at its Main Branch in Tehsil Bilari, District Moradabad, and offers Sunday availability at its Moradabad Branch on Delhi Road.",
    "The Main Branch OPD runs daily from 10:00 AM to 2:00 PM, and the ashram and clinic stay open 7 days a week for guided consultation and follow-up care.",
    "Free OPD consultation is available on the 15th of every month, which helps families who want a first consultation without a consultation fee on that day.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up.",
  ],
};

const sections = [
  {
    title: "OPD Timings at a Glance",
    points: [
      "Main Branch in Bilari: daily, 10:00 AM to 2:00 PM, with consultation timing of 10:00 AM to 2:00 PM.",
      "Free OPD: available on the 15th of every month at the Main Branch.",
      "Moradabad Branch: Sunday availability, and patients are asked to call 9410447000 before visiting.",
      "Ashram and clinic: open 7 days a week for guided consultation and follow-up care.",
      "Branch specific availability and consultation flow can be confirmed by phone or WhatsApp on 8126364606.",
      "Emergency or night time services are not listed, so patients who need urgent help should go to the nearest emergency hospital first.",
    ],
  },
  {
    title: "Balprada OPD Locations",
    points: [
      "Main Branch in Bilari: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
      "Moradabad Branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001.",
      "Main Branch phone and WhatsApp: 8126364606, and Moradabad Branch phone: 9410447000.",
      "Email for general inquiries: balpradaindia@gmail.com.",
      "Google Maps locations for both branches are given on the contact page of the website, which helps patients find the way.",
      "Patients from Moradabad city can choose the Moradabad Branch on Sundays, and patients from Bilari and nearby villages can visit the Main Branch on any day.",
    ],
  },
  {
    title: "Who Can Visit the Ayurvedic OPD",
    points: [
      "Patients with kidney concerns such as swelling, kidney stones or kidney function trouble who want Ayurvedic consultation and lifestyle care.",
      "Patients with liver and digestive concerns such as fatty liver, jaundice and weak digestion who need medicine, diet and routine based care.",
      "Patients and families seeking supportive Ayurvedic care for strength, diet, energy and emotional balance during serious illness.",
      "Patients with blood pressure, diabetes, thyroid or weight concerns who need long-term lifestyle correction.",
      "Women who want private, sensitive and personalized care for hormonal balance, menstrual health or weakness.",
      "Patients with long-standing concerns who want a calm place for consultation and regular follow-up.",
    ],
  },
  {
    title: "How to Book an OPD Appointment",
    points: [
      "Use the Book Appointment option on the website, where you can choose your preferred branch, either the Main Branch or the Moradabad Branch.",
      "Select your health concern from the options such as kidney care, liver care, cancer support, heart care, diabetes and thyroid care, women health or other, and submit the request.",
      "Send a WhatsApp message on 8126364606 if you prefer a quick reply and want to confirm the day and timing.",
      "Call 8126364606 for the Main Branch, or 9410447000 for the Moradabad Branch, especially before visiting on a Sunday.",
      "Email balpradaindia@gmail.com for general inquiries.",
      "The team guides patients about consultation timing and the next step, so patients can ask any question before visiting.",
    ],
  },
  {
    title: "What Happens During the OPD Consultation",
    points: [
      "Consultation: the team reviews the concern, medical history, current treatment, food habits, sleep, stress and daily routine before suggesting any step.",
      "Report review: diagnostic reports may be reviewed where relevant, so that the plan can be made with clear information.",
      "Ayurvedic plan: medicines, diet guidance and lifestyle correction are planned for the individual, not as a fixed package.",
      "Supportive facilities: yoga, naturopathy, panchakarma, physiotherapy and pathology support may be added where suitable.",
      "Medicine guidance: patients are told how to take medicines, what to avoid and what changes to make at home.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over time.",
    ],
  },
  {
    title: "What to Bring to the OPD",
    points: [
      "Previous prescriptions, recent reports and details of current medicines, including regular tablets and supplements.",
      "A clear note of symptoms, how long they have lasted and what makes them better or worse.",
      "A short note of daily diet, sleep and water routine.",
      "Previous test reports such as blood count, kidney function, liver function, thyroid and sugar tests, if available.",
      "A family member, especially if the patient is elderly, weak or traveling from far.",
      "A written list of questions, so that nothing is forgotten during the consultation.",
    ],
  },
  {
    title: "Treatment Areas Supported at Balprada OPD",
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
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Free OPD consultation is available on the 15th of every month, and it is a good first step for patients who want to understand Ayurvedic care.",
      "Patients should reach early on that day, since many families come together and consultation runs from 10:00 AM to 2:00 PM.",
      "Call or WhatsApp 8126364606 a day before to confirm the arrangements and understand what to carry.",
      "Medicines, tests and therapies are planned separately after the consultation, so patients should ask about them clearly.",
      "Bring earlier reports and prescriptions, so that the consultation can be made useful in the time available.",
      "Balprada also runs Jansewa initiatives, and patients can ask the team how free and subsidised care applies to their situation.",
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
    title: "In-House Herbal Medicines",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Medicines are suggested only after assessment, and patients should never start or stop a medicine on their own.",
      "Patients should share every current medicine, including regular tablets, so that the team can plan safely.",
      "Product inquiries for herbal tea, spices, oils, avaleh and other Balprada products can be shared through the contact form or phone.",
      "Self-medication with mixed home remedies or strong herbal powders can hide the real problem, so a guided consultation is always better.",
    ],
  },
  {
    title: "Follow-Up Care After the OPD",
    points: [
      "Follow-up depends on the condition, and the team may review reports, symptoms, food routine and medicine response over time.",
      "Patients should attend follow-up visits as advised, so that the plan can be adjusted early.",
      "Repeat tests may be suggested to see how reports are changing during treatment.",
      "Patients can call or WhatsApp 8126364606 if they have a question about medicines or routine between visits.",
      "Diet and lifestyle advice given in the OPD should be followed daily at home, since habits are a major part of Ayurvedic care.",
      "Honest expectations: improvement depends on the condition, its duration, the patient routine and response to care, and no fixed result is promised.",
    ],
  },
  {
    title: "Tips to Get the Most From Your OPD Visit",
    points: [
      "Reach the branch early in the OPD window, so that there is enough time for consultation, tests and medicine guidance.",
      "Be open about all symptoms, even small ones, since the team reviews the full picture before suggesting a plan.",
      "Tell the team about every medicine you take, including tablets, syrups, home remedies and supplements.",
      "Ask the team to explain the diet and routine advice in simple words, and note it down before leaving.",
      "Ask about tests that are really needed now, especially if you already carry recent reports.",
      "Ask when your next follow-up should be, so that you can plan the visit in advance.",
    ],
  },
  {
    title: "Simple Preparation Before the Visit",
    points: [
      "Eat a light, simple meal before coming, unless a test needs fasting, and confirm this with the lab when you call.",
      "Keep medicines, reports and prescriptions together in one folder or bag.",
      "Get a normal night of sleep before the visit, and avoid heavy, oily food the day before.",
      "Wear comfortable clothes, since the visit may include a physical check and waiting time.",
      "Carry water and a contact number of a family member who can help if needed.",
    ],
  },
  {
    title: "Why Choose Balprada OPD",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "Clear OPD timing of 10:00 AM to 2:00 PM, with the ashram and clinic open 7 days a week.",
      "Two branches, one in Bilari and one in Moradabad, so patients can choose the location that suits them.",
      "In-house herbal medicines, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support in one place.",
      "Free OPD consultation on the 15th of every month, and easy booking by phone, WhatsApp or the website.",
      "Clear communication, careful guidance and respect for each patient privacy and comfort.",
    ],
  },
];

const faqs = [
  {
    q: "Q1. What are the Balprada OPD timings?",
    a: "The Main Branch OPD runs daily from 10:00 AM to 2:00 PM.",
  },
  {
    q: "Q2. Is OPD open on Sunday?",
    a: "Yes, the ashram and clinic are open 7 days a week, and the Moradabad Branch has Sunday availability with a call before visiting.",
  },
  {
    q: "Q3. Is there a free OPD?",
    a: "Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Q4. How can I book an OPD appointment?",
    a: "Use the Book Appointment option on the website, send a WhatsApp message or call 8126364606.",
  },
  {
    q: "Q5. Which branch should I visit?",
    a: "Choose the Main Branch in Bilari for any day, or the Moradabad Branch on Sunday after calling 9410447000.",
  },
  {
    q: "Q6. What should I carry to the OPD?",
    a: "Carry earlier prescriptions, recent reports and details of current medicines.",
  },
  {
    q: "Q7. Is a pathology lab available?",
    a: "Yes, Balprada Pathology Lab supports blood, urine and diagnostic testing.",
  },
  {
    q: "Q8. Is emergency care available?",
    a: "Emergency services are not listed, so please go to the nearest emergency hospital in an emergency.",
  },
];

const closingPoints = [
  "If you are looking for an Ayurvedic OPD in Bilari or Moradabad, book your appointment with Balprada Ayurvedic Hospital and Research Center.",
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

export default function AyurvedicOpdBilariMoradabad() {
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
                Plan Your OPD Visit Today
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