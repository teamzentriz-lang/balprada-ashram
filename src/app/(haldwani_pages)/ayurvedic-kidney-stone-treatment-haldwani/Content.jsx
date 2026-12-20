import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda dissolve kidney stones?",
    a: "No guarantee can be given. Care is supportive and depends on stone size and position.",
  },
  {
    q: "Do I need surgery?",
    a: "Only a urologist can decide after scans.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Which reports should I bring?",
    a: "Ultrasound or CT, kidney function, urine tests and prescriptions.",
  },
  {
    q: "How much water should I drink?",
    a: "Follow your doctor advice, especially if fluids are limited.",
  },
  {
    q: "Can stones return?",
    a: "Yes. Diet, fluids and follow up help reduce the chance.",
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

const introItems = [
  "Kidney stones cause sharp pain, urinary discomfort and worry, and many families in Haldwani ask whether Ayurveda can help before or after a scan shows a stone. The honest answer depends on the size and position of the stone and on whether there is any blockage or infection.",
  "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, lists kidney stones among the concerns it supports, with 35 years of experience in Ayurvedic care. It has no branch in Haldwani, so a visit needs planning.",
  "Ayurvedic care here is supportive. It focuses on diet, fluids, digestion, routine and individual medicines to help reduce discomfort and the chance of stones returning, and it does not replace urgent medical or surgical treatment when that is needed.",
];

const sections = [
  {
    title: "Understanding Kidney Stones",
    blocks: [
      {
        h: "What Stones Are",
        items: [
          "Kidney stones are hard deposits formed from minerals and salts in the urine. They may stay in the kidney without symptoms or move into the ureter, the narrow tube to the bladder, where they cause severe pain.",
          "Common types include calcium oxalate, calcium phosphate, uric acid and infection related stones. The type affects which foods and medicines are suitable, so a report or stone analysis helps where available.",
        ],
      },
      {
        h: "Symptoms to Notice",
        items: [
          "Sudden pain in the side or back that may spread to the lower abdomen or groin, nausea, vomiting, burning urine, frequent urge, blood in urine or cloudy smelly urine are common signs.",
          "Some stones cause no pain and are found by chance on ultrasound. Even a silent stone should be reviewed, since it can grow or move later.",
        ],
      },
      {
        h: "Why Stones Form",
        items: [
          "Low water intake, hot weather, heavy sweating, high salt, excess animal protein, obesity, diabetes, repeated urinary infections and family history raise the risk. Some metabolic conditions also cause recurrent stones.",
          "Understanding your own cause is more useful than following a general list. Blood tests, urine tests and imaging guide what can safely be changed.",
        ],
      },
    ],
  },
  {
    title: "What Ayurvedic Care Can and Cannot Do",
    blocks: [
      {
        h: "Possible Supportive Role",
        items: [
          "Ayurvedic care may support comfort, digestion, urinary health and prevention through individual medicines, food discipline and routine. Traditional stone herbs such as Pashanbhed, Gokshura, Varuna and Punarnava are described in classical texts.",
          "Suitability of any herb depends on your kidney function, stone type, blood pressure, sugar and current medicines. Do not buy and take these on your own, and avoid unlabelled powders or tonics.",
        ],
      },
      {
        h: "Clear Limits",
        items: [
          "No one can promise that a stone will dissolve or pass within a fixed number of days. Small stones may pass naturally with fluids and time, while larger or stuck stones often need a urologist.",
          "Be cautious about any claim of dissolving large stones without surgery. Delay in treating a blocked stone can harm the kidney permanently.",
        ],
      },
    ],
  },
  {
    title: "When You Must Go to Hospital First",
    blocks: [
      {
        h: "Urgent Signs",
        items: [
          "Severe pain that does not settle, fever or chills with pain, repeated vomiting, very little or no urine, blood clots in urine or a stone in a person with a single kidney need urgent hospital care in Haldwani.",
          "Pain with fever may mean an infected, blocked kidney, which can become dangerous quickly. Do not wait for an Ayurvedic appointment or a long journey in this situation.",
        ],
      },
      {
        h: "Stones That Usually Need a Urologist",
        items: [
          "Large stones, stones stuck in the ureter, stones causing swelling of the kidney on ultrasound and repeated infections often need procedures such as lithotripsy or endoscopic removal. A urologist can judge this from scans.",
          "Ayurvedic support may still help later with prevention and general recovery, provided the specialist is aware of every medicine you take.",
        ],
      },
    ],
  },
  {
    title: "Reports to Bring",
    blocks: [
      {
        h: "Scans and Tests",
        items: [
          "Bring ultrasound, CT or X ray reports showing stone size and position, and any earlier scans to compare growth. Include kidney function tests, urine routine, urine culture and blood calcium or uric acid values if done.",
          "A stone analysis report, if a stone has passed or been removed, is very helpful. It shows the type and guides food advice for prevention.",
        ],
      },
      {
        h: "Medicine and History",
        items: [
          "List every tablet, injection, supplement and herbal product, including calcium or vitamin D. Mention earlier stone episodes, surgeries, diabetes, gout, urinary infections and family history.",
          "Balprada Labs lists kidney function and urine tests, so ask whether any repeat testing can be done during your visit.",
        ],
      },
    ],
  },
  {
    title: "Food and Fluid Guidance",
    blocks: [
      {
        h: "Water and Urine Output",
        items: [
          "Unless your doctor has restricted fluids, steady water intake through the day is the most commonly advised habit to help prevent stones. Pale urine is a practical sign that intake is adequate.",
          "Do not increase fluids on your own if you have kidney failure, heart failure or swelling. Fluid limits set by your specialist always come first.",
        ],
      },
      {
        h: "Salt, Protein and Sugar",
        items: [
          "Reduce salt, pickles, papad, chips and packaged snacks, since high sodium increases calcium in urine. Avoid heavy intake of red meat and excess sweets and cold drinks.",
          "Eat freshly cooked, simple meals at regular times. Balanced food supports digestion and helps keep weight and sugar in a healthier range.",
        ],
      },
      {
        h: "Oxalate and Calcium",
        items: [
          "If your stones are calcium oxalate, your doctor may advise limiting very high oxalate foods such as spinach, beetroot, nuts and strong tea in large amounts. Do not remove foods without confirming your stone type.",
          "Do not cut calcium rich food like milk and curd on your own. Calcium from food can actually reduce oxalate absorption, and the right amount should be advised by your doctor.",
        ],
      },
      {
        h: "Habits to Avoid",
        items: [
          "Avoid frequent painkillers without advice, tobacco, alcohol and unverified kidney tonics. Avoid long gaps without water during travel, work in heat or exercise.",
        ],
      },
    ],
  },
  {
    title: "Daily Routine and Prevention",
    blocks: [
      {
        h: "Staying Hydrated in Real Life",
        items: [
          "Keep a bottle nearby at work, carry water on journeys and increase intake in summer or after sweating. Hill and plain travel between Haldwani and Moradabad can lead to long gaps, so plan breaks.",
        ],
      },
      {
        h: "Weight, Sugar and Activity",
        items: [
          "Regular walking, a healthy weight and controlled blood sugar lower stone risk. Yoga and gentle exercise may support digestion and circulation where suitable.",
        ],
      },
      {
        h: "Recurrence Check",
        items: [
          "Stones often return. Repeat ultrasound and tests at intervals advised by your doctor, even if you feel well, and report new pain early.",
        ],
      },
    ],
  },
  {
    title: "Stone Types and Special Situations",
    blocks: [
      {
        h: "Uric Acid Stones",
        items: [
          "These are linked with gout, high uric acid, low urine volume and diets heavy in meat. Doctors may advise fluids, weight control and sometimes medicines that change urine acidity, so ask before using home remedies.",
        ],
      },
      {
        h: "Infection Related Stones",
        items: [
          "Repeated urinary infections can lead to stones that grow quickly and may block the kidney. These need proper culture, antibiotics and often a procedure, and should never be treated with herbs alone.",
        ],
      },
      {
        h: "Women, Children and Older Adults",
        items: [
          "Pregnancy, breastfeeding, childhood stones and stones in older adults need extra care and specialist advice. Mention these situations at the start, since several herbs and procedures are unsuitable.",
        ],
      },
      {
        h: "Diabetes and Blood Pressure",
        items: [
          "Poorly controlled sugar and pressure raise kidney risk and stone risk together. Continue prescribed medicines and monitor readings regularly while any Ayurvedic support is discussed.",
        ],
      },
    ],
  },
  {
    title: "Managing a Stone Episode Safely",
    blocks: [
      {
        h: "At Home While Waiting for Care",
        items: [
          "Do not take strong painkillers repeatedly without advice, especially if kidney function is reduced. Note the time pain began, any fever, urine colour and amount, and share this with the doctor.",
          "If a stone passes, collect it if possible for analysis. Keep a record of what was eaten and drunk in the days before, which can help identify triggers.",
        ],
      },
      {
        h: "After a Procedure",
        items: [
          "After lithotripsy, ureteroscopy or surgery, follow your surgeon instructions about fluids, activity and follow up scans. Ayurvedic support should only be added after your surgeon agrees, and the discharge summary should be shared with the Balprada team.",
        ],
      },
    ],
  },
  {
    title: "Myths Families Should Avoid",
    blocks: [
      {
        h: "Common Misunderstandings",
        items: [
          "Drinking large quantities of beer, special water or unknown liquids does not safely remove stones. Heavy drinking of any kind can also cause dehydration and harm.",
          "Home powders and advertised stone crushing tablets may contain undeclared ingredients. Avoid them, since they can harm weak kidneys or hide a worsening blockage.",
          "Pain relief does not mean the stone has gone. Repeat the scan advised by your doctor before assuming the problem has settled.",
          "Stopping a procedure because a relative had a different experience can be risky. Every stone is different in size, position and effect on the kidney.",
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
          "Call or WhatsApp 8126364606 and say you are travelling from Haldwani. Share stone size, location, pain pattern and any fever, and ask about charges, timing and what to carry. The website does not list a regular fee.",
          "Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time. A patient in severe pain should not travel.",
        ],
      },
      {
        h: "At Consultation",
        items: [
          "The team considers history, scans, reports, digestion, urine pattern, routine and medicines before suggesting a plan. Answer honestly about painkillers, supplements, fluids, salt intake and earlier stone episodes.",
          "Ask what the plan aims to support, how it fits your urologist advice, which foods to change, when to repeat scans and which signs need hospital care.",
        ],
      },
      {
        h: "Follow Up",
        items: [
          "Keep a simple diary of fluids, urine colour, pain episodes and medicine timing. Show repeat scans to both your urologist and the Balprada team.",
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
  {
    title: "Plan Your Consultation",
    items: [
      "Gather your scans and reports, check with your urologist and call before travelling. Choose care that works safely alongside specialist treatment.",
      "Call or WhatsApp 8126364606 to plan your visit. This content is general information and does not replace personal medical advice or emergency treatment.",
    ],
  },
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

export default function BalpradaKidneyStoneHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12 text-gray-700">
              <h1 className="mb-6 font-serif text-3xl text-gray-900">
                Ayurvedic Kidney Stone Treatment for Haldwani Patients
              </h1>
              <Bullets items={introItems} />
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