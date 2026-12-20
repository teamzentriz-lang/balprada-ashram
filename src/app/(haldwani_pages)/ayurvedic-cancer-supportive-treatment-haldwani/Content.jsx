import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Is this treatment for the cancer itself?",
    a: "No, it is supportive care for strength, diet, routine and emotional balance alongside medical treatment.",
  },
  {
    q: "What does the supportive plan include?",
    a: "It covers strength and recovery, diet guidance, stress support and regular consultation.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Should I tell my oncology team?",
    a: "Yes, share every medicine and routine suggestion with them.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD is available on the 15th of every month, from 10:00 AM to 2:00 PM.",
  },
  {
    q: "What should I carry to the first visit?",
    a: "Bring treatment summaries, recent reports, prescriptions and current medicines.",
  },
  {
    q: "Are tumour marker tests available?",
    a: "No, the lab lists general blood and urine tests, and no tumour markers.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
];

const sections = [
  {
    title: "Understanding Ayurvedic Cancer Supportive Treatment for Haldwani Patients",
    items: [
      "Families in Haldwani who search for ayurvedic cancer supportive treatment are usually looking for practical help with weakness, appetite, sleep and emotional strain, and they want to know what the care actually looks like from the first call to the follow-up visit.",
      "Cancer needs diagnosis, treatment planning and ongoing care from qualified oncology specialists, so supportive Ayurvedic care should only be considered alongside that treatment and never in place of it.",
      "Balprada Ayurvedic Hospital & Research Center offers Cancer Supportive Care, which the website describes as personalized Ayurvedic support for strength, nutrition, routine and quality of life.",
      "The website states that this care is planned responsibly alongside the patient's primary medical treatment, and this page follows the same approach.",
      "This guide walks through the supportive treatment plan step by step, so Haldwani families know what to prepare, what to ask and what to expect.",
      "No cure, tumour control or guaranteed result is promised, and nothing here replaces the advice of the oncology team.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    items: [
      "Balprada brings 35 years of experience in natural Ayurvedic care, with disciplined routines and a service-first spirit.",
      "Care combines consultation, in-house herbal medicines, diet discipline, yoga, naturopathy, panchakarma, meditation and physiotherapy in a peaceful ashram environment.",
      "The ashram and clinic stay open seven days a week, with consultation timing from 10:00 AM to 2:00 PM.",
      "Balprada Pathology Lab offers blood, urine and diagnostic testing support, so reports can be reviewed within the same care journey.",
      "Treatment areas include kidney, liver and digestive care, cancer supportive care, heart, diabetes, thyroid and women's wellness.",
    ],
  },
  {
    title: "What Supportive Treatment Means at Balprada",
    items: [
      "Supportive treatment aims to help the patient feel stronger, eat better, rest well and stay emotionally steady while the main medical treatment continues.",
      "It is not described on the website as a treatment for the disease itself, and no claim is made about shrinking, stopping or curing any cancer.",
      "The focus stays on four areas, which are strength and recovery, diet guidance, stress support and regular consultation.",
      "Current oncology treatment, medicines and scheduled scans are respected, and the supportive plan is built around them.",
    ],
  },
  {
    title: "Step One: Preparing Before the First Contact",
    items: [
      "Collect diagnosis papers, treatment summaries, recent reports and the full list of current medicines in one folder.",
      "Note the current stage of treatment, such as ongoing sessions, recovery after a procedure or a break between cycles, because supportive needs change with each stage.",
      "Write down the main daily difficulties, such as tiredness, poor appetite, disturbed sleep or low mood, so the consultation stays focused.",
      "Ask the oncology team whether they have any advice about food, activity or herbal products, and carry that advice to the consultation.",
    ],
  },
  {
    title: "Step Two: Making Contact and Booking",
    items: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch, or use WhatsApp, email or the appointment form on the website.",
      "In the appointment form, choose the preferred branch and the health concern, then submit the request.",
      "The website does not state a confirmation time, so ask the team how and when the appointment will be confirmed.",
      "Mention at the start that the patient is under cancer treatment, so the team can plan the consultation with the right care and attention.",
    ],
  },
  {
    title: "Step Three: The First Consultation",
    items: [
      "The care team listens to the patient's concern, the stage of treatment and how the patient has been feeling recently.",
      "Symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before any Ayurvedic guidance is suggested.",
      "Diagnostic reports may be reviewed where relevant, so the supportive plan is based on the complete picture.",
      "The team explains the suggested next steps, the follow-up schedule and which supportive facilities may suit the patient.",
      "Families are encouraged to ask questions openly so that expectations stay realistic from the beginning.",
    ],
  },
  {
    title: "Step Four: Building the Supportive Plan",
    items: [
      "The plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, depending on the individual patient.",
      "Any medicine or product suggested should be shared with the oncology team, so that everyone treating the patient has the same information.",
      "The plan is kept simple enough for the family to follow every day, since a plan that is too complicated is hard to keep up during treatment.",
    ],
  },
  {
    title: "Strength and Recovery Support",
    items: [
      "Guided routines and nutrition support energy and recovery, which matters when treatment leaves the patient tired or weak.",
      "Routine guidance covers rest, gentle activity and daily timing, planned with the current treatment schedule in mind.",
      "Patients should report any new tiredness, dizziness or weakness promptly rather than waiting for the next scheduled visit.",
    ],
  },
  {
    title: "Diet Guidance for Supportive Care",
    items: [
      "Diet guidance is simple, easy to digest and adapted to each patient's condition.",
      "Food timing, meal size and food choices are discussed during consultation, and the advice depends on how the patient is feeling.",
      "Families should not copy a food chart from another patient or from the internet, since needs differ widely during treatment.",
      "Any food advice from the oncology team should be shared at the consultation, so both sets of guidance fit together.",
    ],
  },
  {
    title: "Stress Support and Emotional Steadiness",
    items: [
      "A calm setting, counselling and routine support help patients and families stay emotionally steady during a stressful period.",
      "Patients can speak openly about fear, sleep trouble and low mood without feeling rushed.",
      "Family members are welcome to share their own worries, since caregivers carry a heavy emotional load too.",
    ],
  },
  {
    title: "Supportive Facilities That May Be Suggested",
    blocks: [
      {
        h: "Yoga",
        items: [
          "Yoga supports balance across body, mind and breath, and gentle practice may be suggested where the patient is able.",
          "Any activity should be discussed with the oncology team when the patient is under active treatment.",
        ],
      },
      {
        h: "Meditation",
        items: [
          "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
          "Short, simple sessions are usually easier for patients who tire quickly.",
        ],
      },
      {
        h: "Naturopathy",
        items: [
          "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
          "These practices are added only where suitable for the patient's condition.",
        ],
      },
      {
        h: "Physiotherapy and Panchakarma",
        items: [
          "Physiotherapy supports safe movement, mobility and strength alongside the wider plan.",
          "Panchakarma is planned according to individual assessment and added only where suitable, since not every patient is fit for every therapy.",
        ],
      },
    ],
  },
  {
    title: "Working Together With the Oncology Team",
    items: [
      "Keep the oncology team informed about every Ayurvedic medicine, herb or supplement the patient takes.",
      "Never change, pause or skip any oncology treatment, scan or follow-up because of the supportive plan.",
      "Share the supportive plan's food and routine advice with the oncology team, and ask whether anything should be adjusted.",
      "If the two sets of advice ever seem to conflict, follow the oncology team's advice and ask the Balprada team to adjust the supportive plan.",
    ],
  },
  {
    title: "Tests Available at Balprada Pathology Lab",
    items: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support for a more complete care journey.",
      "Complete Blood Count gives a core blood profile covering haemoglobin, red cells, white cells and platelets.",
      "Kidney Function Test and Liver Function Test offer key markers that help the care team review overall health.",
      "Vitamin B12 and Vitamin D testing supports assessment of fatigue and nutritional status.",
      "Tumour marker or cancer-specific tests are not listed on the website, so the oncology team remains the source for those investigations.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
    ],
  },
  {
    title: "Follow-Up and Regular Consultation",
    items: [
      "Regular consultation helps the team observe progress and adjust supportive care as the patient's needs change.",
      "Needs can change quickly during treatment, so the family should ask how often reviews are expected and how to reach the team between visits.",
      "Bring new reports and any changes in oncology treatment to each follow-up.",
    ],
  },
  {
    title: "Urgent Signs That Need Hospital Care First",
    items: [
      "High fever, severe pain, uncontrolled vomiting or inability to drink fluids needs immediate hospital attention.",
      "Sudden breathlessness, chest pain, bleeding or confusion is an emergency.",
      "Any serious change in condition during cancer treatment should be reported to the oncology team first.",
      "Balprada's website advises that emergency cases should use urgent medical care first, and the supportive plan can wait.",
    ],
  },
  {
    title: "Guidance for Caregivers",
    items: [
      "Keep all papers together and carry them to every visit, including the latest oncology summary.",
      "Watch for changes in appetite, energy, sleep and mood, and report them promptly.",
      "Plan travel from Haldwani carefully, with rest stops and comfort in mind.",
      "Look after your own rest and wellbeing too, since caring for a patient is demanding for the whole family.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    items: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the supportive plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, and patients under active treatment should choose the day that is easiest for them.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    items: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "The Moradabad Branch lists Sunday availability, so call before visiting to confirm the day and time.",
      "Travel distances and timings are not stated here, so check the route and plan the visit around the patient's strength and treatment schedule.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all treatment papers and the list of current medicines to the first visit.",
    ],
  },
  {
    title: "Questions to Ask Before Starting",
    items: [
      "How will supportive Ayurvedic care be coordinated with the current oncology treatment?",
      "Which food and routine changes are suitable at the present stage of treatment?",
      "How often will reviews take place, and what should be done if symptoms worsen between visits?",
      "Which supportive facilities are advised, and are they optional?",
    ],
  },
  {
    title: "Responsible Care and Important Cautions",
    items: [
      "Ayurvedic care at Balprada is supportive, and no cure, tumour control or guaranteed result is promised.",
      "Never stop or delay cancer treatment, scans or specialist follow-up, and change nothing without the oncology team's advice.",
      "Avoid anyone offering a guaranteed cancer result or a fixed package without seeing your reports.",
      "Do not start herbs or supplements on your own, since some products can interfere with treatment.",
    ],
  },

];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5">
      {items.map((item, i) => (
        <li key={i}>
          {Array.isArray(item) ? (
            <>
              <span className="font-semibold">{item[0]}</span> {item[1]}
            </>
          ) : (
            item
          )}
        </li>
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

export default function BalpradaCancerSupportiveTreatmentHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Cancer Supportive Treatment in Haldwani: A
              Step-by-Step Plan for Patients and Families
            </h1>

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