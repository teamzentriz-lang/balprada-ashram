import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "1. Can Ayurveda help in diabetes management?",
    a: "Ayurveda offers supportive care through medicines, diet and lifestyle guidance, which may help with long-term management when followed along with regular monitoring.",
  },
  {
    q: "2. Should I stop my allopathic medicines?",
    a: "No. Continue prescribed medicines and insulin unless your treating doctor advises otherwise.",
  },
  {
    q: "3. What are the OPD timings?",
    a: "OPD runs from 10:00 AM to 2:00 PM. Please call before visiting, especially for branch-specific availability.",
  },
  {
    q: "4. Is there a free consultation?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "5. Are blood tests available?",
    a: "Yes, Balprada Pathology Lab supports blood, urine and diagnostic testing.",
  },
  {
    q: "6. How often is follow-up needed?",
    a: "It depends on your condition. The team reviews reports, symptoms, food routine and medicine response over time.",
  },
];

const introPoints = [
  "Diabetes is a long-term condition that touches food habits, sleep, stress, physical activity and medicines. Many families in Kashipur are therefore looking for a structured, patient-friendly approach that supports blood sugar management without ignoring daily routine.",
  "Balprada Ayurvedic Hospital & Research Center brings 35 years of experience in Ayurvedic care. It offers diabetes consultation with Ayurvedic medicines, diet discipline, lifestyle correction and regular follow-up for patients from Kashipur and nearby areas.",
  "Care is planned around your complete health picture, not just one blood report, so the guidance stays practical, responsible and easy to follow at home.",
];

const sections = [
  {
    title: "Understanding Diabetes Through Ayurveda",
    blocks: [
      {
        h: "What Is Madhumeha?",
        items: [
          "In Ayurveda, diabetes is closely linked with the condition called Madhumeha, where the body's metabolism and the way it handles sweetness and fat become imbalanced over time.",
          "Ayurvedic care looks at digestion, daily routine, food quality, body type and stress together, because these factors strongly influence how the body uses energy.",
        ],
      },
      {
        h: "Common Signs That Need Attention",
        items: [
          "Frequent urination, unusual thirst, constant tiredness, slow-healing wounds, blurred vision and unexplained weight change are common reasons people seek a diabetes consultation.",
          "Tingling in the hands or feet, repeated skin or urinary infections and increased hunger may also be signs that blood sugar needs to be checked and reviewed carefully.",
        ],
      },
      {
        h: "Why Long-Term Attention Matters",
        items: [
          "Uncontrolled blood sugar over many years can affect the kidneys, eyes, heart and nerves, which is why regular monitoring and disciplined routines matter as much as medicines.",
          "Early consultation helps the care team understand your history, reports and current treatment before suggesting the next supportive step.",
        ],
      },
    ],
  },
  {
    title: "Why Patients from Kashipur Choose Balprada",
    blocks: [
      {
        h: "35 Years of Trusted Ayurvedic Care",
        items: [
          "Balprada has served patients for over three decades through consultation, Ayurvedic medicines, panchakarma and ashram-based healing, built on a tradition of seva and service-first values.",
          "Its work covers kidney, liver, cancer support, heart, diabetes, thyroid and women's wellness, so patients with more than one concern can discuss everything in one place.",
        ],
      },
      {
        h: "In-House Herbal Medicines",
        items: [
          "Balprada prepares its own Ayurvedic medicines, which supports quality control and consistency in the formulations used in treatment plans.",
          "Medicines are suggested only after consultation, based on the patient's condition, reports and current medication.",
        ],
      },
      {
        h: "A Complete Health Picture",
        items: [
          "The doctor reviews symptoms, medical history, current treatment, food habits, sleep, stress and daily routine before any Ayurvedic guidance is suggested.",
          "Previous prescriptions and diagnostic reports are reviewed where relevant, so the plan fits your situation instead of a one-size-fits-all approach.",
        ],
      },
      {
        h: "Pathology Lab Support",
        items: [
          "Balprada Pathology Lab provides blood, urine and diagnostic testing support, which helps the team review sugar-related details more clearly.",
          "Having testing and consultation connected makes follow-up smoother, especially for patients who need regular monitoring.",
        ],
      },
    ],
  },
  {
    title: "Our Approach to Diabetes Care",
    blocks: [
      {
        h: "Step 1: Detailed Consultation",
        items: [
          "Your first visit focuses on understanding your symptoms, how long you have had diabetes, family history, current medicines and lifestyle pressures.",
          "You are encouraged to ask questions openly, so you leave with a clear picture of the next steps.",
        ],
      },
      {
        h: "Step 2: Personalised Ayurvedic Plan",
        items: [
          "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, depending on what suits your condition.",
          "Every plan is individual. Age, body strength, digestion, other health issues and existing treatment are all considered before suggestions are made.",
        ],
      },
      {
        h: "Step 3: Food Discipline",
        items: [
          "Diet is a central part of diabetes care. Guidance focuses on regular meal timing, balanced portions and choosing foods that suit your digestion and routine.",
          "Patients are helped to build habits they can follow for the long term, instead of strict short-term restrictions that are hard to sustain.",
        ],
      },
      {
        h: "Step 4: Lifestyle Correction",
        items: [
          "Sleep timing, stress levels, physical activity and meal gaps are reviewed, because small daily improvements often make a big difference to metabolic balance.",
          "Simple, realistic changes are suggested so that working people, homemakers and senior citizens can all follow them comfortably.",
        ],
      },
      {
        h: "Step 5: Supportive Facilities",
        items: [
          "Depending on need, care may be supported by yoga, naturopathy, meditation, physiotherapy and panchakarma, each planned according to individual assessment.",
          "These facilities help build discipline, strength, calm and recovery alongside the main treatment plan.",
        ],
      },
      {
        h: "Step 6: Regular Follow-Up",
        items: [
          "Follow-up allows the team to review reports, symptoms, food routine and response to medicines over time.",
          "Guidance is adjusted as your progress changes, which keeps care practical and responsible.",
        ],
      },
    ],
  },
  {
    title: "Diet Guidance for Diabetes",
    items: [
      "Eat meals at fixed times and avoid long gaps followed by heavy meals, because irregular eating can make sugar levels harder to manage.",
      "Include whole grains, seasonal vegetables, pulses and fibre-rich foods in daily meals, and keep refined sugar, sweets, fried snacks and processed foods to a minimum.",
      "Prefer simple, freshly cooked home food, and discuss traditional foods and herbs with your consultant before adding them regularly, since suitability differs from person to person.",
      "Drink water through the day, avoid sugary drinks and keep dinner light and early to support better digestion and sleep.",
      "Balprada's organic food and herbal product range can be discussed during consultation if you wish to include them in your routine.",
    ],
  },
  {
    title: "Daily Routine and Lifestyle Support",
    items: [
      "Wake up and sleep at consistent times. Poor sleep and irregular schedules can affect appetite, energy and stress, all of which influence blood sugar.",
      "Walk or exercise daily as suggested for your age and strength, and take a short walk after meals if your health allows.",
      "Manage stress through breathing practices, meditation and quiet time, because long-term stress can make diabetes care more difficult.",
      "Monitor blood sugar as advised and keep a simple record of readings, meals and symptoms to share at follow-up visits.",
      "Look after your feet, skin and eyes with regular checks, and report any wound, numbness or vision change early.",
    ],
  },
  {
    title: "Yoga, Naturopathy and Meditation",
    items: [
      "Yoga supports balance across body, mind and breath, and helps patients build discipline, strength and calm.",
      "Naturopathy uses simple, nature-led practices and supportive routines that work with the body's natural healing capacity.",
      "Guided meditation and breath awareness support emotional steadiness and restorative rest, which is useful when daily stress affects your health.",
      "Physiotherapy can help patients maintain safe movement, mobility and strength alongside the wider care plan.",
    ],
  },
  {
    title: "Diabetes and Related Health Concerns",
    items: [
      "Diabetes often appears together with high blood pressure, weight gain, thyroid imbalance or kidney concerns, so these are reviewed together where needed.",
      "Balprada's Diabetes & Thyroid Care category also covers hypothyroidism, hyperthyroidism and metabolic and weight balance.",
      "Patients with diabetes-linked kidney concerns such as swelling or reduced kidney function can also explore the Kidney and Urinary Care services under the same roof.",
      "Heart and lifestyle care, including blood pressure and obesity, is also available, which helps families manage related concerns without visiting several centres.",
    ],
  },
  {
    title: "Who Can Consult Us?",
    items: [
      "People recently diagnosed with diabetes who want diet and lifestyle guidance along with Ayurvedic support.",
      "Patients living with diabetes for many years who want a regular review of routine, reports and medicines.",
      "Individuals with prediabetes, family history of diabetes or high-risk lifestyles who want early guidance.",
      "Patients who also have thyroid, weight, blood pressure or kidney concerns and prefer coordinated care.",
    ],
  },
  {
    title: "What to Bring for Your Consultation",
    items: [
      "Previous prescriptions, recent reports and details of all current medicines, including insulin or tablets if you use them.",
      "A clear note of your symptoms, how long you have had them and your usual diet routine.",
      "Recent blood sugar readings, such as fasting, post-meal or HbA1c, if available.",
    ],
  },
  
  
];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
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
    <section className="mb-12">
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

export default function BalpradaDiabetesKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Diabetes Ayurvedic Treatment in Kashipur: Personalised Care at
                Balprada
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Ayurvedic Support for Diabetes Management
              </h2>
              <Bullets items={introPoints} />
            </section>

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
                Book Your Diabetes Consultation
              </h2>

              <p className="mb-6 text-black">
                Call 8126364606 or WhatsApp to book your appointment at
                Balprada Ayurvedic Hospital &amp; Research Center.
              </p>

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
                      <a href="tel:8126364606" className="hover:underline">
                        8126364606
                      </a>
                      <span className="text-gray-400">|</span>
                      <a href="tel:9410447000" className="hover:underline">
                        9410447000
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