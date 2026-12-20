import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda cure diabetes?",
    a: "No cure is promised, and Balprada offers supportive lifestyle care alongside the treating specialists' plan.",
  },
  {
    q: "What does diabetes care include?",
    a: "It includes food discipline, physical activity, prescribed care and regular blood-sugar monitoring.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Can I stop my diabetes medicines?",
    a: "No, continue prescribed medicines and insulin unless the treating specialists advise otherwise.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "Which diabetes tests are available?",
    a: "The Diabetes Profile covers fasting and post-meal sugar, HbA1c and estimated average glucose.",
  },
  {
    q: "Do I need to fast for the test?",
    a: "Fasting of 8 to 12 hours is needed for fasting glucose profiles.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
];

const sections = [
  {
    title: "Understanding Diabetes Ayurvedic Treatment for Haldwani Patients",
    items: [
      "Families in Haldwani who search for diabetes ayurvedic treatment are often living with high sugar readings, tiredness, weight changes or a recent diagnosis, and they want practical guidance for everyday life.",
      "Diabetes is a long-term medical condition that needs diagnosis, regular testing and often prescribed medicines from the specialists treating the patient, so Ayurvedic care should be considered only as supportive care alongside that treatment.",
      "Balprada Ayurvedic Hospital & Research Center lists diabetes under both Heart and Lifestyle Care and Diabetes & Thyroid Care, where food discipline, physical activity, prescribed care and regular blood-sugar monitoring support long-term management.",
      "Care starts with a review of medical history and current reports, followed by food and activity guidance, suitable Ayurvedic care and regular follow-up.",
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
    title: "How Balprada Approaches Diabetes Care",
    items: [
      "The website describes long-term diabetes management as food discipline, physical activity, prescribed care and regular blood-sugar monitoring.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports may be reviewed where relevant, so the plan reflects more than a single reading.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance stays practical and responsible as the patient's routine and reports change.",
      "The website states that prescribed medicines should only be changed under the guidance of the treating specialists, and this page follows the same rule.",
    ],
  },
  {
    title: "The Four Pillars of Long-Term Diabetes Management",
    blocks: [
      {
        h: "Food Discipline",
        items: [
          "Food timing, regular meals and sensible eating patterns are discussed during consultation.",
          "Diet guidance is personal, so families should not copy a food chart from another patient or from the internet.",
        ],
      },
      {
        h: "Physical Activity",
        items: [
          "Movement is planned according to what the patient is able and allowed to do.",
          "Any new activity should be discussed with the treating specialists, especially for patients on sugar-lowering medicines.",
        ],
      },
      {
        h: "Prescribed Care",
        items: [
          "Current diabetes medicines and insulin, if prescribed, are respected and continued as advised.",
          "Ayurvedic care is planned to work alongside prescribed treatment and not to replace it.",
        ],
      },
      {
        h: "Regular Blood-Sugar Monitoring",
        items: [
          "Regular testing helps the patient and the care team see how routine and food are working.",
          "Reports and home readings are reviewed at consultation and follow-up.",
        ],
      },
    ],
  },
  {
    title: "Related Metabolic Concerns Listed on the Website",
    blocks: [
      {
        h: "Metabolic and Weight Balance",
        items: [
          "Sustainable food, movement, sleep and stress routines are presented as supportive care for metabolic balance.",
          "Weight care focuses on metabolism, habits and realistic routines.",
        ],
      },
      {
        h: "Blood Pressure",
        items: [
          "Routine, stress management and monitored care support blood pressure control.",
          "Patients with both diabetes and blood pressure concerns can ask for them to be reviewed together.",
        ],
      },
      {
        h: "Thyroid Concerns",
        items: [
          "Diabetes & Thyroid Care also covers hypothyroidism and hyperthyroidism, with a review of thyroid reports, routine and current medicines.",
          "Patients with thyroid and sugar concerns together should share all reports at the first consultation.",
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
    title: "Warning Signs That Need Urgent Medical Care First",
    items: [
      "Confusion, fainting, extreme drowsiness or a seizure in a person with diabetes is an emergency.",
      "Shaking, heavy sweating, sudden weakness or a racing heartbeat may point to very low sugar and needs immediate attention as advised by the treating specialists.",
      "Extreme thirst with repeated vomiting, rapid breathing or severe weakness needs urgent hospital care.",
      "Chest pain, sudden breathlessness or sudden weakness on one side of the body is an emergency.",
      "If any of these signs appear, call for emergency help or go to the nearest hospital at once.",
      "Balprada's website advises that emergency cases should use urgent medical care first, and Ayurvedic supportive care can wait.",
    ],
  },
  {
    title: "Daily Habits Discussed During Consultation",
    items: [
      "Food habits are reviewed in detail, including meal timing, regularity and eating patterns at home, at work and while travelling.",
      "Sleep routines are reviewed, since poor sleep and constant stress can disturb daily balance.",
      "Movement and walking routines are discussed in a way that suits the patient's age, strength and health.",
      "Medicine timing is reviewed so that doses are taken as prescribed.",
      "The website gives no specific sugar targets, diet rules or food lists, so none are stated here, and each patient receives guidance after consultation.",
    ],
  },
  {
    title: "Diabetes Tests Available at Balprada Pathology Lab",
    items: [
      "Diabetes Profile covers fasting blood sugar, post-meal blood sugar, HbA1c and estimated average glucose, using a blood sample.",
      "HbA1c supports longer-term glucose monitoring, while fasting and post-meal readings show day-to-day patterns.",
      "Fasting of 8 to 12 hours is needed for fasting glucose profiles, so confirm the preparation when booking.",
      "Report time and price are not listed on the website, so call the lab on 8126364606 to confirm both before visiting.",
      "Kidney Function Test, Lipid Profile and Urine Routine and Microscopy are also available for a broader review.",
      "Thyroid Profile, Liver Function Test and Complete Blood Count can add context when more than one concern overlaps.",
    ],
  },
  {
    title: "Yoga and Supportive Facilities",
    items: [
      "The Balprada yoga programme supports balance across body, mind and breath, helping patients build discipline, strength and calm.",
      "Frequency and suitability are decided after individual assessment, and patients should share existing conditions, medicines and mobility concerns before beginning.",
      "Guided meditation and breath awareness support emotional steadiness and restful sleep.",
      "Naturopathy works with the body's natural healing capacity through simple, nature-led practices.",
      "Physiotherapy supports safe movement and mobility, and panchakarma is added only where suitable after individual assessment.",
    ],
  },
  {
    title: "Keeping Records Before You Visit",
    items: [
      "Bring home sugar readings with dates and times if the treating specialists have asked for them.",
      "Carry the latest HbA1c, fasting and post-meal reports, along with kidney and lipid reports.",
      "List every diabetes medicine and insulin dose, and mention any recent change.",
      "Note symptoms such as tiredness, thirst or tingling, and when they occur.",
      "Write down meal timings, sleep and activity so the consultation stays focused.",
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
      "Step four is regular follow-up, which helps the team observe progress and adjust guidance as readings and routine change.",
      "Diabetes care depends on steady habits, so regular follow-up matters more than judging the plan after one visit.",
    ],
  },
  {
    title: "Working Together With Your Treating Specialists",
    items: [
      "Never stop, reduce or change diabetes medicines or insulin without the treating specialists' advice, even when readings look better.",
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
      "Travel distances and timings are not stated here, so check the route and carry meals and medicines so that doses are not missed on the way.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
    ],
  },
  {
    title: "Questions to Ask Before Starting",
    items: [
      "How will Ayurvedic lifestyle care be coordinated with the current diabetes medicines?",
      "Which food, movement and routine changes are suitable at the present stage?",
      "How often will reviews take place, and which tests will be repeated?",
      "Which supportive facilities are advised, and are they optional?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no result or cure is promised, because outcomes differ from patient to patient.",
      "Never stop prescribed medicines, insulin or specialist follow-up on your own, and change them only on the advice of the treating specialists.",
      "Avoid anyone offering a guaranteed sugar cure, a quick fix or a fixed package without seeing your reports.",
      "Do not start herbs or supplements on your own, since some products can affect blood sugar or interact with diabetes medicines.",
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

export default function BalpradaDiabetesHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Diabetes Ayurvedic Treatment in Haldwani: Food Discipline,
              Activity and Regular Monitoring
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