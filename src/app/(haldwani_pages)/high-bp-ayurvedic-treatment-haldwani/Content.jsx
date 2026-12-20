import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda cure high blood pressure?",
    a: "No cure is promised, and Balprada offers supportive lifestyle care alongside the treating specialists' plan.",
  },
  {
    q: "What does blood pressure care include?",
    a: "It includes routine, stress management, monitored care, diet guidance and supportive facilities.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Can I stop my BP tablets?",
    a: "No, continue prescribed medicines unless the treating specialists advise otherwise.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "Which tests are available?",
    a: "The lab lists Lipid Profile, Diabetes Profile, Kidney Function Test and other blood and urine tests.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring prescriptions, recent reports, home readings if available and current medicines.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
];

const sections = [
  {
    title: "Understanding High BP Ayurvedic Treatment for Haldwani Patients",
    items: [
      "Families in Haldwani who search for high bp ayurvedic treatment are usually dealing with repeated high readings, headaches, tiredness or a new diagnosis, and they want to know what daily care can realistically look like.",
      "High blood pressure is a long-term medical condition that needs diagnosis, regular checks and often prescribed medicines from the specialists treating the patient, so Ayurvedic care should be considered only as supportive care alongside that treatment.",
      "Balprada Ayurvedic Hospital & Research Center lists Blood Pressure care under Heart and Lifestyle Care, where routine, stress management and monitored care support blood pressure control.",
      "Care starts with the complete health picture, and the plan is personalized to the patient instead of following one fixed routine for everyone.",
      "Balprada has no branch in Haldwani, so this guide also explains how families can plan a visit to the Bilari and Moradabad branches in Uttar Pradesh.",
      "No cure or guaranteed result is promised, and nothing here replaces emergency care or the advice of the treating specialists.",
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
    title: "How Balprada Approaches Blood Pressure Care",
    items: [
      "The website describes blood pressure care as routine, stress management and monitored care that support blood pressure control.",
      "Under the heading of the complete health picture, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before any guidance is suggested.",
      "Diagnostic reports may be reviewed where relevant, so the plan reflects more than a single reading.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance stays practical and responsible as the patient's routine and readings change.",
      "Current blood pressure medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Why Routine and Stress Matter in Blood Pressure Care",
    items: [
      "Daily routine, sleep, food timing and stress are closely connected, and they are reviewed together instead of one at a time.",
      "Long working hours, irregular meals, poor sleep and constant worry are common themes in consultation.",
      "Stress management is treated as a core part of the plan, because lifestyle stress often continues even when medicines are taken on time.",
    ],
  },
  {
    title: "Warning Signs That Need Emergency Care First",
    items: [
      "A sudden severe headache, chest pain or pressure, or pain spreading to the arm, jaw or back needs immediate hospital attention.",
      "Sudden breathlessness, fainting, confusion, trouble speaking or weakness on one side of the body is an emergency.",
      "Sudden changes in vision or very high readings with symptoms should be assessed by the treating specialists without delay.",
      "If any of these signs appear, call for emergency help or go to the nearest hospital at once.",
      "Balprada's website advises that emergency cases should use urgent medical care first, and Ayurvedic supportive care can wait.",
    ],
  },
  {
    title: "Related Concerns Covered Under Heart and Lifestyle Care",
    blocks: [
      {
        h: "Diabetes",
        items: [
          "Food, activity, medicines and regular testing form the core of diabetes care at Balprada.",
          "Blood pressure and blood sugar often occur together, so patients with both can ask for them to be reviewed together.",
        ],
      },
      {
        h: "Weight and Obesity",
        items: [
          "Sustainable weight care focuses on metabolism, habits and realistic routines.",
          "Weight and blood pressure are often discussed together during consultation.",
        ],
      },
      {
        h: "Stress",
        items: [
          "Yoga, sleep routines and guided care help reduce lifestyle stress, according to the website.",
          "Stress is reviewed alongside food and sleep, because all three affect daily wellbeing.",
        ],
      },
    ],
  },
  {
    title: "Daily Habits Discussed During Consultation",
    items: [
      "Food habits are reviewed in detail, including meal timing, regularity and eating patterns at home, at work and while travelling.",
      "Movement is discussed according to what the patient is able and allowed to do, and any activity should respect the treating specialists' limits.",
      "Sleep routines are reviewed, since poor sleep and constant tiredness often go together with stress.",
      "Diet guidance is personal, so families should not copy a food chart from another patient or from the internet.",
      "The website gives no specific diet rules or blood pressure targets, so none are stated here, and each patient receives guidance after consultation.",
    ],
  },
  {
    title: "Yoga and Stress Support",
    items: [
      "The Balprada yoga programme supports balance across body, mind and breath, helping patients build discipline, strength and calm.",
      "It includes breath and posture practice, routine building and stress support, and it works alongside Ayurvedic consultation.",
      "Frequency and suitability are decided after individual assessment, so no patient is asked to follow a generic routine.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning, including their blood pressure history.",
      "Any exercise or yoga should also be discussed with the treating specialists, especially when readings have been very high.",
    ],
  },
  {
    title: "Other Supportive Facilities",
    blocks: [
      {
        h: "Meditation",
        items: [
          "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
        ],
      },
      {
        h: "Naturopathy",
        items: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
          "These practices are added only where suitable for the patient's condition.",
        ],
      },
      {
        h: "Physiotherapy and Panchakarma",
        items: [
          "Physiotherapy supports safe movement, mobility and strength alongside the wider care plan.",
          "Panchakarma is planned according to individual assessment and added only where suitable, since not every patient is fit for every therapy.",
        ],
      },
    ],
  },
  {
    title: "Tests Available at Balprada Pathology Lab",
    items: [
      "Lipid Profile measures cholesterol and triglycerides and supports cardiovascular risk assessment.",
      "Diabetes Profile includes blood sugar and HbA1c for screening and longer-term glucose monitoring.",
      "Kidney Function Test is listed, which can matter because kidney health and blood pressure influence each other.",
      "Liver Function Test, Complete Blood Count, Thyroid Profile and Urine Routine and Microscopy are also available.",
      "Vitamin B12 and Vitamin D tests can add context when tiredness is a concern.",
      "Fasting instructions, prices and report times are not stated on the website, so call the lab on 8126364606 to confirm each before visiting.",
    ],
  },
  {
    title: "Keeping Records Before You Visit",
    items: [
      "If the treating specialists have asked for home blood pressure checks, bring the readings with dates and times written down.",
      "Note when headaches, dizziness or tiredness occur, and what the patient was doing at that time.",
      "Bring every blood pressure prescription, including the current dose, and mention any recent change.",
      "Carry recent lipid, sugar and kidney reports, along with any hospital papers.",
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    items: [
      "The care team listens to the patient's concern, how long it has been present and how it has changed over time.",
      "Medical history, current treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports and readings are read carefully where available.",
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
      "Step four is regular review, which helps the team observe progress and adjust guidance as readings and routine change.",
      "Blood pressure care depends on steady habits, so regular follow-up matters more than judging the plan after one visit.",
    ],
  },
  {
    title: "Working Together With Your Treating Specialists",
    items: [
      "Never stop, reduce or change blood pressure medicines without the treating specialists' advice, even when readings look normal.",
      "Keep the treating specialists informed about every Ayurvedic medicine, herb or supplement the patient takes.",
      "Continue scheduled check-ups and tests recommended by the treating team.",
      "If two sets of advice ever seem to conflict, follow the treating specialists' advice and ask the Balprada team to adjust the lifestyle plan.",
    ],
  },
  {
    title: "Guidance for Caregivers and Family Members",
    items: [
      "Keep prescriptions, hospital papers and recent reports together in one folder, and carry them to every consultation.",
      "Plan travel from Haldwani carefully, with rest stops and the patient's comfort in mind.",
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
      "How will Ayurvedic lifestyle care be coordinated with the current blood pressure medicines?",
      "Which food, movement and routine changes are suitable at the present stage?",
      "How often will reviews take place, and what should be done if readings or symptoms change between visits?",
      "Which supportive facilities are advised, and are they optional?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed blood pressure result, a quick fix or a fixed package without seeing your reports.",
      "Do not start herbs or supplements on your own, since some products can interact with blood pressure medicines.",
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

export default function BalpradaHighBpHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              High BP Ayurvedic Treatment in Haldwani: Routine, Stress
              Management and Monitored Care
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