import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Q1. What is Panchakarma therapy?",
    a: "A. It is a group of traditional Ayurvedic cleansing and balancing procedures planned after individual assessment.",
  },
  {
    q: "Q2. Is Panchakarma available at Balprada in Bilari?",
    a: "A. Yes, Panchakarma is listed among the facilities at the Main Branch in Tehsil Bilari.",
  },
  {
    q: "Q3. Is Panchakarma suitable for everyone?",
    a: "A. No. Suitability depends on age, strength, conditions and medicines, so assessment comes first.",
  },
  {
    q: "Q4. How many days does Panchakarma take?",
    a: "A. Duration is decided individually. Please call 8126364606 for guidance on your plan.",
  },
  {
    q: "Q5. Do I need tests before starting?",
    a: "A. The team may advise tests from the Pathology Lab so that the plan is safe and well matched.",
  },
  {
    q: "Q6. Should I stop my regular medicines?",
    a: "A. No. Never stop prescribed medicines on your own. Share them with the team before beginning.",
  },
  {
    q: "Q7. Does the website list prices or stay facilities?",
    a: "A. No. Please call the Main Branch to ask about costs and any stay arrangements.",
  },
  {
    q: "Q8. When is the free OPD?",
    a: "A. A free OPD is held on the 15th of every month at the Main Branch.",
  },
];

const introItems = [
  "Balprada Ayurvedic Hospital and Research Center, Main Branch in Tehsil Bilari, District Moradabad, offers Panchakarma as one of its listed facilities, together with Yoga, Naturopathy, Meditation, Physiotherapy and a Pathology Lab, so families from Bilari and nearby villages can find several supportive services in one place.",
  "The hospital describes Panchakarma therapies as planned to support cleansing, balance and recovery according to individual assessment, which means no two programmes need to look the same and nothing is fixed before the patient is understood.",
  "Balprada brings 35 years of Ayurvedic care experience, in-house herbal medicines and a calm ashram setting, and Panchakarma is coordinated with the wider treatment plan instead of being offered as a stand-alone package.",
  "This page explains in simple language what Panchakarma means, how a programme is usually approached, who may need extra caution and how to reach the Main Branch for guidance.",
];

const sections = [
  {
    title: "What Is Panchakarma in Ayurveda",
    items: [
      "The word Panchakarma comes from Sanskrit and means five actions. It refers to a group of traditional cleansing and balancing procedures described in classical Ayurvedic texts for supporting the body when imbalance or accumulated waste is suspected.",
      "Ayurveda views health as a balance of Vata, Pitta and Kapha along with healthy digestion and clear channels in the body. Panchakarma is traditionally used to support that balance after the individual constitution and current condition have been reviewed.",
      "Panchakarma is not a single massage or a quick detox. It is a staged process that usually includes preparation, the main procedures chosen for the person, and a recovery period with careful food and routine.",
    ],
  },
  {
    title: "The Five Traditional Procedures Explained",
    items: [
      "Vamana is the traditional therapeutic procedure linked mainly with Kapha related imbalance. It is a demanding procedure, so it is considered only when the person is judged fit and strong enough after proper assessment.",
      "Virechana is the traditional purgation procedure linked with Pitta related imbalance and digestive or liver region concerns. It needs careful preparation and supervision, and it is never done casually at home.",
      "Basti is the traditional medicated enema approach linked with Vata related imbalance, and it is often described as one of the most important parts of Panchakarma in classical texts.",
      "Nasya is the traditional use of medicated oils or preparations through the nose, linked with the head, neck and sinus region, and it is usually gentler than the other procedures.",
      "Raktamokshana is the traditional blood related procedure described in classical Ayurveda, and it is used only in selected situations under careful judgement.",
      "Which of these procedures, if any, is suitable for a particular person is decided only after individual assessment. A patient should never ask for a named procedure on the basis of an article alone.",
    ],
  },
  {
    title: "The Three Stages of a Panchakarma Programme",
    items: [
      "Purvakarma is the preparation stage. It may include simple internal medicines, a suitable diet and gentle external therapies so the body is ready before the main procedures begin.",
      "Pradhanakarma is the main stage, where the selected procedures are carried out under supervision in a calm environment with clear explanation to the patient at each step.",
      "Paschatkarma is the recovery stage. It focuses on rebuilding digestion slowly, with a graded diet, rest and a simple daily routine, because the period after the procedures matters as much as the procedures.",
      "Balprada says its team explains the programme, supports safe participation and coordinates it with the wider treatment plan, so patients are not left to guess what comes next.",
    ],
  },
  {
    title: "Supportive Therapies Often Discussed Along With Panchakarma",
    items: [
      "Abhyanga is a warm oil massage that is traditionally used to prepare the body and to relax tense muscles. The Balprada blog explains its process, oil choices and precautions in simple words.",
      "Shirodhara is a calming therapy in which warm oil is poured in a steady stream over the forehead. The Balprada blog explains what happens during a session and who should be careful before trying it.",
      "Physiotherapy is also listed, and it can be useful for patients with stiffness or reduced mobility who need gentle movement support in addition to oil based therapies.",
    ],
  },
  {
    title: "Health Concerns People Explore Panchakarma For",
    items: [
      "Many patients ask about Panchakarma as supportive care for digestive and liver related concerns, since Balprada lists Liver and Digestive among its treatment categories.",
      "Patients with kidney and urinary concerns, lifestyle conditions such as high blood pressure, diabetes and obesity, thyroid problems and womens wellness issues also ask whether a cleansing programme fits their plan.",
      "Suitability depends on strength, age, digestion, current medicines and test results. For some conditions Panchakarma may not be appropriate at all, and the team may suggest gentler supportive care instead.",
    ],
  },
  {
    title: "Who May Need Extra Caution",
    items: [
      "Pregnant women, very young children, frail elderly patients and people with severe weakness need careful individual judgement before any strong cleansing procedure is considered.",
      "Patients with advanced kidney, liver or heart problems, uncontrolled blood pressure or uncontrolled diabetes should share all reports first because some procedures may not be safe for them.",
      "Anyone with recent surgery, bleeding tendency, severe dehydration, fever or an acute infection should tell the team clearly before beginning.",
      "Balprada asks patients to share existing conditions, medicines and mobility concerns before beginning, because this information directly affects whether a therapy is suitable and how it is carried out.",
      "Please do not stop prescribed medicines such as insulin, blood pressure tablets or inhalers on your own to prepare for any programme.",
    ],
  },
  {
    title: "How Balprada Plans Panchakarma Care",
    items: [
      "The first step is a consultation at the OPD, where the patient explains symptoms, history, appetite, sleep, bowel habits and daily routine so that the programme starts from the real problem.",
      "The treating team reviews previous reports and may suggest fresh tests where needed so that the plan rests on facts and not on guesswork.",
      "Frequency, duration and the choice of therapies are decided after individual assessment. The website does not publish fixed packages or a standard number of days, so patients should ask for their own plan.",
      "Panchakarma is linked with in-house herbal medicines, diet guidance and other facilities when required, so the cleansing part is not isolated from the rest of the treatment.",
    ],
  },
  {
    title: "Pathology Lab Support",
    items: [
      "Balprada has a Pathology Lab, and its listed tests include CBC, Thyroid Profile, Liver Function Test, Kidney Function Test, Diabetes Profile, Lipid Profile, Urine Routine and Microscopy, and Vitamin B12 and D.",
      "These tests help the team understand general health, liver and kidney status, sugar control and cholesterol before and after planning a therapy, so the programme is safer and better matched.",
      "For a fasting glucose test, patients should fast for the time advised, which the lab page lists as 8 to 12 hours. Please confirm preparation instructions by phone before visiting.",
    ],
  },
  {
    title: "Diet and Preparation Before and After Panchakarma",
    items: [
      <>
        Balprada has a blog post titled Preparing for Panchakarma: Diet Before
        and After at{" "}
        <a
          href="https://www.balpradaindia.com/blog/preparing-for-panchakarma-diet-before-and-after"
          className="text-blue-900 underline"
        >
          https://www.balpradaindia.com/blog/preparing-for-panchakarma-diet-before-and-after
        </a>{" "}
        which explains the traditional diet, foods to avoid and safety tips in
        simple words.
      </>,
      "Before a programme, light and freshly cooked meals, warm water and regular meal timings are commonly advised. Heavy, oily, stale or very cold food is usually reduced, but the exact advice should come from the treating team.",
      "After the main procedures, digestion is traditionally rebuilt slowly with soft and simple food such as thin rice gruel, then moong based khichdi, before moving to a normal diet.",
      "Alcohol, tobacco, packaged snacks, late night meals and heavy exertion are best avoided during the recovery period.",
    ],
  },
  {
    title: "What to Expect at the Ashram",
    items: [
      "Balprada describes a calm environment where the team guides patients step by step, explains the programme and supports safe participation.",
      "Patients should wear loose and comfortable clothes, bring existing reports and medicines, and arrive on time for the OPD hours listed for the Main Branch.",
      "The Balprada blog titled Life at a Balprada Ayurvedic Ashram: Daily Schedule gives a general idea of how a typical visit day runs and offers tips before travelling.",
    ],
  },
  {
    title: "Warning Signs That Need Urgent Attention",
    items: [
      "Severe vomiting, uncontrolled loose motions, dizziness, extreme weakness or fainting after any cleansing therapy should be reported to the treating team immediately.",
      "Chest pain, difficulty in breathing, sudden swelling, black stools, blood in vomit or stool, very low urine output or confusion need urgent emergency medical care at the nearest facility.",
      "The Balprada website does not list a 24 hour emergency service, so please do not wait for an OPD slot in a real emergency. Go to the nearest emergency hospital.",
    ],
  },
  {
    title: "Why Choose Balprada for Panchakarma in Bilari",
    items: [
      "35 years of Ayurvedic care experience gives families a long standing place to turn to for traditional therapies in the Bilari and Moradabad region.",
      "Panchakarma is available together with Yoga, Naturopathy, Meditation, Physiotherapy and the Pathology Lab, which makes it easier to build one coordinated plan.",
      "In-house herbal medicines support the programme, and the team explains the approach in clear words.",
      "The Jansewa initiative offers free and subsidised Ayurvedic healthcare for underprivileged patients, and a free OPD is held on the 15th of every month at the Main Branch.",
    ],
  },
  {
    title: "Visiting Balprada",
    items: [
      "Main Branch address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
      "Phone and WhatsApp for the Main Branch: 8126364606. OPD runs daily from 10 AM to 2 PM, and the ashram and clinic are open 7 days a week.",
      "Moradabad Branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad 244001. Phone 9410447000. Sunday availability exists, and calling first is advised.",
      <>
        Email:{" "}
        <a
          href="mailto:balpradaindia@gmail.com"
          className="text-blue-900 underline"
        >
          balpradaindia@gmail.com
        </a>
        . You can also use the appointment form on the website and choose the
        preferred branch and your health concern.
      </>,
      "Please call before travelling from a distance to confirm timings, the tests you may need and the suitable day for your visit.",
    ],
  },
  {
    title: "What the Website Does Not List",
    items: [
      "The Balprada website does not publish Panchakarma prices, package details, number of days or accommodation facilities.",
      "Please call 8126364606 to ask about costs, duration, test requirements and any stay arrangements before you plan your trip.",
    ],
  },
];

const bookingItems = [
  "Call or WhatsApp 8126364606, or visit the Main Branch in Bilari between 10 AM and 2 PM, to discuss whether Panchakarma may suit you.",
  "Carry your reports, current medicines and a list of your concerns so that the team can plan your care properly.",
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

export default function BalpradaPanchakarmaBilari() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12 text-gray-700">
              <h1 className="mb-6 font-serif text-3xl text-gray-900">
                Panchakarma Therapy at Balprada Ayurvedic Hospital Bilari
              </h1>
              <Bullets items={introItems} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12 text-gray-700">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>
                <Bullets items={section.items} />
              </section>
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

            <section className="mb-12 text-gray-700">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Panchakarma Consultation
              </h2>
              <Bullets items={bookingItems} />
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