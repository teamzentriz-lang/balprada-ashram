import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda replace dialysis?",
    a: "No. Ayurvedic care is supportive and cannot replace dialysis once it is needed.",
  },
  {
    q: "Can I stop dialysis?",
    a: "No. Only your nephrologist can change it.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Can I take herbs during dialysis?",
    a: "Only after your dialysis team reviews them.",
  },
  {
    q: "Which reports should I bring?",
    a: "Kidney tests, potassium, dialysis details and prescriptions.",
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
  "When a nephrologist says dialysis may be needed, families in Haldwani often ask whether Ayurveda is an alternative. This page explains the options clearly and shows where supportive Ayurvedic care may fit, without suggesting that it replaces dialysis.",
  "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, offers supportive Ayurvedic care for kidney concerns with 35 years of experience. It has no branch in Haldwani, so a consultation visit needs planning.",
  "Dialysis is a life sustaining treatment when kidneys can no longer remove waste and fluid. No Ayurvedic preparation should be used to avoid or delay it against specialist advice, and this page does not claim that it can.",
];

const sections = [
  {
    title: "Why Dialysis Is Advised",
    blocks: [
      {
        h: "What Dialysis Does",
        items: [
          "Dialysis takes over part of the kidney work by removing waste, extra fluid and excess salts from the blood. It does not cure kidney disease, but it keeps the body safe when kidney function is very low.",
          "Doctors usually consider it when eGFR is very low, commonly below 15, or earlier if there is fluid overload, dangerous potassium, severe nausea, confusion, breathlessness or poor response to medicines.",
        ],
      },
      {
        h: "Types of Dialysis",
        items: [
          "Hemodialysis uses a machine and is usually done at a centre, often three times a week. Peritoneal dialysis uses the lining of the abdomen and is done at home after training, with daily exchanges.",
          "The better option depends on your health, home situation, access and preference. Discuss both with your nephrologist, including cost, travel and infection risk.",
        ],
      },
      {
        h: "Other Treatment Paths",
        items: [
          "Kidney transplant is often the best long term option for suitable patients and should be discussed early. Conservative kidney management focuses on comfort and symptom control without dialysis, and may be chosen by some patients after careful discussion.",
          "Ayurvedic care is not one of these medical pathways. It is a supportive layer that some patients add for comfort, appetite, digestion and routine.",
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
          "Supportive care may help appetite, digestion, energy, sleep and swelling comfort through individual medicines, simple food discipline and routine. Traditional kidney herbs are described on the Balprada kidney page, and suitability depends on reports.",
          "Gentle yoga, breathing practice and meditation, where suitable, may support calm and sleep for patients and families living with a long illness.",
        ],
      },
      {
        h: "Clear Limits",
        items: [
          "Ayurvedic care does not clean the blood as dialysis does and cannot safely replace it once it is needed. Please be careful with any claim of stopping dialysis or avoiding it for everyone.",
          "Never miss or stop dialysis because of an Ayurvedic plan. Any decision about timing or stopping must be made by your nephrologist using symptoms and repeat tests.",
        ],
      },
    ],
  },
  {
    title: "Who May Ask About Supportive Care",
    blocks: [
      {
        h: "Patients Not Yet on Dialysis",
        items: [
          "Patients with early or moderate kidney disease may ask about supportive care while controlling sugar, pressure and diet. These steps can protect remaining function, though results differ and cannot be guaranteed.",
        ],
      },
      {
        h: "Patients Advised to Start Dialysis Soon",
        items: [
          "If dialysis has been advised, do not postpone it while trying other measures. Use the time to prepare access, learn about options and ask about transplant evaluation.",
        ],
      },
      {
        h: "Patients Already on Dialysis",
        items: [
          "Supportive care usually focuses on appetite, weakness, sleep and comfort. It must fit your fluid limits, potassium rules and session schedule, and every medicine must be shown to the dialysis team.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Hospital Care",
    items: [
      "Very little or no urine, severe breathlessness, chest pain, confusion, extreme drowsiness, repeated vomiting, sudden heavy swelling, fainting or a very slow or irregular heartbeat need emergency care in Haldwani.",
      "Do not wait for an Ayurvedic appointment or travel in such a situation. High potassium and fluid overload can become dangerous quickly, sometimes within hours.",
    ],
  },
  {
    title: "Safe Use of Ayurvedic Medicines With Dialysis",
    blocks: [
      {
        h: "Potassium and Minerals",
        items: [
          "Some herbs and preparations contain potassium or other minerals that failing kidneys cannot remove. This can be risky for people on dialysis, so every product must be reviewed before use.",
          "Avoid metal based preparations, unlabelled powders and kidney tonics bought online or from unknown sellers. Heavy metals and undeclared drugs can harm weak kidneys.",
        ],
      },
      {
        h: "Fluid and Salt",
        items: [
          "Follow the fluid limit set by your dialysis team. Herbal drinks, kadha and juices count as fluid and may contain potassium, so measure and ask before using them.",
        ],
      },
      {
        h: "Medicine Interactions",
        items: [
          "Keep one written list of all medicines, including blood pressure tablets, phosphate binders, vitamin injections, Ayurvedic products and supplements. Show it at every dialysis session and every consultation.",
        ],
      },
    ],
  },
  {
    title: "Reports to Bring From Haldwani",
    blocks: [
      {
        h: "Tests and Scans",
        items: [
          "Bring creatinine, urea, eGFR, potassium, sodium, calcium, phosphorus, haemoglobin and recent ultrasound reports. Add pre and post dialysis values if available, since they show how well dialysis is working.",
        ],
      },
      {
        h: "Dialysis Details",
        items: [
          "Carry your dialysis schedule, type of access, dry weight, usual fluid gain between sessions and any recent complications. These details help the team plan advice that does not disturb your treatment.",
          "Balprada Labs lists kidney function and urine tests, so ask whether fresh testing can be done during your visit.",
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
          "Small, freshly cooked, easily digestible meals are commonly suggested, with low salt. Avoid pickles, papad, chips, namkeen and packaged foods.",
        ],
      },
      {
        h: "Follow Your Dialysis Diet",
        items: [
          "Dialysis patients often need limits on potassium, phosphorus, fluid and salt, while protein needs may rise. These differ from non dialysis kidney diets, so follow the plan from your dialysis dietitian or nephrologist.",
          "Be careful with coconut water, bananas, oranges, tomatoes, potatoes, nuts and dairy if your limits require it, and avoid salt substitutes that contain potassium.",
        ],
      },
      {
        h: "Habits to Avoid",
        items: [
          "Avoid frequent painkillers, tobacco, alcohol and unverified supplements. Ask your doctor before any new medicine, even a simple cough syrup or herbal remedy.",
        ],
      },
    ],
  },
  {
    title: "Living Well on Dialysis",
    blocks: [
      {
        h: "Routine and Rest",
        items: [
          "Keep regular session times, sleep schedules and light activity as allowed. Rest after sessions, and report cramps, dizziness or low blood pressure during dialysis to the team.",
        ],
      },
      {
        h: "Access Care",
        items: [
          "Keep the access site clean and dry, avoid pressure or heavy lifting on the access arm and report redness, swelling, pain, fever or discharge immediately. Infection at the access can be serious.",
        ],
      },
      {
        h: "Emotional Support",
        items: [
          "Long term dialysis is tiring for the whole family. Talk openly about worries, share duties and consider counselling or support groups. Calm routines may help, but ask for medical help for persistent low mood.",
        ],
      },
      {
        h: "Planning Transplant Early",
        items: [
          "Ask your nephrologist about transplant evaluation as early as possible, since donor testing and waiting take time. Supportive Ayurvedic care should be disclosed to the transplant team and may need to be stopped before surgery.",
        ],
      },
    ],
  },
  {
    title: "Questions Families Often Ask",
    blocks: [
      {
        h: "Is Dialysis Permanent",
        items: [
          "For chronic kidney failure dialysis is usually long term unless a transplant is done. In sudden kidney injury, dialysis may be temporary if the kidneys recover, and your doctor will monitor this.",
        ],
      },
      {
        h: "Why Do Some Patients Feel Better After Starting Dialysis",
        items: [
          "Removing waste and fluid often improves appetite, breathing and energy. This is a sign that the treatment is working, and delaying it despite symptoms can be harmful.",
        ],
      },
      {
        h: "Can Diet Alone Avoid Dialysis",
        items: [
          "Careful diet and control of pressure and sugar may slow decline in earlier stages, but they cannot replace dialysis once kidney function is very low or complications appear.",
        ],
      },
      {
        h: "Should We Take a Second Opinion",
        items: [
          "A second opinion from another nephrologist is reasonable before major decisions. Share the same reports with every provider so that decisions rest on the same facts.",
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
          "Call or WhatsApp 8126364606, say you are travelling from Haldwani and share your stage, dialysis schedule, fluid limit and main concern. Ask about charges, timing and what to carry. The website does not list a regular fee.",
          "Plan travel so that no dialysis session is missed. Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time.",
        ],
      },
      {
        h: "At Consultation",
        items: [
          "The team considers your history, reports, appetite, swelling, sleep and medicines before suggesting a plan. Answer honestly about herbal products, missed sessions, painkillers and fluid intake.",
          "Ask what the plan aims to support, how it fits your nephrologist advice, which foods to change, when to repeat tests and which signs need hospital care.",
        ],
      },
      {
        h: "Follow Up",
        items: [
          "Keep a chart of weight gain between sessions, blood pressure, urine output, potassium and medicines. Share it with both your dialysis team and the Balprada team.",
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
          "One person should keep reports, session dates and medicine lists together. Help the patient follow fluid and food limits kindly, and avoid offering juices, tonics or home remedies without checking.",
        ],
      },
      {
        h: "Travel Safety",
        items: [
          "Travel in daylight with a companion, carry regular medicines and permitted food, and keep your dialysis centre number handy. A patient with severe symptoms should be treated locally first.",
        ],
      },
      {
        h: "Money and Planning",
        items: [
          "Dialysis costs add up over time. Ask your hospital about government schemes, insurance and support options early, and keep receipts and records organised.",
        ],
      },
    ],
  },
  {
    title: "Planning the Cost",
    items: [
      "Add consultation, medicines, tests, travel and any companion expense, along with the cost of dialysis itself. Free OPD consultation is available on the 15th of every month, but ask whether medicines and tests are charged separately.",
      "Check government health schemes and insurance for dialysis with your hospital. Confirm payment details only through the numbers on the official website.",
    ],
  },
  {
    title: "Choosing Information Wisely",
    blocks: [
      {
        h: "Beware of Risky Claims",
        items: [
          "Be careful with advertisements promising dialysis free life, reversal of kidney failure or a complete cure within days. Honest providers explain uncertainty and never ask you to stop dialysis.",
          "Do not make payments or share reports with unknown callers or social media pages. Verify details through the numbers listed on the official website.",
        ],
      },
      {
        h: "Ask These Questions",
        items: [
          "What stage am I at, and what do my reports show? What happens if dialysis is delayed? Which supportive measures are safe with my medicines? When should I repeat tests, and what signs mean I need hospital care at once?",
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
  "Gather your reports, confirm your dialysis schedule and call before travelling. Choose supportive care that works safely alongside your nephrologist.",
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

export default function BalpradaDialysisSupportHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12 text-gray-700">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Dialysis and Ayurvedic Support for Haldwani Patients:
                Understanding Your Options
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