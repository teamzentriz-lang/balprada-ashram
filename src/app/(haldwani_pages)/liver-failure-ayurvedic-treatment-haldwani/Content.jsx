import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const pageTitle =
  "Liver Failure Ayurvedic Treatment in Haldwani: Supportive Care, Tests and Guidance for Families";

const sections = [
  {
    title: "Understanding Liver Failure Ayurvedic Treatment for Haldwani Patients",
    points: [
      "Families in Haldwani who search for liver failure ayurvedic treatment are usually facing a serious and stressful situation, and they need clear, honest and responsible information before taking the next step.",
      "Liver failure is a serious medical condition, so it needs prompt assessment and ongoing care from the specialists treating the patient, and Ayurvedic care should only be considered as supportive care alongside that treatment.",
      "Balprada Ayurvedic Hospital & Research Center offers Liver and Digestive Care built on consultation, food guidance, routine correction and monitored herbal care.",
      "This page explains how supportive Ayurvedic care at Balprada is approached, what tests are available, and how patients from Haldwani can plan a consultation.",
      "Balprada has no branch in Haldwani, and the website does not publish a dedicated liver failure page, so this guide stays within the liver, jaundice, weak digestion and metabolic care that the site does describe.",
      "No cure or guaranteed result is promised, and nothing here replaces emergency care or the advice of the treating specialists.",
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
    title: "How Balprada Approaches Serious Liver Concerns",
    points: [
      "The liver supports digestion, metabolism and immunity, so a serious liver concern affects the whole body and needs a careful, personalized plan.",
      "Care combines Ayurvedic consultation, food guidance, routine correction and monitored herbal care, planned around the individual patient.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are all considered.",
      "Diagnostic reports are reviewed where relevant, so the plan is built on the complete health picture and not on one symptom alone.",
      "Progress is reviewed regularly, so guidance can stay practical and responsible as the patient's condition changes.",
      "Current hospital treatment and prescribed medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Liver and Digestive Care Areas Listed on the Website",
    subs: [
      {
        title: "Fatty Liver",
        points: [
          "Lifestyle correction and guided Ayurvedic care support liver metabolism, which is important for patients whose liver concern began with fat build-up.",
          "Diet guidance, lifestyle correction and supportive facilities may be part of the plan.",
        ],
      },
      {
        title: "Jaundice",
        points: [
          "Assessment, diet discipline and monitored care are the main pillars for patients with jaundice.",
          "Worsening yellowing of the eyes or skin, dark urine or severe weakness needs urgent medical attention before any Ayurvedic plan is considered.",
        ],
      },
      {
        title: "Weak Digestion",
        points: [
          "Digestive strength is supported through food timing, routine and suitable medicines.",
          "Because digestion and liver health are closely linked, digestive complaints are reviewed together with liver reports where relevant.",
        ],
      },
      {
        title: "Metabolic Imbalance",
        points: [
          "Care connects liver health, weight, sugar balance and daily routine for patients whose concerns overlap.",
          "Patients with diabetes should continue prescribed medicines unless the treating specialists advise otherwise.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Urgent Medical Care First",
    points: [
      "Vomiting blood, black stools or sudden severe stomach pain need immediate hospital attention.",
      "Confusion, extreme drowsiness or unusual behaviour in a patient with a liver problem is an emergency.",
      "Rapidly worsening jaundice, fever with weakness or very little urine should not be managed at home.",
      "Sudden swelling of the abdomen or legs needs prompt medical assessment.",
      "If any of these signs appear, go to the nearest hospital first, and approach Ayurvedic supportive care only after the emergency is handled.",
      "Balprada's website advises that emergency cases should use urgent medical care first.",
    ],
  },
  {
    title: "Liver Tests Available at Balprada Pathology Lab",
    points: [
      "Liver Function Test (LFT) is a comprehensive profile of enzymes, proteins and bilirubin related to liver health, run on a blood sample.",
      "The LFT covers bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "Fasting may be advised for this test, so confirm the preparation when booking.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
      "Complete Blood Count gives a core blood profile covering haemoglobin, red cells, white cells and platelets.",
      "Diabetes Profile and Lipid Profile can add context where metabolic concerns overlap with the liver.",
      "Kidney Function Test is also available, which can matter when more than one organ needs monitoring.",
      "Other routine and advised investigations may be available, so ask the lab to confirm the exact test and preparation.",
    ],
  },
  {
    title: "Supportive Facilities Alongside the Care Plan",
    subs: [
      {
        title: "Panchakarma",
        points: [
          "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment.",
          "They are added only where suitable, and the patient's condition is reviewed first, since not every patient is fit for every therapy.",
        ],
      },
      {
        title: "Yoga and Meditation",
        points: [
          "Yoga supports balance across body, mind and breath, and gentle practice may be suggested where suitable.",
          "Guided meditation and breath awareness support emotional steadiness and restorative rest during a long and worrying illness.",
        ],
      },
      {
        title: "Naturopathy and Physiotherapy",
        points: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices.",
          "Physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
        ],
      },
    ],
  },
  {
    title: "Food, Routine and Daily Care",
    points: [
      "Food timing is a key part of liver and digestive care, so patients are guided on building a regular meal routine that suits their condition.",
      "Diet guidance is personal and should be taken only after consultation, since the right food plan depends on the patient's reports and current treatment.",
      "Sleep and stress are reviewed alongside food, because both can affect digestion and overall metabolism.",
      "Home remedies, herbal products and over-the-counter supplements should not be started without asking the care team, since the liver processes most things a patient takes.",
      "Keeping a simple daily note of meals, symptoms, sleep and medicines helps the care team understand patterns during follow-up.",
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    points: [
      "The care team listens to the patient's symptoms, how long they have lasted and how they have changed over recent weeks.",
      "Medical history, earlier hospital treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports, including liver function results and ultrasound findings, are read carefully where they are available.",
      "Food habits, sleep, stress and daily routine are discussed, since these shape how the plan is built.",
      "The team explains the suggested next steps, the follow-up schedule and which supportive facilities may suit the patient.",
      "Families are encouraged to ask questions openly so that expectations stay realistic from the beginning.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    points: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet discipline and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, naturopathy, panchakarma and pathology support, which make the journey more complete.",
      "Step four is follow-up, which helps the team observe progress, adjust guidance and support long-term discipline.",
      "Regular follow-up matters more in serious liver concerns, so patients should plan reviews realistically before beginning.",
    ],
  },
  {
    title: "Guidance for Caregivers and Family Members",
    points: [
      "Keep all hospital papers, discharge summaries, prescriptions and recent reports together in one folder, and carry them to every consultation.",
      "Share the full list of current medicines and doses with the care team, and never change them without the advice of the treating specialists.",
      "Watch for changes in alertness, appetite, urine colour, swelling and sleep, and report them promptly.",
      "Plan travel from Haldwani carefully, keeping the patient's comfort and strength in mind.",
      "Look after your own rest and wellbeing too, since long illness is demanding for the whole family.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, so families who cannot reach on the 15th can call and ask about a convenient day.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    points: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all reports and the list of current medicines to the first visit.",
    ],
  },
  {
    title: "Questions to Ask Before Starting Supportive Care",
    points: [
      "How will Ayurvedic care be coordinated with the current hospital treatment?",
      "Which tests are needed, and which earlier reports can be used?",
      "What food timing and routine changes are expected at home in Haldwani?",
      "How often will reviews take place, and what should be done if symptoms worsen between visits?",
      "Which supportive facilities are advised for this patient, and are they optional?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    points: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed liver failure result or a fixed package without seeing your reports.",
      "Do not delay hospital care while waiting for an Ayurvedic appointment.",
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
    q: "Can Ayurveda cure liver failure?",
    a: "No cure is promised, and Balprada offers supportive care alongside the treating specialists' plan.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Which liver tests are available?",
    a: "The pathology lab offers LFT, covering bilirubin, SGOT, SGPT, ALP, protein and albumin.",
  },
  {
    q: "Do I need to fast for the liver test?",
    a: "Fasting may be advised, so confirm the preparation when booking.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring previous prescriptions, hospital papers, recent reports and current medicines.",
  },
  {
    q: "Can I stop my hospital medicines?",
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

export default function LiverFailureAyurvedicTreatmentHaldwani() {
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