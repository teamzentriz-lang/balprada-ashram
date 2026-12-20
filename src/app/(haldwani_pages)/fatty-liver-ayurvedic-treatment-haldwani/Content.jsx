import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const pageTitle =
  "Fatty Liver Ayurvedic Treatment in Haldwani: Lifestyle Correction, Food Routine and Guided Care";

const sections = [
  {
    title: "Understanding Fatty Liver Ayurvedic Treatment for Haldwani Patients",
    points: [
      "Many families in Haldwani first hear about fatty liver from an ultrasound report or a routine blood test, and they often feel unsure about what to change in daily life and where to seek guidance.",
      "Fatty liver is closely linked with food habits, weight, blood sugar and daily routine, which is why a steady, personalized approach usually matters more than a quick fix.",
      "Balprada Ayurvedic Hospital & Research Center lists fatty liver under Liver and Digestive Care, where lifestyle correction and guided Ayurvedic care support liver metabolism.",
      "This page explains how fatty liver care is approached at Balprada, which tests are available, and how Haldwani families can plan a consultation.",
      "Balprada has no branch in Haldwani, and the guidance here avoids any distances, prices or outcome claims that the website does not state.",
      "No cure or guaranteed result is promised, and nothing here replaces the advice of the specialists already treating the patient.",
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
    title: "How Balprada Approaches Fatty Liver Care",
    points: [
      "The website describes fatty liver care as lifestyle correction and guided Ayurvedic care that support liver metabolism.",
      "Before any Ayurvedic guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports are reviewed where relevant, so the plan is built on the complete health picture and not on a single reading.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance can stay practical and responsible as the patient's routine and reports change.",
      "Current treatment and prescribed medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Why Daily Habits Matter in Fatty Liver",
    points: [
      "The liver supports digestion, metabolism and immunity, so everyday choices around food, activity and sleep can influence how it works.",
      "Irregular meal timings, heavy eating habits and long periods of inactivity are common topics during consultation.",
      "Weight and blood sugar are often connected with fatty liver, so these areas are reviewed together instead of in isolation.",
      "Stress and poor sleep can disturb routine and appetite, which is why they are discussed alongside food.",
      "Small, steady changes that a family can follow every day are usually easier to maintain than strict short-term plans.",
      "Every patient is different, so guidance should be taken from the care team and not copied from someone else.",
    ],
  },
  {
    title: "Common Situations That Bring Patients for Consultation",
    points: [
      "Fatty liver mentioned in an ultrasound report is one of the most common starting points.",
      "Raised liver enzyme readings in a routine blood test often raise questions about food and routine.",
      "Weight gain, sugar imbalance or a heavy feeling after meals lead many patients to ask about liver health.",
      "Some patients have no symptoms at all and come only after seeing a report.",
      "Patients already under medical treatment often want supportive guidance on food timing and lifestyle.",
      "These findings can have many causes, so proper assessment and reports matter more than self-diagnosis.",
    ],
  },
  {
    title: "Related Metabolic and Digestive Care",
    subs: [
      {
        title: "Metabolic Imbalance",
        points: [
          "Care connects liver health, weight, sugar balance and daily routine for patients whose concerns overlap.",
          "Patients with diabetes should continue prescribed medicines unless the treating specialists advise otherwise.",
        ],
      },
      {
        title: "Weak Digestion",
        points: [
          "Digestive strength is supported through food timing, routine and suitable medicines.",
          "Digestive complaints are reviewed along with liver reports where relevant.",
        ],
      },
      {
        title: "Jaundice",
        points: [
          "Assessment, diet discipline and monitored care are the main pillars for patients with jaundice.",
          "Yellowing of the eyes or skin needs medical assessment first, before any Ayurvedic plan is considered.",
        ],
      },
      {
        title: "Diabetes and Weight Care",
        points: [
          "Balprada also lists diabetes and obesity under its heart and lifestyle care, where diet, sugar control and follow-up are discussed.",
          "Patients can ask for these areas to be reviewed along with the fatty liver plan.",
        ],
      },
    ],
  },
  {
    title: "Tests Available at Balprada Pathology Lab",
    points: [
      "Liver Function Test (LFT) is a comprehensive profile of enzymes, proteins and bilirubin related to liver health, run on a blood sample.",
      "The LFT covers bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "Fasting may be advised for this test, so confirm the preparation when booking.",
      "Diabetes Profile covers blood sugar and HbA1c for screening and longer-term glucose monitoring.",
      "Lipid Profile gives cholesterol and triglyceride measurements, which can add context for patients with fatty liver.",
      "Complete Blood Count and Kidney Function Test are also listed for a broader review.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
      "Other routine and advised investigations may be available, so ask the lab to confirm the exact test and preparation.",
    ],
  },
  {
    title: "Food Timing and Diet Discipline",
    points: [
      "Food timing and diet discipline are part of Balprada's liver and digestive care, and the guidance is personal to the patient.",
      "Patients should take diet advice only after consultation, and should not follow a food chart copied from the internet or another patient.",
      "A regular meal routine is usually discussed, because digestion and liver health are closely linked.",
      "Eating habits at home, at work and during travel are reviewed so the plan fits real daily life.",
      "Alcohol, self-medication and unverified herbal products should be discussed openly with the care team.",
      "A simple daily note of meals, activity, symptoms and sleep helps the team notice patterns at follow-up.",
    ],
  },
  {
    title: "Supportive Facilities Alongside the Care Plan",
    subs: [
      {
        title: "Yoga and Meditation",
        points: [
          "Yoga supports balance across body, mind and breath, and helps patients build discipline, strength and calm.",
          "Guided meditation and breath awareness support emotional steadiness and restful sleep.",
        ],
      },
      {
        title: "Naturopathy",
        points: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
          "These practices are added where suitable and explained during consultation.",
        ],
      },
      {
        title: "Panchakarma",
        points: [
          "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment.",
          "They are added only where suitable, and the patient's condition is reviewed first.",
        ],
      },
      {
        title: "Physiotherapy",
        points: [
          "Physiotherapy supports safe movement, mobility and strength alongside the wider care plan.",
          "It can help patients who find it hard to stay active because of pain or weakness.",
        ],
      },
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    points: [
      "The care team listens to the patient's concern, how it was noticed and how long it has been present.",
      "Medical history, earlier treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports, including ultrasound and liver function results, are read carefully where available.",
      "Food habits, sleep, stress, activity and daily routine are discussed, since these shape the plan.",
      "The team explains the suggested next steps, the follow-up schedule and which supportive facilities may suit the patient.",
      "Families are encouraged to ask questions openly so that expectations stay realistic.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    points: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet discipline and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, naturopathy, panchakarma and pathology support.",
      "Step four is follow-up, which helps the team observe progress, adjust guidance and support long-term discipline.",
      "Because daily habits take time to settle, regular follow-up helps patients stay consistent.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, so patients who cannot reach on the 15th can call and ask about a convenient day.",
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
    title: "Preparing for Your Consultation",
    points: [
      "Collect previous prescriptions, the latest ultrasound report and recent liver function, sugar and lipid reports in one folder.",
      "Write down food routine, meal timings, activity, sleep and any symptoms such as heaviness or tiredness.",
      "Make a list of current medicines with doses, including any herbal products already being taken.",
      "Note questions about food, routine and follow-up so nothing is missed during the visit.",
      "Ask whether fasting is needed if a test is planned on the same day.",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    points: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Yellowing of the eyes or skin, vomiting blood, black stools, severe stomach pain or confusion needs urgent medical care first.",
      "Avoid anyone offering a guaranteed fatty liver result or a fixed package without seeing your reports.",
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
    q: "Does Balprada offer fatty liver care?",
    a: "Yes, fatty liver is listed under Liver and Digestive Care, with lifestyle correction and guided Ayurvedic care.",
  },
  {
    q: "Can Ayurveda cure fatty liver?",
    a: "No cure is promised, and Balprada offers supportive, personalized guidance.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Which tests are available?",
    a: "The lab offers LFT, Diabetes Profile, Lipid Profile and other routine tests.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring previous prescriptions, ultrasound and blood reports, current medicines and a note of food routine.",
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

export default function FattyLiverAyurvedicTreatmentHaldwani() {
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