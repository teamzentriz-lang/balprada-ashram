import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

function ConsultationCta() {
  return (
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
              Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari,
              District Moradabad, Uttar Pradesh 244415
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-1 shrink-0 text-black" />
          <div>
            <p className="font-semibold">Moradabad Branch</p>
            <p className="text-black">
              F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar
              Pradesh 244001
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
  );
}
const faqs = [
  {
    q: "What is an Ayurvedic second opinion?",
    a: "It is another consultation about your existing health concern from an Ayurvedic perspective.",
  },
  {
    q: "Should I stop current medicines before visiting?",
    a: "No. Continue them unless your prescribing clinician advises a change.",
  },
  {
    q: "Are old reports needed?",
    a: "Yes, bring both recent and earlier records for comparison.",
  },
  {
    q: "Can it replace a cancer specialist opinion?",
    a: "No. It can only add supportive guidance.",
  },
  {
    q: "Can a relative visit with reports only?",
    a: "Ask first. The patient usually needs to be assessed directly.",
  },
  {
    q: "Is an online second opinion available?",
    a: "The website does not offer online consultation.",
  },
  {
    q: "Will Ayurvedic treatment be necessary afterwards?",
    a: "No. You can ask questions and decide after considering the advice.",
  },
  {
    q: "How do I book?",
    a: "Call 8126364606 or 9410447000, or use the appointment page.",
  },
];

const sections = [
  {
    title: "Make Your Next Health Decision With Clarity",
    items: [
      "A new diagnosis, a long list of medicines or slow progress can leave patients and families unsure about which step to take next and what Ayurveda can realistically add.",
      "An ayurvedic second opinion in Moradabad gives you time to review your history, reports, food habits and daily routine, and to ask questions before starting or changing supportive care.",
      "Balprada Ayurvedic Hospital and Research Center offers consultation with diet guidance and Ayurvedic care, and you can request an appointment at the main branch or the Moradabad branch.",
      "An Ayurvedic view does not replace a specialist medical opinion, and prescribed medicines, surgery or other planned treatment should not be stopped or delayed because of it.",
    ],
  },
  {
    title: "What a Second Opinion Means",
    blocks: [
      {
        h: "Another Look at Your Case",
        items: [
          "A second opinion is a fresh assessment of the same health problem, using your earlier findings along with a new discussion about symptoms, goals and concerns.",
          "It may confirm the plan you already have, raise a question worth checking, or suggest supportive changes in diet, sleep and activity.",
          "Seeking one is not a complaint against anyone, because important health decisions deserve careful thought and a clear understanding of the choices.",
        ],
      },
      {
        h: "Medical and Ayurvedic Opinions",
        items: [
          "A question about diagnosis, scan findings, surgery or cancer treatment should go to a qualified specialist in that field, who can review the evidence in detail.",
          "An Ayurvedic consultation is better suited to discussing digestion, strength, routine, food choices and whether traditional support is appropriate beside current care.",
        ],
      },
    ],
  },
  {
    title: "When a Second Opinion May Help",
    blocks: [
      {
        h: "Unclear Diagnosis or Plan",
        items: [
          "Consider another view if you do not understand your diagnosis, have received conflicting advice or cannot tell what each medicine is meant to do.",
          "Symptoms that continue despite treatment also deserve review, since the diagnosis, dose, adherence or another illness may need attention.",
        ],
      },
      {
        h: "Long Term Conditions",
        items: [
          "People living with diabetes, fatty liver, kidney disease, joint pain or digestive trouble may want help building a routine they can follow for months.",
          "Balprada lists kidney care, liver and digestive care, heart and metabolic health, diabetes and thyroid, women wellness and cancer support among its treatment areas.",
        ],
      },
      {
        h: "Before a Major Decision",
        items: [
          "Before a long course of herbs, a Panchakarma therapy or a strict diet, ask whether it is safe for your age, strength and test results.",
          "If surgery or urgent treatment has been advised, ask the treating team how long you can safely wait before collecting more opinions.",
        ],
      },
    ],
  },
  {
    title: "When Not to Wait",
    blocks: [
      {
        h: "Emergency Warning Signs",
        items: [
          "Chest pain, severe breathlessness, fainting, sudden weakness of one side, difficulty speaking or a seizure needs emergency hospital care immediately.",
          "Heavy bleeding, black stools, severe abdominal pain, confusion, very little urine or high fever with weakness should not wait for an OPD visit.",
          "A second opinion is meant for planned decisions, so never postpone first aid or emergency treatment in order to discuss Ayurveda.",
        ],
      },
      {
        h: "Time Sensitive Illness",
        items: [
          "Cancer, a fast worsening kidney problem, a fracture, a serious infection or a pregnancy complication requires timely medical care from the right specialist.",
          "Supportive Ayurvedic advice can be discussed alongside that care, once the treating team knows what is being taken.",
        ],
      },
    ],
  },
  {
    title: "Documents to Bring",
    blocks: [
      {
        h: "Reports and Summaries",
        items: [
          "Carry recent blood and urine tests, ultrasound or scan reports, biopsy findings, discharge summaries and older results that show how things have changed.",
          "Arrange papers by date, keep originals safe and bring images or discs when a scan is central to the question.",
        ],
      },
      {
        h: "Medicines and History",
        items: [
          "List every tablet, injection, inhaler, herbal product and supplement with its dose and timing, or bring the packets for checking.",
          "Mention allergies, past operations, pregnancy, breastfeeding, family history, tobacco or alcohol use and any side effect from earlier medicines.",
        ],
      },
      {
        h: "A Short Health Diary",
        items: [
          "Note when the problem began, what makes it better or worse, and how appetite, bowel habit, sleep and energy have changed.",
          "Patients with diabetes or high blood pressure can bring home readings, which show patterns that a single visit may miss.",
        ],
      },
    ],
  },
  {
    title: "Questions to Ask During the Visit",
    blocks: [
      {
        h: "About Your Condition",
        items: [
          "Ask what may be causing the symptoms, how certain the assessment is and whether any finding suggests you should see another specialist.",
          "Ask which changes would mean the plan is not working, and what you should do if symptoms suddenly become worse.",
        ],
      },
      {
        h: "About the Suggested Care",
        items: [
          "Ask what each herb or therapy aims to do, what evidence supports it, what risks it carries and how long it should be tried.",
          "Check whether it can interact with your current medicines or affect the kidneys, liver, sugar level, blood pressure or bleeding.",
          "Ask about the likely cost of consultation, medicines, tests and therapies before agreeing, because no standard price list appears on the website.",
        ],
      },
    ],
  },
  {
    title: "How the Consultation Approach Works",
    blocks: [
      {
        h: "History and Individual Assessment",
        items: [
          "Ayurveda considers digestive strength, body constitution, daily habits and disease pattern, so two people with the same diagnosis may receive different advice.",
          "Share what matters most to you, such as better sleep, comfortable digestion, more energy or a clear answer about a proposed therapy.",
        ],
      },
      {
        h: "Diet and Daily Routine",
        items: [
          "Guidance may cover meal timing, suitable foods, activity and rest, adjusted to work, household duties, budget and any restrictions already advised.",
          "Restrictive diets can harm children, older adults, pregnant women and people with weakness or kidney disease, so their needs require special care.",
        ],
      },
      {
        h: "Supportive Therapies and Facilities",
        items: [
          "The hospital lists Panchakarma, yoga, naturopathy, meditation, physiotherapy and a pathology lab, but not every person needs or can safely use each service.",
          "Panchakarma suitability is decided after individual assessment, and you should report heart disease, anaemia, pregnancy, recent surgery or serious weakness first.",
        ],
      },
    ],
  },
  {
    title: "Comparing Two Opinions",
    blocks: [
      {
        h: "If the Advice Matches",
        items: [
          "Agreement can give confidence, but still confirm your follow up date, monitoring tests and the signs that need earlier attention.",
        ],
      },
      {
        h: "If the Advice Differs",
        items: [
          "Write both views side by side and ask what information, assumption or test explains the difference between them.",
          "Do not combine two sets of medicines on your own, because duplication or interaction can cause avoidable harm.",
          "When a serious decision remains unclear, another specialist review is reasonable, provided it does not delay urgent treatment.",
        ],
      },
      {
        h: "Share the Outcome",
        items: [
          "Tell your regular treating team about the advice received, so that monitoring and medicine changes happen safely and in one shared plan.",
          "Keep a written copy of suggestions, including the dose, duration and next review date for anything you choose to follow.",
        ],
      },
    ],
  },
  {
    title: "Involving Your Family",
    blocks: [
      {
        h: "Support Without Pressure",
        items: [
          "A trusted relative can help collect records, note answers and remember instructions, especially for an elderly or very worried patient.",
          "The patient should still be able to speak privately and take part in decisions according to personal values and understanding.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada Ayurvedic Hospital",
    blocks: [
      {
        h: "Branch Details and Timings",
        items: [
          "Main branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, phone 8126364606, daily 10:00 AM to 2:00 PM.",
          "Moradabad branch: F-19, Sector-13, New Moradabad, Delhi Road, phone 9410447000, with vaidya availability on Sundays, so please call before visiting.",
        ],
      },
      {
        h: "Appointment Steps",
        items: [
          "Use the appointment request form with your details, preferred branch and health concern, or contact the hospital by phone or WhatsApp before travelling.",
          "Mention that you want your earlier reports reviewed, so you can ask whether anything else is needed for the visit.",
          "A free OPD consultation is offered on the 15th of every month, though you should confirm any charges for medicines or tests.",
        ],
      },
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

export default function BalpradaSecondOpinionMoradabad() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Second Opinion in Moradabad
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                blocks={section.blocks}
              />
            ))}

            <ConsultationCta />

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