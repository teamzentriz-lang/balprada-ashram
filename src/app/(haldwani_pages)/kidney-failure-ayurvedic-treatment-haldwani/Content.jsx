import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda cure kidney failure?",
    a: "No cure is promised. Care is supportive and works alongside medical treatment.",
  },
  {
    q: "Can I stop dialysis?",
    a: "No. Only your nephrologist can change dialysis.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Which reports should I bring?",
    a: "Creatinine, urea, eGFR, potassium, urine tests, ultrasound and prescriptions.",
  },
  {
    q: "Is a special diet needed?",
    a: "Yes. Limits depend on your stage and reports.",
  },
  {
    q: "When is free OPD?",
    a: "On the 15th of every month. Confirm charges for tests and medicines.",
  },
  {
    q: "How do I book?",
    a: "Call or WhatsApp 8126364606.",
  },
];

const introPoints = [
  "Kidney failure is a serious condition, and families in Haldwani often search for Ayurvedic options after hearing that creatinine is rising or that dialysis may be needed. The first thing to understand is what Ayurvedic care can realistically offer.",
  "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, offers supportive Ayurvedic care for kidney concerns with 35 years of experience. It does not have a branch in Haldwani, so patients plan a visit for consultation.",
  "Ayurvedic care here is supportive. It aims to help strength, digestion, appetite, swelling and comfort alongside medical treatment, and it does not promise a cure or reliable repair of scarred kidney tissue.",
];

const sections = [
  {
    title: "Understanding Kidney Failure",
    blocks: [
      {
        h: "What the Kidneys Do",
        items: [
          "The kidneys filter waste, balance fluid, control salts such as sodium and potassium, support blood pressure and help make red blood cells. When filtering falls, waste and fluid build up and affect the whole body.",
          "Failure can be sudden, called acute kidney injury, or gradual, called chronic kidney disease. Sudden injury may sometimes improve when the cause is treated, while chronic disease usually needs long term management.",
        ],
      },
      {
        h: "Stages and Why They Matter",
        items: [
          "Doctors often describe chronic kidney disease in stages based on eGFR, an estimate of filtering ability. Very low eGFR, commonly below 15, is called end stage and may need dialysis or transplant.",
          "The stage guides what is sensible. Early and middle stages leave more room for diet, blood pressure and sugar control, while advanced stages need close specialist supervision and often cannot wait for slow measures to work.",
        ],
      },
      {
        h: "Common Signs",
        items: [
          "Swelling of feet and face, tiredness, poor appetite, nausea, itching, breathlessness, reduced urine or foamy urine can occur. Some people have almost no symptoms until the disease is advanced, so blood tests matter.",
          "Common causes include diabetes, high blood pressure, repeated stones or infections, long use of painkillers and some unverified herbal or metal based products. Identifying the cause helps protect the remaining kidney function.",
        ],
      },
    ],
  },
  {
    title: "What Ayurvedic Support Can and Cannot Do",
    blocks: [
      {
        h: "Possible Supportive Role",
        items: [
          "Ayurvedic care may support appetite, digestion, energy, sleep and swelling comfort through individual medicines, simple food discipline and routine. Benefit varies, and it should be judged by symptoms and repeated reports, not by claims.",
          "Traditional kidney herbs such as Punarnava, Gokshura, Varuna, Pashanbhed and Guduchi are described on the Balprada kidney page. Which are suitable depends on stage, potassium, reports and other medicines, so none should be bought and taken on your own.",
        ],
      },
      {
        h: "Clear Limits",
        items: [
          "Ayurvedic care does not replace dialysis, transplant evaluation or treatment advised by a nephrologist. Please be careful with any claim of curing kidney failure completely or helping you stop dialysis quickly.",
          "Never stop dialysis, blood pressure tablets, insulin or other prescribed medicines because of an Ayurvedic plan. Any change must come from the treating specialist after repeat tests.",
        ],
      },
    ],
  },
  {
    title: "Reports to Bring From Haldwani",
    blocks: [
      {
        h: "Blood and Urine Tests",
        items: [
          "Bring creatinine, urea, eGFR, sodium, potassium, calcium, phosphorus, haemoglobin and uric acid results where available. Several reports over months are more useful than a single value, because the direction of change tells the story.",
          "Add urine routine and protein tests, along with any urine output record the specialist has asked for. Mention if values were taken during an illness, dehydration or a hospital stay.",
        ],
      },
      {
        h: "Scans and Papers",
        items: [
          "Carry ultrasound findings, discharge summaries, dialysis schedules and every prescription. A clear list of medicines, including painkillers and supplements, helps identify products that may harm weak kidneys.",
          "Balprada Labs lists kidney function and urine tests, so you can ask whether repeat tests can be done during your visit. Fresh values make the discussion more accurate.",
        ],
      },
    ],
  },
  {
    title: "Lifestyle and Daily Routine",
    blocks: [
      {
        h: "Rest and Activity",
        items: [
          "Gentle walking, regular sleep and avoiding exhaustion support energy when kidney function is low. Increase activity slowly and stop if there is breathlessness, dizziness or chest discomfort.",
          "Keep a fixed time for meals, medicines and rest. A steady routine makes it easier to notice small changes in swelling, appetite or urine before they become serious.",
        ],
      },
      {
        h: "Infections and Dehydration",
        items: [
          "Fever, vomiting, loose motions and heavy sweating can quickly worsen kidney function. Seek medical advice early during such illnesses, since medicines and fluid advice may need temporary adjustment.",
          "Treat urinary infections and stones promptly. Delay can cause lasting damage, and these problems should be examined in person rather than managed by phone advice alone.",
        ],
      },
      {
        h: "Emotional Wellbeing",
        items: [
          "Long illness is tiring for patients and caregivers. Yoga, breathing practice and meditation, where suitable, may support calm and sleep, and families should talk openly about worries instead of carrying them alone.",
        ],
      },
    ],
  },
  {
    title: "Food and Fluid Guidance",
    blocks: [
      {
        h: "Simple Eating Habits",
        items: [
          "Small, freshly cooked and easily digestible meals such as moong dal, khichdi, soft rotis and boiled vegetables are commonly suggested. Heavy, fried and very spicy food can worsen nausea and fluid retention.",
          "Reduce salt and avoid pickles, papad, chips, namkeen and packaged snacks. Excess salt raises blood pressure and swelling, which can strain failing kidneys further.",
        ],
      },
      {
        h: "Do Not Guess Limits",
        items: [
          "Protein, potassium, phosphorus and fluid limits differ greatly between patients and stages. A rule that suits one person can be dangerous for another, so follow limits set by your nephrologist or dietitian.",
          "Be careful with salt substitutes, coconut water, fruit juices and herbal drinks, since many contain potassium. Ask before using any of them, especially if potassium is already high.",
        ],
      },
      {
        h: "Habits to Avoid",
        items: [
          "Avoid frequent diclofenac, ibuprofen and similar painkillers, and ask a doctor before any pain medicine. Stop tobacco and alcohol, and do not use kidney tonics, metal based preparations or protein powders without review.",
        ],
      },
    ],
  },
  {
    title: "If You Are on Dialysis",
    blocks: [
      {
        h: "Safe Coordination",
        items: [
          "Keep every dialysis session. Plan travel so that no session is missed, and ask your dialysis team whether the visit date is suitable before booking.",
          "Tell Balprada your dialysis days, access type, urine output and fluid limit. Share the same information about Ayurvedic medicines with your dialysis team, so that nobody is working with half the picture.",
        ],
      },
      {
        h: "Supportive Goals",
        items: [
          "For dialysis patients, supportive care usually focuses on appetite, weakness, sleep, digestion and general comfort. It should not interfere with fluid advice or the schedule set by the unit.",
          "Report cramps, dizziness, breathlessness, fever at the access site or sudden weight gain between sessions to your dialysis team promptly.",
        ],
      },
    ],
  },
  {
    title: "For Patients Not Yet on Dialysis",
    blocks: [
      {
        h: "Protecting Remaining Function",
        items: [
          "Keep blood sugar and blood pressure within targets set by your doctor, drink only as much as advised and avoid medicines that harm kidneys. These steps matter more than any single herb.",
          "Repeat tests when advised and keep a simple chart of creatinine, eGFR and potassium. Share the chart at every visit, whether in Haldwani or Moradabad.",
        ],
      },
      {
        h: "Know the Warning Signs",
        items: [
          "Very little or no urine, repeated vomiting, confusion, severe drowsiness, chest pain, severe breathlessness or sudden heavy swelling need urgent hospital care. Go to the nearest equipped hospital in Haldwani without waiting for an Ayurvedic appointment.",
        ],
      },
    ],
  },
  {
    title: "Questions Families Often Ask",
    blocks: [
      {
        h: "How Soon Will I See a Change",
        items: [
          "Response differs from person to person and depends on the stage, cause, diet and other illnesses. Ask the team what changes to watch for, and review reports before deciding whether to continue.",
        ],
      },
      {
        h: "Can Reports Improve",
        items: [
          "Some people see better appetite, less swelling or steadier values with good control of sugar, pressure and diet. Others have little change, and advanced disease may continue to progress despite every effort.",
        ],
      },
      {
        h: "Should We Prepare for Dialysis",
        items: [
          "If your nephrologist advises dialysis or transplant evaluation, discuss it seriously. Planning early, including access preparation, is safer than waiting for an emergency.",
        ],
      },
      {
        h: "Should We Seek a Second Opinion",
        items: [
          "A second opinion from another nephrologist is reasonable when the plan is unclear. Share all reports with every provider so that decisions rest on the same facts.",
        ],
      },
    ],
  },
  {
    title: "How a Visit Works",
    blocks: [
      {
        h: "Before You Travel",
        items: [
          "Call or WhatsApp 8126364606, say you are travelling from Haldwani and explain the stage, dialysis status and main concern. Ask about consultation charges, timing and what to carry. The website does not list a regular fee.",
          "Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time. Check train timings before booking.",
        ],
      },
      {
        h: "At Consultation",
        items: [
          "The team considers your history, reports, appetite, swelling, sleep, medicines and goals before suggesting a plan. Answer honestly about missed medicines, painkillers, herbal products, tobacco and alcohol.",
          "Ask what the plan aims to support, how it fits your nephrologist advice, which foods to change, when to repeat tests and which warning signs need hospital care.",
        ],
      },
      {
        h: "Follow Up",
        items: [
          "Keep a notebook of urine output, weight, swelling, blood pressure, sugar and medicine timing. Repeat tests locally when advised and show them to both your nephrologist and the Balprada team.",
        ],
      },
      {
        h: "Planning the Cost",
        items: [
          "Add consultation, medicines, tests, travel and any companion expense. Free OPD consultation is available on the 15th of every month, but ask whether medicines and tests are charged separately.",
          "Do not pay large advances to unknown numbers or promise packages. Confirm payment details through the numbers on the official website.",
        ],
      },
    ],
  },
  {
    title: "Supporting a Patient at Home",
    blocks: [
      {
        h: "Role of the Family",
        items: [
          "One family member should keep reports, medicine lists and appointment dates in one folder. This saves time at every consultation and prevents mistakes when several relatives are involved in care.",
          "Help the patient follow food and fluid limits kindly and consistently. Avoid offering home remedies, fruit juices or tonics from well meaning neighbours without checking whether they suit kidney disease.",
        ],
      },
      {
        h: "Medicine Safety",
        items: [
          "Give medicines at the written times and never double a missed dose without advice. Keep Ayurvedic and allopathic medicines listed together, with dates started, so that any provider can review them.",
          "Report rash, vomiting, reduced urine, new swelling or unusual drowsiness promptly. Keep the packaging and show it to the doctor who examines the patient.",
        ],
      },
      {
        h: "Travel Tips for Weak Patients",
        items: [
          "Travel in daylight with a companion, carry regular medicines, permitted food and water measured to the fluid limit, and keep the nephrologist number handy. Rest after arrival before consultation if the journey was tiring.",
        ],
      },
    ],
  },
  {
    title: "Branch Details",
    blocks: [
      {
        h: "Main Branch",
        items: [
          "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Consultation daily from 10:00 AM to 2:00 PM. Phone and WhatsApp: 8126364606.",
        ],
      },
      {
        h: "Moradabad Branch",
        items: [
          <>
            F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar
            Pradesh 244001. Sunday availability. Call 9410447000 before
            visiting. Email:{" "}
            <a
              href="mailto:balpradaindia@gmail.com"
              className="text-blue-900 underline"
            >
              balpradaindia@gmail.com
            </a>
            .
          </>,
        ],
      },
    ],
  },
];

const planPoints = [
  "Gather your reports, confirm your dialysis schedule and call before travelling. Choose care that works safely alongside your kidney specialist.",
  "Call or WhatsApp 8126364606 to plan your visit. This content is general information and does not replace personal medical advice or emergency treatment.",
];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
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

export default function BalpradaKidneyFailureHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12 text-gray-700">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Kidney Failure Ayurvedic Treatment for Haldwani Patients
              </h1>
              <Bullets items={introPoints} />
            </section>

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