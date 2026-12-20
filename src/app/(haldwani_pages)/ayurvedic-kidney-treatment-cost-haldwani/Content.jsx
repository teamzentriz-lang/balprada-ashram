import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const pageTitle =
  "Ayurvedic Kidney Treatment Cost in Haldwani: A Clear Guide for Patients and Families";

const sections = [
  {
    title: "Understanding Ayurvedic Kidney Treatment Cost for Haldwani Patients",
    points: [
      "Families in Haldwani who search for ayurvedic kidney treatment cost usually want one simple number, but a responsible kidney care plan depends on the individual patient, so a fixed price given without assessment can be misleading.",
      "Balprada Ayurvedic Hospital & Research Center does not publish a price list on its website, so this guide explains what shapes the total cost and how to get a clear estimate directly from the team.",
      "Kidney concerns are long-term in nature, so cost is better understood as the combined expense of consultation, medicines, tests, diet support and follow-up across the weeks or months of care.",
      "Patients from Haldwani can plan ahead by phone or WhatsApp, carry their reports and ask for a written estimate before committing to a full care plan.",
      "This page is for general awareness only and does not replace emergency care or the advice of the specialists already treating the patient.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    points: [
      "Balprada brings 35 years of experience in natural Ayurvedic care, built on the seva sankalp of its founder Sw. Vaidya Vijay Pal Singh Ji and a service-first spirit.",
      "Care combines consultation, in-house herbal medicines, diet discipline, yoga, naturopathy, panchakarma and follow-up inside a peaceful ashram environment.",
      "The ashram and clinic stay open seven days a week, with consultation timing from 10:00 AM to 2:00 PM, which helps outstation families plan a visit.",
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support, so reports can be reviewed during the same care journey.",
      "Kidney and Urinary Care is one of the main treatment areas, alongside liver, cancer supportive care, heart, diabetes, thyroid and women's wellness.",
      "Patients also value the service-first spirit of Balprada Jansewa and the disciplined routine of the ashram, which support long-term care habits.",
    ],
  },
  {
    title: "Kidney and Urinary Care Offered at Balprada",
    points: [
      "The kidney care approach is built on consultation, medical history, diet guidance, Ayurvedic medicines and regular follow-up, aiming for a practical, responsible and personalized plan for every patient.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports are reviewed where relevant, so the plan is based on the complete health picture and not on one symptom alone.",
    ],
    subs: [
      {
        title: "Kidney Failure Care",
        points: [
          "Reduced kidney function needs careful assessment, diet support and continuous monitoring, and progress is reviewed regularly so that guidance stays practical and responsible.",
          "Existing dialysis schedules and prescribed medicines should continue unless the treating specialists advise otherwise, because Ayurvedic care here is planned as support, not as a replacement.",
        ],
      },
      {
        title: "Kidney Stone Care",
        points: [
          "Ayurvedic consultation supports urinary comfort, hydration routines and dietary discipline, with guidance suited to the patient's reports and daily routine.",
          "Severe pain, fever, vomiting or blocked urine needs urgent medical attention first, before any Ayurvedic plan is considered.",
        ],
      },
      {
        title: "Swelling and Diabetes-Related Kidney Concerns",
        points: [
          "Persistent swelling may need kidney, liver and metabolic assessment, so the care team looks at the wider picture before suggesting guided care.",
          "Diabetes-related kidney stress is approached through diet, sugar control and follow-up, because blood sugar and kidney health influence each other.",
        ],
      },
    ],
  },
  {
    title: "What Decides the Cost of Ayurvedic Kidney Treatment",
    subs: [
      {
        title: "Condition and Stage",
        points: [
          "A mild concern found early may need a different plan from long-standing reduced kidney function, so the assessment of the condition is the biggest factor in the overall cost.",
          "Other health issues such as diabetes, high blood pressure or swelling can add care steps and affect how long the plan runs.",
        ],
      },
      {
        title: "Duration of Care",
        points: [
          "Kidney care is rarely a one-time visit, and the number of weeks or months suggested by the care team directly changes the total expense.",
          "Follow-up reviews help the team observe progress and adjust guidance, so patients should ask how often reviews are expected.",
        ],
      },
      {
        title: "Medicines and Diet Support",
        points: [
          "Ayurvedic medicines are prepared in-house, and the quantity and type needed depend on the individual plan, which is why two patients rarely have the same medicine cost.",
          "Diet guidance and lifestyle correction are part of the plan, and following them closely supports the whole routine.",
        ],
      },
      {
        title: "Tests and Reports",
        points: [
          "Kidney Function Test, Urine Routine and Microscopy and other doctor-advised investigations are available through the lab, and the number of tests needed changes the final amount.",
          "Bringing recent reports can reduce repeat testing, so patients should carry everything already done.",
        ],
      },
      {
        title: "Supportive Facilities",
        points: [
          "Yoga, naturopathy, panchakarma, meditation and physiotherapy are available as supportive facilities, and they are added only where suitable for the patient.",
          "Ask which of these are advised in your plan, because each addition affects the total.",
        ],
      },
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers a free OPD consultation on the 15th of every month, which is a practical way for Haldwani families to understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The free OPD covers consultation only, and the website does not state free medicines, tests or therapies, so ask the team what is included.",
      "Arriving with reports, prescriptions and a clear symptom note helps the consultation move faster and gives a more useful estimate.",
      "If the 15th does not suit your travel plan, the clinic is open on other days too, so call and ask about consultation on a day that works for the family.",
    ],
  },
  {
    title: "Kidney Tests That Support Consultation",
    points: [
      "Kidney Function Test covers key renal markers used for kidney-health assessment and ongoing monitoring, and it is one of the most requested tests at the lab.",
      "Urine Routine and Microscopy offers physical, chemical and microscopic urine analysis, which helps review common clinical indicators.",
      "Diabetes Profile, including blood sugar and HbA1c, supports patients whose kidney concern is linked with diabetes.",
      "Complete Blood Count gives a core blood profile covering haemoglobin, red cells, white cells and platelets, which can add context to a kidney review.",
      "Other routine and doctor-advised investigations may be available, so contact the lab to confirm the exact test, preparation, price and reporting time.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    points: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet discipline and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, naturopathy, panchakarma and pathology support, which make the journey more complete.",
      "Step four is follow-up, which helps the team observe progress, adjust guidance and support long-term discipline.",
      "Because the plan is reviewed over time, the cost picture can become clearer after the first review than it is on the very first day.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    points: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch, and there is no branch in Haldwani.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "At the Moradabad Branch, the vaidya is available on Sundays, so call before visiting to confirm the day and time.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort.",
      "Ask the team about follow-up arrangements in advance, so the regular review that kidney care needs can be planned realistically from Haldwani.",
      "Bring a family member, all reports and a list of current medicines for the first visit.",
    ],
  },
  {
    title: "How to Get a Clear Cost Estimate",
    points: [
      "Contact the team by phone, WhatsApp or the appointment form, choose Kidney as the concern and share your main symptoms briefly.",
      "Keep recent KFT, urine, blood sugar and ultrasound reports ready, because they help the team understand the condition more clearly.",
      "Request an estimate that separates consultation, medicines, tests, supportive facilities and expected follow-up visits.",
      "Ask how the estimate changes if the plan is extended or reduced after review.",
      "Note the answers in writing, so the whole family has the same understanding of the plan.",
    ],
  },
  {
    title: "Questions to Ask Before Starting Treatment",
    points: [
      "What is the expected duration of the plan, and when will the first review happen?",
      "Which medicines and tests are included, and which would be charged separately?",
      "Which supportive facilities are advised for this patient, and are they optional?",
      "What diet and routine changes are expected at home in Haldwani?",
      "What should be done if symptoms worsen between visits?",
      "How will progress be reviewed, and which reports will be repeated?",
    ],
  },
  {
    title: "Preparing at Home Before Your Visit",
    points: [
      "Collect all previous prescriptions, discharge papers and the latest KFT, urine and blood sugar reports in one folder.",
      "Write down symptoms, how long they have lasted, daily water intake, food routine, sleep and any swelling noticed.",
      "Make a list of current medicines with doses, since the care team reviews current medication before suggesting the next step.",
      "Note questions about cost, duration and diet so nothing is forgotten during the consultation.",
      "Keep the patient comfortable during travel, and carry any medicines that must be taken on time.",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    points: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop dialysis, prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Emergency symptoms such as severe pain, very low urine, breathlessness or sudden swelling need urgent medical care first.",
      "Be careful of anyone offering a guaranteed result or a fixed package without seeing your reports.",
    ],
  },
];

const contactPoints = [
  "Main Branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415, open daily from 10:00 AM to 2:00 PM, phone 8126364606.",
  "Moradabad Branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, phone 9410447000, call before visiting for availability.",
  "WhatsApp appointment is available on 8126364606, and email enquiries can go to balpradaindia@gmail.com.",
  "Free OPD is held on the 15th of every month, so plan the first consultation around that date if possible.",
];

const faqs = [
  {
    q: "What is the ayurvedic kidney treatment cost in Haldwani?",
    a: "Balprada does not publish fixed prices, so the cost is shared after consultation based on the plan.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring previous prescriptions, recent reports, current medicines and a note of symptoms, duration and diet routine.",
  },
  {
    q: "Are tests available at Balprada?",
    a: "Yes, the pathology lab supports blood and urine tests, including KFT and urine routine.",
  },
  {
    q: "Can Ayurvedic care replace dialysis?",
    a: "No, it is planned as support, and dialysis should continue unless specialists advise otherwise.",
  },
  {
    q: "How long does kidney care take?",
    a: "Duration depends on the condition, and the care team reviews progress regularly.",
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

export default function AyurvedicKidneyTreatmentCostHaldwani() {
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