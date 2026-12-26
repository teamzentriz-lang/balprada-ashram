import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Hospital in Bilari With Ashram Care and Visit Guide",
  points: [
    "Balprada Ayurvedic Hospital and Research Center is an Ayurvedic hospital in Tehsil Bilari, District Moradabad, where the ashram and clinic stay open 7 days a week for guided consultation and follow-up care.",
    "Many patients and families who travel from other villages and towns want to know about stay and accommodation before they plan a visit, so this page explains what the website tells us and how to confirm the details directly with the team.",
    "The Main Branch OPD runs daily from 10:00 AM to 2:00 PM, and patients can call or send a WhatsApp message on 8126364606 to ask about stay, timing and what to carry.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up in a peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Accommodation and Stay Information",
    points: [
      "The Balprada website does not list rooms, lodging or a patient stay facility, so patients should not assume that accommodation is available without confirming it first.",
      "Patients who need a stay during treatment should call or WhatsApp 8126364606 before traveling and ask whether any stay arrangement is possible for their situation.",
      "Admission and stay arrangements are not described on the website, so any such arrangement should be confirmed directly with the team and not taken from this page.",
      "Balprada also runs Jansewa initiatives, which include elder care, residential support for children in need and other service work, but these are social service programmes and not patient stay facilities.",
      "Patients who live far away can ask the team to plan consultation and follow-up visits in a way that reduces repeated long travel.",
      "Clear information before the trip helps families avoid surprises, and the team is happy to answer questions by phone.",
    ],
  },
  {
    title: "Balprada Timings at a Glance",
    points: [
      "Main Branch in Bilari: open daily, 10:00 AM to 2:00 PM, with the ashram and clinic open 7 days a week.",
      "Free OPD consultation: available on the 15th of every month at the Main Branch.",
      "Moradabad Branch: Sunday availability, and patients are asked to call 9410447000 before visiting.",
      "Appointments: book through the Book Appointment option on the website, by WhatsApp or by phone before visiting.",
      "Branch specific availability and consultation flow can be confirmed by phone, so patients should call before traveling from far.",
      "Emergency or night time services are not listed, so patients who need urgent help should go to the nearest emergency hospital first.",
    ],
  },
  {
    title: "Planning a Visit From Another Village or Town",
    points: [
      "Call or WhatsApp 8126364606 a day or two before the visit to confirm the day, timing and branch.",
      "Plan to reach the Main Branch early, since consultation timing runs from 10:00 AM to 2:00 PM.",
      "Use the Google Maps location on the contact page of the website to find the Main Branch at Village Bhidwari, Tehsil Bilari.",
      "Travel with a family member, especially if the patient is elderly, weak or needs help with walking.",
      "Carry earlier prescriptions, recent reports and details of current medicines, so that the first consultation can be made useful.",
      "Ask about follow-up timing during the first visit, so that the next visit can be planned in advance.",
      "Arrange food, water and rest for the day of travel, since the visit may include consultation, tests and medicine collection.",
    ],
  },
  {
    title: "Ashram Environment and Daily Routine",
    points: [
      "The campus offers a calm, natural ashram setting, which supports discipline, rest and a more peaceful healing journey.",
      "Panchakarma includes food, rest and daily routine guidance, which reflects how Ayurveda treats routine as part of care.",
      "Yoga, meditation and naturopathy are available as supportive facilities, and they help patients build calmness and steady habits.",
      "Physiotherapy supports safe movement, mobility and strength alongside the wider care plan.",
      "The ashram and clinic are open 7 days a week, which gives patients a choice of day for consultation and follow-up.",
      "Patients can read more about the surroundings on the Ashram page of the website.",
    ],
  },
  {
    title: "What Happens During the First Visit",
    points: [
      "Consultation: the team reviews symptoms, medical history, current treatment, food habits, sleep, stress and daily routine before suggesting any plan.",
      "Report review: patients are encouraged to bring earlier prescriptions and test reports so that the plan can be made with clear information.",
      "Pathology support: if tests are needed, Balprada Pathology Lab can support blood, urine and diagnostic testing on the same campus.",
      "Ayurvedic plan: medicines, diet guidance and lifestyle correction are planned for the individual, not as a fixed package.",
      "Supportive facilities: panchakarma, yoga, naturopathy, meditation and physiotherapy may be added where suitable.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over time.",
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
    title: "In-House Herbal Medicines",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Medicines are suggested only after assessment, and patients should never start or stop a medicine on their own.",
      "Patients should share every current medicine, including regular tablets, so that the team can plan safely.",
      "Patients traveling from far can ask the team how long a course of medicine is expected to run, so that they can plan the next visit.",
      "Product inquiries for herbal tea, spices, oils, avaleh and other Balprada products can be shared through the contact form or phone.",
      "Self-medication with mixed home remedies or strong herbal powders can hide the real problem, so a guided consultation is always better.",
    ],
  },
  {
    title: "Diet and Lifestyle Guidance for Patients Traveling From Far",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times, and avoid skipping meals during travel.",
      "Carry water and light, home cooked food for the journey instead of relying on fried street food.",
      "Keep medicines, reports and prescriptions in one bag, so that nothing is missed on the day of consultation.",
      "Get a good night of sleep before travel, and avoid long gaps without food or water.",
      "Continue the diet and routine advice at home after the visit, since daily habits are a major part of Ayurvedic care.",
      "Take a short walk and practice slow breathing after travel, to ease stiffness and tiredness.",
      "Share any travel related discomfort with the team, so that they can guide you properly.",
    ],
  },
  {
    title: "Questions to Ask Before You Travel",
    points: [
      "Ask whether the consultation can be done on the day you plan to visit, and which branch is best for you.",
      "Ask whether stay or accommodation is possible for your situation, and what arrangement is available if any.",
      "Ask which tests are needed, so that you can plan the time for sample collection and reports.",
      "Ask how long the first visit may take, so that family members can plan the day.",
      "Ask how follow-up can be planned, and whether any follow-up can be discussed by phone.",
      "Ask about free OPD on the 15th of every month if you are coming for a first consultation.",
    ],
  },
  {
    title: "Tips for Elderly and Weak Patients",
    points: [
      "Choose a comfortable time of travel and avoid rushing, since a calm journey makes the consultation easier for the patient.",
      "Carry a light shawl or blanket, a water bottle and any regular medicines, so that the patient stays comfortable during waiting time.",
      "Tell the team at the start of the visit if the patient has difficulty in walking, sitting for long or climbing steps.",
      "Keep a family member nearby who knows the full medical history and can answer questions about food, sleep and medicines.",
      "Keep a written list of questions, so that nothing is forgotten during the consultation.",
      "Ask the team to explain the diet and routine advice in simple words, and note it down before leaving.",
    ],
  },
  {
    title: "Why Choose Balprada in Bilari",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "Ashram and clinic open 7 days a week, with clear OPD timing of 10:00 AM to 2:00 PM at the Main Branch.",
      "In-house herbal medicines, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support in one place.",
      "Located in Tehsil Bilari, so patients from nearby villages do not need to travel far for a proper Ayurvedic consultation.",
      "Free OPD consultation on the 15th of every month, and easy booking by phone, WhatsApp or the website.",
      "Clear communication, careful guidance and respect for each patient privacy and comfort.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Does Balprada have accommodation for patients?",
    a: "Accommodation is not listed on the website, so please call 8126364606 to ask whether a stay arrangement is possible.",
  },
  {
    q: "Q2. Is there an ashram at Balprada?",
    a: "Yes, Balprada has an ashram and clinic that are open 7 days a week for consultation and follow-up care.",
  },
  {
    q: "Q3. Can I get admitted for treatment?",
    a: "Admission is not described on the website, so please confirm directly with the team before traveling.",
  },
  {
    q: "Q4. What are the OPD timings?",
    a: "OPD runs daily from 10:00 AM to 2:00 PM at the Main Branch.",
  },
  {
    q: "Q5. Is there a free OPD?",
    a: "Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Q6. Is a pathology lab available?",
    a: "Yes, Balprada Pathology Lab supports blood, urine and diagnostic testing.",
  },
  {
    q: "Q7. Should I call before visiting?",
    a: "Yes, please call or WhatsApp 8126364606 to confirm timing and branch availability.",
  },
  {
    q: "Q8. How can I book an appointment?",
    a: "Call or WhatsApp 8126364606 or use the Book Appointment option on the website.",
  },
];

const closingPoints = [
  "If you are traveling to Bilari for Ayurvedic care, call or WhatsApp 8126364606 first to confirm timing, stay questions and what to carry.",
  "Visit Balprada Ayurvedic Hospital and Research Center for a guided consultation in a calm ashram setting.",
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

export default function AyurvedicHospitalBilariAshramVisitGuide() {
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
                Plan Your Visit to Balprada Today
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