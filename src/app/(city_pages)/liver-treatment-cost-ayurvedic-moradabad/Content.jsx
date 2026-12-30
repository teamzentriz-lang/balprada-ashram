import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "A new liver report can leave a family worried about both health and money, especially when medicines, repeat tests, diet changes and several follow up visits may be needed.",
  "No single figure can describe liver treatment cost ayurvedic in Moradabad, because early fatty liver, sudden jaundice and advanced cirrhosis need very different levels of attention.",
  "Balprada Ayurvedic Hospital and Research Center offers consultation, food guidance, routine correction, monitored herbal care and pathology support for liver and digestive concerns.",
  "Fixed treatment prices are not published, so ask for a personal estimate after your symptoms and reports have been reviewed instead of depending on another patient experience.",
];

const sections = [
  {
    title: "Liver Concerns and Their Care Needs",
    groups: [
      {
        sub: "Fatty Liver",
        points: [
          "Fatty liver is often linked with excess weight, high blood sugar, raised triglycerides or alcohol, and many people discover it during a routine ultrasound.",
          "Care mainly depends on food, activity, weight and control of related conditions, so much of the effort happens at home and need not be expensive.",
          "Some people need further assessment for liver stiffness or scarring, because a mild looking report does not always show how much damage has occurred.",
        ],
      },
      {
        sub: "Jaundice",
        points: [
          "Yellow eyes or urine may result from viral hepatitis, bile duct blockage, medicines, blood disorders or other diseases, each requiring a different approach.",
          "Testing should come before treatment, since home remedies or delayed care can turn a manageable problem into a serious and costly emergency.",
        ],
      },
      {
        sub: "Cirrhosis and Advanced Disease",
        points: [
          "Cirrhosis needs long term monitoring for fluid, bleeding, confusion and liver cancer risk, usually alongside a liver specialist and hospital based care.",
          "Ayurvedic support may focus on diet, comfort and routine, but it cannot promise to remove established scarring or replace a required transplant.",
        ],
      },
      {
        sub: "Weak Digestion",
        points: [
          "Gas, bloating, poor appetite and heaviness are not always caused by the liver, so persistent complaints should be checked for stomach, gall bladder or thyroid problems.",
        ],
      },
    ],
  },
  {
    title: "What Decides the Cost of Treatment",
    groups: [
      {
        sub: "Condition and Severity",
        points: [
          "The cause of disease, test values, degree of scarring, symptoms and other illnesses decide how often a patient must be reviewed and what care is safe.",
          "A stable person with a recent mild change usually has different needs from someone with swelling, weight loss, repeated vomiting or drowsiness.",
        ],
      },
      {
        sub: "Medicines and Duration",
        points: [
          "The number of medicines, their ingredients, dose and length of use all affect spending, and these may change as symptoms and reports are reviewed.",
          "Ask whether an amount covers one week, fifteen days or a month, because different periods make two quotations look misleadingly cheap or expensive.",
          "Taking more products does not mean faster recovery, and unnecessary mixtures can add both financial burden and extra strain on a damaged liver.",
        ],
      },
      {
        sub: "Tests and Follow Up",
        points: [
          "Liver function tests, viral hepatitis markers, blood counts, clotting tests, sugar, lipids and ultrasound may be advised according to the individual situation.",
          "Repeat testing should have a clear purpose, such as checking improvement or safety, and recent reports should be carried to avoid avoidable duplication.",
        ],
      },
    ],
  },
  {
    title: "How to Request a Clear Estimate",
    groups: [
      {
        sub: "Items to List Separately",
        points: [
          "Request separate amounts for consultation, Ayurvedic medicines, pathology tests, supportive therapies, any stay, food and later follow up visits.",
          "Ask which payments occur once, which return every month and which might be added if your condition changes or new tests become necessary.",
          "A written estimate with the next review date helps the family plan calmly and compare services on the same basis.",
        ],
      },
      {
        sub: "Questions Before Paying",
        points: [
          "Ask what improvement is expected, which values will be tracked, when results will be reviewed and what happens if there is no progress.",
          "Confirm rules for advance payments, unused medicines and missed visits, and keep receipts for every amount paid.",
          "Avoid large packages that promise a guaranteed cure or ask you to stop prescribed medicines before anyone has studied your reports.",
        ],
      },
    ],
  },
  {
    title: "Consultation and Free OPD at Balprada",
    groups: [
      {
        sub: "First Visit",
        points: [
          "Carry blood reports, ultrasound or scan results, discharge papers, prescriptions and all medicine bottles or clear photographs of their labels.",
          "Share alcohol and tobacco use honestly, along with appetite, weight change, bowel habits, urine colour, sleep, diabetes, blood pressure and allergies.",
          "Mention your budget at the beginning, so priorities and possible follow up intervals can be discussed before purchases are made.",
        ],
      },
      {
        sub: "Monthly Free OPD",
        points: [
          "A free OPD consultation is offered on the 15th of every month, which can help people who want initial guidance without a consultation charge.",
          "Tests, medicines and therapies should not be assumed to be free, so call ahead to confirm the branch and any separate expenses.",
        ],
      },
    ],
  },
  {
    title: "Government Support for Hepatitis",
    groups: [
      {
        sub: "Free Testing and Medicines",
        points: [
          "Patients with hepatitis B or C should know that the national control programme offers free drugs and diagnostics, subject to medical need and programme guidelines.",
          "Ask at your district government hospital about the nearest treatment centre, documents, test schedule and eligibility before paying for similar care elsewhere.",
          "This public programme does not mean that care at a private or Ayurvedic centre is covered, and patients should not stop antiviral medicines without advice.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic Approach to Liver Care",
    groups: [
      {
        sub: "Personalised Plan",
        points: [
          "A plan may include herbal medicines, food timing, digestion support, activity and routine correction, chosen according to strength, reports and current treatment.",
          "Progress is judged through symptoms and repeat tests together, because feeling better alone does not prove that inflammation or scarring has improved.",
        ],
      },
      {
        sub: "Herbs and Liver Safety",
        points: [
          "Kutki, Bhumi Amla, Punarnava and Guduchi are traditionally mentioned for liver care, but evidence varies and none suits every patient or condition.",
          "Some herbs and supplements can injure the liver, including certain preparations containing Giloy, so report all products and avoid unlabelled powders.",
          "Pregnant women, children and people with cirrhosis need special caution, as doses or ingredients safe for another adult may be harmful.",
        ],
      },
    ],
  },
  {
    title: "Low Cost Habits That Support the Liver",
    groups: [
      {
        sub: "Weight and Activity",
        points: [
          "For fatty liver with excess weight, losing at least 3% to 5% of body weight can lower liver fat, especially when achieved steadily.",
          "Walking and other suitable activity cost little, but people with weakness, heart disease or advanced liver disease should first check what is safe.",
          "Avoid crash diets and long fasting, because rapid weight loss or poor nourishment can make some liver conditions considerably worse.",
        ],
      },
      {
        sub: "Food Choices",
        points: [
          "Choose fresh home meals with vegetables, pulses, whole grains and adequate protein, while limiting fried foods, sweets, sugary drinks and packaged snacks.",
          "People with jaundice or cirrhosis should not remove protein or oil completely without advice, and salt restriction may be needed when fluid collects.",
          "Alcohol should be stopped in liver disease, but anyone with heavy daily use needs medical help because sudden withdrawal can be dangerous.",
        ],
      },
    ],
  },
  {
    title: "Managing the Budget Without Risking Health",
    groups: [
      {
        sub: "Practical Steps",
        points: [
          "Keep reports and bills in date order, since this shows progress, records spending and may prevent repeating tests that remain relevant.",
          "Buy only advised products, ask about each continuing item during follow up and avoid several overlapping tonics from different sellers.",
          "Do not skip essential monitoring to save money, because missing warning signs can lead to admission and much greater expense later.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Emergency Care",
    groups: [
      {
        sub: "Danger Signs",
        points: [
          "Vomiting blood, black stools, unusual drowsiness, confusion, severe abdominal pain or breathing difficulty requires emergency treatment without waiting for cost planning.",
          "Deepening jaundice, fever with abdominal swelling, repeated vomiting or easy bleeding also needs urgent hospital assessment and should not be treated at home.",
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
          "Main branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, phone 8126364606, daily consultation from 10:00 AM to 2:00 PM.",
          "Moradabad branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad 244001, phone 9410447000, with Sunday vaidya availability after confirmation by phone.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "What is the monthly cost of liver treatment?",
    a: "No fixed rate is published. Request an estimate after your reports are reviewed.",
  },
  {
    q: "Is consultation free?",
    a: "Free OPD is available on the 15th of every month.",
  },
  {
    q: "Are tests and medicines included?",
    a: "Do not assume so. Ask before visiting.",
  },
  {
    q: "Can Ayurveda cure liver cirrhosis?",
    a: "Established cirrhosis cannot be promised a cure. Continue specialist follow up.",
  },
  {
    q: "Which reports should I bring?",
    a: "Bring liver tests, ultrasound, viral markers and earlier prescriptions, if available.",
  },
  {
    q: "How long does fatty liver care take?",
    a: "It commonly takes months, depending on weight, habits and related conditions.",
  },
  {
    q: "Is insurance accepted?",
    a: "This is not listed. Confirm with the hospital and insurer.",
  },
  {
    q: "How can I book a visit?",
    a: "Call 8126364606 or 9410447000, or use the website appointment page.",
  },
];

export default function BalpradaLiverTreatmentCostAyurvedic() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Liver Treatment Cost Ayurvedic in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Planning for Liver Care Expenses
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
                Book a Consultation for Liver Care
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