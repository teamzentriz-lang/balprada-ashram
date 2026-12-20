import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const pageTitle =
  "Ayurvedic Jaundice Treatment in Haldwani: Assessment, Diet Discipline and Monitored Care";

const sections = [
  {
    title: "Understanding Ayurvedic Jaundice Treatment for Haldwani Patients",
    points: [
      "Families in Haldwani who search for ayurvedic jaundice treatment are usually worried about yellowing of the eyes or skin, dark urine, weakness or loss of appetite, and they want clear guidance on what to do next.",
      "Jaundice is a sign that needs proper medical assessment, so the first step is always to find out the cause through examination and tests, and Ayurvedic care should be considered as supportive care alongside the treating specialists.",
      "Balprada Ayurvedic Hospital & Research Center lists jaundice under its Liver and Digestive Care, where assessment, diet discipline and monitored care are the main pillars.",
      "This page explains how supportive care for jaundice is approached at Balprada, which tests are available, and how Haldwani families can plan a consultation.",
      "Balprada has no branch in Haldwani, and the guidance here avoids any distances, prices or outcome claims that the website does not state.",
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
    title: "How Balprada Approaches Jaundice Care",
    points: [
      "The website describes jaundice care as assessment, diet discipline and monitored care, which keeps the focus on understanding the patient before suggesting any step.",
      "Before any Ayurvedic guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports are reviewed where relevant, so the plan is built on the complete health picture and not on yellowing alone.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance can stay practical and responsible as the patient's condition changes.",
      "Current treatment and prescribed medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Common Concerns That Bring Patients for Consultation",
    points: [
      "Yellowing of the eyes or skin is the most visible sign, and it should never be ignored or treated only with home remedies.",
      "Dark urine, pale stools, itching or tiredness may be noticed along with it, and these details help the care team understand the picture.",
      "Loss of appetite, nausea or a heavy feeling after meals often raise questions about food habits and digestion.",
      "A recent liver function report with raised bilirubin or enzyme readings is a common reason for seeking guidance.",
      "Some patients come after hospital treatment and want supportive care for recovery, routine and food discipline.",
      "These signs can have many causes, so proper assessment and reports matter more than self-diagnosis.",
    ],
  },
  {
    title: "Warning Signs That Need Urgent Medical Care First",
    points: [
      "Worsening yellowing, high fever or severe weakness needs urgent hospital assessment.",
      "Vomiting blood, black stools or sudden severe stomach pain need immediate attention.",
      "Confusion, extreme drowsiness or unusual behaviour in a patient with jaundice is an emergency.",
      "Very little urine, rapidly increasing swelling or breathlessness should not be managed at home.",
      "Jaundice in a newborn or young child needs immediate medical attention.",
      "If any of these signs appear, go to the nearest hospital first, and plan Ayurvedic supportive care only after the emergency is handled.",
      "Balprada's website advises that emergency cases should use urgent medical care first.",
    ],
  },
  {
    title: "Liver Tests Available at Balprada Pathology Lab",
    points: [
      "Liver Function Test (LFT) is a comprehensive profile of enzymes, proteins and bilirubin related to liver health, run on a blood sample.",
      "The LFT covers bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "Bilirubin is one of the readings reviewed in a jaundice assessment, which is why this test is commonly discussed during consultation.",
      "Fasting may be advised for this test, so confirm the preparation when booking.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
      "Complete Blood Count, Urine Routine and Microscopy and Diabetes Profile are also listed, and they can add context to the overall review.",
      "Other routine and advised investigations may be available, so ask the lab to confirm the exact test and preparation.",
    ],
  },
  {
    title: "Diet Discipline and Food Timing",
    points: [
      "Diet discipline is a key pillar of jaundice care, and the guidance is personal to the patient's reports, condition and current treatment.",
      "Food timing and a regular meal routine are discussed, because digestion and liver health are closely linked.",
      "Patients should take diet advice only after consultation, and should not copy a food chart from another patient or from the internet.",
      "Heavy, irregular or unsuitable eating habits are reviewed openly so the plan stays realistic for the family.",
      "Alcohol, self-medication and unverified herbal products should be discussed with the care team before continuing or starting anything.",
      "A simple daily note of meals, symptoms and medicines helps the team notice patterns at follow-up.",
    ],
  },
  {
    title: "Related Liver and Digestive Care",
    subs: [
      {
        title: "Fatty Liver",
        points: [
          "Lifestyle correction and guided Ayurvedic care support liver metabolism for patients whose concern is linked with fat build-up.",
          "Food habits, weight and routine are reviewed together in the plan.",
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
        title: "Metabolic Imbalance",
        points: [
          "Care connects liver health, weight, sugar balance and daily routine for patients with overlapping concerns.",
          "Prescribed diabetes medicines should continue unless the treating specialists advise otherwise.",
        ],
      },
    ],
  },
  {
    title: "Supportive Facilities Alongside the Care Plan",
    subs: [
      {
        title: "Panchakarma",
        points: [
          "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment.",
          "They are added only where suitable, and the patient's condition is reviewed first.",
        ],
      },
      {
        title: "Yoga and Meditation",
        points: [
          "Yoga supports balance across body, mind and breath, and gentle practice may be suggested once the patient is strong enough.",
          "Guided meditation and breath awareness support emotional steadiness and restful sleep during recovery.",
        ],
      },
      {
        title: "Naturopathy and Physiotherapy",
        points: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices.",
          "Physiotherapy supports safe movement, mobility and strength alongside the wider care plan.",
        ],
      },
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    points: [
      "The care team listens to the patient's symptoms, how long they have lasted and how they have changed over recent days or weeks.",
      "Medical history, earlier hospital treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports, including liver function results, are read carefully where available.",
      "Food habits, sleep, stress and daily routine are discussed, since these shape the plan.",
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
      "Regular follow-up helps patients stay consistent with food and routine after the first improvement is noticed.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, so patients who cannot wait for the 15th should call and ask about a convenient day.",
      "Jaundice with worsening symptoms should not wait for a free OPD date, and urgent medical care should be taken first.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    points: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort and strength.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all reports and the list of current medicines to the first visit.",
    ],
  },
  {
    title: "Preparing for Your Consultation",
    points: [
      "Collect previous prescriptions, hospital papers and recent liver function or ultrasound reports in one folder.",
      "Write down when the yellowing began, how symptoms have changed, and any changes in urine colour, appetite or sleep.",
      "Make a list of current medicines with doses, including any herbal or home remedies already being taken.",
      "Note questions about food, routine and follow-up so nothing is missed during the visit.",
      "Ask whether fasting is needed if a liver test is planned on the same day.",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    points: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed jaundice result or a fixed package without seeing your reports.",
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
    q: "Does Balprada offer jaundice care?",
    a: "Yes, jaundice is listed under Liver and Digestive Care, with assessment, diet discipline and monitored care.",
  },
  {
    q: "Can Ayurveda cure jaundice?",
    a: "No cure is promised, and Balprada offers supportive care alongside the treating specialists' plan.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Which test checks bilirubin?",
    a: "The Liver Function Test covers bilirubin, SGOT, SGPT, ALP, protein and albumin.",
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

export default function AyurvedicJaundiceTreatmentHaldwani() {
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