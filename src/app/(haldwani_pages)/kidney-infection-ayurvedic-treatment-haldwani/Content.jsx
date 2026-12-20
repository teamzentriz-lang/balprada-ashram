import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Kidney Infection Ayurvedic Treatment for Haldwani Patients",
  points: [
    "A kidney infection causes fever, back pain and burning urine, and families in Haldwani often wonder whether Ayurveda can help. The most important point is that a kidney infection can be serious and usually needs prompt medical treatment, often with antibiotics.",
    "Balprada Ayurvedic Hospital and Research Center, in Moradabad district, Uttar Pradesh, offers supportive Ayurvedic care for kidney and urinary concerns with 35 years of experience. It has no branch in Haldwani, so a consultation visit needs planning.",
    "Ayurvedic care here is supportive. It may help with recovery, digestion, comfort and prevention of repeat infections after medical treatment, and it does not replace antibiotics or urgent hospital care.",
  ],
};

const sections = [
  {
    title: "Understanding Kidney Infection",
    subs: [
      {
        title: "What It Is",
        points: [
          "A kidney infection, called pyelonephritis, usually begins as a bladder infection and travels up the ureters to one or both kidneys. It is caused mostly by bacteria and can damage the kidney if untreated.",
          "It is different from a simple bladder infection, which stays lower in the urinary tract and is usually milder. A kidney infection often comes with fever and flank pain.",
        ],
      },
      {
        title: "Common Signs",
        points: [
          "Fever with chills, pain in the side or back, burning or frequent urination, cloudy or foul smelling urine, blood in urine, nausea, vomiting and general weakness are common.",
          "Older adults, children and people with diabetes may have fewer clear signs, such as confusion, poor appetite or unexplained tiredness. Any unexplained fever in these groups needs checking.",
        ],
      },
      {
        title: "Who Is at Higher Risk",
        points: [
          "Women, pregnant women, people with diabetes, kidney stones, enlarged prostate, urinary catheters, weak immunity or structural problems of the urinary tract face higher risk. Repeated infections should be investigated for an underlying cause.",
        ],
      },
    ],
  },
  {
    title: "Why Medical Treatment Comes First",
    subs: [
      {
        title: "What Doctors Do",
        points: [
          "Doctors usually advise a urine test, urine culture, blood tests and sometimes an ultrasound or other scan. Treatment commonly includes antibiotics chosen according to the culture, fluids, fever control and rest.",
          "Some people need hospital admission for intravenous treatment, especially if vomiting, pregnancy, very high fever, diabetes, a single kidney or signs of blocked urine flow are present.",
        ],
      },
      {
        title: "Risks of Delay",
        points: [
          "Untreated kidney infection can spread to the blood, called sepsis, or cause abscess, scarring and lasting loss of kidney function. Infection with a stone or blockage can become an emergency within hours.",
          "Do not rely on herbs, home remedies or waiting at home when fever and flank pain are present. Seek medical care the same day.",
        ],
      },
      {
        title: "Finish the Course",
        points: [
          "Take antibiotics exactly as prescribed and complete the course, even if you feel better. Stopping early can allow the infection to return or become harder to treat.",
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
          "After or alongside medical treatment, supportive care may help appetite, digestion, energy, sleep and comfort through individual medicines, simple food habits and routine. Traditional kidney and urinary herbs are described on the Balprada kidney page.",
          "Benefit varies and should be judged by symptoms and repeat urine tests. Suitability of any herb depends on kidney function, pregnancy, blood pressure and other medicines.",
        ],
      },
      {
        title: "Clear Limits",
        points: [
          "Ayurvedic care does not replace antibiotics, hospital treatment or treatment of stones and blockage. Please be cautious about any claim that a kidney infection can be cured by herbs alone.",
          "Never stop or skip prescribed antibiotics because of an Ayurvedic plan. Show every medicine, including herbs and supplements, to your doctor.",
        ],
      },
    ],
  },
  {
    title: "Warning Signs That Need Hospital Care",
    subs: [
      {
        title: "Go Now",
        points: [
          "High fever with shivering, severe back or side pain, repeated vomiting, confusion, fainting, rapid heartbeat, very little or no urine, blood clots in urine or breathlessness need urgent care in Haldwani.",
          "Pregnant women, young children, people with diabetes, a single kidney or a transplant with such symptoms should be seen immediately.",
        ],
      },
      {
        title: "Do Not Wait",
        points: [
          "Symptoms that persist beyond a day or two, return after treatment or come with a known stone should not be ignored. Do not wait for an Ayurvedic appointment or a long journey.",
        ],
      },
    ],
  },
  {
    title: "Tests and Reports",
    subs: [
      {
        title: "Urine and Blood Tests",
        points: [
          "Keep urine routine and culture reports, blood counts, creatinine, eGFR, blood sugar and any ultrasound or scan findings. Culture shows which antibiotics work, which helps if infection returns.",
          "Track dates of each infection, symptoms and treatment given. A written history helps doctors decide whether tests for stones, reflux or prostate problems are needed.",
        ],
      },
      {
        title: "Kidney Function",
        points: [
          "Balprada Labs lists kidney function and urine tests, so ask whether repeat testing can be done during your visit. Repeat urine tests after treatment confirm that the infection has cleared.",
        ],
      },
    ],
  },
  {
    title: "Recovery and Home Care",
    subs: [
      {
        title: "Rest and Fluids",
        points: [
          "Rest well and drink enough fluids unless your doctor has limited them. Pale urine is a practical sign of adequate intake, and fluid limits must be followed in kidney failure or heart failure.",
          "Use fever and pain medicines only as advised. Avoid frequent diclofenac, ibuprofen and similar painkillers without medical advice, since they can strain the kidneys, especially during infection.",
        ],
      },
      {
        title: "Food During Recovery",
        points: [
          "Choose light, freshly cooked and easily digestible meals such as moong dal, khichdi, soft rotis and boiled vegetables. Avoid very spicy, fried and heavy foods, alcohol and excess sugar.",
          "Keep salt moderate, particularly if blood pressure is high or swelling is present. Eat regular meals to help the body recover its strength.",
        ],
      },
      {
        title: "Habits to Avoid",
        points: [
          "Avoid holding urine for long periods, smoking, alcohol and unverified tonics or powders. Do not use leftover antibiotics from an old prescription.",
        ],
      },
    ],
  },
  {
    title: "Preventing Repeat Infections",
    subs: [
      {
        title: "Daily Habits",
        points: [
          "Drink adequate water through the day, empty the bladder regularly and fully, and do not delay urination. Women should wipe from front to back and keep the genital area clean and dry.",
          "Passing urine after intercourse, wearing breathable cotton underwear and avoiding harsh soaps or sprays can lower risk of bladder infection.",
        ],
      },
      {
        title: "Control Related Conditions",
        points: [
          "Keep blood sugar under control, treat constipation, and have kidney stones or prostate problems evaluated. Controlling these reduces the chance of repeated infection.",
        ],
      },
      {
        title: "Seasonal and Travel Care",
        points: [
          "In hot weather, dehydration concentrates urine and raises risk. Carry water on journeys, take bathroom breaks and avoid unclean public toilets where possible.",
        ],
      },
      {
        title: "Repeated Infections",
        points: [
          "Three or more infections in a year, or infections with fever, call for a full evaluation by a doctor. Ayurvedic support may help with general health and digestion, but the cause must be found and treated.",
        ],
      },
    ],
  },
  {
    title: "Special Groups",
    subs: [
      {
        title: "Pregnancy",
        points: [
          "Urinary infections in pregnancy can be dangerous for mother and baby and need prompt medical treatment. Do not take herbs in pregnancy without your obstetrician approval.",
        ],
      },
      {
        title: "Children",
        points: [
          "Infants and children with unexplained fever should be seen by a paediatrician, since urinary infection may be the cause. A parent must accompany every child, and no adult herbal dose should be given.",
        ],
      },
      {
        title: "Older Adults and Diabetes",
        points: [
          "Symptoms may be mild or unusual, and infection can worsen quickly. Keep blood sugar controlled, watch for confusion or poor appetite, and ask for early testing.",
        ],
      },
    ],
  },
  {
    title: "Questions Families Often Ask",
    subs: [
      {
        title: "How Long Does Recovery Take",
        points: [
          "Many people improve within a few days of starting the right antibiotic, but the full course and rest are still needed. Tiredness may last longer, and a repeat urine test may be advised.",
        ],
      },
      {
        title: "Can a Kidney Infection Cause Permanent Damage",
        points: [
          "Prompt treatment usually prevents lasting harm. Repeated or untreated infections, especially with stones or blockage, can cause scarring and reduced kidney function.",
        ],
      },
      {
        title: "Are Cranberry Juice and Home Remedies Enough",
        points: [
          "They are not a replacement for treatment of an established kidney infection. Sugary juices may also raise sugar in diabetes, so ask your doctor before using them.",
        ],
      },
      {
        title: "Should Both Partners or Family Be Tested",
        points: [
          "Kidney infection is not usually passed between people in the usual sense, but repeated infections may need checking for related causes in the individual.",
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
          "Call or WhatsApp 8126364606, say you are travelling from Haldwani and share your infection history, latest urine and culture reports, current medicines and main concern. Ask about charges, timing and what to carry. The website does not list a regular fee.",
          "Do not travel while you have fever or severe pain. Moradabad is about 105 to 120 kilometres from Haldwani by road, usually two and a half to three hours, and the main branch in Bilari tehsil needs extra time.",
        ],
      },
      {
        title: "At Consultation",
        points: [
          "The team considers history, reports, digestion, urinary symptoms, routine and medicines before suggesting a plan. Answer honestly about antibiotic courses, painkillers, herbal products and any stones or diabetes.",
          "Ask what the plan aims to support, how it fits your doctor advice, which habits to change, when to repeat tests and which signs need hospital care.",
        ],
      },
      {
        title: "Follow Up",
        points: [
          "Keep a diary of symptoms, fluid intake, urine colour and medicine timing. Repeat tests when advised and show them to both your treating doctor and the Balprada team.",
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
          "One person should keep reports, medicine lists and appointment dates together. Remind the patient to take antibiotics on time, drink fluids as advised and rest.",
        ],
      },
      {
        title: "Watch for Worsening",
        points: [
          "Report rising fever, vomiting that stops medicines, new confusion, reduced urine or severe pain immediately. Keep the doctor contact number and nearest hospital address ready.",
        ],
      },
      {
        title: "Travel After Recovery",
        points: [
          "Travel only when fever has settled and the doctor agrees. Carry water, medicines and reports, take bathroom breaks and travel in daylight with a companion.",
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
      "Be careful with advertisements promising to cure kidney infection with herbs alone or asking you to avoid antibiotics. Honest providers explain that infection needs proper medical treatment and never ask you to stop prescribed medicines.",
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
    q: "Can Ayurveda cure a kidney infection?",
    a: "Not alone. Antibiotics and medical care come first.",
  },
  {
    q: "Can I skip antibiotics?",
    a: "No. Complete the course as prescribed.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Which reports should I bring?",
    a: "Urine routine, culture, kidney tests, ultrasound and prescriptions.",
  },
  {
    q: "How can I prevent repeats?",
    a: "Drink enough water, do not hold urine and control sugar.",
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
  "Finish medical treatment first, gather your reports and call before travelling. Choose care that works safely alongside your doctor.",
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

export default function KidneyInfectionAyurvedicTreatmentHaldwani() {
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