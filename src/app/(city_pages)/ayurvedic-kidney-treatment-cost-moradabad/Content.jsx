import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Kidney problems often need care over many months, so families want to know the likely expense before they begin, including medicines, tests, diet changes, travel and follow up visits.",
  "There is no single honest price for Ayurvedic kidney treatment cost in Moradabad, because a small stone, mild swelling and advanced kidney failure need very different levels of care.",
  "Balprada Ayurvedic Hospital and Research Center offers consultation, in house herbal medicines, diet guidance and pathology support for kidney concerns, with branches in Bilari and New Moradabad.",
  "Fixed treatment charges are not published, so patients should request an estimate after their condition and reports have been reviewed rather than rely on figures from others.",
];

const sections = [
  {
    title: "Kidney Concerns and Their Care Needs",
    groups: [
      {
        sub: "Kidney Failure and Chronic Kidney Disease",
        points: [
          "Long term kidney disease usually needs repeated monitoring of creatinine, urea, eGFR, electrolytes, haemoglobin and urine protein, which affects the overall budget.",
          "Ayurvedic care may be used as support for comfort, diet and routine, but it has not been proven to replace dialysis or kidney transplant in advanced failure.",
          "People with diabetes or high blood pressure also need those conditions controlled, since uncontrolled readings can speed up further kidney damage and future expense.",
        ],
      },
      {
        sub: "Kidney Stones",
        points: [
          "Cost and approach depend on stone size, location, number, blockage, infection and pain, so a recent ultrasound or scan is important before planning treatment.",
          "A stone causing fever, blocked urine flow or severe persistent pain may need urgent urological care, and delaying it can lead to greater harm and expense.",
        ],
      },
      {
        sub: "Swelling and Urinary Complaints",
        points: [
          "Swelling of the feet or face can arise from kidney, heart, liver or thyroid problems, so testing is needed before assuming that the kidneys are responsible.",
          "Burning urine or frequent urination may be due to infection or high sugar, each of which needs timely diagnosis and suitable treatment.",
        ],
      },
    ],
  },
  {
    title: "Factors That Decide Treatment Cost",
    groups: [
      {
        sub: "Your Medical Condition",
        points: [
          "The stage of disease, daily urine output, test values, symptoms and other illnesses influence how closely a patient must be followed and which care is safe.",
          "A patient who is stable and walking comfortably usually has different needs from someone with breathlessness, severe weakness or rapidly changing reports.",
        ],
      },
      {
        sub: "Medicines and Duration",
        points: [
          "The number of medicines, ingredients used, dose and length of treatment all affect the monthly expense, and the plan may change after each review.",
          "Ask whether the quoted amount covers one week, fifteen days or a full month, because comparing prices for different periods can easily mislead a family.",
          "Longer treatment is not automatically better, and continuing medicines without repeat testing may waste money and allow kidney function to worsen unnoticed.",
        ],
      },
      {
        sub: "Tests and Therapies",
        points: [
          "Blood tests, urine examination and ultrasound may be needed at the start and later, with frequency based on the condition and previous results.",
          "Any supportive therapy adds to the budget, and purification procedures may be unsuitable for people with weak kidneys, so necessity and safety come first.",
        ],
      },
    ],
  },
  {
    title: "How to Ask for a Clear Estimate",
    groups: [
      {
        sub: "Items to Include",
        points: [
          "Ask for separate amounts for consultation, Ayurvedic medicines, pathology tests, therapy sittings, any stay, food and follow up visits.",
          "Confirm which charges are paid once, which repeat every month and which may arise only if your condition or reports change.",
          "Request the estimate in writing where possible, along with the expected review date, so that the family can plan and compare calmly.",
        ],
      },
      {
        sub: "Questions Before Payment",
        points: [
          "Ask what the treatment aims to achieve, which values will be tracked and what result would mean that the plan should be changed.",
          "Check how unused medicines, advance payments and missed visits are handled, and keep receipts for every payment made.",
          "Be careful of anyone who guarantees reversal, promises to stop dialysis or asks for a large package payment before examining your reports.",
        ],
      },
    ],
  },
  {
    title: "Consultation and Free OPD at Balprada",
    groups: [
      {
        sub: "First Consultation",
        points: [
          "Carry old and recent reports, dialysis records, prescriptions and current medicines, so the history can be reviewed and unnecessary repetition may be avoided.",
          "Explain urine output, appetite, sleep, swelling, breathing and weight changes, and mention diabetes, blood pressure, heart disease and allergies clearly.",
          "Share your budget openly at this stage, so that priorities can be discussed before any medicine is purchased.",
        ],
      },
      {
        sub: "Monthly Free OPD",
        points: [
          "A free OPD consultation is offered on the 15th of every month, which can help families seeking first guidance without a consultation charge.",
          "Medicines, laboratory tests and therapies should not be assumed to be free, so call ahead to confirm the branch and other charges.",
        ],
      },
    ],
  },
  {
    title: "Government Support for Kidney Patients",
    groups: [
      {
        sub: "Dialysis Programme",
        points: [
          "Families facing dialysis expenses should know that the national dialysis programme provides free of cost dialysis services to eligible below poverty line patients at district hospitals.",
          "Ask at the district hospital about centre availability, waiting list, documents needed and whether any tests or medicines must be paid for separately.",
        ],
      },
      {
        sub: "Ayushman Bharat",
        points: [
          "Kidney disease treatment is also available under Ayushman Bharat PM-JAY, so eligible families should check their status at an empanelled hospital.",
          "This government support should not be assumed to apply at Balprada or to Ayurvedic treatment, and patients should confirm coverage before making plans.",
          "Private insurance rules differ between policies, so ask your insurer in writing about Ayurveda cover, admission conditions and documents before spending.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic Approach to Kidney Support",
    groups: [
      {
        sub: "Personalised Planning",
        points: [
          "A plan may combine herbal medicines, food guidance, fluid advice and routine changes according to strength, digestion, disease stage and current test results.",
          "Existing medicines for blood pressure, diabetes or kidney disease should not be stopped suddenly, as this can cause serious deterioration and higher treatment costs.",
        ],
      },
      {
        sub: "Herbs and Safety",
        points: [
          "Punarnava, Gokshura, Varuna and Pashanbhed are traditionally used for urinary support, but traditional use does not prove safety or benefit in every patient.",
          "Some herbal products can raise potassium, interact with medicines or contain harmful contaminants, which is especially risky when kidney function is reduced.",
          "Use only clearly labelled medicines, never copy another patient prescription and report vomiting, unusual weakness or reduced urine without delay.",
        ],
      },
    ],
  },
  {
    title: "Diet Costs and Practical Food Advice",
    groups: [
      {
        sub: "Simple Home Food",
        points: [
          "Kidney friendly eating does not require costly products, and fresh home food prepared with controlled salt is often more useful than packaged health items.",
          "Protein, potassium, phosphorus and fluid needs differ widely, so follow advice based on your own reports instead of a common chart from the internet.",
        ],
      },
      {
        sub: "Items Needing Care",
        points: [
          "Limit pickles, papad, namkeen, instant foods and salty packaged items, which may add to thirst, swelling and blood pressure.",
          "Avoid rock salt or salt substitutes without advice, because some contain potassium that can become dangerous for people with kidney disease.",
        ],
      },
    ],
  },
  {
    title: "Ways to Manage Your Budget Safely",
    groups: [
      {
        sub: "Keep Records Organised",
        points: [
          "Arrange reports by date in one file, since a clear record shows trends and may help avoid repeating tests that are still recent and relevant.",
          "Note monthly spending on medicines, tests and travel, and discuss at follow up whether every continuing item is still needed.",
        ],
      },
      {
        sub: "Do Not Cut Essential Care",
        points: [
          "Skipping dialysis, tests or prescribed medicines to save money can lead to emergency admission, which is far more stressful and costly.",
          "Combine visits and tests where practical, call before travelling and avoid buying unadvised tonics, powders or remedies from unknown sellers.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Emergency Treatment",
    groups: [
      {
        sub: "Danger Signs",
        points: [
          "Severe breathlessness, chest pain, confusion, seizure, extreme weakness or an irregular heartbeat needs immediate emergency care regardless of cost planning.",
          "Very little or no urine, repeated vomiting, fever with side pain or rapidly increasing swelling also requires urgent hospital assessment.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada Ayurvedic Hospital",
    groups: [
      {
        sub: "Branch Details",
        points: [
          "Main branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, phone 8126364606, consultation daily from 10:00 AM to 2:00 PM.",
          "Moradabad branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad 244001, phone 9410447000, with a vaidya available on Sundays after confirmation by phone.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "What is the monthly cost of kidney treatment?",
    a: "No fixed rate is published. Ask for an estimate after your reports are reviewed.",
  },
  {
    q: "Is consultation free?",
    a: "Free OPD is offered on the 15th of every month.",
  },
  {
    q: "Are medicines included in free OPD?",
    a: "Do not assume so. Please confirm by phone.",
  },
  {
    q: "Can Ayurveda stop my dialysis?",
    a: "No such result can be promised. Do not stop or skip dialysis.",
  },
  {
    q: "Which reports should I bring?",
    a: "Bring creatinine, urea, eGFR, urine, electrolyte and ultrasound reports, if available.",
  },
  {
    q: "Is insurance accepted?",
    a: "This is not listed. Check with the hospital and your insurer.",
  },
  {
    q: "Does a costlier medicine work better?",
    a: "Not necessarily. Safety, suitability and monitoring matter more.",
  },
  {
    q: "How can I book a visit?",
    a: "Call 8126364606 or 9410447000, or use the website appointment page.",
  },
];

export default function BalpradaAyurvedicKidneyTreatmentCost() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Kidney Treatment Cost in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Understanding Kidney Care Expenses
              </h2>

              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                {introPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                <div className="space-y-8 text-gray-700">
                  {section.groups.map((group) => (
                    <div key={group.sub}>
                      <h3 className="mb-3 font-semibold text-gray-900">
                        {group.sub}
                      </h3>
                      <ul className="list-disc space-y-3 pl-5">
                        {group.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation for Kidney Care
              </h2>

              <div className="mb-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Main Branch</p>
                    <p className="text-black">
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Moradabad Branch</p>
                    <p className="text-black">
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={20} className="mt-1 shrink-0 text-black" />
                  <div>
                    <p className="font-semibold">Contact Balprada</p>
                    <div className="flex flex-wrap items-center gap-3 text-black">
                      <a href="tel:9410447000" className="hover:underline">
                        9410447000
                      </a>
                      <span className="text-gray-400">|</span>
                      <a href="tel:8126364606" className="hover:underline">
                        8126364606
                      </a>
                    </div>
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