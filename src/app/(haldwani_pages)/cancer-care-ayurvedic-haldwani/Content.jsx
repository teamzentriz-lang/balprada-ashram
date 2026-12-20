import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Can Ayurveda cure cancer?",
    a: "No cure is promised, and Balprada offers supportive care alongside primary medical treatment.",
  },
  {
    q: "What does cancer supportive care include?",
    a: "It covers strength and recovery, diet guidance, stress support and regular consultation.",
  },
  {
    q: "Does Balprada have a branch in Haldwani?",
    a: "No, the branches are near Bilari and in Moradabad, Uttar Pradesh.",
  },
  {
    q: "Can I stop my cancer treatment?",
    a: "No, continue treatment and follow-up as advised by the oncology team.",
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
    q: "Are cancer tests available at the lab?",
    a: "The lab lists general blood and urine tests, and no tumour marker tests are listed.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 8126364606, use WhatsApp, or submit the appointment form on the website.",
  },
];

const sections = [
  {
    title: "Understanding Cancer Care Ayurvedic Support for Haldwani Patients",
    items: [
      "Families in Haldwani who search for cancer care ayurvedic support are usually facing a very difficult time, and they need information that is gentle, honest and responsible.",
      "Cancer needs diagnosis, treatment planning and ongoing care from qualified oncology specialists, so Ayurvedic care should be considered only as supportive care and never as a replacement for primary medical treatment.",
      "Balprada Ayurvedic Hospital & Research Center offers Cancer Supportive Care, described as sensitive Ayurvedic support for strength, diet, energy and emotional balance during serious illness.",
      "The website states that this care is planned responsibly alongside the patient's primary medical treatment, and this page follows the same approach.",
      "Balprada has no branch in Haldwani, so this guide also explains how families can plan a consultation at the Bilari and Moradabad branches in Uttar Pradesh.",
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
    title: "How Balprada Approaches Cancer Supportive Care",
    items: [
      "The approach is personalized Ayurvedic care focused on strength, nutrition, routine and quality of life.",
      "Care is planned alongside the patient's primary medical treatment, and the website does not describe it as a replacement for that treatment.",
      "Before any guidance is suggested, symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered together.",
      "Diagnostic reports may be reviewed where relevant, so supportive guidance is based on the complete health picture.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "Progress is reviewed regularly, so guidance stays practical and responsible as the patient's needs change.",
    ],
  },
  {
    title: "The Four Supportive Care Areas Listed on the Website",
    blocks: [
      {
        h: "Strength and Recovery",
        items: [
          "Guided routines and nutrition support energy and recovery, which matters when treatment leaves the patient tired or weak.",
          "Routine guidance is personal and is planned with the patient's current treatment in mind.",
        ],
      },
      {
        h: "Diet Guidance",
        items: [
          "Diet guidance is simple, easy to digest and adapted to each patient's condition.",
          "Food timing and food choices are discussed during consultation, and families should not copy a food chart from another patient.",
        ],
      },
      {
        h: "Stress Support",
        items: [
          "A calm setting, counselling and routine support help with emotional steadiness during a stressful period.",
          "Patients and family members can discuss worries openly during consultation.",
        ],
      },
      {
        h: "Regular Consultation",
        items: [
          "Regular reviews help the care team adjust supportive care as the patient's needs change.",
          "Follow-up gives families a steady point of contact throughout the journey.",
        ],
      },
    ],
  },
  {
    title: "Why Supportive Care Matters During Serious Illness",
    items: [
      "Serious illness and its treatment can affect appetite, energy, sleep and mood, and supportive care aims to make daily life more manageable.",
      "Quality of life is an important part of care, so comfort, routine and emotional balance receive attention alongside physical strength.",
      "Families often feel overwhelmed, and a clear, calm plan for food and routine can help them feel more prepared.",
      "Supportive care works best when the oncology team and the Ayurvedic care team are both aware of what the patient is taking.",
      "Honest communication about current treatment helps keep the supportive plan safe and suitable.",
    ],
  },
  {
    title: "Warning Signs That Need Urgent Medical Care First",
    items: [
      "High fever, severe pain, uncontrolled vomiting or inability to drink fluids needs immediate hospital attention.",
      "Sudden breathlessness, chest pain, bleeding or confusion is an emergency.",
      "Any serious change in condition during cancer treatment should be reported to the treating oncology team first.",
      "Do not wait for an Ayurvedic appointment when urgent symptoms appear, and go to the nearest hospital.",
      "Balprada's website advises that emergency cases should use urgent medical care first.",
    ],
  },
  {
    title: "Tests Available at Balprada Pathology Lab",
    items: [
      "Balprada Pathology Lab provides reliable blood, urine and diagnostic testing support for a more complete care journey.",
      "Complete Blood Count gives a core blood profile covering haemoglobin, red cells, white cells and platelets.",
      "Kidney Function Test and Liver Function Test offer key markers that help the care team review overall health during supportive care.",
      "Vitamin B12 and Vitamin D testing supports assessment of fatigue and nutritional status.",
      "Diabetes Profile, Lipid Profile and Urine Routine and Microscopy are also listed for a broader review.",
      "Cancer-specific or tumour marker tests are not listed on the website, so the oncology team remains the source for those investigations.",
      "Report time and price are not listed on the website, so call the lab to confirm both before visiting.",
    ],
  },
  {
    title: "Supportive Facilities Alongside the Care Plan",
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
          "Guided meditation and breath awareness support emotional steadiness, restorative rest and a calmer journey.",
          "Short, simple sessions are often easier for patients who tire quickly.",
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
          "Physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
          "Panchakarma is planned according to individual assessment and added only where suitable, since not every patient is fit for every therapy.",
        ],
      },
    ],
  },
  {
    title: "What the First Consultation Usually Covers",
    items: [
      "The care team listens to the patient's concern, the stage of treatment and how the patient has been feeling recently.",
      "Medical history, current oncology treatment and all current medicines are reviewed before any Ayurvedic guidance is suggested.",
      "Recent reports and treatment summaries are read carefully where they are available.",
      "Food habits, appetite, sleep, stress and daily routine are discussed, since these shape the supportive plan.",
      "The team explains the suggested next steps, the follow-up schedule and which supportive facilities may suit the patient.",
      "Families are encouraged to ask questions openly so that expectations stay realistic.",
    ],
  },
  {
    title: "Care Process From First Visit to Follow-Up",
    items: [
      "Step one is consultation, where the care team reviews the concern, history, reports and current treatment before suggesting the next care step.",
      "Step two is the supportive plan, built around strength, diet, routine and emotional balance where suitable.",
      "Step three is supportive facilities such as yoga, meditation, naturopathy and pathology support.",
      "Step four is regular consultation, which helps the team observe progress and adjust guidance as needs change.",
      "Because needs can change quickly during treatment, regular follow-up is central to this kind of care.",
    ],
  },
  {
    title: "Guidance for Caregivers and Family Members",
    items: [
      "Keep all hospital papers, treatment summaries, prescriptions and recent reports together in one folder, and carry them to every consultation.",
      "Share the full list of current medicines and doses with the care team, and never change them without the advice of the oncology team.",
      "Tell the oncology team about any herbal or Ayurvedic product the patient is taking, so everyone has the same information.",
      "Watch for changes in appetite, energy, sleep and mood, and report them promptly.",
      "Look after your own rest and wellbeing too, since caring for a patient is demanding for the whole family.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    items: [
      "Balprada offers a free OPD consultation on the 15th of every month, which helps families understand the supportive care plan before deciding.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients should call before visiting to confirm branch-specific availability.",
      "The website does not state free medicines, tests or therapies, so ask the team what is included.",
      "The clinic is open on other days as well, so families who cannot reach on the 15th can call and ask about a convenient day.",
      "Patients who are weak or under active treatment should plan travel carefully and not wait for a free OPD date if symptoms worsen.",
    ],
  },
  {
    title: "Planning the Journey From Haldwani",
    items: [
      "Balprada has two branches in Uttar Pradesh, the Main Branch near Bilari in Moradabad district and the Moradabad Branch.",
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch before travelling, since availability can differ by branch.",
      "Travel distances and timings are not stated here, so check the route and plan the visit on a day that suits the patient's strength and treatment schedule.",
      "Ask the team about follow-up arrangements in advance, so regular review can be planned realistically from Haldwani.",
      "Bring a family member, all treatment papers and the list of current medicines to the first visit.",
    ],
  },
  {
    title: "Questions to Ask Before Starting Supportive Care",
    items: [
      "How will supportive Ayurvedic care be coordinated with the current oncology treatment?",
      "Which food and routine changes are suitable at the present stage of treatment?",
      "How often will reviews take place, and what should be done if symptoms worsen between visits?",
      "Which supportive facilities are advised, and are they optional?",
      "What should be shared with the oncology team about the supportive plan?",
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

export default function BalpradaCancerCareHaldwani() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Cancer Care Ayurvedic in Haldwani: Supportive Care for Strength,
              Diet and Emotional Balance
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