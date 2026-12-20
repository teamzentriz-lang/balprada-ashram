import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Best Ayurvedic Hospital Haldwani: Care for Patients at Balprada",
  points: [
    "Families searching for the best Ayurvedic hospital in Haldwani usually want more than a nearby signboard. They want a place that listens carefully, studies previous reports, explains the plan clearly and stays connected through follow-up.",
    "Balprada Ayurvedic Hospital and Research Center is located in Moradabad district, Uttar Pradesh, not inside Haldwani. Patients from Haldwani can plan a visit for consultation, supportive therapies and continued guidance in a calm ashram setting.",
    "The hospital brings 35 years of experience in Ayurvedic care, with attention to kidney, liver, cancer supportive care, heart and lifestyle concerns, diabetes, thyroid problems and the health needs of women.",
  ],
};

const sections = [
  {
    title: "Why Haldwani Patients Consider Balprada",
    points: [
      "Long experience matters when a health concern has continued for months or years. Balprada has served patients since 1991, combining traditional Ayurvedic principles with an organised care journey that moves from consultation to planning, support and follow-up.",
      "Several forms of supportive care are available within one system, including Panchakarma, yoga, meditation, naturopathy, physiotherapy and pathology support. This can reduce the need to arrange each service separately during a planned visit from Uttarakhand.",
      "Ayurvedic preparations are made through the Balprada pharmacy under organised conditions. Patients receive medicines as part of an individual plan, so the same preparation or dose should never be copied from a relative or neighbour.",
      "The ashram environment encourages regular meals, restful habits and a disciplined routine. For many families, stepping away from a rushed daily schedule creates useful space to learn practical changes that can continue after returning to Haldwani.",
    ],
  },
  {
    title: "Our Ayurvedic Treatment Areas",
    subs: [
      {
        title: "Kidney and Urinary Care",
        points: [
          "Support is available for kidney function concerns, kidney failure, kidney stones, swelling and kidney problems linked with diabetes. Recent creatinine, urea, electrolyte, urine and ultrasound reports help create a clearer picture before any plan is suggested.",
          "Ayurvedic care for the kidneys is considered alongside diet, fluid intake, blood pressure and blood sugar. Fluid and food advice differs greatly between patients, so general internet rules about drinking more water can be unsafe for some people.",
          "Patients already on dialysis or kidney medicines should continue them unless their treating specialist advises a change. Ayurvedic support should be discussed openly with every provider and should not be treated as a replacement for dialysis or transplant care.",
        ],
      },
      {
        title: "Liver and Digestive Care",
        points: [
          "Care is offered for fatty liver, jaundice, weak digestion and general liver health. The plan may include medicines, simple meal timing, food correction and daily activity, depending on symptoms, test results, body strength and existing medical conditions.",
          "Liver function tests, ultrasound findings and a list of all current medicines are useful during consultation. Some painkillers, supplements and unlabelled herbal products can strain the liver, so it is important to mention every item being taken.",
          "Yellow eyes, dark urine, abdominal swelling, black stool, vomiting blood or unusual sleepiness need prompt hospital attention. These signs should be checked urgently in Haldwani before anyone considers travelling for routine Ayurvedic consultation.",
        ],
      },
      {
        title: "Diabetes and Thyroid Care",
        points: [
          "Ayurvedic and lifestyle support focuses on blood sugar, energy, weight, digestion and metabolic balance. Fasting sugar, post meal sugar and HbA1c reports allow progress to be judged with measurable information instead of relying only on how one feels.",
          "Hypothyroidism and hyperthyroidism care begins with a review of thyroid test reports, symptoms and present medicines. Food routine, sleep and stress guidance may be added while thyroid levels continue to be checked at suitable intervals.",
          "Insulin, diabetes tablets and thyroid medicines should not be stopped suddenly. Any adjustment needs medical review and repeat testing, because unplanned withdrawal can cause serious changes even when a person initially feels comfortable.",
        ],
      },
      {
        title: "Heart and Lifestyle Care",
        points: [
          "Guidance is available for blood pressure, obesity, diabetes and stress related concerns. Ayurvedic support can be combined with sensible food habits, gentle movement, breathing practice and regular monitoring to build a routine that feels realistic at home.",
          "Carry recent blood pressure readings, cholesterol reports, ECG findings and prescriptions when available. A written record of two or three weeks of readings often gives more useful information than one measurement taken after a long road journey.",
          "Chest pain, sudden breathlessness, fainting, weakness on one side or difficulty speaking are emergencies. Call local emergency services or reach the nearest equipped hospital immediately, without waiting for an appointment or travelling to another district.",
        ],
      },
      {
        title: "Cancer Supportive Care",
        points: [
          "Sensitive Ayurvedic supportive care focuses on strength, diet, energy and emotional balance during serious illness. It is intended to support the patient as a whole person while recognising that every diagnosis, stage and treatment history is different.",
          "Biopsy results, scan reports, discharge summaries and details of surgery, chemotherapy or radiation should be shared. This information is essential because some foods, herbs or therapies may be unsuitable at certain points during oncology treatment.",
          "Supportive care does not replace treatment advised by a cancer specialist. Families should keep scheduled scans and therapy sessions, and should confirm that Ayurvedic medicines are acceptable before taking them together with ongoing cancer drugs.",
        ],
      },
      {
        title: "Women Wellness",
        points: [
          "Private and personalised care is available for hormonal balance, menstrual health and weakness. Discussion may cover cycle pattern, digestion, sleep, stress, activity and previous reports so that advice reflects the stage of life and individual needs.",
          "Heavy bleeding, severe pelvic pain, bleeding after menopause or a possible pregnancy should be assessed without delay. Women who are pregnant, planning pregnancy or breastfeeding must mention it before taking any medicine or joining a therapy.",
        ],
      },
    ],
  },
  {
    title: "Panchakarma and Supportive Facilities",
    subs: [
      {
        title: "Panchakarma Therapy",
        points: [
          "Panchakarma procedures are planned to support cleansing, balance and recovery after individual assessment. They are not a fixed package for everyone, and the choice depends on age, strength, digestion, present illness and previous medical history.",
          "Food, rest and daily routine guidance form an important part of the programme. People with advanced kidney, heart or liver disease, pregnancy, recent surgery or marked weakness may need to avoid certain procedures altogether.",
        ],
      },
      {
        title: "Yoga and Meditation",
        points: [
          "Yoga practice supports posture, breathing, flexibility and routine building. Gentle movements can be selected according to comfort and ability, which is especially helpful for people who have been inactive for a long time because of illness.",
          "Guided meditation and breath awareness support emotional steadiness and restful sleep. These simple practices can be continued in Haldwani for a few minutes each day without special equipment or a demanding schedule.",
        ],
      },
      {
        title: "Naturopathy and Physiotherapy",
        points: [
          "Naturopathy uses nature based practices and lifestyle correction to support the wider care plan. Recommendations are most useful when they match the climate, work timings, food availability and daily responsibilities of the patient.",
          "Physiotherapy supports safe movement, mobility, strength and recovery. Patients with back, neck or joint difficulty should bring imaging reports and mention any fall, numbness or sudden weakness before beginning exercises.",
        ],
      },
      {
        title: "Balprada Pathology Lab",
        points: [
          "The in house pathology service provides blood, urine and diagnostic testing support. Test based review helps patients and families compare results over time and notice changes that symptoms alone may not reveal.",
          "Carry older reports even if new tests may be advised. Comparing previous and current values can show the direction of a condition and may prevent confusion about when a problem first appeared.",
        ],
      },
    ],
  },
  {
    title: "Your Care Journey From Haldwani",
    subs: [
      {
        title: "Step One: Call Before Travelling",
        points: [
          "Contact the main branch on 8126364606 and briefly explain the health concern, current condition and available reports. Ask about the suitable visit day, timing, expected charges and anything that should be carried or avoided before arrival.",
        ],
      },
      {
        title: "Step Two: Consultation and Report Review",
        points: [
          "The first consultation considers the main complaint, medical history, routine, medicines and treatment goals. Honest information about tobacco, alcohol, supplements and missed medicines helps create safer and more relevant advice.",
        ],
      },
      {
        title: "Step Three: Personalised Plan",
        points: [
          "A suitable plan may include Ayurvedic medicines, diet discipline, lifestyle correction and selected supportive therapies. Patients should ask how each medicine is taken, which foods to limit, when tests should be repeated and which warning signs require urgent care.",
        ],
      },
      {
        title: "Step Four: Follow Up",
        points: [
          "Regular review helps the care team observe progress and adjust guidance. Haldwani patients should ask which follow ups require an in person visit and keep a simple diary of symptoms, readings and medicine timing.",
        ],
      },
    ],
  },
  {
    title: "How to Reach Balprada From Haldwani",
    points: [
      "Moradabad is roughly 105 to 120 kilometres from Haldwani by road, and the drive commonly takes about two and a half to three hours. Traffic, weather and road work can change this, so keep extra time.",
      "Trains also connect Haldwani with Moradabad, with typical journeys of around two and a half to three and a half hours. Check the current railway timetable before booking, because train days and timings can change.",
      "The main branch is in Bilari tehsil, so allow additional local travel time beyond Moradabad city. Use the full address and confirm the route by phone before starting, particularly when travelling with an elderly or weak patient.",
      "Pack prescriptions, recent test reports, regular medicines, identification and comfortable clothing. A family member can help note instructions, manage records and support the patient during the return journey to Haldwani.",
    ],
  },
  {
    title: "Branch Address and Timings",
    subs: [
      {
        title: "Main Branch in Bilari",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
          "The ashram and clinic remain open seven days a week, with consultation from 10:00 AM to 2:00 PM. Phone or WhatsApp number: 8126364606. Email: balpradaindia@gmail.com.",
        ],
      },
      {
        title: "Moradabad City Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001.",
          "This branch offers Sunday consultation availability. Please call 9410447000 before visiting to confirm that the schedule suits your travel plan from Haldwani.",
        ],
      },
      {
        title: "Free OPD Day",
        points: [
          "Free OPD consultation is available on the 15th of every month. Call ahead to confirm timing and to ask whether medicines, tests or therapies carry separate charges, so that your family can budget properly.",
        ],
      },
    ],
  },
  {
    title: "Tips to Choose an Ayurvedic Hospital Near Haldwani",
    points: [
      "Look for a place that asks about your diagnosis, reports, allergies and current medicines before recommending anything. Careful history taking is a stronger sign of responsible care than quick promises made after a very short conversation.",
      "Be cautious about guaranteed cures, especially for kidney failure, cirrhosis, cancer or diabetes. A trustworthy discussion explains what supportive care may help with, where its limits are and when hospital or specialist treatment remains necessary.",
      "Ask for clear medicine instructions and information about the preparations being given. Do not use unlabelled powders or tablets, and report new swelling, rash, vomiting, reduced urine or yellow eyes without waiting for the next review.",
    ],
  },
];

const faqs = [
  {
    q: "Is Balprada Ayurvedic Hospital located in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh. Patients from Haldwani can visit after confirming the schedule by phone.",
  },
  {
    q: "Which concerns receive Ayurvedic care?",
    a: "Kidney, liver, cancer supportive care, heart and lifestyle, diabetes, thyroid and women wellness concerns.",
  },
  {
    q: "Is Panchakarma suitable for everyone?",
    a: "No. Suitability is decided after individual assessment of strength, illness and medical history.",
  },
  {
    q: "Can I continue my current medicines?",
    a: "Do not stop them on your own. Share every prescription during consultation.",
  },
  {
    q: "Which reports should I bring?",
    a: "Bring recent blood and urine tests, scans, discharge summaries and all prescriptions.",
  },
  {
    q: "When is the free OPD?",
    a: "It is on the 15th of every month. Please confirm timing before travelling.",
  },
  {
    q: "Is indoor stay available?",
    a: "Please call before travelling to confirm admission, room availability, food arrangements and charges.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call or WhatsApp 8126364606, or use the appointment page on balpradaindia.com.",
  },
];

const bookingPoints = [
  "Start with a phone call, collect your reports and plan travel around the confirmed consultation time. Balprada Ayurvedic Hospital and Research Center welcomes Haldwani patients who want personalised Ayurvedic guidance with steady follow up.",
  "Call or WhatsApp 8126364606 for the main branch, or 9410447000 for Sunday availability in Moradabad city. This page offers general information only and does not replace personal medical advice or emergency treatment.",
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

export default function BestAyurvedicHospitalHaldwani() {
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
                Book Your Consultation From Haldwani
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