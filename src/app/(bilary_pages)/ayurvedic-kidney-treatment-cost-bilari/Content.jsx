import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "What is the cost of ayurvedic kidney treatment in Bilari?",
    a: "It varies with your condition, tests, medicines and follow-up. Contact Balprada with your reports for a personalised estimate.",
  },
  {
    q: "Is consultation free at Balprada?",
    a: "Free OPD consultation is available on the 15th of every month. Confirm other charges before your visit.",
  },
  {
    q: "Are kidney tests included in the treatment cost?",
    a: "Do not assume so. Ask the laboratory for the price, preparation and reporting time of each test.",
  },
  {
    q: "What should I bring to my first visit?",
    a: "Bring recent reports, earlier prescriptions, current medicines and a short note of your symptoms.",
  },
  {
    q: "Can Ayurvedic treatment replace dialysis?",
    a: "No. Do not stop or delay dialysis without the advice of your treating kidney specialist.",
  },
  {
    q: "How long does treatment continue?",
    a: "The duration depends on individual assessment, progress and follow-up, so no fixed period applies to everyone.",
  },
  {
    q: "Is financial support available?",
    a: "Jan Sewa includes free and subsidised care for underprivileged patients. Ask the team about eligibility.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call or WhatsApp 8126364606, or use the appointment page on balpradaindia.com.",
  },
];

const sections = [
  {
    title: "Understanding Kidney Treatment Cost in Bilari",
    items: [
      "Ayurvedic kidney treatment cost can differ widely from one patient to another because the concern, medical history, existing reports, daily routine and level of follow-up needed are rarely the same.",
      "Balprada Ayurvedic Hospital & Research Center does not publish a fixed price for kidney care on its website, so patients should request an estimate after sharing their health details.",
      "A single figure quoted without reviewing reports may be misleading, as it cannot account for the tests, medicines, supportive services or review visits that your situation may require.",
      "Families should think about the complete care journey, including consultation, investigations, medicines, travel, dietary changes and repeat visits, instead of judging affordability from the first payment alone.",
      "Asking clear questions at the beginning helps you plan your budget, avoid confusion later and decide on the next step with greater confidence and fewer surprises.",
    ],
  },
  {
    title: "Kidney Concerns Supported at Balprada",
    blocks: [
      {
        h: "Kidney Failure",
        items: [
          "Reduced kidney function needs careful assessment, diet support and continuous monitoring, which means the overall expense is usually linked to how closely and how long the condition must be followed.",
          "Patients with kidney failure should continue their existing medical treatment, as Ayurvedic guidance is supportive care and should never be treated as a reason to stop essential therapy.",
        ],
      },
      {
        h: "Kidney Stones",
        items: [
          "Ayurvedic consultation for kidney stones focuses on urinary comfort, hydration routines and dietary discipline, with the plan shaped around your symptoms, history and any available diagnostic reports.",
          "Severe pain, fever, vomiting or difficulty passing urine needs urgent medical attention first, because some stone-related complications cannot safely wait for a routine consultation.",
        ],
      },
      {
        h: "Swelling",
        items: [
          "Persistent swelling in the feet, legs or face may need kidney, liver and metabolic assessment, so the evaluation can sometimes extend beyond kidney-related tests alone.",
          "Tell the care team when the swelling began, whether it is increasing and which medicines you take, since these details can influence the advice and follow-up you receive.",
        ],
      },
      {
        h: "Diabetes-Related Kidney Concern",
        items: [
          "Kidney stress linked to diabetes is approached through diet, sugar control and regular follow-up, making long-term consistency an important part of both care and financial planning.",
          "Patients may need to keep track of blood sugar as well as kidney markers, so it is sensible to ask which investigations should be repeated and how often.",
        ],
      },
    ],
  },
  {
    title: "Key Factors That Affect Treatment Cost",
    blocks: [
      {
        h: "Condition and Stage",
        items: [
          "A recently noticed urinary complaint and a long-standing decline in kidney function call for very different levels of attention, which can change the number of visits and tests involved.",
          "Additional concerns such as diabetes, high blood pressure, liver problems or general weakness may widen the care plan and therefore affect the total amount a family spends.",
        ],
      },
      {
        h: "Medicines and Duration",
        items: [
          "The care plan may include Ayurvedic medicines, and their cost can depend on what is advised after assessment, how long they are continued and whether the plan changes later.",
          "Ask whether the quoted amount covers medicines for a week, a month or another period, because comparing estimates for different durations can easily create a wrong impression.",
        ],
      },
      {
        h: "Supportive Facilities",
        items: [
          "Yoga, meditation, naturopathy, physiotherapy and Panchakarma are among the facilities at Balprada, but every service is not automatically necessary or suitable for every kidney patient.",
          "Request the charge for each recommended service separately, and confirm that it is appropriate for your kidney condition before agreeing to add it to your care plan.",
        ],
      },
    ],
  },
  {
    title: "Diagnostic Tests and Their Role",
    items: [
      "A Kidney Function Test (KFT) looks at key renal markers used for kidney-health assessment and ongoing monitoring, giving the care team a clearer picture than symptoms alone.",
      "Urine Routine and Microscopy examines the physical, chemical and microscopic features of a fresh urine sample, and it may be advised alongside blood-based kidney testing.",
      "A Diabetes Profile may be relevant for patients with blood sugar concerns, while other investigations can be suggested according to individual history, symptoms and previous findings.",
      "Balprada Pathology Lab asks patients to contact the laboratory to confirm the exact test, preparation, price and reporting time before visiting for any investigation.",
      "Carry recent reports with you, as they provide useful history and allow you to ask whether a particular test needs repeating now or can be reviewed later.",
    ],
  },
  {
    title: "How the Care Process Works",
    items: [
      "The journey begins with consultation, where your health concern, medical history, previous reports and current medicines are reviewed before the next care step is suggested.",
      "An Ayurvedic plan may then combine medicines, diet discipline and lifestyle correction where suitable, based on your individual condition rather than one standard package for everyone.",
      "Food habits, sleep, stress and daily routine are also considered, helping the guidance remain practical enough for the patient and family to follow consistently at home.",
      "Supportive facilities and pathology services may be included when appropriate, so ask which parts are recommended, which are optional and what each one is expected to add.",
      "Regular follow-up allows progress to be observed and guidance to be adjusted, which makes review visits an important item to include in your overall treatment budget.",
    ],
  },
  {
    title: "Free OPD and Jan Sewa Support",
    items: [
      "Free OPD consultation is available on the 15th of every month, offering patients from Bilari and nearby villages a useful opportunity to discuss their kidney concerns.",
      "The free offer applies to OPD consultation, so do not assume that medicines, laboratory tests or therapies are also free unless the team confirms this directly.",
      "Balprada's Jan Sewa work includes free and subsidised care for underprivileged patients, and families facing financial difficulty can ask about current eligibility and available support.",
      "Call before visiting to confirm timings, what documents to bring and whether any special arrangement applies on the day you plan to attend the hospital.",
      "Do not postpone urgent care while waiting for the free OPD day, since worsening symptoms or sharply abnormal reports require prompt medical attention whenever they occur.",
    ],
  },
  {
    title: "How to Get a Clear Cost Estimate",
    items: [
      "Share your main symptoms, known diagnosis, recent KFT and urine reports, other health conditions and a complete medicine list when you first contact the hospital.",
      "Ask for an itemised estimate that separates consultation, medicines, tests, supportive services and follow-up, making it easier to understand exactly where your money may go.",
      "Confirm the period covered by the estimate and ask what could cause it to change, such as new reports, different symptoms or a revised care plan.",
      "Check how medicines are supplied, how frequently review visits are expected and whether any charges are payable separately at the time of each visit.",
      "Note the information you receive and discuss it with your family, so that everyone understands the likely expenses and responsibilities before care begins.",
    ],
  },
  {
    title: "Visiting Balprada from Bilari",
    items: [
      "The Main Branch is at Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415, serving patients within the tehsil.",
      "Consultation timing at the Main Branch is 10:00 AM to 2:00 PM daily, and the ashram and clinic remain open throughout the week for guidance and follow-up.",
      "The Moradabad Branch is at F-19, Sector-13, New Moradabad, Delhi Road, Moradabad 244001, with Sunday availability that should be confirmed by phone before travelling.",
      "Patients can reach the Main Branch on 8126364606, by WhatsApp on the same number, or call the Moradabad Branch on 9410447000.",
      <>
        You may also use the website&apos;s appointment page or write to{" "}
        <a
          href="mailto:balpradaindia@gmail.com"
          className="text-blue-900 underline"
        >
          balpradaindia@gmail.com
        </a>
        , mentioning kidney care as your concern and your preferred branch.
      </>,
    ],
  },
  {
    title: "Why Families Consider Balprada",
    items: [
      "Balprada brings 35 years of experience in Ayurvedic care, with a tradition that began in 1991 and is rooted in the service values of Sw. Vaidya Vijay Pal Singh Ji.",
      "The hospital combines Ayurvedic guidance with diet support, lifestyle correction and follow-up, giving patients a structured way to work on daily habits over time.",
      "An ashram environment, in-house herbal medicines and supportive wellness facilities are part of the wider approach, subject to what is suitable for each individual patient.",
      "In-house pathology testing can support assessment and monitoring, helping patients keep consultation and many routine investigations connected within the same care journey.",
    ],
  },
  {
    title: "Important Safety Guidance for Kidney Patients",
    items: [
      "Do not stop dialysis, prescribed medicines or specialist follow-up on your own, and share any Ayurvedic plan with the medical team already managing your kidney condition.",
      "Seek emergency care for very low or no urine, breathlessness, chest pain, confusion, seizures, sudden swelling or severe weakness instead of waiting for an appointment.",
      "Avoid self-medication with herbs, powders or home remedies, because some substances can be harmful when kidney function is reduced or may interfere with other medicines.",
      "Follow individual advice on water, salt, potassium and protein, as general diet tips found online may be unsuitable or even risky for certain kidney patients.",
      "Ayurvedic care should be viewed as supportive guidance, and no treatment plan or price can guarantee recovery, reversal of damage or freedom from dialysis.",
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

export default function BalpradaKidneyCostBilari() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Kidney Treatment Cost in Bilari: What Patients and
              Families Should Know
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                blocks={section.blocks}
              />
            ))}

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