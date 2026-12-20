import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Does Balprada have a cholesterol page?",
    a: "No, cholesterol is covered through Heart and Lifestyle Care and the lab's Lipid Profile.",
  },
  {
    q: "Can Ayurveda cure high cholesterol?",
    a: "No cure is promised, and Balprada offers supportive lifestyle care alongside the treating specialists' plan.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "What does the Lipid Profile cover?",
    a: "It covers total cholesterol, HDL, LDL, triglycerides, VLDL and ratios.",
  },
  {
    q: "Do I need to fast for the test?",
    a: "Fasting may be advised depending on the request of the treating specialists, so confirm when booking.",
  },
  {
    q: "Can I stop my cholesterol medicine?",
    a: "No, continue prescribed medicines unless the treating specialists advise otherwise.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
];

const sections = [
  {
    title: "Understanding Ayurvedic Cholesterol Treatment for Haldwani Patients",
    items: [
      "Families in Haldwani who search for ayurvedic cholesterol treatment have usually seen a high cholesterol or triglyceride reading in a report, often without any symptoms, and they want to know what daily care can help.",
      "High cholesterol is a medical finding that needs proper assessment and, in many cases, prescribed medicines from the specialists treating the patient, so Ayurvedic care should be considered only as supportive care alongside that treatment.",
      "Balprada Ayurvedic Hospital & Research Center does not have a dedicated cholesterol page, so this guide draws on its Heart and Lifestyle Care, which covers heart, blood pressure, diabetes, weight and stress concerns.",
      "Care is built around food habits, movement, stress management, Ayurvedic consultation and regular monitoring, and the plan is personalized to the patient.",
      "Balprada Pathology Lab lists a Lipid Profile, which measures cholesterol and triglycerides and supports cardiovascular risk assessment.",
      "Balprada has no branch in Haldwani, and no cure or guaranteed result is promised, so nothing here replaces the advice of the treating specialists.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    items: [
      "Balprada brings 35 years of experience in natural Ayurvedic care, with disciplined routines and a service-first spirit.",
      "Care combines consultation, in-house herbal medicines, diet discipline, yoga, naturopathy, panchakarma, meditation and physiotherapy in a peaceful ashram environment.",
      "The ashram and clinic stay open seven days a week, with consultation timing from 10:00 AM to 2:00 PM.",
      "Balprada Pathology Lab offers blood and urine testing support, so reports can be reviewed within the same care journey.",
      "Treatment areas include kidney, liver and digestive care, cancer supportive care, heart, diabetes, thyroid and women's wellness.",
    ],
  },
  {
    title: "How Balprada Approaches Lifestyle and Metabolic Care",
    items: [
      "The website describes Heart and Lifestyle Care as integrated Ayurvedic and lifestyle care built around food habits, movement, stress management, consultation and regular monitoring.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports may be reviewed where relevant, so the plan reflects more than a single reading.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance stays practical and responsible as the patient's routine and reports change.",
      "Current prescribed medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Why Cholesterol Is Reviewed Together With Other Health Areas",
    items: [
      "Cholesterol readings are usually read alongside weight, blood sugar, blood pressure and family history, so these areas are reviewed together.",
      "Many patients with high cholesterol also have irregular meals, low activity or constant stress, which are core topics in Balprada's lifestyle care.",
      "The website does not make claims about lowering cholesterol, so this page does not either, and it focuses on the supportive habits and monitoring the site describes.",
      "A single report is only a starting point, and the care team looks at the full picture before suggesting any guidance.",
    ],
  },
  {
    title: "Related Concerns Covered Under Heart and Lifestyle Care",
    blocks: [
      {
        h: "Weight and Obesity",
        items: [
          "Sustainable weight care focuses on metabolism, habits and realistic routines.",
          "Small daily habits that a family can keep up are usually easier to follow than strict short-term plans.",
        ],
      },
      {
        h: "Diabetes",
        items: [
          "Food, activity, medicines and regular testing form the core of diabetes care at Balprada.",
          "Patients with both diabetes and cholesterol concerns can ask for them to be reviewed together.",
        ],
      },
      {
        h: "Blood Pressure",
        items: [
          "Routine, stress management and monitored care support blood pressure control.",
          "Patients with a cardiac history should share their reports and medicines clearly at the first consultation.",
        ],
      },
      {
        h: "Stress",
        items: [
          "Yoga, sleep routines and guided care help reduce lifestyle stress.",
          "Stress is reviewed alongside food and sleep, because all three affect daily wellbeing.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Emergency Care First",
    items: [
      "Chest pain or pressure, pain spreading to the arm, jaw or back, or sudden heavy sweating needs immediate hospital attention.",
      "Sudden breathlessness, fainting, confusion, trouble speaking or weakness on one side of the body is an emergency.",
      "Sudden severe leg pain with coldness or colour change should be assessed urgently.",
      "If any of these signs appear, call for emergency help or go to the nearest hospital at once.",
      "Balprada's website advises that emergency cases should use urgent medical care first, and Ayurvedic supportive care can wait.",
    ],
  },
  {
    title: "Daily Habits Discussed During Consultation",
    items: [
      "Food habits are reviewed in detail, including meal timing, regularity and eating patterns at home, at work and while travelling.",
      "Movement and walking routines are discussed according to what the patient is able and allowed to do.",
      "Sleep routines are reviewed, since poor sleep and constant stress can disturb daily balance.",
      "Diet guidance is personal, so families should not copy a food chart from another patient or from the internet.",
      "The website gives no cholesterol targets, diet rules or food lists, so none are stated here, and each patient receives guidance after consultation.",
    ],
  },
  {
    title: "Lipid Profile and Other Tests at Balprada Pathology Lab",
    items: [
      "The Lipid Profile uses a blood sample and covers total cholesterol, HDL, LDL, triglycerides, VLDL and ratios.",
      "Fasting may be advised depending on the request of the treating specialists, so confirm the preparation when booking.",
      "Report time and price are not listed on the website, so call the lab on 8126364606 to confirm both before visiting.",
      "Diabetes Profile covers blood sugar and HbA1c, which can add context for patients with metabolic concerns.",
      "Liver Function Test, Kidney Function Test and Thyroid Profile are also available for a broader review.",
      "Complete Blood Count, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D tests are listed as well.",
      "Repeat testing is usually planned with the treating specialists, so ask how often the lipid test should be repeated.",
    ],
  },
  {
    title: "Yoga and Supportive Facilities",
    items: [
      "The Balprada yoga programme supports balance across body, mind and breath, helping patients build discipline, strength and calm.",
      "It includes breath and posture practice, routine building and stress support, and it works alongside Ayurvedic consultation.",
      "Frequency and suitability are decided after individual assessment, and patients should share existing conditions, medicines and mobility concerns before beginning.",
      "Guided meditation and breath awareness support emotional steadiness and restful sleep.",
      "Naturopathy works with the body's natural healing capacity, and physiotherapy supports safe movement and mobility.",
      "Panchakarma is added only where suitable after individual assessment.",
    ],
  },
  {
    title: "Keeping Records Before You Visit",
    items: [
      "Carry the latest lipid profile report and any earlier ones, so changes over time can be seen.",
      "Bring blood sugar, blood pressure and kidney reports if available.",
      "List every medicine currently taken, including any cholesterol medicine, and mention any recent change.",
      "Write down meal timings, activity and sleep so the consultation stays focused.",
      "Note any family history of heart problems, since it helps the care team understand the picture.",
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    items: [
      "The care team listens to the patient's concern, how it was noticed and how long it has been present.",
      "Medical history, current treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports are read carefully where available.",
      "Food habits, sleep, stress, movement and daily routine are discussed, since these shape the plan.",
      "The team explains the suggested next steps, the follow-up schedule and which supportive facilities may suit the patient.",
      "Families are encouraged to ask questions openly so that expectations stay realistic.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    items: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Step two is the Ayurvedic plan, built with Balprada's medicines, diet guidance and lifestyle correction where suitable.",
      "Step three is supportive facilities such as yoga, meditation and naturopathy, along with pathology support.",
      "Step four is regular review, which helps the team observe progress and adjust guidance as reports and routine change.",
      "Lifestyle care depends on steady habits, so regular follow-up matters more than judging the plan after one visit.",
    ],
  },
  {
    title: "Working Together With Your Treating Specialists",
    items: [
      "Never stop, reduce or change cholesterol medicines or any other prescribed medicine without the treating specialists' advice, even when reports look better.",
      "Keep the treating specialists informed about every Ayurvedic medicine, herb or supplement the patient takes.",
      "Continue scheduled check-ups and tests recommended by the treating team.",
      "If two sets of advice ever seem to conflict, follow the treating specialists' advice and ask the Balprada team to adjust the lifestyle plan.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    items: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, so families who cannot reach on the 15th can call and ask about a convenient day.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    items: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "The Moradabad Branch lists Sunday availability, so call before visiting to confirm the day and time.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
    ],
  },
  {
    title: "Questions to Ask Before Starting",
    items: [
      "How will Ayurvedic lifestyle care be coordinated with the current medicines?",
      "Which food, movement and routine changes are suitable at the present stage?",
      "How often will reviews take place, and which tests will be repeated?",
      "Which supportive facilities are advised, and are they optional?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed cholesterol result, a quick fix or a fixed package without seeing your reports.",
      "Do not start herbs or supplements on your own, since some products can interact with prescribed medicines.",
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

export default function BalpradaCholesterolHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Cholesterol Treatment in Haldwani: Lifestyle Care,
              Lipid Testing and Regular Review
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