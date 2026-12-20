import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "What is the ayurvedic liver treatment cost in Haldwani?",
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
    q: "What affects the total cost?",
    a: "Condition, duration, medicines, tests, supportive facilities and follow-up all affect the total.",
  },
  {
    q: "Are liver tests available at Balprada?",
    a: "Yes, the pathology lab offers LFT, and you should call the lab to confirm price and preparation.",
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

const sections = [
  {
    title: "Understanding Liver Treatment Cost Ayurvedic Care for Haldwani Patients",
    items: [
      "Families in Haldwani who search for liver treatment cost ayurvedic usually want one clear number, but a responsible liver care plan depends on the individual patient, so a fixed price given without assessment can be misleading.",
      "Balprada Ayurvedic Hospital & Research Center does not publish a price list for consultation, medicines, tests or therapies on its website, so no figures are stated on this page.",
      "This guide explains what shapes the total cost of liver care and how to get a clear, written estimate directly from the team.",
      "Liver concerns such as fatty liver, jaundice and weak digestion are usually addressed over a period of time, so cost is better understood as the combined expense of consultation, medicines, tests, food guidance and follow-up.",
      "Balprada has no branch in Haldwani, so travel from Haldwani to the Bilari and Moradabad branches in Uttar Pradesh is also part of planning.",
      "This page is for general awareness only and does not replace emergency care or the advice of the specialists already treating the patient.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    items: [
      "Balprada brings 35 years of experience in natural Ayurvedic care, with disciplined routines and a service-first spirit.",
      "Care combines consultation, in-house herbal medicines, diet discipline, yoga, naturopathy, panchakarma, meditation and physiotherapy in a peaceful ashram environment.",
      "The ashram and clinic stay open seven days a week, with consultation timing from 10:00 AM to 2:00 PM.",
      "Balprada Pathology Lab offers blood, urine and diagnostic testing support, so reports can be reviewed within the same care journey.",
      "Treatment areas include kidney, liver and digestive care, cancer supportive care, heart, diabetes, thyroid and women's wellness.",
    ],
  },
  {
    title: "Liver and Digestive Care Offered at Balprada",
    items: [
      "The programme is described as medicine, diet and routine-based care for liver health, fatty liver, jaundice and weak digestion.",
      "Care combines Ayurvedic consultation, food guidance, routine correction and monitored herbal care, planned around the individual patient.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered.",
      "Diagnostic reports are reviewed where relevant, so the plan is built on the complete health picture.",
      "Progress is reviewed regularly, so guidance can stay practical and responsible over time.",
      "Care areas listed on the website include fatty liver, jaundice, weak digestion and metabolic imbalance.",
    ],
  },
  {
    title: "What Decides the Cost of Ayurvedic Liver Care",
    blocks: [
      {
        h: "Condition and Complexity",
        items: [
          "A mild liver concern noticed early may need a different plan from a long-standing or more serious concern, so the assessment is the biggest factor in the overall cost.",
          "Other health issues such as diabetes, weight gain or weak digestion can add care steps and affect how long the plan runs.",
        ],
      },
      {
        h: "Duration of Care",
        items: [
          "Liver care is rarely a one-time visit, and the number of weeks or months suggested by the care team directly changes the total expense.",
          "Patients should ask how long the first phase is expected to last and when it will be reviewed.",
        ],
      },
      {
        h: "Medicines and Diet Support",
        items: [
          "Ayurvedic medicines are prepared in-house, and the type and quantity depend on the individual plan, so two patients rarely have the same medicine cost.",
          "Diet guidance and lifestyle correction are part of the plan and are discussed during consultation.",
        ],
      },
      {
        h: "Tests and Reports",
        items: [
          "Liver Function Test, Diabetes Profile, Lipid Profile and other advised investigations are available through the lab, and the number of tests changes the final amount.",
          "Bringing recent reports can reduce repeat testing, so carry everything already done.",
        ],
      },
      {
        h: "Supportive Facilities",
        items: [
          "Yoga, naturopathy, panchakarma, meditation and physiotherapy are available as supportive facilities and are added only where suitable.",
          "Ask which of these are advised in your plan, because each addition affects the total.",
        ],
      },
      {
        h: "Travel and Follow-Up From Haldwani",
        items: [
          "Regular follow-up is part of liver care, so travel costs and time for repeat visits should be considered at the start.",
          "Ask the team how often reviews are expected and whether some follow-up can be arranged by phone or WhatsApp.",
        ],
      },
    ],
  },
  {
    title: "Why Liver Care Cost Differs From One Patient to Another",
    items: [
      "Two patients with the same report can still need different plans, because food habits, current medicines, sleep, stress and daily routine are all reviewed.",
      "A patient who is already under hospital treatment may need fewer repeat tests, since earlier reports can be used during consultation.",
      "Some patients need only guidance on food timing and routine, while others may be advised supportive facilities such as panchakarma or yoga.",
      "The length of the plan can change after review, which means the first estimate may be adjusted as progress is observed.",
      "Comparing prices between clinics without comparing the plan, tests and follow-up included can be misleading, so ask what each estimate covers.",
      "Asking for a clear breakdown at the start helps families budget for the whole journey and not only the first visit.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    items: [
      "Balprada offers a free OPD consultation on the 15th of every month, which is a practical way for Haldwani families to understand the plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included on that day.",
      "Arriving with reports, prescriptions and a clear symptom note helps the consultation move faster and gives a more useful estimate.",
      "The clinic is open on other days as well, so patients who cannot reach on the 15th can call and ask about a convenient day.",
    ],
  },
  {
    title: "Liver Tests That Support the Plan",
    items: [
      "Liver Function Test (LFT) is a comprehensive profile of enzymes, proteins and bilirubin related to liver health, run on a blood sample.",
      "The LFT covers bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "Fasting may be advised for this test, so confirm the preparation when booking.",
      "Diabetes Profile and Lipid Profile can add context where metabolic concerns overlap with the liver.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
      "Other routine and advised investigations may be available, so ask the lab to confirm the exact test and preparation.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    items: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet discipline and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, naturopathy, panchakarma and pathology support.",
      "Step four is follow-up, which helps the team observe progress, adjust guidance and support long-term discipline.",
      "Because the plan is reviewed over time, the cost picture often becomes clearer after the first review than on the very first day.",
    ],
  },
  {
    title: "How to Get a Clear Cost Estimate",
    items: [
      "Contact the team by phone, WhatsApp or the appointment form, choose Liver as the concern and share your main symptoms briefly.",
      "Keep recent liver function, ultrasound, sugar and lipid reports ready, because they help the team understand the condition.",
      "Request an estimate that separates consultation, medicines, tests, supportive facilities and expected follow-up visits.",
      "Ask how the estimate changes if the plan is extended or reduced after review.",
      "Note the answers in writing, so the whole family has the same understanding of the plan.",
      "Ask the team to confirm any item that is not clear before starting, so there are no surprises later.",
      "Share the estimate with the family member who will travel with the patient, so everyone understands the visit schedule and the expected review dates.",
      "Keep a copy of the estimate and bring it to follow-up visits, so any change in the plan can be discussed against the original discussion.",
    ],
  },
  {
    title: "Questions to Ask Before Starting Treatment",
    items: [
      "What is the expected duration of the plan, and when will the first review happen?",
      "Which medicines and tests are included, and which would be charged separately?",
      "Which supportive facilities are advised for this patient, and are they optional?",
      "What food timing and routine changes are expected at home in Haldwani?",
      "How often are follow-up visits needed, and what happens if a visit is missed?",
      "What should be done if symptoms worsen between visits?",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    items: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "Travel distances, timings and travel costs are not stated here, so check the route and plan the visit on a day that suits the patient's comfort.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all reports and a list of current medicines for the first visit.",
    ],
  },
  {
    title: "Preparing at Home Before Your Visit",
    items: [
      "Collect previous prescriptions, hospital papers and recent liver function, ultrasound, sugar and lipid reports in one folder.",
      "Write down symptoms, how long they have lasted, food routine, meal timings, sleep and stress levels.",
      "Make a list of current medicines with doses, including any herbal products already being taken.",
      "Note questions about cost, duration and follow-up so nothing is forgotten during the consultation.",
      "Ask whether fasting is needed if a liver test is planned on the same day.",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Yellowing of the eyes or skin, vomiting blood, black stools, severe stomach pain or confusion needs urgent medical care first.",
      "Be careful of anyone offering a guaranteed liver result or a fixed package without seeing your reports.",
    ],
  },

];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5">
      {items.map((item, i) => (
        <li key={i}>
          {Array.isArray(item) ? (
            <>
              <span className="font-semibold">{item[0]}</span> {item[1]}
            </>
          ) : (
            item
          )}
        </li>
      ))}
    </ul>
  );
}

function Section({ title, items, blocks }) {
  return (
    <section className="mb-12 text-gray-700">
      <h2 className="mb-4 font-serif text-3xl text-gray-900">{title}</h2>
      {items ? <Bullets items={items} /> : null}
      {blocks ? (
        <div className="space-y-8">
          {blocks.map((block) => (
            <div key={block.h}>
              <h3 className="mb-3 font-semibold text-gray-900">{block.h}</h3>
              <Bullets items={block.items} />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default function BalpradaLiverCostHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Liver Treatment Cost Ayurvedic in Haldwani: What Shapes the Cost
              and How to Plan
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                blocks={section.blocks}
              />
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Consultation
              </h2>

              <div className="mb-6 space-y-5">
                <div className="flex items-start gap-3">


                  <div>
                    <p className="font-semibold">
                      Main Branch (Ashram and Clinic)
                    </p>

                    <ul className="list-disc space-y-2 pl-5 text-black">
                      <li>
                        Address: Mohalla Vijaynagar, Village Bhidwari, P.O.
                        Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh
                        244415.
                      </li>
                      <li>
                        Open daily, with consultation from 10:00 AM to 2:00 PM.
                        Phone and WhatsApp:{" "}
                        <a href="tel:8126364606" className="hover:underline">
                          8126364606
                        </a>
                        .
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">


                  <div>
                    <p className="font-semibold">Moradabad Branch</p>

                    <ul className="list-disc space-y-2 pl-5 text-black">
                      <li>
                        Address: F-19, Sector-13, New Moradabad, Delhi Road,
                        Moradabad, Uttar Pradesh 244001.
                      </li>
                      <li>
                        Vaidya ji is available on Sundays, so please call{" "}
                        <a href="tel:9410447000" className="hover:underline">
                          9410447000
                        </a>{" "}
                        before visiting.
                      </li>
                    </ul>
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