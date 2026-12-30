import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Long term health concerns can place steady pressure on a family budget, especially when consultation, medicines, tests, travel and repeat visits all have to be managed month after month.",
  "People searching for an affordable Ayurvedic hospital in Moradabad usually want clear information, useful guidance and a plan they can actually continue, rather than an expensive start that stops halfway.",
  "Balprada Ayurvedic Hospital and Research Center brings consultation, in house herbal medicines, diet guidance, supportive therapies and pathology support together, with branches in New Moradabad and Tehsil Bilari.",
  "A free OPD is held on the 15th of every month, which gives families an easier opportunity to discuss a health concern before planning further care.",
];

const sections = [
  {
    title: "What Affordable Care Should Mean",
    groups: [
      {
        sub: "Value Along With Price",
        points: [
          "Affordable treatment is not only about a low first fee, because the real expense also includes medicine refills, investigations, therapy sittings, food changes, travel and time away from work.",
          "Good value means understanding why each medicine or test is advised, how long it may be needed and how progress will be judged during later visits.",
          "A sensible plan avoids unnecessary repetition by reviewing earlier reports and current prescriptions, although fresh tests may still be needed when health has changed.",
        ],
      },
      {
        sub: "Clear Discussion of Expenses",
        points: [
          "Treatment charges can differ with the condition, its duration, the medicines selected, the therapies required and how often follow up is needed.",
          "Before starting, ask for an estimate that separates consultation, medicines, pathology tests, Panchakarma sittings and any other service, so nothing comes as a surprise.",
          "Tell the team openly about your budget, since it helps to discuss priorities early instead of stopping medicines or follow up without informing anyone.",
        ],
      },
    ],
  },
  {
    title: "Free and Concessional Healthcare Support",
    groups: [
      {
        sub: "Monthly Free OPD",
        points: [
          "The free OPD consultation on the 15th of every month is useful for first time visitors, elderly patients and families who want initial guidance without a consultation charge.",
          "Please call before travelling to confirm the branch, timing and arrangement for that date, particularly when the 15th falls on a holiday or weekend.",
          "Free consultation should not be assumed to include medicines, laboratory tests or therapies, so ask about these charges separately during your call.",
        ],
      },
      {
        sub: "Jansewa Activities",
        points: [
          "The hospital Jansewa information also mentions subsidised Ayurvedic healthcare for underprivileged patients as part of its community service work.",
          "Fixed eligibility rules and concession amounts are not listed on the website, so interested families should enquire directly about what may apply to them.",
          "Balprada Janseva activities also include support for elderly people, children in need, residential schooling and Gaushala seva, reflecting a wider interest in community welfare.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns Supported",
    groups: [
      {
        sub: "Kidney and Liver Care",
        points: [
          "Kidney and urinary care covers concerns such as kidney failure support, kidney stones and swelling, with diet, medicine review and regular monitoring according to individual reports.",
          "Liver and digestive care includes fatty liver, jaundice and weak digestion, where food habits, alcohol use, weight and laboratory values are considered together.",
          "Serious kidney or liver disease needs close medical supervision, and Ayurvedic support should never delay dialysis, emergency care or specialist treatment that has been advised.",
        ],
      },
      {
        sub: "Diabetes, Thyroid and Heart Health",
        points: [
          "People with diabetes, obesity or thyroid imbalance may seek guidance on routine, digestion, food and activity, along with regular checking of sugar and hormone levels.",
          "Blood pressure and heart related concerns require careful review of all current medicines, because sudden changes or unsupervised herbs can create avoidable risk.",
        ],
      },
      {
        sub: "Cancer Support and Women Wellness",
        points: [
          "Cancer supportive care focuses on strength, diet guidance and stress support, and it is not a replacement for surgery, chemotherapy, radiotherapy or oncology follow up.",
          "Women wellness care addresses hormonal balance, menstrual health, weakness and maternal wellbeing, with extra caution during pregnancy and breastfeeding.",
        ],
      },
    ],
  },
  {
    title: "Services Available at Balprada",
    groups: [
      {
        sub: "Consultation and Herbal Medicines",
        points: [
          "Consultation begins with your main concern, medical history, digestion, sleep, routine and goals, so that guidance is planned around the person and not only the disease name.",
          "Balprada prepares Ayurvedic medicines in its own pharmacy, and patients should ask for clear instructions on dose, timing, food restrictions, storage and duration.",
          "Herbal medicines may interact with other treatments, so keep every prescription together and report side effects such as rash, vomiting, swelling or unusual weakness.",
        ],
      },
      {
        sub: "Pathology Support",
        points: [
          "The pathology lab supports blood, urine and other diagnostic testing, which can save extra travel when a test is required as part of the consultation.",
          "Test results help record a starting point and compare progress, especially in diabetes, kidney, liver and thyroid related concerns.",
          "Carry recent reports from other laboratories as well, because they may show how your values have changed over time.",
        ],
      },
      {
        sub: "Supportive Therapies",
        points: [
          "Panchakarma, yoga, naturopathy, meditation and physiotherapy are listed among hospital facilities and may be added when they suit the individual condition.",
          "Not every patient needs every therapy, and choosing only what is appropriate helps protect both safety and the family budget.",
          "Before any purification procedure, share details of pregnancy, heart or kidney disease, weakness, recent surgery and all current medicines.",
        ],
      },
    ],
  },
  {
    title: "How Treatment Is Planned",
    groups: [
      {
        sub: "Four Simple Stages",
        points: [
          "Consultation comes first, where symptoms, earlier treatment, available reports, daily habits and expectations are discussed in a calm and organised manner.",
          "A personalised plan may then include Ayurvedic medicines, diet changes and lifestyle guidance that can realistically be followed at home.",
          "Supportive care such as yoga, naturopathy, Panchakarma or diagnostics may be added where there is a clear reason for it.",
          "Follow up visits review comfort, symptoms, reports and difficulties, and the plan can be adjusted on the basis of actual progress.",
        ],
      },
      {
        sub: "Realistic Expectations",
        points: [
          "Some digestive or sleep complaints may change within weeks, while long standing conditions often need months of regular review and may not reverse completely.",
          "No ethical treatment plan should guarantee a cure, and worsening symptoms or reports should lead to prompt reassessment rather than longer self medication.",
        ],
      },
    ],
  },
  {
    title: "Ways to Manage Treatment Costs",
    groups: [
      {
        sub: "Before Your Visit",
        points: [
          "Arrange reports by date, write the names and doses of current medicines and note your main questions, which helps make the consultation focused and useful.",
          "Call ahead to confirm timings and availability, especially if you are travelling from a village or nearby town with an elderly or weak patient.",
        ],
      },
      {
        sub: "During Your Care",
        points: [
          "Take medicines as advised, store them properly and avoid buying additional tonics or powders from unknown sources without checking whether they are needed.",
          "Follow the food and routine guidance that costs little, such as timely meals, regular sleep, suitable walking and reduced tobacco or alcohol use.",
          "Keep receipts and reports in one file, review expenses at follow up and ask whether each continuing item is still necessary.",
        ],
      },
    ],
  },
  {
    title: "Choosing an Ayurvedic Hospital Wisely",
    groups: [
      {
        sub: "Questions to Ask",
        points: [
          "Ask what the proposed plan aims to achieve, which symptoms or tests will be tracked and when you should expect the first proper review.",
          "Check that medicines are clearly labelled, instructions are understandable and serious conditions are being monitored through suitable medical tests.",
          "Ask about side effects, food restrictions, interactions, total estimated charges and what to do if your condition does not improve.",
        ],
      },
      {
        sub: "Signs to Be Careful About",
        points: [
          "Be cautious about promises of guaranteed cure, pressure to pay large amounts immediately or advice to stop all modern medicines without medical discussion.",
          "Avoid unlabelled mixtures and secret remedies, since poor quality products may harm the liver, kidneys or other organs.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Emergency Care",
    groups: [
      {
        sub: "Do Not Wait for an OPD Date",
        points: [
          "Chest pain, severe breathlessness, fainting, seizure, sudden weakness of one side or slurred speech needs emergency medical attention without delay.",
          "Very low urine output, vomiting blood, black stools, severe abdominal pain or confusion also requires urgent hospital assessment, even if a free OPD date is near.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada Ayurvedic Hospital",
    groups: [
      {
        sub: "Moradabad Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, with contact number 9410447000 for visit related enquiries.",
          "A vaidya is available on Sundays at this branch, so please call before coming to confirm availability and timing.",
        ],
      },
      {
        sub: "Main Branch in Bilari",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, with contact number 8126364606.",
          "Consultation hours are 10:00 AM to 2:00 PM daily, and families from Moradabad and surrounding areas can plan their visit accordingly.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is free consultation available?",
    a: "Yes, on the 15th of every month. Please call to confirm.",
  },
  {
    q: "Are medicines and tests also free?",
    a: "Do not assume so. Ask about charges before your visit.",
  },
  {
    q: "What is the total treatment cost?",
    a: "It depends on your condition and plan. Request an estimate.",
  },
  {
    q: "What should I bring?",
    a: "Bring old reports, prescriptions, current medicines and notes about your symptoms.",
  },
  {
    q: "Are tests available at the hospital?",
    a: "Yes, pathology support includes blood and urine testing.",
  },
  {
    q: "Is inpatient admission available?",
    a: "Please contact the hospital to confirm availability and charges.",
  },
  {
    q: "Can I continue my current medicines?",
    a: "Do not stop them without advice from the prescriber.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 9410447000 or 8126364606, or use the website appointment page.",
  },
];

export default function BalpradaAffordableAyurvedicHospital() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Affordable Ayurvedic Hospital in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Balprada Ayurvedic Hospital for Families in Moradabad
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
                Book a Consultation at Balprada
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