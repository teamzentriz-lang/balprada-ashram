import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic CKD Treatment for Haldwani Patients: Stage Wise Supportive Care",
  points: [
    "Chronic kidney disease, or CKD, develops slowly and is often found by chance on a blood or urine test. Families in Haldwani commonly ask what Ayurveda can add once CKD has been diagnosed and which steps truly protect the kidneys.",
    "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, offers supportive Ayurvedic care for kidney concerns with 35 years of experience. It has no branch in Haldwani, so a consultation visit needs planning.",
    "Ayurvedic care here is supportive. It works through diet, digestion, routine and individual medicines alongside your nephrologist, and it does not promise to reverse scarring or to bring eGFR back to normal.",
  ],
};

const sections = [
  {
    title: "Understanding CKD",
    subs: [
      {
        title: "What CKD Means",
        points: [
          "CKD means kidney damage or reduced kidney function that lasts three months or longer. The kidneys lose filtering ability gradually, and many people feel well until the disease is advanced.",
          "Common causes are diabetes, high blood pressure, repeated stones or infections, long use of painkillers, inherited conditions and inflammation of the kidney filters. Finding the cause is central to slowing the disease.",
        ],
      },
      {
        title: "How Doctors Stage It",
        points: [
          "Stages one and two show mild loss, often with protein in the urine. Stage three is moderate loss, stage four is severe loss and stage five, usually eGFR below 15, is kidney failure that may need dialysis or transplant.",
          "Staging uses eGFR and urine protein together. Two people with the same eGFR may need different care if one is losing a lot of protein in the urine.",
        ],
      },
      {
        title: "Early Signs",
        points: [
          "Foamy urine, swelling of feet or eyelids, tiredness, poor appetite, itching, disturbed sleep, night time urination and rising blood pressure can occur. Many early cases have no signs at all, so regular tests matter in diabetes and high blood pressure.",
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
          "Supportive care may help appetite, digestion, energy, sleep and swelling comfort through individual medicines, simple food discipline and daily routine. Traditional kidney herbs are described on the Balprada kidney page.",
          "Benefit varies and should be judged by symptoms and repeated reports. Which herbs suit you depends on stage, potassium, blood pressure, sugar and other medicines.",
        ],
      },
      {
        title: "Clear Limits",
        points: [
          "Ayurvedic care does not replace medicines, dialysis or transplant care advised by a nephrologist. Be cautious about any claim of reversing CKD or removing the need for treatment.",
          "Never stop prescribed medicines for blood pressure, sugar or kidney protection because of an Ayurvedic plan. Changes must come from your specialist after repeat tests.",
        ],
      },
    ],
  },
  {
    title: "Stage Wise Priorities",
    subs: [
      {
        title: "Stages One and Two",
        points: [
          "The focus is finding and treating the cause, controlling blood pressure and sugar, reducing salt and avoiding kidney harming medicines. Regular urine protein and eGFR checks are the main safeguard.",
          "Supportive Ayurvedic care at this stage may centre on digestion, weight, activity and food habits, with no need for aggressive restrictions.",
        ],
      },
      {
        title: "Stage Three",
        points: [
          "Monitoring becomes closer, usually every few months. Anaemia, bone and mineral changes and potassium may start to need attention, so bring complete reports to every consultation.",
          "Diet advice becomes more specific. Ask for a plan based on your own potassium, phosphorus and protein values instead of copying a general list.",
        ],
      },
      {
        title: "Stage Four",
        points: [
          "Care involves close nephrology follow up, preparation for dialysis or transplant and careful medicine review. Many medicines need dose changes at this stage, so every Ayurvedic product should be shown to your specialist.",
          "Supportive care may focus on appetite, nausea, sleep and weakness while planning ahead for the next step.",
        ],
      },
      {
        title: "Stage Five",
        points: [
          "This stage usually needs dialysis or transplant. Do not delay these while trying other measures. Supportive care, if used, should only be an addition and must fit fluid and potassium limits.",
        ],
      },
    ],
  },
  {
    title: "Reports to Track",
    subs: [
      {
        title: "Key Tests",
        points: [
          "Track creatinine, eGFR, urea, potassium, sodium, calcium, phosphorus, uric acid, haemoglobin, urine protein or albumin creatinine ratio and blood pressure. Keep results in one dated chart.",
          "Trends over months are more informative than a single result. Share the chart at every visit in Haldwani and Moradabad.",
        ],
      },
      {
        title: "Scans and Papers",
        points: [
          "Carry ultrasound findings, previous discharge summaries and every prescription. Balprada Labs lists kidney function and urine tests, so ask whether fresh testing can be done during your visit.",
        ],
      },
    ],
  },
  {
    title: "Food and Fluid Guidance",
    subs: [
      {
        title: "Simple Eating Habits",
        points: [
          "Small, freshly cooked and easily digestible meals such as moong dal, khichdi, soft rotis and boiled vegetables are commonly suggested. Reduce salt and avoid pickles, papad, chips, namkeen and packaged snacks.",
          "Avoid very heavy, fried and sugary foods and cold drinks. Steady meal timings support digestion and help control weight and sugar.",
        ],
      },
      {
        title: "Do Not Guess Limits",
        points: [
          "Protein, potassium, phosphorus and fluid limits depend on your stage and reports. Do not drastically cut protein or change water intake on your own, and follow limits set by your nephrologist or dietitian.",
          "Be careful with coconut water, fruit juices, salt substitutes and herbal drinks, since many contain potassium.",
        ],
      },
      {
        title: "Habits to Avoid",
        points: [
          "Avoid frequent diclofenac, ibuprofen and similar painkillers, tobacco, alcohol, protein powders, metal based preparations and unverified kidney tonics. Ask a doctor before any new medicine.",
        ],
      },
    ],
  },
  {
    title: "Protecting Remaining Kidney Function",
    subs: [
      {
        title: "Blood Pressure and Sugar",
        points: [
          "Keep blood pressure and sugar within the targets set by your doctor. These two measures protect the kidneys more than any single herb, so check readings regularly and record them.",
        ],
      },
      {
        title: "Infections and Dehydration",
        points: [
          "Treat urinary infections, fever, vomiting and loose motions early. Ask your doctor whether any medicine should be paused during such illness, since dehydration can cause a sudden fall in kidney function.",
        ],
      },
      {
        title: "Medicine Safety",
        points: [
          "Review every medicine, including over the counter products, with your doctor. Some antibiotics, scans with contrast dye and painkillers can harm kidneys in CKD.",
        ],
      },
    ],
  },
  {
    title: "Lifestyle and Emotional Wellbeing",
    subs: [
      {
        title: "Activity and Sleep",
        points: [
          "Gentle walking, regular sleep and moderate activity support general health. Increase activity slowly and stop if there is breathlessness, dizziness or chest discomfort.",
        ],
      },
      {
        title: "Stress and Support",
        points: [
          "Living with CKD is tiring for patients and caregivers. Yoga, breathing practice and meditation, where suitable, may support calm and sleep, and families should talk openly about worries and share duties.",
        ],
      },
    ],
  },
  {
    title: "CKD and Related Conditions",
    subs: [
      {
        title: "Diabetes",
        points: [
          "Diabetic kidney disease is among the most common causes of CKD. Keep HbA1c within the target your doctor sets, check feet and eyes regularly and review diabetes medicines as kidney function changes.",
        ],
      },
      {
        title: "High Blood Pressure",
        points: [
          "High pressure both causes and worsens CKD. Take medicines regularly, limit salt, keep a home record and report dizziness or very low readings promptly.",
        ],
      },
      {
        title: "Anaemia and Bone Health",
        points: [
          "CKD can cause low haemoglobin and weak bones. Tell your doctor about tiredness, breathlessness, bone pain or cramps, since treatment is available and should not be delayed.",
        ],
      },
      {
        title: "Kidney Stones and Infections",
        points: [
          "Stones and repeated infections can speed CKD. Seek early treatment and follow prevention advice from your urologist.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Hospital Care",
    points: [
      "Very little or no urine, repeated vomiting, confusion, severe drowsiness, chest pain, severe breathlessness, sudden heavy swelling or fainting need urgent hospital care in Haldwani. Do not wait for an Ayurvedic appointment.",
      "A sudden rise in creatinine during fever, diarrhoea or after a new medicine should be seen by a doctor the same day.",
    ],
  },
  {
    title: "Questions Families Often Ask",
    subs: [
      {
        title: "How Fast Will CKD Progress",
        points: [
          "Speed varies widely. Some people stay stable for years with good control of pressure, sugar and diet, while others decline faster. Regular tests show your own pattern.",
        ],
      },
      {
        title: "Should We Try Only Ayurveda First",
        points: [
          "It is safer to keep specialist care as the base and add supportive measures with your doctor aware. Delaying proven treatment can cost kidney function that cannot be recovered.",
        ],
      },
      {
        title: "Can Younger Patients Have CKD",
        points: [
          "Yes. Inherited conditions, kidney inflammation and long term pressure or sugar problems can cause CKD at younger ages, and these need early specialist evaluation.",
        ],
      },
      {
        title: "Is a Second Opinion Useful",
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
          "Call or WhatsApp 8126364606, say you are travelling from Haldwani and share your CKD stage, latest eGFR, creatinine, symptoms and dialysis status. Ask about charges, timing and what to carry. The website does not list a regular fee.",
          "Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time. Check train timings before booking.",
        ],
      },
      {
        title: "At Consultation",
        points: [
          "The team considers history, reports, appetite, swelling, sleep, medicines and goals before suggesting a plan. Answer honestly about painkillers, herbal products, supplements, tobacco and alcohol.",
          "Ask what the plan aims to support, how it fits your nephrologist advice, which foods to change, when to repeat tests and which signs need hospital care.",
        ],
      },
      {
        title: "Follow Up",
        points: [
          "Keep a diary of blood pressure, sugar, weight, urine output and medicine timing. Repeat tests locally when advised and show them to both your nephrologist and the Balprada team.",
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
          "One person should keep reports, medicine lists and appointment dates together. Help the patient follow food limits kindly and consistently, and avoid offering juices, tonics or home remedies without checking whether they suit kidney disease.",
        ],
      },
      {
        title: "Medicine Safety",
        points: [
          "Give medicines at written times and list Ayurvedic and allopathic medicines together with start dates. Report rash, vomiting, reduced urine, new swelling or unusual drowsiness promptly.",
        ],
      },
      {
        title: "Travel for Weak Patients",
        points: [
          "Travel in daylight with a companion, carry regular medicines, permitted food and measured water, and keep your specialist number handy. A patient with severe symptoms should be treated locally first.",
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

];

const faqs = [
  {
    q: "Can Ayurveda cure CKD?",
    a: "No cure is promised. Care is supportive and works alongside medical treatment.",
  },
  {
    q: "Can eGFR improve?",
    a: "It may stabilise with good control of causes, but damage is often permanent.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Which reports should I bring?",
    a: "Creatinine, eGFR, potassium, urine protein, ultrasound and prescriptions.",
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

const bookingPoints = [
  "Gather your reports, note your CKD stage and call before travelling. Choose care that works safely alongside your kidney specialist.",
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

export default function AyurvedicCkdTreatmentHaldwani() {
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