import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda cure hepatitis?",
    a: "No cure is promised, and Balprada offers supportive care alongside the treating specialists' plan.",
  },
  {
    q: "Does Balprada have a hepatitis page?",
    a: "No, the website lists jaundice, fatty liver, weak digestion and metabolic imbalance under liver care.",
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
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring previous prescriptions, hospital papers, diagnosis reports and current medicines.",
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

const sections = [
  {
    title: "Understanding Hepatitis Ayurvedic Treatment for Haldwani Patients",
    items: [
      "Families in Haldwani who search for hepatitis ayurvedic treatment are usually dealing with a diagnosis, abnormal liver reports or ongoing weakness, and they want guidance that is clear, careful and realistic.",
      "Hepatitis means inflammation of the liver, and it can have different causes, so the first step is always a proper medical diagnosis and the advice of the specialists treating the patient.",
      "Ayurvedic care should be considered only as supportive care alongside that treatment, and never as a replacement for tests, prescribed medicines or hospital care.",
      "Balprada Ayurvedic Hospital & Research Center offers Liver and Digestive Care built on consultation, food guidance, routine correction and monitored herbal care.",
      "Balprada has no branch in Haldwani, and the website has no dedicated hepatitis page, so this guide stays within the liver, jaundice, weak digestion and metabolic care that the site does describe.",
      "No cure or guaranteed result is promised, and nothing here replaces emergency care or specialist advice.",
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
    title: "How Balprada Approaches Liver Concerns Such as Hepatitis",
    items: [
      "The liver supports digestion, metabolism and immunity, so a liver concern is looked at together with food habits, sleep, stress and daily routine.",
      "Care combines Ayurvedic consultation, food guidance, routine correction and monitored herbal care, planned around the individual patient.",
      "Before any guidance is suggested, symptoms, medical history, current treatment and all current medicines are reviewed.",
      "Diagnostic reports are reviewed where relevant, so the plan is built on the complete health picture and not on one reading.",
      "Progress is reviewed regularly, so guidance stays practical and responsible as reports and symptoms change.",
      "Current hospital treatment and prescribed medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Common Concerns That Bring Patients for Consultation",
    items: [
      "A diagnosis of hepatitis from a hospital or laboratory is the most common starting point.",
      "Raised liver enzyme readings in a routine blood test often lead families to ask about food and routine.",
      "Tiredness, weak digestion, loss of appetite or nausea can continue even after the first treatment, and patients look for supportive guidance.",
      "Yellowing of the eyes or skin needs medical assessment first, and supportive care can be discussed once the situation is stable.",
      "Some patients come for long-term follow-up and want guidance on food timing, routine and general strength.",
      "These signs can have many causes, so proper assessment and reports matter more than self-diagnosis.",
    ],
  },
  {
    title: "Warning Signs That Need Urgent Medical Care First",
    items: [
      "Worsening yellowing of the eyes or skin, high fever or severe weakness needs urgent hospital assessment.",
      "Vomiting blood, black stools or sudden severe stomach pain need immediate attention.",
      "Confusion, extreme drowsiness or unusual behaviour in a patient with a liver problem is an emergency.",
      "Very little urine, rapidly increasing swelling or breathlessness should not be managed at home.",
      "If any of these signs appear, go to the nearest hospital first, and plan Ayurvedic supportive care only after the emergency is handled.",
      "Balprada's website advises that emergency cases should use urgent medical care first.",
    ],
  },
  {
    title: "Related Liver and Digestive Care Listed on the Website",
    blocks: [
      {
        h: "Jaundice",
        items: [
          "Assessment, diet discipline and monitored care are the main pillars for patients with jaundice.",
          "Reports and current treatment are reviewed before any supportive plan is suggested.",
        ],
      },
      {
        h: "Fatty Liver",
        items: [
          "Lifestyle correction and guided Ayurvedic care support liver metabolism.",
          "Food habits, weight and routine are reviewed together in the plan.",
        ],
      },
      {
        h: "Weak Digestion",
        items: [
          "Digestive strength is supported through food timing, routine and suitable medicines.",
          "Because digestion and liver health are linked, digestive complaints are reviewed along with liver reports.",
        ],
      },
      {
        h: "Metabolic Imbalance",
        items: [
          "Care connects liver health, weight, sugar balance and daily routine for patients with overlapping concerns.",
          "Prescribed diabetes medicines should continue unless the treating specialists advise otherwise.",
        ],
      },
    ],
  },
  {
    title: "Liver Tests Available at Balprada Pathology Lab",
    items: [
      "Liver Function Test (LFT) is a comprehensive profile of enzymes, proteins and bilirubin related to liver health, run on a blood sample.",
      "The LFT covers bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "Regular liver function testing helps the care team review reports over time and discuss changes with the patient.",
      "Fasting may be advised for this test, so confirm the preparation when booking.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
      "Complete Blood Count, Kidney Function Test, Diabetes Profile and Lipid Profile are also listed for a broader review.",
      "Tests that confirm the type of hepatitis are not listed on the website, so ask the lab whether a specific investigation is available and bring existing reports.",
    ],
  },
  {
    title: "Food Timing and Diet Discipline",
    items: [
      "Diet discipline and food timing are part of Balprada's liver and digestive care, and the guidance is personal to the patient.",
      "Patients should take diet advice only after consultation, and should not follow a food chart copied from the internet or another patient.",
      "A regular meal routine is usually discussed, because digestion and liver health are closely linked.",
      "Alcohol, self-medication and unverified herbal products should be discussed openly with the care team, since the liver processes most things a patient takes.",
      "Food hygiene and the safety of water and meals at home and during travel are practical topics for families to discuss.",
      "A simple daily note of meals, symptoms, sleep and medicines helps the team notice patterns at follow-up.",
    ],
  },
  {
    title: "Supportive Facilities Alongside the Care Plan",
    blocks: [
      {
        h: "Panchakarma",
        items: [
          "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment.",
          "They are added only where suitable, and the patient's condition is reviewed first.",
        ],
      },
      {
        h: "Yoga and Meditation",
        items: [
          "Yoga supports balance across body, mind and breath, and gentle practice may be suggested once the patient is strong enough.",
          "Guided meditation and breath awareness support emotional steadiness and restful sleep during recovery.",
        ],
      },
      {
        h: "Naturopathy and Physiotherapy",
        items: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices.",
          "Physiotherapy supports safe movement, mobility and strength alongside the wider care plan.",
        ],
      },
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    items: [
      "The care team listens to the patient's symptoms, how long they have lasted and how they have changed over time.",
      "Medical history, hospital treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports, including liver function results and any hepatitis diagnosis papers, are read carefully where available.",
      "Food habits, sleep, stress and daily routine are discussed, since these shape the plan.",
      "The team explains the suggested next steps, the follow-up schedule and which supportive facilities may suit the patient.",
      "Families are encouraged to ask questions openly so that expectations stay realistic.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    items: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet discipline and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, naturopathy, panchakarma and pathology support.",
      "Step four is follow-up, which helps the team observe progress, adjust guidance and support long-term discipline.",
      "Liver concerns need patience, so regular follow-up matters more than judging the plan after a single visit.",
    ],
  },
  {
    title: "Guidance for Caregivers and Family Members",
    items: [
      "Keep hospital papers, diagnosis reports, prescriptions and recent tests together in one folder, and carry them to every consultation.",
      "Share the full list of current medicines and doses with the care team, and never change them without the advice of the treating specialists.",
      "Watch for changes in alertness, appetite, urine colour, swelling and sleep, and report them promptly.",
      "Follow the hygiene and precaution advice given by the treating specialists to protect other family members.",
      "Look after your own rest and wellbeing too, since a long illness is demanding for the whole family.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    items: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, so patients who cannot reach on the 15th can call and ask about a convenient day.",
      "Patients with worsening symptoms should not wait for a free OPD date, and urgent medical care should be taken first.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    items: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort and strength.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all reports and the list of current medicines to the first visit.",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed hepatitis result or a fixed package without seeing your reports.",
      "Do not delay hospital care while waiting for an Ayurvedic appointment.",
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

export default function BalpradaHepatitisHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Hepatitis Ayurvedic Treatment in Haldwani: Supportive Liver Care,
              Testing and Follow-Up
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