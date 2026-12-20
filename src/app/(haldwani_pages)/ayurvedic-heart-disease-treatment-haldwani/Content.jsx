import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda cure heart disease?",
    a: "No cure is promised, and Balprada offers supportive lifestyle care alongside the treating specialists' plan.",
  },
  {
    q: "Does Balprada have a heart disease page?",
    a: "No, heart care is covered under Heart and Lifestyle Care, with blood pressure, diabetes, weight and stress.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Which heart-related tests are available?",
    a: "The lab lists a Lipid Profile and Diabetes Profile, and no ECG or cardiac tests.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "Can I stop my heart medicines?",
    a: "No, continue prescribed medicines unless the treating specialists advise otherwise.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring prescriptions, hospital papers, recent reports and current medicines.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
];

const sections = [
  {
    title: "Understanding Ayurvedic Heart Disease Treatment for Haldwani Patients",
    items: [
      "Families in Haldwani who search for ayurvedic heart disease treatment are often worried about a diagnosis, a recent report or a family history, and they want calm, practical guidance on what daily care can look like.",
      "Heart disease is a serious medical condition that needs diagnosis, treatment and regular follow-up from the cardiac specialists treating the patient, so Ayurvedic care should only be considered as supportive care alongside that treatment.",
      "Balprada Ayurvedic Hospital & Research Center offers Heart and Lifestyle Care, described on its website as integrated Ayurvedic and lifestyle care for heart, blood pressure, diabetes, weight and stress concerns.",
      "Care is built around food habits, movement, stress management, Ayurvedic consultation and regular monitoring, and the plan is personalized to the patient's health status.",
      "Balprada has no branch in Haldwani, and the website has no dedicated heart disease page, so this guide stays within the heart and lifestyle care the site does describe.",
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
    title: "How Heart and Lifestyle Care Works at Balprada",
    items: [
      "The website lists five building blocks, which are food habits, movement, stress management, Ayurvedic consultation and regular monitoring.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports may be reviewed where relevant, so the plan reflects the complete health picture and not a single reading.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance stays practical and responsible as the patient's routine and reports change.",
      "Current cardiac treatment and prescribed medicines are respected, and Ayurvedic care is planned to work alongside them.",
    ],
  },
  {
    title: "Related Concerns Covered Under Heart and Lifestyle Care",
    blocks: [
      {
        h: "Blood Pressure",
        items: [
          "Routine, stress management and monitored care support blood pressure control, according to the website.",
          "Patients should continue prescribed blood pressure medicines unless the treating specialists advise otherwise.",
        ],
      },
      {
        h: "Diabetes",
        items: [
          "Food, activity, medicines and regular testing form the core of diabetes care at Balprada.",
          "Diabetes and heart health are closely linked, so patients with both can ask for them to be reviewed together.",
        ],
      },
      {
        h: "Weight and Obesity",
        items: [
          "Sustainable weight care focuses on metabolism, habits and realistic routines.",
          "Small daily habits that a family can keep up are usually easier to follow than strict short-term plans.",
        ],
      },
      {
        h: "Stress",
        items: [
          "Yoga, sleep routines and guided care support emotional steadiness for patients who feel constant strain.",
          "Stress is reviewed alongside food and sleep, because all three affect daily wellbeing.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Emergency Care First",
    items: [
      "Chest pain or pressure, pain spreading to the arm, jaw or back, or sudden heavy sweating needs immediate hospital attention.",
      "Sudden breathlessness, fainting, a very fast or irregular heartbeat or sudden weakness on one side of the body is an emergency.",
      "New swelling of the feet or rapid weight gain with breathlessness should be assessed by the treating specialists promptly.",
      "If any of these signs appear, call for emergency help or go to the nearest hospital at once.",
      "Balprada's website advises that emergency cases should use urgent medical care first, and Ayurvedic supportive care can wait.",
    ],
  },
  {
    title: "Daily Habits Discussed During Consultation",
    items: [
      "Food habits are reviewed in detail, including meal timing, regularity and the overall pattern of eating at home and while travelling.",
      "Movement is discussed according to what the patient is able and allowed to do, and any activity should respect the cardiac specialists' limits.",
      "Sleep routines are reviewed, since poor sleep and constant tiredness often go together with stress.",
      "Stress management is treated as a core part of care and not as an extra.",
      "Diet guidance is personal, so families should not copy a food chart from another patient or from the internet.",
      "The website gives no specific diet rules or targets, so none are stated here, and each patient receives guidance after consultation.",
    ],
  },
  {
    title: "Yoga and Stress Support",
    items: [
      "The Balprada yoga programme supports balance across body, mind and breath, helping patients build discipline, strength and calm.",
      "It includes breath and posture practice, routine building and stress support, and it works alongside Ayurvedic consultation.",
      "Frequency and suitability are decided after individual assessment, so no patient is asked to follow a generic routine.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning, and heart patients should mention their cardiac history clearly.",
      "Any exercise or yoga should also be discussed with the treating specialists, especially after a recent cardiac event or procedure.",
    ],
  },
  {
    title: "Other Supportive Facilities",
    blocks: [
      {
        h: "Meditation",
        items: [
          "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
          "Short, simple sessions are usually easier for patients who tire quickly.",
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
      "Kidney Function Test, Liver Function Test and Complete Blood Count are also listed for a broader review of overall health.",
      "Thyroid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D tests are available as well.",
      "The website does not list ECG, echocardiogram or other cardiac investigations, so those remain with the treating cardiac team.",
      "Fasting instructions, prices and report times are not stated on the website, so call the lab on 8126364606 to confirm each before visiting.",
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    items: [
      "The care team listens to the patient's concern, how long it has been present and how it has changed over time.",
      "Medical history, cardiac treatment, procedures and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports, including lipid, sugar and blood pressure readings, are read carefully where available.",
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
      "Step three is supportive facilities such as yoga, meditation, naturopathy and pathology support.",
      "Step four is regular review, which helps the team observe progress and adjust guidance as the patient's needs change.",
      "Heart and lifestyle care depends on steady habits, so regular follow-up matters more than judging the plan after one visit.",
    ],
  },
  {
    title: "Working Together With Your Cardiac Team",
    items: [
      "Keep the treating specialists informed about every Ayurvedic medicine, herb or supplement the patient takes.",
      "Never stop, reduce or change cardiac medicines, blood thinners or blood pressure tablets without the treating specialists' advice.",
      "Continue scheduled check-ups, scans and tests recommended by the cardiac team.",
      "If two sets of advice ever seem to conflict, follow the cardiac team's advice and ask the Balprada team to adjust the lifestyle plan.",
    ],
  },
  {
    title: "Guidance for Caregivers and Family Members",
    items: [
      "Keep hospital papers, prescriptions, discharge summaries and recent reports together in one folder, and carry them to every consultation.",
      "Share the full list of current medicines and doses with the care team.",
      "Watch for changes in breathing, tiredness, swelling and sleep, and report them promptly.",
      "Plan travel from Haldwani carefully, with rest stops and the patient's comfort in mind.",
      "Look after your own rest and wellbeing too, since long-term care is demanding for the whole family.",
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
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's comfort and strength.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
    ],
  },
  {
    title: "Questions to Ask Before Starting",
    items: [
      "How will Ayurvedic lifestyle care be coordinated with the current cardiac treatment?",
      "Which food, movement and routine changes are suitable at the present stage?",
      "How often will reviews take place, and what should be done if symptoms change between visits?",
      "Which supportive facilities are advised, and are they optional?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed cardiac medicines or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed heart result, a quick fix or a fixed package without seeing your reports.",
      "Do not start herbs or supplements on your own, since some products can interact with heart medicines.",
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

export default function BalpradaHeartDiseaseHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Heart Disease Treatment in Haldwani: Lifestyle Care,
              Monitoring and Supportive Guidance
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