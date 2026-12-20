import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Nephrotic Syndrome Ayurvedic Treatment for Haldwani Patients",
  points: [
    "Nephrotic syndrome causes heavy loss of protein in the urine, along with swelling and low protein in the blood. Families in Haldwani, especially parents of affected children, often ask whether Ayurveda can help alongside the treatment given by the kidney specialist.",
    "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, offers supportive Ayurvedic care for kidney concerns with 35 years of experience. It has no branch in Haldwani, so a consultation visit needs planning.",
    "Ayurvedic care here is supportive. It works through diet, digestion, routine and individual medicines alongside your nephrologist, and it does not replace steroids or other prescribed treatment, nor does it promise a cure or an end to relapses.",
  ],
};

const sections = [
  {
    title: "Understanding Nephrotic Syndrome",
    subs: [
      {
        title: "What It Is",
        points: [
          "The kidneys contain tiny filters called glomeruli. In nephrotic syndrome these filters leak large amounts of protein into the urine, which lowers blood protein and causes fluid to collect in the body.",
          "Doctors usually diagnose it from heavy protein in the urine, low blood albumin, swelling and often high cholesterol. It is a group of findings with several possible causes, not a single disease.",
        ],
      },
      {
        title: "Common Signs",
        points: [
          "Puffy eyelids in the morning, swelling of feet, ankles or abdomen, foamy urine, weight gain from fluid, tiredness and reduced appetite are common. Children may become irritable and have a swollen belly.",
          "Swelling can come and go, and it is not always kidney related. A urine test for protein and a blood test for albumin help confirm the cause.",
        ],
      },
      {
        title: "Possible Causes",
        points: [
          "In children it is often minimal change disease, which usually responds to steroids but may relapse. In adults causes include FSGS, membranous nephropathy, diabetes, lupus, infections and some medicines.",
          "A kidney biopsy may be advised to identify the cause, since treatment differs. Decisions about biopsy should be taken with your nephrologist.",
        ],
      },
    ],
  },
  {
    title: "Standard Medical Treatment",
    subs: [
      {
        title: "What Specialists Usually Do",
        points: [
          "Treatment may include steroids or other immune suppressing medicines, tablets to reduce protein leak such as ACE inhibitors or ARBs, water tablets for swelling and cholesterol lowering medicines. The plan depends on age, cause and biopsy findings.",
          "Salt restriction, careful monitoring of weight and urine protein, and prompt treatment of infections are important. Regular follow up helps detect relapse early.",
        ],
      },
      {
        title: "Why This Matters",
        points: [
          "Steroids and similar medicines must never be stopped suddenly or changed without advice, since this can cause relapse or serious problems. Missing doses is a common cause of relapse.",
          "Ayurvedic care should always be disclosed to your nephrologist, and nothing should be started that could interfere with immune suppressing treatment.",
        ],
      },
    ],
  },
  {
    title: "What Ayurvedic Support Can and Cannot Do",
    subs: [
      {
        title: "Possible Supportive Role",
        points: [
          "Supportive care may help appetite, digestion, energy, sleep and swelling comfort through individual medicines, simple food discipline and routine. Traditional kidney herbs such as Punarnava, Gokshura and Varuna are described on the Balprada kidney page.",
          "Benefit varies and should be judged by symptoms and repeated urine and blood tests. Suitability of any herb depends on the cause, kidney function and medicines being taken.",
        ],
      },
      {
        title: "Clear Limits",
        points: [
          "Ayurvedic care does not replace steroids, immune suppressing drugs or specialist treatment. Please be cautious about any claim to cure nephrotic syndrome completely or to prevent all relapses.",
          "Some herbs may affect immunity, blood pressure or kidney function, and unlabelled preparations may contain steroids or heavy metals. Never give unverified products to a child or adult with nephrotic syndrome.",
        ],
      },
      {
        title: "Special Care in Children",
        points: [
          "A parent or guardian should accompany every child and bring the full treatment record. Never give an adult herbal dose to a child, and mention allergies or earlier reactions before any preparation is accepted.",
          "Follow the steroid schedule exactly, keep vaccines up to date as advised by the doctor and avoid contact with people who have infections or chickenpox where possible. Report fever or exposure to chickenpox to the doctor promptly.",
        ],
      },
    ],
  },
  {
    title: "Tests to Track",
    subs: [
      {
        title: "Urine and Blood Tests",
        points: [
          "Track urine protein, preferably a spot protein creatinine ratio or 24 hour protein, along with serum albumin, cholesterol, creatinine, eGFR and potassium. Keep results in a dated chart.",
          "Home urine dipstick checks may be advised for children, with a record of daily readings. Share the chart at every visit in Haldwani and Moradabad.",
        ],
      },
      {
        title: "Other Papers",
        points: [
          "Carry biopsy reports, ultrasound findings, previous discharge summaries and every prescription, including steroid dose and dates. Balprada Labs lists kidney function and urine tests, so ask whether fresh testing can be done during your visit.",
        ],
      },
    ],
  },
  {
    title: "Food and Fluid Guidance",
    subs: [
      {
        title: "Salt and Fluid",
        points: [
          "Low salt food is the most useful step for swelling. Avoid pickles, papad, chips, namkeen, packaged snacks and added salt at the table, and cook with limited salt.",
          "Fluid limits are sometimes advised when swelling is heavy or kidney function is low. Follow the limit set by your nephrologist, and do not restrict or increase water on your own.",
        ],
      },
      {
        title: "Protein and Calories",
        points: [
          "Do not follow a very high protein diet or a very low protein diet without advice. Adequate calories and normal protein, as advised, are usually suggested, and special protein powders should be avoided.",
          "Freshly cooked, easily digestible meals such as moong dal, khichdi, soft rotis and boiled vegetables are commonly suggested. Limit fried, oily and sugary foods, especially while on steroids.",
        ],
      },
      {
        title: "Steroid Related Cautions",
        points: [
          "Steroids can raise appetite, weight and sugar. Choose simple food, avoid excess sweets and check sugar if advised. Ask about calcium and vitamin D for bones.",
        ],
      },
      {
        title: "Habits to Avoid",
        points: [
          "Avoid frequent painkillers such as diclofenac and ibuprofen, tobacco, alcohol and unverified tonics. Ask a doctor before any new medicine or supplement.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Hospital Care",
    points: [
      "Fever, abdominal pain, redness or sharp pain in one leg with swelling, chest pain, breathlessness, very little urine, severe sudden swelling, confusion or seizures need urgent hospital care in Haldwani. Nephrotic syndrome raises the risk of serious infection and blood clots.",
      "Children with fever, belly pain or rapidly increasing swelling should be seen the same day. Do not wait for an Ayurvedic appointment.",
    ],
  },
  {
    title: "Living With Nephrotic Syndrome",
    subs: [
      {
        title: "Relapse Watch",
        points: [
          "Relapses often follow infections, missed medicines or stopping treatment early. Check urine for protein as advised and call your nephrologist as soon as swelling or foamy urine returns.",
        ],
      },
      {
        title: "Infection Prevention",
        points: [
          "Wash hands, keep food and water clean, treat cough and cold early and keep vaccines on time. Avoid crowded places during intense treatment if your doctor advises it.",
        ],
      },
      {
        title: "School, Work and Activity",
        points: [
          "Most people can attend school or work when well. Gentle activity is helpful, and rest is needed during relapse. Share the treatment plan with teachers or employers so that medicines are not missed.",
        ],
      },
      {
        title: "Emotional Support",
        points: [
          "Long illness and frequent relapses are stressful. Talk openly, keep routines steady and use calm practices such as breathing exercises where suitable. Ask for help if a child or adult feels persistently low or worried.",
        ],
      },
    ],
  },
  {
    title: "Questions Families Often Ask",
    subs: [
      {
        title: "Will It Come Back",
        points: [
          "Relapse is common, especially in children, and does not always mean treatment has failed. Many patients outgrow relapses, while others need longer or different treatment, so steady follow up matters.",
        ],
      },
      {
        title: "What Is Steroid Dependent or Resistant Disease",
        points: [
          "Steroid dependent means relapse when the dose is lowered, and resistant means poor response. Your nephrologist may then suggest other medicines or tests, and these decisions should not be delayed.",
        ],
      },
      {
        title: "Is Biopsy Necessary",
        points: [
          "A biopsy helps when the cause is unclear, when children do not respond to steroids or when adults are diagnosed. It guides treatment, so discuss the benefits and risks with your specialist.",
        ],
      },
      {
        title: "Should We Take a Second Opinion",
        points: [
          "A second opinion from another nephrologist is reasonable before major decisions. Share the same reports with every provider so that decisions rest on the same facts.",
        ],
      },
    ],
  },
  {
    title: "How a Visit Works",
    subs: [
      {
        title: "Before You Travel",
        points: [
          "Call or WhatsApp 8126364606, say you are travelling from Haldwani and share the diagnosis, age, current medicines, latest urine protein and main concern. Ask about charges, timing and what to carry. The website does not list a regular fee.",
          "Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time. Avoid travel during a relapse with fever or severe swelling.",
        ],
      },
      {
        title: "At Consultation",
        points: [
          "The team considers history, reports, swelling, appetite, sleep, medicines and goals before suggesting a plan. Answer honestly about steroid doses, missed medicines, herbal products and any recent infection.",
          "Ask what the plan aims to support, how it fits your nephrologist advice, which foods to change, when to repeat tests and which signs need hospital care.",
        ],
      },
      {
        title: "Follow Up",
        points: [
          "Keep a diary of weight, swelling, urine protein, blood pressure and medicine timing. Show repeat tests to both your nephrologist and the Balprada team.",
        ],
      },
    ],
  },
  {
    title: "Supporting a Patient at Home",
    subs: [
      {
        title: "Family Role",
        points: [
          "One person should keep reports, medicine lists and appointment dates together. Give steroids and other medicines at the same time each day, and use a reminder or chart so that no dose is missed.",
        ],
      },
      {
        title: "Medicine Safety",
        points: [
          "List Ayurvedic and allopathic medicines together with start dates. Report rash, vomiting, reduced urine, new swelling, fever or unusual drowsiness promptly, and keep packaging for the doctor.",
        ],
      },
      {
        title: "Daily Monitoring",
        points: [
          "Weigh at the same time each day, note swelling, check urine colour and froth and write down fluid intake if advised. Small changes noticed early allow faster treatment.",
        ],
      },
    ],
  },
  {
    title: "Planning the Cost",
    points: [
      "Add consultation, medicines, tests, travel and any companion expense. Free OPD consultation is available on the 15th of every month, but ask whether medicines and tests are charged separately.",
      "Confirm payment details only through the numbers on the official website and avoid advance payments to unknown callers.",
    ],
  },
  {
    title: "Choosing Information Wisely",
    points: [
      "Be careful with advertisements promising a permanent cure of nephrotic syndrome or asking you to stop steroids. Honest providers explain uncertainty and never ask you to stop prescribed treatment.",
      "Do not make payments or share reports with unknown callers or social media pages. Verify details through the numbers listed on the official website.",
    ],
  },
  {
    title: "Branch Details",
    subs: [
      {
        title: "Main Branch",
        points: [
          "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Consultation daily from 10:00 AM to 2:00 PM. Phone and WhatsApp: 8126364606.",
        ],
      },
      {
        title: "Moradabad Branch",
        points: [
          "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday availability. Call 9410447000 before visiting. Email: balpradaindia@gmail.com.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Can Ayurveda cure nephrotic syndrome?",
    a: "No cure is promised. Care is supportive and works alongside medical treatment.",
  },
  {
    q: "Can I stop steroids?",
    a: "No. Only your nephrologist can change them.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Is it safe for children?",
    a: "Only with a parent present and the nephrologist informed.",
  },
  {
    q: "Which reports should I bring?",
    a: "Urine protein, albumin, creatinine, biopsy, ultrasound and prescriptions.",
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

const bookingPoints = [
  "Gather your reports, note the current steroid dose and call before travelling. Choose care that works safely alongside your kidney specialist.",
  "Call or WhatsApp 8126364606 to plan your visit. This content is general information and does not replace personal medical advice or emergency treatment.",
];

function BulletList({ points }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default function NephroticSyndromeAyurvedicTreatmentHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                {intro.title}
              </h1>
              <BulletList points={intro.points} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                {section.points && <BulletList points={section.points} />}

                {section.subs && (
                  <div className="space-y-8 text-gray-700">
                    {section.subs.map((sub) => (
                      <div key={sub.title}>
                        <h3 className="mb-3 font-semibold text-gray-900">
                          {sub.title}
                        </h3>
                        <BulletList points={sub.points} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Plan Your Consultation
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {bookingPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="mb-6 flex flex-wrap items-center gap-3 text-black">
                <Phone size={20} className="shrink-0" />
                <a href="tel:8126364606" className="hover:underline">
                  8126364606
                </a>
                <span className="text-gray-400">|</span>
                <a href="tel:9410447000" className="hover:underline">
                  9410447000
                </a>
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