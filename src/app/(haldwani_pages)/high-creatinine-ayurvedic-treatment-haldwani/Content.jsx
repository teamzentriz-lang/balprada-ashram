import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda reduce high creatinine?",
    a: "No guarantee can be given. Care is supportive and depends on the cause.",
  },
  {
    q: "Is high creatinine always kidney failure?",
    a: "No. Dehydration, medicines and illness can raise it temporarily.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Which reports should I bring?",
    a: "Creatinine, eGFR, urea, potassium, urine tests, ultrasound and prescriptions.",
  },
  {
    q: "Can I stop my medicines?",
    a: "No. Only your specialist can change them.",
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
  "A high creatinine report causes immediate worry, and many families in Haldwani search for an Ayurvedic option the same day. A calm first step is to understand what the number means, why it has risen and whether the rise is recent or long standing.",
  "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, offers supportive Ayurvedic care for kidney concerns with 35 years of experience. It has no branch in Haldwani, so a consultation visit needs planning.",
  "Ayurvedic care here is supportive. It works with diet, digestion, routine and individual medicines alongside medical treatment, and no one can promise that creatinine will fall to normal within a fixed time.",
];

const sections = [
  {
    title: "Understanding a High Creatinine Report",
    blocks: [
      {
        h: "What Creatinine Is",
        items: [
          "Creatinine is a waste product made by muscles and removed by the kidneys. When filtering slows, it builds up in the blood, which is why it is used as a marker of kidney function.",
          "Normal ranges differ by laboratory, age, sex and muscle mass, so always compare with the range printed on your own report. A muscular person may have a slightly higher value without kidney disease.",
        ],
      },
      {
        h: "Why the Number Alone Is Not Enough",
        items: [
          "Doctors usually convert creatinine into eGFR, an estimate of filtering ability, and look at urea, potassium, haemoglobin, urine protein and ultrasound together. These give a fuller picture than one value.",
          "The trend matters most. A value that is slowly rising over months suggests different concerns from one that jumped suddenly during an illness.",
        ],
      },
      {
        h: "Common Reasons for a Rise",
        items: [
          "Dehydration, vomiting, diarrhoea, fever and heavy sweating can raise creatinine temporarily. Painkillers such as diclofenac and ibuprofen, some antibiotics and contrast dye for scans can also affect it.",
          "Long standing diabetes, high blood pressure, stones, urinary blockage, infections and inflammation of the kidney can cause lasting rises. Creatine supplements and a very heavy meat meal may raise a value slightly without damage.",
        ],
      },
    ],
  },
  {
    title: "Do Not Panic, Do Not Delay",
    blocks: [
      {
        h: "Repeat the Test Properly",
        items: [
          "If a value is unexpectedly high, ask your doctor about repeating it after good hydration and avoiding strenuous exercise and creatine supplements beforehand. Use the same laboratory where possible for fair comparison.",
          "Do not take any Ayurvedic or home remedy only to make a number look better before a repeat test. The aim is to find the cause, not to hide it.",
        ],
      },
      {
        h: "Urgent Signs",
        items: [
          "Very little or no urine, repeated vomiting, confusion, severe drowsiness, chest pain, severe breathlessness, sudden heavy swelling or fainting need urgent hospital care in Haldwani. Do not wait for an Ayurvedic appointment.",
          "A sudden rise during fever, diarrhoea or after a new medicine should be seen by a doctor the same day, since acute kidney injury may need prompt treatment.",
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
          "Ayurvedic care may support appetite, digestion, energy, sleep and swelling comfort through individual medicines, simple food discipline and routine. Your Bilari kidney page describes traditional herbs such as Punarnava, Gokshura, Varuna, Pashanbhed and Guduchi.",
          "Which herbs suit you depends on eGFR, potassium, blood pressure, sugar and other medicines. Some herbs contain potassium or affect fluid balance, so do not buy and take them on your own.",
        ],
      },
      {
        h: "Clear Limits",
        items: [
          "Ayurvedic care does not replace dialysis, transplant evaluation or treatment advised by a nephrologist. Be cautious about any claim to bring creatinine down quickly or to avoid dialysis for everyone.",
          "Never stop prescribed medicines for blood pressure, sugar or kidney protection because of an Ayurvedic plan. Changes must come from your specialist after repeat tests.",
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
          "Bring creatinine, urea, eGFR, sodium, potassium, calcium, phosphorus, uric acid and haemoglobin where available. Several reports over months show the direction of change far better than one value.",
          "Add urine routine, urine protein, and urine albumin creatinine ratio if done. Mention if samples were taken during illness, fasting or after strong exercise.",
        ],
      },
      {
        h: "Scans and Papers",
        items: [
          "Carry ultrasound findings, discharge summaries, dialysis details if any, and every prescription. A written list of all medicines, supplements and herbal products helps find causes that can be corrected.",
          "Balprada Labs lists kidney function and urine tests, so ask whether a fresh test can be done during your visit.",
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
          "Small, freshly cooked and easily digestible meals such as moong dal, khichdi, soft rotis and boiled vegetables are commonly suggested. Avoid very heavy, fried and spicy food.",
          "Reduce salt and avoid pickles, papad, chips, namkeen and packaged snacks. High salt raises blood pressure and swelling, which strain the kidneys.",
        ],
      },
      {
        h: "Do Not Guess Limits",
        items: [
          "Protein, potassium, phosphorus and fluid limits differ with the stage and cause. Do not drastically cut protein or increase water on your own. Follow limits set by your nephrologist or dietitian.",
          "Be careful with coconut water, fruit juices, salt substitutes and herbal drinks, since many contain potassium. Ask before using them if potassium is high.",
        ],
      },
      {
        h: "Habits to Avoid",
        items: [
          "Avoid frequent painkillers, tobacco, alcohol, protein powders, creatine supplements, metal based preparations and unverified kidney tonics. Ask a doctor before any new medicine.",
        ],
      },
    ],
  },
  {
    title: "Protecting Your Kidneys Every Day",
    blocks: [
      {
        h: "Blood Pressure and Sugar",
        items: [
          "Keep blood pressure and sugar within targets set by your doctor, since both are major causes of kidney decline. Check readings regularly and keep a written record.",
        ],
      },
      {
        h: "Hydration and Illness",
        items: [
          "Drink as advised and avoid long gaps without fluids in hot weather, unless your doctor has restricted fluids. During fever, vomiting or loose motions, call your doctor early since medicines may need adjustment.",
        ],
      },
      {
        h: "Rest, Sleep and Stress",
        items: [
          "Regular sleep, gentle walking and calm routines support general health. Yoga and breathing practice may help where suitable, but avoid exhausting exercise when kidney function is low.",
        ],
      },
    ],
  },
  {
    title: "Questions Families Often Ask",
    blocks: [
      {
        h: "Can Creatinine Come Down Without Medicines",
        items: [
          "If the rise came from dehydration, a medicine or a short illness, it may improve once the cause is corrected. If it reflects long standing damage, values often remain raised and need steady control of the causes.",
        ],
      },
      {
        h: "What Creatinine Level Is Dangerous",
        items: [
          "There is no single number that fits everyone. Symptoms, potassium, eGFR and how fast the value is rising matter more, so any sharp rise should be checked by a doctor promptly.",
        ],
      },
      {
        h: "How Often Should It Be Tested",
        items: [
          "Frequency depends on the stage and cause. Your nephrologist may advise tests every few weeks or months, and sooner after any medicine change or illness.",
        ],
      },
      {
        h: "Is Home Testing or Quick Remedy Reliable",
        items: [
          "A single lab report is more dependable than viral remedies. Avoid drinks, powders or bulk herbs advertised as quick fixes for creatinine, since they can harm weak kidneys.",
        ],
      },
    ],
  },
  {
    title: "When Creatinine Is Linked With Other Conditions",
    blocks: [
      {
        h: "Diabetes and Blood Pressure",
        items: [
          "Diabetes and high pressure often damage kidneys quietly. Continue prescribed treatment, repeat tests as advised and share every report with both your physician and the Balprada team.",
        ],
      },
      {
        h: "Kidney Stones or Blockage",
        items: [
          "Stones, prostate enlargement or other blockages can raise creatinine and may be correctable. A scan decides this, and blockage with fever or low urine is an emergency.",
        ],
      },
      {
        h: "Dialysis Patients",
        items: [
          "If you are on dialysis, creatinine reflects both kidney function and dialysis adequacy. Keep every session, tell the dialysis team about any Ayurvedic medicines and follow their fluid advice.",
        ],
      },
    ],
  },
  {
    title: "Supporting a Patient at Home",
    blocks: [
      {
        h: "Family Role",
        items: [
          "One person should keep reports, medicine lists and appointment dates together. This saves time at consultations and prevents mistakes when several relatives help with care.",
          "Help the patient follow food limits kindly and consistently. Avoid offering fruit juices, tonics or home remedies from neighbours without checking if they suit kidney problems.",
        ],
      },
      {
        h: "Medicine Safety",
        items: [
          "Give medicines at written times and list Ayurvedic and allopathic medicines together with start dates. Report rash, vomiting, reduced urine, new swelling or unusual drowsiness promptly.",
        ],
      },
      {
        h: "Travel for Weak Patients",
        items: [
          "Travel in daylight with a companion, carry regular medicines, permitted food and measured water, and keep your specialist number handy. A patient with severe symptoms should be treated locally first.",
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
          "Call or WhatsApp 8126364606, say you are travelling from Haldwani and share your latest creatinine, eGFR, symptoms and any dialysis status. Ask about charges, timing and what to carry. The website does not list a regular fee.",
          "Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time. Check train timings before booking.",
        ],
      },
      {
        h: "At Consultation",
        items: [
          "The team considers history, reports, appetite, swelling, sleep, medicines and goals before suggesting a plan. Answer honestly about painkillers, herbal products, supplements, tobacco and alcohol.",
          "Ask what the plan aims to support, how it fits your nephrologist advice, which foods to change, when to repeat tests and which signs need hospital care.",
        ],
      },
      {
        h: "Follow Up",
        items: [
          "Keep a chart of creatinine, eGFR, potassium, blood pressure, sugar and weight with dates. Share it at every visit and show new reports to both your nephrologist and the Balprada team.",
        ],
      },
      {
        h: "Planning the Cost",
        items: [
          "Add consultation, medicines, tests, travel and any companion expense. Free OPD consultation is available on the 15th of every month, but ask whether medicines and tests are charged separately.",
          "Confirm payment details only through the numbers on the official website and avoid advance payments to unknown callers.",
        ],
      },
    ],
  },
  {
    title: "Building a Realistic Plan",
    blocks: [
      {
        h: "Set Clear Goals",
        items: [
          "Agree on measurable goals with your doctors, such as steady creatinine, controlled blood pressure, better appetite and less swelling. Goals that can be checked in reports are more useful than a promise of complete normal values.",
        ],
      },
      {
        h: "Review Regularly",
        items: [
          "Review reports and symptoms at fixed intervals, and ask whether the plan should continue, change or stop. Do not continue any course for months without repeat tests.",
        ],
      },
      {
        h: "Know When to Escalate",
        items: [
          "If creatinine keeps rising, urine falls or new symptoms appear, ask your nephrologist about next steps such as further investigation or dialysis planning. Early planning is safer than an emergency start.",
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
  "Gather your reports, repeat tests if advised and call before travelling. Choose care that works safely alongside your kidney specialist.",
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

export default function BalpradaHighCreatinineHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12 text-gray-700">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                High Creatinine Ayurvedic Treatment for Haldwani Patients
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