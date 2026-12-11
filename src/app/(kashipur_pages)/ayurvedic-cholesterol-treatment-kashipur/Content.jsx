import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "1. Can Ayurveda help manage high cholesterol?",
    a: "Ayurveda offers supportive care through medicines, diet and lifestyle guidance, which may help long-term management when followed with regular testing.",
  },
  {
    q: "2. Should I stop my cholesterol tablets?",
    a: "No. Continue prescribed medicines unless your treating doctor advises otherwise.",
  },
  {
    q: "3. Is a lipid profile test available?",
    a: "Yes, Balprada Pathology Lab offers a Lipid Profile test. Please call to confirm preparation, price and reporting time.",
  },
  {
    q: "4. What are the OPD timings?",
    a: "OPD runs from 10:00 AM to 2:00 PM. Please call before visiting, especially for branch-specific availability.",
  },
  {
    q: "5. Is there a free consultation?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "6. How often is follow-up needed?",
    a: "It depends on your condition. The team reviews reports, symptoms, food routine and medicine response over time.",
  },
];

const introPoints = [
  "High cholesterol often causes no symptoms, so many people in Kashipur discover it only through a routine blood test. Food habits, low activity, stress, poor sleep, weight gain and family history all influence cholesterol levels over time.",
  "Balprada Ayurvedic Hospital & Research Center brings 35 years of experience in Ayurvedic care. Cholesterol concerns are supported through consultation, Ayurvedic medicines, diet guidance, lifestyle correction and regular follow-up under the Heart and Lifestyle Care category.",
  "Care is planned around your whole health picture, including reports, current medicines and daily routine, so the guidance remains practical, responsible and easy to follow at home.",
];

const sections = [
  {
    title: "Understanding High Cholesterol",
    blocks: [
      {
        h: "What Is Cholesterol and Why Does It Matter?",
        items: [
          "Cholesterol is a fatty substance the body needs in small amounts, but excess \"bad\" cholesterol (LDL) and high triglycerides can build up in blood vessels and increase long-term cardiovascular risk.",
          "In Ayurvedic thinking, such imbalance is linked with weak digestion, excess fat build-up (medas) and a heavy, inactive lifestyle, which is why food and routine are given so much importance.",
        ],
      },
      {
        h: "Common Reasons for Raised Cholesterol",
        items: [
          "Frequent fried foods, sweets, bakery items, ghee-heavy or oily meals, late-night eating and irregular meal timings are the most common daily-life contributors.",
          "Sedentary work, lack of exercise, excess weight, uncontrolled diabetes, thyroid imbalance and long-term stress can also push lipid levels in the wrong direction.",
        ],
      },
      {
        h: "Why Early Attention Is Important",
        items: [
          "Since symptoms are rarely visible, a lipid profile test is the clearest way to know where you stand, especially if you are over 30 or have diabetes, high blood pressure or a family history of heart problems.",
          "Early guidance on food and routine gives more room to manage cholesterol sensibly before it becomes a bigger health concern.",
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
          "Balprada has served patients for over three decades through consultation, in-house herbal medicines, panchakarma and ashram-based healing, rooted in a service-first tradition.",
          "Heart, blood pressure, diabetes, weight and stress concerns are supported under one roof, which suits patients whose cholesterol is linked with other lifestyle conditions.",
        ],
      },
      {
        h: "In-House Ayurvedic Medicines",
        items: [
          "Balprada prepares its own Ayurvedic medicines, supporting quality and consistency in the formulations used in treatment plans.",
          "Medicines are suggested only after consultation, based on your condition, reports and existing treatment.",
        ],
      },
      {
        h: "Lipid Profile Testing Support",
        items: [
          "Balprada Pathology Lab offers a Lipid Profile test covering cholesterol and triglyceride measurements, which supports cardiovascular risk assessment.",
          "The lab also provides blood sugar and HbA1c testing, kidney and liver function tests, thyroid profile and urine tests, so related reports can be reviewed together.",
          "Please contact the lab to confirm test preparation, price and reporting time before your visit.",
        ],
      },
      {
        h: "A Complete Health Picture",
        items: [
          "Symptoms, history, current medicines, food habits, sleep, stress and daily routine are reviewed before any suggestion is made.",
          "Your plan is personalised, so a person with cholesterol alone is guided differently from someone who also has diabetes or high blood pressure.",
        ],
      },
    ],
  },
  {
    title: "Our Approach to Cholesterol Care",
    blocks: [
      {
        h: "Step 1: Consultation and Report Review",
        items: [
          "Your first visit focuses on understanding your lipid profile, symptoms, weight, family history and current medicines, along with how you eat, sleep and move through the day.",
          "Bring previous prescriptions and recent reports so the care team can understand your situation clearly.",
        ],
      },
      {
        h: "Step 2: Personalised Ayurvedic Plan",
        items: [
          "The plan may include Ayurvedic medicines, diet discipline and lifestyle correction where suitable, planned according to your age, strength, digestion and overall health.",
          "Heart and metabolic care at Balprada is built around food habits, movement, stress management, Ayurvedic consultation and regular monitoring.",
        ],
      },
      {
        h: "Step 3: Food Discipline",
        items: [
          "Guidance focuses on lighter, freshly cooked meals, regular timings and portion control, helping you build habits that last instead of strict short-term diets.",
          "Specific foods and herbs are discussed during consultation, since suitability differs from person to person.",
        ],
      },
      {
        h: "Step 4: Movement and Routine",
        items: [
          "A realistic activity plan, such as daily walking and yoga, is suggested according to your age, weight and stamina.",
          "Sleep timing, meal gaps and stress levels are reviewed, because these everyday factors influence metabolism.",
        ],
      },
      {
        h: "Step 5: Supportive Facilities",
        items: [
          "Depending on need, care may be supported by yoga, meditation, naturopathy, physiotherapy and panchakarma, planned after individual assessment.",
          "These facilities build discipline, strength, calm and recovery alongside the main treatment plan.",
        ],
      },
      {
        h: "Step 6: Follow-Up and Re-Testing",
        items: [
          "Follow-up lets the team review reports, symptoms, food routine and response to medicines over time.",
          "Repeat testing at suitable intervals helps you see how routine changes are working, and guidance is adjusted as your progress changes.",
        ],
      },
    ],
  },
  {
    title: "Diet Guidance for Better Cholesterol",
    items: [
      "Build meals around whole grains, seasonal vegetables, dal, salads and fibre-rich foods, and keep deep-fried snacks, bakery products, packaged foods and excess sweets to a minimum.",
      "Use oil and ghee in measured quantities, prefer home-cooked food and avoid reheating the same oil repeatedly, as this is a common hidden habit in many kitchens.",
      "Eat at fixed times, keep dinner light and early, and avoid sleeping immediately after meals to support healthier digestion.",
      "Drink enough water through the day, limit sugary drinks and avoid tobacco and excess alcohol, which can worsen lipid and heart health.",
      "Balprada's organic food and herbal product range can be discussed during consultation if you wish to include them in your routine.",
    ],
  },
  {
    title: "Lifestyle and Daily Routine Support",
    items: [
      "Walk briskly for at least thirty minutes daily if your health allows, and add gentle movement breaks if your job keeps you seated for long hours.",
      "Maintain a steady sleep schedule, because irregular sleep and late nights often go together with overeating and weight gain.",
      "Practise breathing exercises and meditation to reduce stress, which can influence appetite, blood pressure and heart health.",
      "Work towards a healthy weight through sustainable habits and realistic routines instead of crash dieting.",
      "Keep a simple record of your reports, meals and activity and share it at each follow-up visit.",
    ],
  },
  {
    title: "Yoga, Meditation and Naturopathy",
    items: [
      "Yoga supports balance across body, mind and breath, and helps patients build the discipline, strength and calm needed for long-term lifestyle change.",
      "Guided meditation and breath awareness support emotional steadiness and restful sleep, which is helpful when stress is part of the picture.",
      "Naturopathy works with simple, nature-led practices and supportive routines that complement diet and medicines.",
      "Physiotherapy can help patients who find movement difficult to move safely and build strength gradually.",
    ],
  },
  {
    title: "Cholesterol and Related Health Concerns",
    items: [
      "Cholesterol rarely travels alone. It is often seen with high blood pressure, diabetes, obesity and stress, so Balprada's Heart and Lifestyle Care covers blood pressure, diabetes, obesity and stress support together.",
      "Patients with diabetes can also explore the Diabetes & Thyroid Care category, which includes thyroid concerns that may influence cholesterol levels.",
      "Where kidney or liver health also needs attention, Balprada offers Kidney and Urinary Care and Liver and Digestive Care, including support for fatty liver.",
      "Coordinated care helps you manage related concerns at one centre instead of visiting several places.",
    ],
  },
  {
    title: "Who Can Consult Us?",
    items: [
      "People whose lipid profile shows high cholesterol or triglycerides and who want diet and lifestyle guidance along with Ayurvedic support.",
      "Individuals with a family history of heart disease, diabetes or high blood pressure who want early guidance.",
      "Patients already on prescribed medicines who want supportive care and regular review of their routine.",
      "Adults with weight gain, low activity or stress-related lifestyle concerns who want a structured, realistic plan.",
    ],
  },
  {
    title: "What to Bring for Your Consultation",
    items: [
      "Previous prescriptions, recent reports such as lipid profile, blood sugar or HbA1c, and details of all current medicines.",
      "A clear note of symptoms, how long you have had them and your usual diet routine.",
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

export default function BalpradaCholesterolKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Cholesterol Treatment in Kashipur: Personalised Heart
                and Lifestyle Care at Balprada
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Ayurvedic Support for Cholesterol Management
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
                Book Your Cholesterol Consultation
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