import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Acidity and Gastric Treatment in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center offers Ayurvedic consultation for acidity, gas and gastric problems at its Main Branch in Tehsil Bilari, District Moradabad, so patients from Bilari and nearby villages can get guided care close to home.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, food timing, routine correction, supportive therapies and regular follow-up instead of a quick fix.",
    "Every plan begins with understanding the whole person, including symptoms, medical history, current treatment, food habits, sleep, stress and daily routine, because Ayurveda sees digestion as the centre of health.",
    "Patients with burning in the chest, sour belching, bloating, heaviness after meals or repeated stomach discomfort can visit the OPD for a calm, unhurried assessment in the peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Understanding Acidity and Gastric Problems in Ayurveda",
    points: [
      "Ayurveda describes acidity under Amlapitta, where the Pitta dosha becomes excessive and turns sour, hot and sharp, leading to burning and sour taste in the throat and chest.",
      "Gas and bloating are usually linked with Vata imbalance, where irregular digestion traps air in the stomach and intestines and causes fullness, pressure and discomfort.",
      "Digestive fire, known as Agni, is seen as the root of the problem, because weak or irregular Agni leaves food half digested and produces Ama, the sticky waste that disturbs the gut.",
      "When Ama and aggravated Pitta mix, patients may feel nausea, acid reflux, heaviness, headache and loss of appetite, especially after heavy or spicy meals.",
      "Treatment therefore focuses on restoring Agni and calming Pitta along with the visible symptom, which is why two patients with similar acidity may receive different guidance.",
    ],
  },
  {
    title: "Common Digestive Problems Supported at Balprada",
    points: [
      "Acidity and heartburn, where a burning feeling rises from the stomach towards the chest and throat, often after meals or at night.",
      "Gastric trouble and gas, where the stomach feels tight, swollen and noisy with frequent belching or passing of gas.",
      "Acid reflux and sour belching, where a bitter or sour taste comes up into the mouth and disturbs sleep.",
      "Indigestion and heaviness after meals, where food seems to stay in the stomach for long hours.",
      "Weak digestion and low appetite, where patients feel little hunger or get full after a few bites.",
      "Constipation or irregular bowel habits, which often go along with gas and acidity.",
    ],
  },
  {
    title: "Causes and Triggers Ayurveda Looks At",
    points: [
      "Skipping meals, long gaps between meals and eating at irregular times are seen as the most common reasons for aggravated Pitta and gastric trouble.",
      "Excess spicy, oily, fried, sour and fermented food, pickles, chutneys and street food may increase heat in the stomach and trigger burning.",
      "Too much tea, coffee, cold drinks, packaged snacks and bakery items can irritate the stomach lining and weaken digestion.",
      "Eating late at night and lying down soon after dinner can push acid upwards and disturb sleep.",
      "Mental stress, anger, worry and lack of sleep are treated as real contributors, since many patients notice flare-ups during tense periods.",
      "Smoking, tobacco, pan masala and alcohol are traditionally considered harmful for digestion and may worsen acidity.",
      "Incompatible food combinations, such as milk with salty or sour items and fruit with heavy meals, are considered a hidden trigger.",
      "Long use of painkillers or other tablets without guidance may also disturb the stomach, so patients should share all medicines during consultation.",
    ],
  },
  {
    title: "Early Signs You Should Not Ignore",
    points: [
      "Burning in the chest or throat that returns several times a week.",
      "Sour or bitter belching after meals or on waking up.",
      "Bloating, heaviness or gas that continues for more than two weeks.",
      "Loss of appetite, nausea or early fullness during meals.",
      "Waking up at night with burning or a sour taste in the mouth.",
      "Repeated use of antacids to get through the day.",
      "Black stools, vomiting blood, severe stomach pain, unexplained weight loss or chest pain with sweating needs urgent medical care first and should not wait for an OPD visit.",
    ],
  },
  {
    title: "How Balprada Plans Ayurvedic Care for Acidity",
    points: [
      "Consultation: the team listens to the full history, duration, triggers, previous treatments and daily routine before suggesting the next step.",
      "Review of reports: patients are encouraged to bring earlier prescriptions and test reports so that the plan can be made with clear information.",
      "Personalized plan: Ayurvedic medicines, diet guidance, food timing and lifestyle correction are planned according to the individual, not as a fixed package.",
      "Supportive facilities: yoga, naturopathy, panchakarma and pathology support may be added where suitable to make the care journey more complete.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over the long term.",
      "Honest expectations: acidity that has continued for years often needs patience, and improvement depends on the condition, its duration, the patient routine and response to care.",
      "Existing medicines: patients who take regular tablets for acidity or other conditions should not stop them on their own and should share the details during consultation.",
    ],
  },
  {
    title: "Ayurvedic Medicines and Herbal Support",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Traditional herbs and ingredients such as Amla, Mulethi, Shatavari, Guduchi, Haritaki, Saunf, Dhaniya and Jeera are commonly used in Ayurveda for digestive comfort and Pitta balance, and their use is decided only after assessment.",
      "Gentle powders, tablets and avaleh type preparations may be suggested in suitable cases, depending on whether the problem is burning, gas, constipation or weak appetite.",
      "Patients should not start or stop any medicine on their own, and should share every current medicine so that the team can plan safely.",
      "Self-medication with strong herbal powders, mixed home remedies or repeated antacids can hide the real problem and sometimes worsen it, so a guided consultation is always better.",
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after careful review.",
      "In Ayurveda, cleansing approaches such as Virechana are traditionally discussed for Pitta related conditions, but they are used only when the patient is fit for them.",
      "Gentle abdominal oil massage and warm external care may help the stomach feel lighter and calmer in suitable cases.",
      "Yoga and breathing practices support digestion, circulation and calmness, which is useful because stress and gastric trouble often travel together.",
      "Naturopathy practices and simple nature-led routines may be advised to support the general healing capacity of the body.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Balprada Pathology Lab Support",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so the team can review health details more clearly.",
      "Tests may help in understanding general health, infection markers, blood sugar levels, liver related findings and other factors that sometimes lie behind recurring digestive problems.",
      "Having reports in one place helps the team compare progress during follow-up visits and adjust guidance in a clear way.",
      "Digestive problems linked with fatty liver, jaundice, diabetes or thyroid imbalance can be discussed in the same visit, since Balprada also supports these areas of care.",
    ],
  },
  {
    title: "Diet Guidance for Acidity and Gas",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times and avoid eating again until the previous meal is digested.",
      "Include bottle gourd, ridge gourd, pumpkin, green leafy vegetables, moong dal, old rice, cooked apple and coconut water because they are light and cooling for the stomach.",
      "Drink water at regular intervals through the day, preferably warm or at room temperature, and avoid gulping a large quantity with meals.",
      "Use cow ghee in small amounts when advised, since it is traditionally used to soothe Pitta and support digestion.",
      "Reduce very spicy, oily, fried, sour and fermented foods, pickles, bakery items, tea, coffee and cold drinks that may aggravate burning.",
      "Avoid skipping breakfast, taking very late dinners and eating when angry or in a hurry.",
      "Avoid incompatible combinations such as milk with salty dishes, curd at night and fruit with heavy meals.",
      "Diet rules differ for each patient, so the team explains what to take and what to avoid in a practical way that suits the family kitchen.",
    ],
  },
  {
    title: "Daily Routine and Lifestyle Habits",
    points: [
      "Wake up early, keep fixed sleep timings and avoid daytime sleep unless advised, because routine supports digestion.",
      "Take dinner at least two to three hours before bed and walk slowly for ten to fifteen minutes after meals.",
      "Raise the head side of the bed slightly if night time reflux is a problem, and avoid lying flat right after eating.",
      "Take a daily walk or practice gentle yoga to improve circulation, bowel movement and calmness.",
      "Manage stress through slow breathing, meditation and enough sleep.",
    ],
  },
  {
    title: "Why Choose Balprada for Digestive Care in Bilari",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "In-house herbal medicines that give patients confidence in quality and authenticity.",
      "A full care ecosystem with consultation, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support in one place.",
      "Located in Tehsil Bilari, so patients do not need to travel far for a proper Ayurvedic consultation.",
      "Clear communication, careful guidance and respect for each patient privacy and comfort.",
      "Free OPD consultation available on the 15th of every month, with the ashram and clinic open 7 days a week.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is Ayurvedic acidity treatment available in Bilari?",
    a: "Yes, Balprada offers Ayurvedic consultation for acidity, gas and gastric concerns at its Main Branch in Tehsil Bilari, Moradabad district.",
  },
  {
    q: "Q2. Can acidity be cured permanently with Ayurveda?",
    a: "Results depend on the cause, duration and your routine, so the team gives honest guidance instead of fixed promises.",
  },
  {
    q: "Q3. Should I stop my antacid or other tablets?",
    a: "No, please do not stop any medicine on your own and share all current medicines during consultation.",
  },
  {
    q: "Q4. How long does treatment take?",
    a: "Duration varies from patient to patient, and long-standing conditions usually need steady medicines, diet discipline and follow-up.",
  },
  {
    q: "Q5. Do I need to change my diet?",
    a: "Yes, food timing and diet guidance are an important part of care, and the team explains simple changes that suit your routine.",
  },
  {
    q: "Q6. Can stress cause gastric problems?",
    a: "Ayurveda treats stress and poor sleep as real contributors, so calming practices are part of the plan.",
  },
  {
    q: "Q7. What are the OPD timings?",
    a: "OPD runs daily from 10:00 AM to 2:00 PM, and free OPD is available on the 15th of every month.",
  },
  {
    q: "Q8. How can I book an appointment?",
    a: "Call or WhatsApp 8126364606 or use the Book Appointment option on the website.",
  },
];

const closingPoints = [
  "If acidity, gas or stomach discomfort is affecting your comfort, sleep or daily work, visit Balprada Ayurvedic Hospital and Research Center in Bilari for a guided Ayurvedic consultation.",
  "Call or WhatsApp 8126364606 today to plan your visit and begin a careful, personalized care journey.",
  "Severe stomach pain, vomiting blood or black stools need urgent medical care first.",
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

export default function AyurvedicAcidityGastricTreatmentBilari() {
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
                <BulletList points={section.points} />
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

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Take the First Step Towards Better Digestion
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {closingPoints.map((point) => (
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