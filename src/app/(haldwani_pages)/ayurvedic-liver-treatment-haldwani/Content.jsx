import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const pageTitle =
  "Ayurvedic Liver Treatment in Haldwani: Care, Tests and Planning With Balprada";

const sections = [
  {
    title: "Why Haldwani Families Look for Ayurvedic Liver Treatment",
    points: [
      "Many families in Haldwani search for ayurvedic liver treatment when they are dealing with fatty liver, jaundice, weak digestion or repeated changes in liver reports, and they want a calm, guided and long-term approach alongside their regular medical care.",
      "Balprada Ayurvedic Hospital & Research Center offers Liver and Digestive Care built on consultation, food guidance, routine correction and monitored herbal care.",
      "The liver supports digestion, metabolism and immunity, so liver concerns are looked at together with food habits, sleep, stress and daily routine instead of in isolation.",
      "Balprada has no branch in Haldwani, so this guide explains how patients can plan a visit to the Bilari and Moradabad branches in Uttar Pradesh.",
      "This page is for general awareness only and does not replace emergency care or the advice of the specialists already treating the patient.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    points: [
      "Balprada brings 35 years of experience in natural Ayurvedic care, with disciplined routines and a service-first spirit.",
      "Care combines consultation, in-house herbal medicines, diet discipline, yoga, naturopathy, panchakarma, meditation and physiotherapy in a peaceful ashram environment.",
      "The ashram and clinic stay open seven days a week, with consultation timing from 10:00 AM to 2:00 PM.",
      "Balprada Pathology Lab offers blood, urine and diagnostic testing support, so reports can be reviewed within the same care journey.",
      "Treatment areas include kidney, liver and digestive care, cancer supportive care, heart, diabetes, thyroid and women's wellness.",
    ],
  },
  {
    title: "Liver and Digestive Care Offered at Balprada",
    points: [
      "The liver and digestive care programme is described as medicine, diet and routine-based care for liver health, fatty liver, jaundice and weak digestion.",
      "Care combines Ayurvedic consultation, food guidance, routine correction and monitored herbal care, planned around the individual patient.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are all considered.",
      "Diagnostic reports are reviewed where relevant, so the plan is built on the complete health picture and not on one symptom alone.",
      "Progress is reviewed regularly, so guidance can stay practical, responsible and suited to the patient's response over time.",
    ],
    subs: [
      {
        title: "Fatty Liver Care",
        points: [
          "Lifestyle correction and guided Ayurvedic care are used to support liver metabolism, which makes daily habits an important part of the plan.",
          "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities such as yoga and naturopathy.",
          "Fatty liver is often connected with weight, blood sugar and routine, so these areas are discussed together during consultation.",
          "No quick fix is promised, because steady discipline over a period of time is what the plan depends on.",
        ],
      },
      {
        title: "Jaundice Care",
        points: [
          "Assessment, diet discipline and monitored care are the main pillars for patients who come with jaundice.",
          "Yellowing of the eyes or skin, dark urine, severe weakness or vomiting needs urgent medical attention first, before any Ayurvedic plan is considered.",
          "Once urgent needs are addressed, the care team can review reports, food routine and current treatment to plan supportive care.",
        ],
      },
      {
        title: "Weak Digestion Care",
        points: [
          "Digestive strength is supported through food timing, routine and suitable medicines, which is useful for patients with heaviness, irregular appetite or poor food habits.",
          "Because digestion and liver health are closely linked, weak digestion is reviewed together with liver reports where relevant.",
          "Simple changes such as regular meal timings are discussed as part of the plan, according to the patient's condition.",
        ],
      },
      {
        title: "Metabolic Imbalance",
        points: [
          "Care linking liver health, weight, sugar balance and daily routine is available for patients whose concerns overlap.",
          "Patients with diabetes or weight concerns can ask for these areas to be reviewed along with the liver plan.",
          "Prescribed diabetes medicines should continue unless the treating specialists advise otherwise.",
        ],
      },
    ],
  },
  {
    title: "Signs That Often Lead Patients to Seek Liver Care",
    points: [
      "Weak digestion, irregular appetite or a heavy feeling after meals are common reasons for a consultation.",
      "Abnormal liver readings in routine reports can raise questions about food, routine and supportive care.",
      "Fatty liver mentioned in an ultrasound report is one of the most common starting points.",
      "Jaundice or a history of jaundice often needs careful assessment and diet discipline.",
      "Weight gain with sugar imbalance can point toward metabolic concerns linked with the liver.",
      "These signs can have many causes, so a proper assessment and reports matter more than self-diagnosis.",
    ],
  },
  {
    title: "Liver Tests Available at Balprada Pathology Lab",
    points: [
      "Liver Function Test (LFT) is a comprehensive profile of enzymes, proteins and bilirubin related to liver health, run on a blood sample.",
      "The LFT covers bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "Fasting may be advised for this test, so confirm the preparation when booking.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
      "Complete Blood Count, Diabetes Profile and Lipid Profile are also listed, and these can add context where metabolic concerns overlap with the liver.",
      "Other routine and advised investigations may be available, so ask the lab to confirm the exact test and preparation.",
    ],
  },
  {
    title: "Supportive Facilities That Work Alongside the Plan",
    subs: [
      {
        title: "Panchakarma",
        points: [
          "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment.",
          "They are added only where suitable, and the patient's condition is reviewed before any therapy is suggested.",
        ],
      },
      {
        title: "Yoga and Meditation",
        points: [
          "Yoga supports balance across body, mind and breath, and helps patients build discipline, strength and calm.",
          "Guided meditation and breath awareness support emotional steadiness and restorative rest during a long care journey.",
        ],
      },
      {
        title: "Naturopathy and Physiotherapy",
        points: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
          "Physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
        ],
      },
    ],
  },
  {
    title: "Food and Routine Habits Discussed During Care",
    points: [
      "Food timing is a key part of liver and digestive care, so patients are guided on building a regular daily meal routine that suits their condition.",
      "Diet discipline is discussed in detail during consultation, and the guidance is personal, so it should not be copied from another patient's plan.",
      "Sleep and stress are reviewed alongside food, because both can affect digestion and overall metabolism.",
      "Gentle activity such as yoga is suggested where suitable, and patients should follow the guidance given for their own condition.",
      "Keeping a simple daily note of meals, symptoms and sleep helps the care team understand patterns during follow-up.",
      "Home remedies and herbal products should not be added without asking the care team, since the whole plan is reviewed together.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    points: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet discipline and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, naturopathy, panchakarma and pathology support, which make the journey more complete.",
      "Step four is follow-up, which helps the team observe progress, adjust guidance and support long-term discipline.",
      "Because liver care is gradual, patients are encouraged to stay regular with follow-up instead of judging the plan after a single visit.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers a free OPD consultation on the 15th of every month, which is a practical way for Haldwani families to understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "Arriving with reports, prescriptions and a clear symptom note helps the consultation move faster.",
      "The clinic is open on other days as well, so families who cannot reach on the 15th can call and ask about a convenient day.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    points: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch, and there is no branch in Haldwani.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all reports and a list of current medicines for the first visit.",
    ],
  },
  {
    title: "Preparing for Your Consultation",
    points: [
      "Collect previous prescriptions, recent reports and any ultrasound or liver test results in one folder.",
      "Write down symptoms, how long they have lasted, food routine, meal timings, sleep and stress levels.",
      "Make a list of current medicines with doses, since the care team reviews current medication before suggesting the next step.",
      "Note questions about duration, diet and follow-up so nothing is forgotten during the visit.",
      "Ask whether fasting is needed if a liver test is planned on the same day.",
    ],
  },
  {
    title: "Questions to Ask Before Starting Treatment",
    points: [
      "What is the expected duration of the plan, and when will the first review happen?",
      "Which tests are needed, and which earlier reports can be used?",
      "Which supportive facilities are advised for this patient, and are they optional?",
      "What food timing and routine changes are expected at home in Haldwani?",
      "What should be done if symptoms worsen between visits?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    points: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Emergency symptoms such as vomiting blood, severe stomach pain, confusion, black stools or worsening jaundice need urgent medical care first.",
      "Avoid anyone offering a guaranteed liver result or a fixed package without seeing your reports.",
      "Treat liver reports with care and do not self-medicate with herbs or home remedies without guidance.",
    ],
  },
];

const contactPoints = [
  "Main Branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415, open daily from 10:00 AM to 2:00 PM, phone 8126364606.",
  "Moradabad Branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, phone 9410447000, call before visiting for availability.",
  "WhatsApp appointment is available on 8126364606, and email enquiries can go to balpradaindia@gmail.com.",
  "Choose Liver as the concern in the appointment form so the request reaches the right team.",
];

const faqs = [
  {
    q: "What does ayurvedic liver treatment at Balprada include?",
    a: "It combines consultation, food guidance, routine correction, Ayurvedic medicines and regular follow-up.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Which liver conditions are supported?",
    a: "Fatty liver, jaundice, weak digestion and metabolic imbalance are listed under Liver and Digestive Care.",
  },
  {
    q: "Is a liver function test available?",
    a: "Yes, the pathology lab offers LFT, and fasting may be advised, so confirm when booking.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring previous prescriptions, recent reports, current medicines and a note of symptoms and diet routine.",
  },
  {
    q: "Can I stop my regular medicines?",
    a: "No, continue prescribed medicines unless the treating specialists advise otherwise.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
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

export default function AyurvedicLiverTreatmentHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              {pageTitle}
            </h1>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                {section.points && (
                  <div className={section.subs ? "mb-8" : ""}>
                    <BulletList points={section.points} />
                  </div>
                )}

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
                Contact Balprada for Appointments
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {contactPoints.map((point) => (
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