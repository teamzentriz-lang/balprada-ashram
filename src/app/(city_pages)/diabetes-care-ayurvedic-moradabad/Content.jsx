import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const NIDDK_FULL =
  "https://www.niddk.nih.gov/health-information/diabetes/overview/managing-diabetes?dkrd=hiscr0022";
const NIDDK_SHORT =
  "https://www.niddk.nih.gov/health-information/diabetes/overview/managing-diabetes";

function Ref({ href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-900 underline"
    >
      niddk.nih.gov
    </a>
  );
}

const faqs = [
  {
    q: "Can Ayurveda cure diabetes permanently?",
    a: "No permanent cure should be promised. Regular management and monitoring are needed.",
  },
  {
    q: "Can I stop insulin after starting herbs?",
    a: "No. Never change insulin without your prescribing clinician.",
  },
  {
    q: "Is jaggery or honey safe?",
    a: "Both can raise blood sugar, so limit them.",
  },
  {
    q: "Are karela juices enough?",
    a: "No. They cannot replace prescribed treatment.",
  },
  {
    q: "How often is HbA1c tested?",
    a: "Often every three to six months, as advised.",
  },
  {
    q: "Is walking helpful?",
    a: "Yes, regular walking usually supports sugar control.",
  },
  {
    q: "Is a special test needed before visiting?",
    a: "Bring recent reports and ask whether new tests are required.",
  },
  {
    q: "How can I book a consultation?",
    a: "Call 8126364606 or 9410447000, or use the appointment page.",
  },
];

const sections = [
  {
    title: "Personalised Diabetes Support at Balprada",
    items: [
      "Diabetes is a long term condition that touches daily meals, work, sleep, family functions and medicine timing, so care needs to fit real life rather than a single printed diet chart.",
      "Balprada Ayurvedic Hospital and Research Center offers diabetes care ayurvedic in Moradabad through medical history review, current reports, food and activity guidance, Ayurvedic care and regular follow up.",
      "The approach gives importance to food discipline, physical activity, prescribed care and regular blood sugar monitoring for steady long term management.",
      "Ayurvedic support should work alongside your diabetes treatment, and no insulin, tablet or injection should be stopped or reduced without advice from the prescribing clinician.",
    ],
  },
  {
    title: "Understanding Diabetes",
    blocks: [
      {
        h: "What Happens in the Body",
        items: [
          "Food is broken down into glucose, and the hormone insulin helps this glucose move from the blood into cells where it is used for energy.",
          "Diabetes develops when the body makes too little insulin, uses it poorly, or both, which allows blood sugar to remain high for long periods.",
          <>
            High sugar over many years can damage the heart, eyes, kidneys and
            nerves, often before a person notices any clear warning.{" "}
            <Ref href={NIDDK_FULL} />
          </>,
        ],
      },
      {
        h: "Main Types",
        items: [
          "Type 1 diabetes needs insulin for survival, and replacing it with herbs, fasting or home remedies can cause a life threatening emergency within a short time.",
          "Type 2 diabetes is the most common form and may be managed with food, activity, weight care, tablets and sometimes insulin.",
          "Diabetes in pregnancy needs close supervision by a maternity and diabetes team, and herbs should not be taken without their approval.",
          "Prediabetes means sugar is above normal but below the diabetes range, and timely lifestyle change may delay or prevent progression.",
        ],
      },
    ],
  },
  {
    title: "Common Signs and Risk Factors",
    blocks: [
      {
        h: "Symptoms to Notice",
        items: [
          "Frequent urination, strong thirst, unusual hunger, tiredness and unexplained weight loss can be signs of high blood sugar and deserve prompt testing.",
          "Blurred vision, slow healing wounds, repeated infections and tingling or numbness in the feet should also be checked without long delay.",
          "Many people have no symptoms at first, so feeling well is not proof that blood sugar is within a healthy range.",
        ],
      },
      {
        h: "Who Should Get Tested",
        items: [
          "Testing is especially useful for adults with a family history of diabetes, extra weight around the waist, high blood pressure or an inactive routine.",
          "People with a past history of diabetes in pregnancy, fatty liver, high cholesterol or polycystic ovary syndrome should ask how often to test.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic View of Madhumeh",
    blocks: [
      {
        h: "Traditional Understanding",
        items: [
          "Classical Ayurveda discusses urinary disorders under Prameha, and Madhumeh is the term commonly linked with sweet urine and diabetes like features.",
          "This view considers Agni, or digestive strength, along with Kapha, body weight, physical inactivity, heavy eating and disturbed sleep.",
          "These ideas help shape daily routine guidance, but they do not replace a blood test for diagnosing diabetes or measuring control.",
        ],
      },
      {
        h: "Individual Assessment",
        items: [
          "Two people with the same sugar reading may differ in age, strength, work pattern, appetite, kidney function and existing medicines.",
          "Guidance is therefore planned around the person, and very strict diets or strong cleansing are avoided for weak or high risk patients.",
        ],
      },
    ],
  },
  {
    title: "Blood Sugar Monitoring and Tests",
    blocks: [
      {
        h: "HbA1c and Daily Readings",
        items: [
          <>
            The HbA1c test reflects average glucose over about three months,
            which gives a wider picture than one fasting reading.{" "}
            <Ref href={NIDDK_SHORT} />
          </>,
          <>
            A target below 7 percent suits most people, but your own goal may
            differ because of age or other health problems.{" "}
            <Ref href={NIDDK_SHORT} />
          </>,
          "Fasting and after meal readings show how the body responds through the day, and a written log makes follow up much more useful.",
        ],
      },
      {
        h: "Other Health Checks",
        items: [
          "Blood pressure, cholesterol, kidney function and urine protein should be reviewed, because sugar control is only one part of diabetes protection.",
          "A dilated eye examination and a detailed foot examination are usually advised every year, or more often when a problem is found.",
          "Balprada lists a pathology lab among its facilities, so ask by phone which tests are available and whether fasting is needed.",
        ],
      },
    ],
  },
  {
    title: "Diet Guidance for Diabetes",
    blocks: [
      {
        h: "Building a Balanced Plate",
        items: [
          "Fill a large part of the plate with non starchy vegetables such as lauki, tori, bhindi, beans, cabbage and leafy greens.",
          "Include a suitable protein such as dal, chana, curd, paneer or eggs if accepted, since protein may make meals more filling.",
          "Keep rice and roti portions measured, and choose whole grains or millets where they suit digestion and kidney health.",
        ],
      },
      {
        h: "Foods to Limit",
        items: [
          "Reduce sugar, jaggery, honey, sweetened tea, soft drinks and packaged juices, because natural sweeteners can also raise blood glucose.",
          "Fried snacks, bakery items and refined flour foods are best kept occasional, particularly when weight or cholesterol is also a concern.",
        ],
      },
      {
        h: "Meal Timing",
        items: [
          "Regular meals at sensible times can help avoid large sugar swings, especially for people using insulin or tablets that may cause low sugar.",
          "Speak with your clinician before religious fasting, as medicine doses and timing may need a safe plan in advance.",
        ],
      },
    ],
  },
  {
    title: "Activity, Yoga and Weight Care",
    blocks: [
      {
        h: "Staying Active",
        items: [
          "Brisk walking, cycling and household activity can help the body use glucose better, and even short walks after meals are a useful start.",
          "Muscle strengthening exercise on a few days each week adds benefit, provided heart, joint, eye and foot conditions allow it.",
          "Check sugar before and after unusual exertion if you use insulin, and carry fast acting glucose for emergencies.",
        ],
      },
      {
        h: "Yoga and Relaxation",
        items: [
          "Gentle asana, comfortable breathing and meditation may support flexibility, calm and routine, but they are additions to treatment and not a cure.",
          "People with eye damage, high blood pressure or recent surgery should avoid inverted poses and forceful breathing unless cleared.",
        ],
      },
      {
        h: "Sleep and Stress",
        items: [
          "Aim for about seven to eight hours of sleep, and discuss loud snoring or repeated waking, which can affect sugar and blood pressure.",
          "Ongoing worry or low mood can make self care harder, so ask for counselling or family help when needed.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic Herbs and Safety",
    blocks: [
      {
        h: "Use Herbs With Care",
        items: [
          "Karela, methi, jamun, amla and gudmar are often mentioned for sugar, but their quality, dose and effect can vary greatly between products.",
          "Combining herbs with diabetes medicines may lower sugar too far, while depending on herbs alone may leave it dangerously high.",
          "Avoid unlabelled powders or products that promise permanent cure, since hidden ingredients and contamination can be harmful.",
          "Kidney disease, liver disease, pregnancy and breastfeeding need extra caution before any herbal medicine is considered.",
        ],
      },
    ],
  },
  {
    title: "Preventing Complications",
    blocks: [
      {
        h: "Daily Foot Care",
        items: [
          "Look at both feet every day for cuts, blisters, colour change, swelling or discharge, and use a mirror or family help if required.",
          "Wear comfortable footwear, avoid walking barefoot and never test hot water with a numb foot.",
          "Get any wound, black area or foot infection examined the same day, rather than applying paste or oil at home.",
        ],
      },
      {
        h: "Healthy Habits",
        items: [
          "Stop all tobacco use, take blood pressure and cholesterol medicines as prescribed, and keep follow up visits even when readings improve.",
          "Tell every treating team about your herbs, tablets and supplements so that unsafe combinations can be identified early.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Urgent Care",
    blocks: [
      {
        h: "Low Blood Sugar",
        items: [
          "Sweating, shaking, sudden hunger, confusion or a racing heart may indicate low sugar; check at once and follow your emergency plan.",
          "An alert person who can swallow may take about 15 grams of fast sugar, then recheck after 15 minutes and repeat if still low.",
          "Do not put food or drink into the mouth of someone unconscious or having a seizure; call emergency services immediately.",
        ],
      },
      {
        h: "Very High Sugar",
        items: [
          "Vomiting, deep breathing, fruity breath, severe thirst, drowsiness or confusion needs hospital care without waiting for an OPD visit.",
          "Chest pain, breathlessness, sudden weakness on one side or sudden loss of vision is also an emergency.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada Ayurvedic Hospital",
    blocks: [
      {
        h: "What to Bring",
        items: [
          "Bring recent sugar readings, HbA1c, kidney and lipid reports, eye findings, a medicine list and a simple record of daily meals.",
        ],
      },
      {
        h: "Branches and Timings",
        items: [
          "Main branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, phone 8126364606, daily 10:00 AM to 2:00 PM.",
          "Moradabad branch: F-19, Sector-13, New Moradabad, Delhi Road, phone 9410447000, with vaidya availability on Sundays; call before visiting.",
          "A free OPD is offered on the 15th of every month; confirm separately any charges for medicines and tests.",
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

function ConsultationCta() {
  return (
    <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
      <h2 className="mb-4 font-serif text-3xl">
        Book a Consultation for Diabetes Care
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

export default function BalpradaDiabetesCareMoradabad() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Diabetes Care Ayurvedic in Moradabad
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