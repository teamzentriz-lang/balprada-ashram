import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Hospital in Bilari Open 7 Days a Week at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center is an Ayurvedic hospital in Tehsil Bilari, District Moradabad, where the ashram and clinic stay open 7 days a week for guided consultation and follow-up care.",
    "Patients searching for a 24x7 Ayurvedic hospital in Bilari should know the exact timing in advance, so this page explains clearly when the Main Branch is open, how to reach the team and what to do in an emergency.",
    "The Main Branch OPD runs daily from 10:00 AM to 2:00 PM, and patients can call or send a WhatsApp message on 8126364606 before visiting to confirm availability.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up in a peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Balprada Timings at a Glance",
    points: [
      "Main Branch in Bilari: open daily, 10:00 AM to 2:00 PM, with the ashram and clinic open 7 days a week.",
      "Free OPD consultation: available on the 15th of every month at the Main Branch.",
      "Moradabad Branch: Sunday availability, and patients are asked to call 9410447000 before visiting.",
      "Appointments: book through the Book Appointment option on the website, by WhatsApp or by phone before visiting.",
      "Branch specific availability and consultation flow can be confirmed by phone, so patients should call before traveling from far.",
      "Balprada does not describe itself as an emergency or night time service, so patients who need urgent help at any hour should contact emergency medical services first.",
    ],
  },
  {
    title: "Is Balprada a 24x7 Hospital",
    points: [
      "Balprada is open every day of the week, which is helpful for working families, elderly patients and people who travel from nearby villages.",
      "Consultation timing at the Main Branch is 10:00 AM to 2:00 PM, so patients should plan their visit within these hours and call ahead.",
      "Round the clock emergency care is not listed among the services, and patients should not wait for an OPD visit during a medical emergency.",
      "Patients with long-standing concerns such as kidney, liver, diabetes, thyroid, heart and lifestyle conditions benefit most from planned consultation and regular follow-up.",
      "For any question about timing outside OPD hours, patients can call or WhatsApp 8126364606 and ask for current guidance.",
      "The team prefers patients to confirm details by phone, so that nobody travels a long distance and finds the timing unsuitable.",
    ],
  },
  {
    title: "Who Should Visit Balprada Ayurvedic Hospital in Bilari",
    points: [
      "Patients with kidney concerns such as swelling, kidney stones or kidney function trouble who want Ayurvedic consultation and lifestyle care.",
      "Patients with liver and digestive concerns such as fatty liver, jaundice and weak digestion who need medicine, diet and routine based care.",
      "Patients and families seeking supportive Ayurvedic care for strength, diet, energy and emotional balance during serious illness.",
      "Patients with blood pressure, diabetes, thyroid or weight concerns who need long-term lifestyle correction.",
      "Women who want private, sensitive and personalized care for hormonal balance, menstrual health or weakness.",
      "Elderly patients and families from Bilari and nearby villages who want a calm and respectful place for consultation.",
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
    title: "How a Visit Works Step by Step",
    points: [
      "Call or WhatsApp 8126364606 to confirm the day, timing and branch before leaving home.",
      "Reach the Main Branch within the OPD hours of 10:00 AM to 2:00 PM and share your concern at the front desk.",
      "Consultation: the team reviews symptoms, medical history, current treatment, food habits, sleep, stress and daily routine.",
      "Ayurvedic plan: medicines, diet guidance and lifestyle correction are planned for the individual, not as a fixed package.",
      "Supportive facilities: panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support may be added where suitable.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over time.",
    ],
  },
  {
    title: "Facilities Available on the Campus",
    points: [
      "Panchakarma: therapies planned to support cleansing, balance and recovery according to individual assessment, with food, rest and daily routine guidance.",
      "Yoga: supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
      "Naturopathy: works with the natural healing capacity of the body through simple, nature-led practices and supportive routines.",
      "Meditation: guided meditation and breath awareness support emotional steadiness and restorative rest.",
      "Physiotherapy: supports safe movement, mobility, strength and recovery alongside the wider care plan.",
      "Balprada Pathology Lab: provides blood, urine and diagnostic testing support for a more complete care journey.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Ayurvedic Medicines and Herbal Products",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Medicines are suggested only after assessment, and patients should never start or stop a medicine on their own.",
      "Patients should share every current medicine, including regular tablets, so that the team can plan safely.",
      "Product inquiries for herbal tea, spices, oils, avaleh and other Balprada products can be shared through the contact form or phone.",
      "Self-medication with mixed home remedies or strong herbal powders can hide the real problem, so a guided consultation is always better.",
    ],
  },
  {
    title: "Pathology Lab Support Near Your Consultation",
    points: [
      "Balprada Pathology Lab supports blood, urine and diagnostic testing, so the team can review health details more clearly.",
      "Common tests include CBC, thyroid profile, liver function test, kidney function test, diabetes profile, lipid profile, urine routine and vitamin B12 and D.",
      "Patients should call before visiting to confirm test details, preparation, price and reporting time.",
      "Having reports in one place helps the team compare progress during follow-up visits.",
      "Patients can bring recent reports from outside, so that repeat testing is done only where needed.",
    ],
  },
  {
    title: "The Ashram Environment and Jansewa",
    points: [
      "The campus offers a calm, natural ashram setting, which supports discipline, rest and a more peaceful healing journey.",
      "Balprada works in the spirit of seva, with a service-first approach that treats every patient with humility and kindness.",
      "Jansewa initiatives are part of the wider Balprada mission, and patients can read more on the Jansewa and Ashram pages of the website.",
      "The organic food section of the website shares more about natural and healthy food choices linked with Balprada.",
      "Patients from nearby places often find the peaceful surroundings helpful when they are anxious about a long-term condition.",
    ],
  },
  {
    title: "What to Bring to Your Visit",
    points: [
      "Previous prescriptions, recent reports and details of current medicines.",
      "A clear note of symptoms, how long they have lasted and what makes them better or worse.",
      "A short note of daily diet, sleep and water routine.",
      "A family member, especially if the patient is elderly or traveling from far.",
      "Contact numbers, so that the team can guide you for follow-up.",
    ],
  },
  {
    title: "When to Seek Emergency Care First",
    points: [
      "Severe chest pain, sudden breathing difficulty or fainting needs immediate emergency medical care.",
      "Heavy bleeding, vomiting blood, black stools or severe stomach pain needs urgent attention at the nearest hospital.",
      "Sudden weakness of one side of the body, slurred speech or confusion needs emergency care without delay.",
      "Very high fever, seizures or a sudden drop in urine output need urgent medical help.",
      "Ayurvedic consultation can follow once the patient is stable, and reports from emergency care can be shared with the team.",
      "Please call your local emergency number or go to the nearest emergency hospital, and do not wait for OPD hours in such cases.",
    ],
  },
  {
    title: "Why Choose Balprada in Bilari",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "Ashram and clinic open 7 days a week, with clear OPD timing of 10:00 AM to 2:00 PM at the Main Branch.",
      "In-house herbal medicines, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support in one place.",
      "Located in Tehsil Bilari, so patients do not need to travel far for a proper Ayurvedic consultation.",
      "Free OPD consultation on the 15th of every month, and easy booking by phone, WhatsApp or the website.",
      "Clear communication, careful guidance and respect for each patient privacy and comfort.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is Balprada an Ayurvedic hospital in Bilari?",
    a: "Yes, Balprada Ayurvedic Hospital and Research Center is located in Tehsil Bilari, District Moradabad.",
  },
  {
    q: "Q2. Is Balprada open 24x7?",
    a: "The ashram and clinic are open 7 days a week, and the Main Branch OPD runs from 10:00 AM to 2:00 PM, so please call 8126364606 to confirm timing.",
  },
  {
    q: "Q3. Is emergency care available at night?",
    a: "Emergency or night services are not listed, so please go to the nearest emergency hospital in an emergency.",
  },
  {
    q: "Q4. Is the OPD open on Sundays?",
    a: "Yes, the ashram and clinic are open 7 days a week, and the Moradabad Branch has Sunday availability with a call before visiting.",
  },
  {
    q: "Q5. Is there a free OPD?",
    a: "Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Q6. Do I need an appointment?",
    a: "You can call, send a WhatsApp message or use the Book Appointment option, since availability is confirmed by phone.",
  },
  {
    q: "Q7. Is a pathology lab available?",
    a: "Yes, Balprada Pathology Lab supports blood, urine and diagnostic testing.",
  },
  {
    q: "Q8. How can I contact Balprada?",
    a: "Call or WhatsApp 8126364606, or email balpradaindia@gmail.com.",
  },
];

const closingPoints = [
  "If you are looking for a trusted Ayurvedic hospital in Bilari that is open all week, visit Balprada Ayurvedic Hospital and Research Center for a guided consultation.",
  "Call or WhatsApp 8126364606 before your visit to confirm timing, branch availability and what to carry.",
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

export default function AyurvedicHospitalBilariOpen7Days() {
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