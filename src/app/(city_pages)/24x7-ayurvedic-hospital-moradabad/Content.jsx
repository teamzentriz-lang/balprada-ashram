import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "People searching for a 24x7 Ayurvedic hospital in Moradabad are often worried about a relative at night, so clear timing information matters more than attractive promises or general claims.",
  "Balprada Ayurvedic Hospital and Research Center offers planned Ayurvedic consultation and follow up, and its published consultation hours are 10:00 AM to 2:00 PM, not round the clock.",
  "The ashram and clinic are described as open 7 days a week, which should be understood as daily availability and not as a 24 hour emergency service.",
  "For any sudden or serious problem at any hour, go to the nearest emergency hospital first and consider Ayurvedic follow up only after the condition is stable.",
];

const sections = [
  {
    title: "OPD Timings and Branches",
    groups: [
      {
        sub: "Main Branch in Bilari",
        points: [
          "The main branch is located at Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
          "Consultation runs daily from 10:00 AM to 2:00 PM, and patients can call or send a WhatsApp message on 8126364606 before planning their visit.",
          "Families coming from a distance should aim to arrive well before closing time, so that history, reports and questions can be discussed without unnecessary hurry.",
        ],
      },
      {
        sub: "Moradabad Branch",
        points: [
          "The city branch is at F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, which may be convenient for residents of the city.",
          "A vaidya is available on Sundays at this branch, so please call 9410447000 to confirm the timing before leaving home.",
          "Do not assume that the Moradabad branch offers consultation every day, and check whether your visit should be at the city branch or in Bilari.",
        ],
      },
      {
        sub: "Monthly Free OPD",
        points: [
          "A free OPD consultation is offered on the 15th of every month, which may help first time visitors and families seeking initial guidance.",
          "Medicines, tests and therapies should not be assumed to be free, so confirm the venue and possible charges when you call.",
        ],
      },
    ],
  },
  {
    title: "Emergency Care Versus Ayurvedic OPD",
    groups: [
      {
        sub: "Go to Emergency Immediately",
        points: [
          "Chest pain, pressure or unusual sweating can indicate a heart emergency, and waiting for an OPD opening time may cause serious and lasting harm.",
          "Severe breathlessness, fainting, seizure, confusion, sudden weakness of the face or limbs and slurred speech require urgent medical attention without delay.",
          "Heavy bleeding, vomiting blood, black stools, severe abdominal pain, major injury, poisoning or serious burns must be treated at an emergency facility.",
          "Very low urine output, breathlessness with swelling or sudden deterioration in a kidney patient needs immediate hospital assessment and possibly dialysis.",
          "In India, you can call 112 for emergency help or 108 for ambulance support where the service is available in your area.",
        ],
      },
      {
        sub: "Suitable for Planned Consultation",
        points: [
          "Long standing digestive complaints, joint discomfort, lifestyle concerns, general weakness and similar stable problems can usually be discussed during regular OPD hours.",
          "People already under treatment for kidney, liver, heart, diabetes or thyroid conditions may seek supportive guidance while continuing their necessary medical care.",
          "If symptoms become severe while you are waiting for a planned appointment, treat it as urgent and do not rely on home remedies.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns Supported",
    groups: [
      {
        sub: "Kidney, Liver and Digestion",
        points: [
          "Kidney and urinary care covers kidney failure support, kidney stones and swelling, with attention to diet, fluid advice, current medicines and available reports.",
          "Liver and digestive care includes fatty liver, jaundice and weak digestion, where food habits, symptoms and laboratory results are reviewed together.",
        ],
      },
      {
        sub: "Lifestyle and Hormonal Health",
        points: [
          "Guidance is offered for diabetes, thyroid imbalance, blood pressure and obesity, along with practical advice about food, sleep, stress and suitable activity.",
          "Women wellness care addresses hormonal balance, menstrual health, weakness and maternal wellbeing, with extra caution during pregnancy and breastfeeding.",
        ],
      },
      {
        sub: "Cancer Supportive Care",
        points: [
          "Supportive guidance focuses on strength, diet and stress during the care journey, and may help patients organise healthier daily habits.",
          "It should never replace surgery, chemotherapy, radiotherapy or regular oncology review, and every herb should be disclosed to the cancer treatment team.",
        ],
      },
    ],
  },
  {
    title: "Services Available During Visits",
    groups: [
      {
        sub: "Consultation and Medicines",
        points: [
          "Consultation considers your main concern, medical history, digestion, sleep, routine and goals before Ayurvedic medicines and lifestyle guidance are suggested.",
          "Balprada prepares medicines in its own pharmacy, and patients should request clear instructions about dose, timing, food restrictions, storage and duration.",
          "Do not suddenly stop insulin, blood pressure tablets, heart medicines or other prescriptions unless the prescribing professional advises a change.",
        ],
      },
      {
        sub: "Tests and Therapies",
        points: [
          "The pathology lab supports blood, urine and other diagnostic testing, and you should confirm sample timings and report delivery before visiting for tests.",
          "Panchakarma, yoga, naturopathy, meditation and physiotherapy are listed facilities, used according to individual suitability and not as emergency treatment.",
          "Ask whether a therapy requires an appointment, fasting, an attendant or more than one sitting, so that travel can be arranged properly.",
        ],
      },
    ],
  },
  {
    title: "How to Plan Your Visit",
    groups: [
      {
        sub: "Before Leaving Home",
        points: [
          "Call the chosen branch to confirm availability, especially on Sundays, public holidays, festival days, the 15th of the month or during bad weather.",
          "Keep old prescriptions, recent blood reports, scans and discharge summaries together, preferably arranged by date so that changes can be understood.",
          "Write down the names and doses of every medicine, supplement and herbal product being used, including those bought without a prescription.",
        ],
      },
      {
        sub: "For Elderly and Weak Patients",
        points: [
          "Bring a family member who knows the health history, and carry necessary medicines, water as permitted and suitable food for a diabetic patient.",
          "Tell the team in advance about wheelchair needs or difficulty in walking, and confirm what assistance is actually available at the branch.",
          "Avoid a long journey when the patient is unstable, very drowsy or breathless, and seek nearby emergency care instead of travelling for OPD.",
        ],
      },
      {
        sub: "During Consultation",
        points: [
          "Explain when the problem started, what has changed recently, which treatments were tried and whether any medicine caused discomfort or an allergic reaction.",
          "Ask what symptoms or tests will be monitored, when follow up is needed and which warning signs should send you to another hospital.",
        ],
      },
    ],
  },
  {
    title: "Care Between Visits",
    groups: [
      {
        sub: "Following the Plan Safely",
        points: [
          "Take medicines only in the advised amount, keep labels intact and never double a dose to make up for one that was missed.",
          "Stop a suspected product and seek medical advice if you develop rash, swelling, breathing difficulty, yellow eyes, persistent vomiting or unusual weakness.",
          "Follow food and routine guidance in a practical way, and discuss difficulties rather than adopting severe fasting or removing many foods.",
        ],
      },
      {
        sub: "Follow Up and Records",
        points: [
          "A simple health diary can record symptoms, blood pressure, sugar readings, sleep, appetite and medicines, depending on the condition being monitored.",
          "Ask about follow up by phone before assuming it is available, and remember that a message is not suitable for reporting a medical emergency.",
          "Many long standing concerns need weeks or months of review, and no treatment plan can guarantee a cure or a fixed result.",
        ],
      },
    ],
  },
  {
    title: "Choosing the Right Care in Moradabad",
    groups: [
      {
        sub: "Points to Check",
        points: [
          "Confirm actual opening hours, emergency capability, admission arrangements, test facilities and expected charges instead of relying only on a search result label.",
          "A trustworthy plan explains its limits, reviews your present medicines and encourages specialist or emergency treatment whenever your condition requires it.",
          "Balprada may suit patients seeking planned Ayurvedic care with diet guidance and follow up, while emergencies need a properly equipped 24 hour hospital.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is Balprada open 24x7?",
    a: "No round the clock service is listed. Consultation is from 10:00 AM to 2:00 PM.",
  },
  {
    q: "Is the main branch open on Sunday?",
    a: "It is listed as open daily. Please call to confirm.",
  },
  {
    q: "Is consultation available in Moradabad city?",
    a: "Yes, a vaidya is available on Sundays at the New Moradabad branch.",
  },
  {
    q: "Can I visit at night?",
    a: "Do not plan a night visit. For urgent problems, go to an emergency hospital.",
  },
  {
    q: "Is indoor admission available?",
    a: "Please contact the hospital to confirm before travelling.",
  },
  {
    q: "When is the free OPD?",
    a: "It is on the 15th of every month.",
  },
  {
    q: "Are tests available?",
    a: "Yes, blood and urine testing support is listed. Confirm timings first.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606 or 9410447000, or use the website appointment page.",
  },
];

export default function Balprada24x7AyurvedicHospital() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                24x7 Ayurvedic Hospital in Moradabad: Timings and Care
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                What Patients Should Know First
              </h2>

              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                {introPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                <div className="space-y-8 text-gray-700">
                  {section.groups.map((group) => (
                    <div key={group.sub}>
                      <h3 className="mb-3 font-semibold text-gray-900">
                        {group.sub}
                      </h3>
                      <ul className="list-disc space-y-3 pl-5">
                        {group.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation at Balprada
              </h2>

              <div className="mb-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Main Branch</p>
                    <p className="text-black">
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Moradabad Branch</p>
                    <p className="text-black">
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Contact Balprada</p>
                    <div className="flex flex-wrap items-center gap-3 text-black">
                      <a href="tel:9410447000" className="hover:underline">
                        9410447000
                      </a>
                      <span className="text-gray-400">|</span>
                      <a href="tel:8126364606" className="hover:underline">
                        8126364606
                      </a>
                    </div>
                  </div>
                </div>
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