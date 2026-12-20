import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title:
    "Affordable Ayurvedic Hospital Near Haldwani: Plan Care Within Your Budget",
  points: [
    "Many families searching for an affordable Ayurvedic hospital near Haldwani are managing a health concern that needs months of care. The real cost includes much more than the first consultation, so planning ahead is important.",
    "Balprada Ayurvedic Hospital and Research Center is in Moradabad district, Uttar Pradesh, not in Haldwani. It offers free OPD consultation on the 15th of every month and describes a long tradition of community service since 1991.",
    "Affordability depends on your condition, medicines, tests, therapies and travel. This guide helps you ask the right questions, avoid avoidable spending and plan a visit without compromising the safety of the patient.",
  ],
};

const sections = [
  {
    title: "What Affordable Care Really Means",
    subs: [
      {
        title: "Value, Not Only a Low Price",
        points: [
          "A low first fee can become expensive if the plan includes unnecessary services or long courses without review. Affordable care means that each expense has a clear purpose and that the family can continue what is genuinely needed.",
          "Safety must never be reduced to save money. Skipping important tests, stopping prescribed medicines or delaying urgent treatment can lead to complications that cost far more in health, income and family stress later.",
        ],
      },
      {
        title: "Clear Information Before Spending",
        points: [
          "Ask for the current consultation charge, an estimate for medicines and the likely cost of any advised test or therapy. Prices can change, so rely on confirmation from the hospital instead of figures repeated by others.",
          "Request an explanation of what is essential now and what can be considered later. A written estimate and proper bill help the family compare options, keep records and avoid confusion at the next visit.",
        ],
      },
    ],
  },
  {
    title: "Free OPD and Community Service at Balprada",
    subs: [
      {
        title: "Free OPD on the 15th",
        points: [
          "Free OPD consultation is available every month on the 15th. This can reduce the consultation expense for families, but it should not be assumed to include medicines, laboratory tests, therapies, accommodation or travel.",
          "Call before the date to confirm the branch, timing and arrangements. Arrive with all records, because a missing report may mean extra effort or another journey that removes part of the saving.",
        ],
      },
      {
        title: "Seva Based Tradition",
        points: [
          "Balprada has linked healthcare with seva since 1991, including Ayurvedic support for underprivileged patients. If your family faces financial difficulty, explain this politely and ask whether any concession or support applies to your situation.",
          "Eligibility and terms for subsidised care are not published in detail on the website. Do not plan on a reduction until it has been confirmed directly, and ask which documents may be needed for consideration.",
          "Balprada Jansewa work also includes elder care, support for children in need, residential school support and Gaushala seva. These services show the wider social focus, though they are separate from your individual treatment charges.",
        ],
      },
    ],
  },
  {
    title: "Making a Simple Family Health Budget",
    subs: [
      {
        title: "Plan Month by Month",
        points: [
          "Write down the expected amount for consultation, medicines, tests and travel for the first month. Update it after each review with actual bills, so that the family can see early whether the plan remains manageable.",
          "Keep a small reserve for unexpected needs, such as an extra test or a local emergency visit. Spending every available rupee on one long course can leave no money for urgent care when the condition changes.",
        ],
      },
      {
        title: "Prioritise With Care",
        points: [
          "List essential items first, including prescribed medicines, important monitoring and specialist appointments. Supportive therapies and wellness products can be planned afterwards according to benefit, safety and the money that remains comfortably available.",
          "Review progress before renewing a course. Ask what has changed in symptoms or reports and what the next period is expected to achieve, instead of continuing only because money has already been spent.",
        ],
      },
      {
        title: "Avoid Costly Mistakes",
        points: [
          "Do not send advance payments to numbers received through unknown messages or social media comments. Confirm payment details by calling the numbers listed on the official website and keep a record of every transaction.",
          "Avoid buying medicines in the name of a relative or repeating an old prescription without review. A preparation that is no longer suitable wastes money and may delay recognition of a change in health.",
          "Be wary of offers that promise a permanent cure after paying for a large package. Honest care explains uncertainty, allows time to decide and does not use fear to push families into immediate spending.",
        ],
      },
    ],
  },
  {
    title: "Costs to Include in Your Budget",
    subs: [
      {
        title: "Consultation and Medicines",
        points: [
          "Medicine cost can vary with the condition, number of preparations and duration advised. Ask how many days the supplied quantity will last, so you can calculate the monthly amount instead of looking only at one bill.",
          "Mention if the expected cost is difficult to manage. It is better to discuss priorities openly than to take half the dose, skip days or stop suddenly without informing anyone about the problem.",
        ],
      },
      {
        title: "Tests",
        points: [
          "Balprada Labs lists blood count, kidney, liver, thyroid, diabetes and lipid tests, urine examination and vitamin B12 and vitamin D. Ask the price of each advised test and whether recent reports from Haldwani can be reviewed first.",
          "Do not refuse monitoring only to save money when kidney, liver, sugar or thyroid levels need watching. Instead, ask which tests are most important now and how frequently they genuinely need to be repeated.",
        ],
      },
      {
        title: "Therapies",
        points: [
          "Panchakarma, naturopathy, physiotherapy, yoga and meditation are supportive options chosen after assessment. Ask whether each is charged per sitting or as a course, and how many visits would be needed from your home.",
          "Not every patient needs a therapy programme. Find out its purpose, possible alternatives and whether simple home practice can be added safely, especially when repeated travel would place pressure on your budget.",
        ],
      },
      {
        title: "Travel, Food and Stay",
        points: [
          "Include return fare or fuel, local transport to the branch, meals and the expense of a companion. Daily wage earners should also consider income lost while taking time away from work for visits.",
          "If an overnight stay may be required, call to confirm whether admission or accommodation is available and what it costs. Never travel with a weak patient on the assumption that a room will be arranged on arrival.",
        ],
      },
    ],
  },
  {
    title: "Ways to Reduce Avoidable Expense",
    subs: [
      {
        title: "Prepare Your Records",
        points: [
          "Arrange prescriptions, reports and discharge summaries by date. Recent and complete information may prevent unnecessary repetition and helps the consultation focus on what has changed rather than reconstructing your whole history from memory.",
          "Carry current medicines or clear photographs of the labels. This helps avoid duplicate products and unsafe combinations, which can waste money and may also create new symptoms that require additional care.",
        ],
      },
      {
        title: "Plan One Efficient Visit",
        points: [
          "Confirm timings and ask whether consultation and testing can be completed on the same day. Check if fasting is required, and bring suitable food so the patient can eat as soon as it is safe.",
          "Book rail or bus travel after confirming the appointment. A shared family vehicle can sometimes be practical, but patient comfort, safe driving and the actual road condition should come before saving a small amount.",
        ],
      },
      {
        title: "Use Follow Up Wisely",
        points: [
          "Ask which concerns can be discussed by phone and which require an in person review. Keep the number saved, report problems early and do not wait until medicines are finished before asking about the next step.",
          "Note symptoms, readings and medicine timing in a small diary. Good records make follow up shorter and clearer, and help you decide with the care team whether a service is still useful.",
        ],
      },
    ],
  },
  {
    title: "Support Available for Common Concerns",
    subs: [
      {
        title: "Kidney and Liver Care",
        points: [
          "Consultation is available for kidney failure, stones, swelling, fatty liver, jaundice and weak digestion. These concerns often need monitoring, so include periodic tests and specialist visits in your overall budget from the beginning.",
          "Ayurvedic support does not replace dialysis, procedures for blockage or care for advanced liver disease. Money should not be diverted from essential treatment to additional herbs, therapies or repeated long journeys.",
        ],
      },
      {
        title: "Diabetes, Thyroid and Blood Pressure",
        points: [
          "Lifestyle guidance may include meal timing, activity, sleep and Ayurvedic medicines. Many useful food changes can be made with ordinary local grains, vegetables and pulses, adjusted to your reports and medical restrictions.",
          "Avoid costly powders and supplements advertised as instant reversal products. Continue prescribed medicines and monitoring, and discuss any new item first, since some products may contain undeclared ingredients or interfere with treatment.",
        ],
      },
      {
        title: "Women Wellness and Cancer Support",
        points: [
          "Private consultation covers menstrual health, hormonal balance and weakness. Ask about the review schedule and the cost for each period so that care can be planned without sudden interruption.",
          "Cancer supportive care focuses on diet, strength and emotional balance alongside oncology treatment. Prioritise scheduled cancer therapy in the budget and never replace it with a cheaper or more convenient alternative.",
        ],
      },
    ],
  },
  {
    title: "Is Travelling From Haldwani Cost Effective",
    subs: [
      {
        title: "Compare Total Expense",
        points: [
          "Moradabad is about 105 to 120 kilometres by road from Haldwani. A nearby local provider may cost less overall if you need frequent review, even when another centre offers a free consultation day.",
          "Consider the number of visits expected over three months. Add transport, medicines, tests and lost working time, then compare this with the benefit your family hopes to receive from a planned visit.",
        ],
      },
      {
        title: "When to Stay Local",
        points: [
          "Unstable, bedridden or rapidly worsening patients should use appropriate care in Haldwani. Emergency symptoms such as chest pain, breathlessness, stroke signs or heavy bleeding must never wait for a lower cost appointment elsewhere.",
          "Ask your treating team about government health schemes and public hospitals for essential treatment. Do not assume any scheme or insurance covers Ayurvedic services at a particular hospital without checking its current rules.",
        ],
      },
    ],
  },
  {
    title: "Payment, Booking and Cancellation",
    points: [
      "Call or WhatsApp 8126364606 to confirm payment methods and charges before travel. Keep receipts safely, especially if you need them for family accounts, employer records or an insurance enquiry.",
      "The website terms ask that cancellation or rescheduling requests be made at least 24 hours in advance. Appointments may also be rescheduled by the hospital, so check your messages before leaving home.",
    ],
  },

];

const faqs = [
  {
    q: "Is OPD free every day?",
    a: "No. Free OPD is on the 15th of every month.",
  },
  {
    q: "Are medicines free on the 15th?",
    a: "Please confirm by phone. Do not assume so.",
  },
  {
    q: "What is the consultation fee?",
    a: "The website does not list it. Call for the current charge.",
  },
  {
    q: "Is subsidised care available?",
    a: "Ask directly about eligibility and terms.",
  },
  {
    q: "What does Panchakarma cost?",
    a: "It depends on the plan. Request an estimate after assessment.",
  },
  {
    q: "Can old reports be used?",
    a: "Carry them. They help decide whether new tests are needed.",
  },
  {
    q: "Is Balprada in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "How do I book?",
    a: "Call or WhatsApp 8126364606.",
  },
];

const bookingPoints = [
  "Start with a phone call, ask for current charges and keep your records ready. Choose only what you understand and can follow safely, and review the plan before spending on another course.",
  "Call or WhatsApp 8126364606 to plan your visit. This content is general information and does not replace personal medical advice, financial confirmation from the hospital or emergency treatment.",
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

export default function AffordableAyurvedicHospitalNearHaldwani() {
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
                Plan Your Budget Friendly Visit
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