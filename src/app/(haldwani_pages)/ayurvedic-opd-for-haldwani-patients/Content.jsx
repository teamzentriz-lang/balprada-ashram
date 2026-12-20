import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic OPD for Haldwani Patients: Timings, Booking and Visit Guide",
  points: [
    "An outpatient department, commonly called OPD, allows you to consult, discuss reports and receive guidance without being admitted. For Haldwani families, a well planned OPD visit can be completed with less confusion and fewer repeat journeys.",
    "Balprada Ayurvedic Hospital and Research Center offers OPD consultation in Moradabad district, Uttar Pradesh. There is no Balprada OPD inside Haldwani, so patients need to travel to one of the two branches.",
    "Here you will find OPD timings, booking choices, a step by step visit guide, concerns that can be discussed and practical advice for follow up after returning to Uttarakhand.",
  ],
};

const sections = [
  {
    title: "OPD Timings and Locations",
    subs: [
      {
        title: "Daily OPD at the Main Branch",
        points: [
          "OPD consultation at the main branch is held daily from 10:00 AM to 2:00 PM. The ashram and clinic remain open seven days a week, but calling ahead is wise around festivals or during difficult weather.",
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Phone and WhatsApp: 8126364606.",
        ],
      },
      {
        title: "Sunday Availability in Moradabad",
        points: [
          "The Moradabad branch has Sunday availability and may suit patients who cannot take leave on a working day. Please confirm the slot by phone before travelling, because this branch does not follow the daily main branch schedule.",
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Phone: 9410447000.",
        ],
      },
      {
        title: "Free OPD on the 15th",
        points: [
          "Free OPD consultation is available on the 15th of every month. Free consultation should not be taken to mean that medicines, laboratory tests or therapies are also free, so ask about those charges separately.",
          "Confirm the branch and arrival time before planning travel for this date. Carry the same complete records that you would bring on any other day, and leave extra time in case more visitors are present.",
        ],
      },
    ],
  },
  {
    title: "OPD Guidance for Different Patients",
    subs: [
      {
        title: "Older Adults",
        points: [
          "Senior patients often take several medicines for different conditions, so carry every strip and prescription. A companion should note falls, memory changes, appetite and sleep, which the patient may forget or consider too minor to mention.",
          "Choose a travel day when the patient is rested and weather is comfortable. Ask in advance about seating and walking needs, and keep the visit simple instead of adding other errands in Moradabad.",
        ],
      },
      {
        title: "Working Adults and Students",
        points: [
          "Describe shift timings, long sitting hours, hostel food or irregular meals honestly. Advice that ignores your daily schedule is hard to follow, so ask for options that can be managed at work, college or during travel.",
          "Sunday availability at the Moradabad branch may reduce missed work. Confirm it early, since arranging leave or transport on assumption can lead to disappointment if the schedule has changed.",
        ],
      },
      {
        title: "Children",
        points: [
          "A parent or guardian should accompany every child and bring growth details, vaccination history and previous prescriptions. Never give a child an adult herbal dose, and mention allergies or earlier reactions before any preparation is accepted.",
          "Fever with unusual sleepiness, breathing difficulty, fits, repeated vomiting or poor feeding needs urgent local care. A long journey for routine consultation should wait until the child has been assessed and is well.",
        ],
      },
      {
        title: "Follow Up Patients",
        points: [
          "Bring the previous Balprada prescription, unused medicines and your symptom diary. Say which instructions were easy, which were missed and whether anything new was started by another provider since the last visit.",
          "Compare new reports with earlier ones and carry both. A follow up is the right time to ask whether the plan should continue, change or stop, instead of repeating it automatically.",
        ],
      },
    ],
  },
  {
    title: "Booking an OPD Visit",
    subs: [
      {
        title: "Appointment Page",
        points: [
          "Visit the appointment page on balpradaindia.com, add patient details, choose the preferred branch and select a health concern. The team then responds about consultation timing and the next steps for your visit.",
          "Available concern choices include kidney, liver, cancer support, heart, diabetes and thyroid, women health and other matters. Select the main concern even if you also have other problems to discuss.",
        ],
      },
      {
        title: "Call or WhatsApp",
        points: [
          "Call or message 8126364606 and mention that you are travelling from Haldwani. Give the preferred date, patient age, main complaint and any mobility difficulty, then ask for confirmation before booking transport.",
          "Ask about consultation charges, expected waiting, advance requirements and accepted payment methods. The website does not list regular OPD fees, so a phone call is the dependable way to learn the current amount.",
        ],
      },
    ],
  },
  {
    title: "Who Can Benefit From a Planned OPD Visit",
    subs: [
      {
        title: "Suitable Concerns",
        points: [
          "OPD care suits stable patients seeking guidance for long standing concerns, review of reports, diet direction or supportive Ayurvedic care. The patient should be able to travel, wait comfortably and follow instructions at home afterwards.",
          "It is also helpful for people who want to understand whether a supportive programme is appropriate before committing to it. Assessment comes first, and not every visitor will need Panchakarma or other therapies.",
        ],
      },
      {
        title: "When OPD Is Not Enough",
        points: [
          "Chest pain, breathlessness at rest, stroke signs, heavy bleeding, seizures, serious injury or unconsciousness require emergency care. Reach an equipped hospital in Haldwani immediately instead of waiting for the next OPD session.",
          "High fever with confusion, severe dehydration, sharply reduced urine or intense abdominal pain also needs prompt assessment. Once the condition is stable, your local team can advise whether travelling for supportive consultation is safe.",
        ],
      },
    ],
  },
  {
    title: "Concerns Discussed in OPD",
    subs: [
      {
        title: "Kidney and Urinary Health",
        points: [
          "Kidney failure, stones, swelling and diabetes linked kidney concerns can be discussed. Bring creatinine, urea, electrolytes, urine examination and ultrasound, along with a record of urine output or weight if your specialist has advised it.",
          "Mention dialysis days and fluid restrictions clearly. Plan travel so that scheduled dialysis is never missed, and do not take any new preparation until its suitability with your kidney condition has been checked.",
        ],
      },
      {
        title: "Liver and Digestion",
        points: [
          "Fatty liver, jaundice, weak digestion and related complaints can be reviewed. Carry liver function tests and ultrasound findings, and describe appetite, bowel habits, alcohol use and recent medicines honestly.",
          "Persistent jaundice, swelling of the abdomen or earlier bleeding calls for continued specialist supervision. Ayurvedic support should work around that care, with every medicine list shared between providers.",
        ],
      },
      {
        title: "Diabetes, Thyroid and Blood Pressure",
        points: [
          "Bring HbA1c, sugar readings, thyroid results and a blood pressure record where relevant. Note any episodes of shaking, sweating, dizziness or unusual fatigue, because these may affect food and medicine timing advice.",
          "Do not skip prescribed tablets or insulin on the travel day without medical direction. If fasting is needed for a test, ask beforehand how to manage medicines and when you may eat safely.",
        ],
      },
      {
        title: "Women Wellness",
        points: [
          "Menstrual changes, hormonal concerns and weakness can be discussed privately. Record the date of the last period, cycle length, flow and pain, and carry ultrasound or blood test reports if they are available.",
          "State clearly if you are pregnant, might be pregnant or are breastfeeding. This information changes which foods, herbs and therapies can be considered and should be shared at the start.",
        ],
      },
      {
        title: "Cancer Support",
        points: [
          "Supportive guidance may cover diet, strength, energy and emotional balance. Bring the diagnosis, treatment dates, latest scans and blood counts, so that advice respects the present stage of oncology care.",
          "Never postpone chemotherapy, radiation or surgery for an OPD visit. Show all proposed preparations to your cancer team before use and avoid anything they consider unsafe during treatment.",
        ],
      },
    ],
  },
  {
    title: "Your OPD Day Step by Step",
    subs: [
      {
        title: "Before Leaving Haldwani",
        points: [
          "Reconfirm the appointment, check road or train status and place reports in date order. Pack medicines, identification, water according to medical advice, suitable food and a notebook with your most important questions.",
          "Moradabad is about 105 to 120 kilometres by road, commonly two and a half to three hours of driving. Start early and allow additional time to reach the main branch in Bilari tehsil.",
        ],
      },
      {
        title: "On Arrival",
        points: [
          "Share the patient name, booking details and any urgent discomfort at the start. Tell the team if the patient is feeling faint, has low sugar or cannot sit for long while waiting.",
          "Keep reports and medicine packets together. One companion can assist with details and instructions, while the patient describes symptoms in their own words without being interrupted or hurried by relatives.",
        ],
      },
      {
        title: "During Consultation",
        points: [
          "Explain the main concern first, followed by past illnesses, current treatment, allergies, appetite, sleep and routine. Accurate answers matter more than ideal answers, including information about tobacco, alcohol and missed doses.",
          "Ask what the next step is, which medicines to take, what food changes are needed and whether tests or therapies are advised. Request a simple explanation of anything that remains unclear.",
        ],
      },
      {
        title: "Before Returning",
        points: [
          "Check medicine names, quantity, timing and storage. Confirm the follow up period, warning signs, refill process and expected expense, and make sure the written instructions can be understood by whoever helps at home.",
          "If testing was done, ask when and how results will be shared. Note the correct phone number for questions so that you do not rely on messages forwarded through relatives or acquaintances.",
        ],
      },
    ],
  },
  {
    title: "Support Services Linked With OPD",
    subs: [
      {
        title: "Pathology Lab",
        points: [
          "Balprada Labs supports blood, urine and routine diagnostic testing, including kidney, liver, thyroid, sugar and lipid tests. Ask about preparation and report timing in advance if you hope to finish testing on the same day.",
        ],
      },
      {
        title: "Wellness Facilities",
        points: [
          "Panchakarma, yoga, naturopathy, meditation and physiotherapy can complement the care plan when suitable. Ask how many sittings are involved and whether repeated travel from Haldwani is realistic before starting a programme.",
        ],
      },
      {
        title: "Herbal Medicines",
        points: [
          "Balprada Herbal Wellness prepares traditional and patent Ayurvedic medicines. Use them according to your own instructions, retain the packaging and report any unexpected reaction without waiting for the next scheduled visit.",
        ],
      },
    ],
  },
  {
    title: "Follow Up After OPD",
    subs: [
      {
        title: "Keep a Simple Record",
        points: [
          "Write down daily medicine timing, symptoms, sleep, appetite and relevant readings. This makes the next discussion focused and shows whether changes are consistent or limited to a few good or difficult days.",
        ],
      },
      {
        title: "Review at the Right Time",
        points: [
          "Return or contact the team when advised, and repeat tests on schedule. Do not assume that feeling better means a condition has resolved, particularly for kidney, liver, sugar, thyroid or pressure concerns.",
        ],
      },
      {
        title: "Stay Connected With Local Care",
        points: [
          "Continue visits with your specialist in Haldwani and carry the Balprada prescription to those appointments. Coordinated information reduces the chance of duplicate medicines, harmful combinations and conflicting food advice.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is there a Balprada OPD in Haldwani?",
    a: "No. OPD is available at the branches in Moradabad district.",
  },
  {
    q: "What are the daily OPD timings?",
    a: "10:00 AM to 2:00 PM at the main branch.",
  },
  {
    q: "Is Sunday consultation possible?",
    a: "Yes. Call the Moradabad branch before visiting.",
  },
  {
    q: "When is OPD free?",
    a: "On the 15th of every month.",
  },
  {
    q: "Are medicines free on that day?",
    a: "Please confirm medicine, test and therapy charges by phone.",
  },
  {
    q: "How can I book?",
    a: "Use the appointment page, call or WhatsApp 8126364606.",
  },
  {
    q: "What should I bring?",
    a: "Reports, prescriptions, current medicines and symptom notes.",
  },
  {
    q: "Does OPD require admission?",
    a: "No. OPD consultation is an outpatient visit.",
  },
];

const bookingPoints = [
  "Pick a suitable date, gather records and confirm the branch before leaving. Clear preparation helps Haldwani patients make better use of the consultation and return home knowing exactly what to follow.",
  "Call or WhatsApp 8126364606 for booking, or call 9410447000 for the Moradabad branch. This content is general information and does not replace personal medical advice or emergency treatment.",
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

export default function AyurvedicOpdForHaldwaniPatients() {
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

                {section.points && <BulletList points={section.points} />}

                {section.subs && (
                  <div className="space-y-8 text-gray-700">
                    {section.subs.map((sub) => (
                      <div key={sub.title}>
                        <h3 className="mb-3 font-semibold text-gray-900">
                          {sub.title}
                        </h3>
                        <BulletList points={sub.points} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Reserve Your OPD Visit
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {bookingPoints.map((point) => (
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