import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Asthma Treatment in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center offers Ayurvedic consultation for asthma and breathing concerns at its Main Branch in Tehsil Bilari, District Moradabad, so patients from Bilari and nearby villages can get guided care close to home.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet discipline, supportive therapies and regular follow-up instead of a one-time prescription.",
    "Every plan begins with understanding the whole person, including breathing pattern, digestion, routine, sleep, stress, past treatments and current medicines, because Ayurveda links lung health with the health of the whole body.",
    "Patients with long-standing cough, wheezing, breathlessness, chest tightness or seasonal breathing trouble can visit the OPD for a calm, unhurried assessment in the peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Understanding Asthma in Ayurveda",
    points: [
      "Ayurveda describes breathing disorders under Shwasa Roga, and the condition commonly discussed as asthma is traditionally linked with Tamaka Shwasa, where breathing becomes difficult, noisy and laboured.",
      "The main imbalance is described in Vata and Kapha, where aggravated Vata disturbs the normal downward movement of breath and Kapha blocks the airways with thick, sticky mucus.",
      "Weak digestion is seen as an important root, because undigested waste known as Ama may travel to the chest and add to heaviness, congestion and recurring cough.",
      "Pitta imbalance may add burning, irritation and inflamed airways, which is why some patients feel worse after spicy food or in hot, polluted weather.",
      "Treatment therefore looks at the root imbalance along with the visible symptom, which is why two patients with similar breathlessness may receive different guidance.",
    ],
  },
  {
    title: "Common Breathing Problems Supported at Balprada",
    points: [
      "Bronchial asthma, where wheezing, chest tightness and shortness of breath come in episodes and often worsen at night or early morning.",
      "Allergic asthma, where dust, pollen, smoke, cold air or strong smells trigger sudden cough and breathing difficulty.",
      "Chronic cough and recurring cold, where mucus keeps returning and the throat and chest feel heavy for weeks.",
      "Wheezing with seasonal change, where symptoms rise during winter, monsoon or crop season dust.",
      "Breathlessness on walking or climbing stairs, where patients feel tired and low on stamina.",
      "Chronic bronchitis and long-standing chest congestion, where cough with phlegm continues for months.",
      "Allergic rhinitis and sinus trouble, where a blocked nose, sneezing and postnasal drip often go along with asthma.",
    ],
  },
  {
    title: "Causes and Triggers Ayurveda Looks At",
    points: [
      "Cold, heavy and oily foods, curd at night, ice cream, cold drinks and bakery items are seen as common triggers that increase Kapha and mucus.",
      "Eating before the previous meal is digested, irregular meal timings and late night dinners are considered a root reason for weak digestion and chest congestion.",
      "Exposure to dust, smoke, pollution, strong fragrances, mold and damp surroundings can irritate the airways and set off an episode.",
      "Sudden weather change, cold wind, wet hair after bathing and sleeping near a cooler or fan directly may aggravate symptoms.",
      "Daytime sleep, lack of exercise and a sedentary routine can increase Kapha and add to heaviness in the chest.",
      "Mental stress, worry and poor sleep are treated as real contributors, since many patients notice flare-ups during anxious periods.",
    ],
  },
  {
    title: "Early Signs You Should Not Ignore",
    points: [
      "Cough that continues for more than two weeks or becomes worse at night.",
      "A whistling or wheezing sound while breathing out.",
      "Chest tightness or heaviness after walking, laughing or exposure to dust.",
      "Waking up at night because of cough or difficulty in breathing.",
      "Frequent colds that settle in the chest every season.",
      "Needing to rest often during normal work because of shortness of breath.",
      "Severe breathlessness, blue lips, difficulty speaking in full sentences or no relief from your regular inhaler needs urgent emergency care first and should not wait for an OPD visit.",
    ],
  },
  {
    title: "How Balprada Plans Ayurvedic Care for Asthma",
    points: [
      "Consultation: the team listens to the full history, duration, triggers, previous treatments and daily routine before suggesting the next step.",
      "Review of reports: patients are encouraged to bring earlier prescriptions, chest reports and test reports so that the plan can be made with clear information.",
      "Personalized plan: Ayurvedic medicines, diet discipline and lifestyle correction are planned according to the individual, not as a fixed package.",
      "Supportive facilities: yoga, breathing practice, naturopathy, panchakarma and pathology support may be added where suitable to make the care journey more complete.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over the long term.",
      "Honest expectations: asthma is a long-term condition, and improvement depends on its severity, duration, the patient routine and response to care.",
      "Existing medicines: patients who use inhalers or other prescribed medicines should continue them and share the details during consultation, so that the plan supports their routine safely.",
    ],
  },
  {
    title: "Ayurvedic Medicines and Herbal Support",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Traditional herbs such as Tulsi, Vasa, Pippali, Haridra, Mulethi, Kantakari, Bharangi and Sunthi are commonly used in Ayurveda for cough, mucus and breathing support, and their use is decided only after assessment.",
      "Warm herbal preparations, decoctions and avaleh type medicines may be suggested in suitable cases, depending on whether the problem is dry, congested or allergic in nature.",
      "Patients should not start or stop any medicine on their own, and should share every current medicine so that the team can plan safely.",
      "Self-medication with mixed home remedies, strong herbal powders or leftover tablets can hide the real problem and sometimes worsen symptoms, so a guided consultation is always better.",
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after careful review.",
      "In Ayurveda, cleansing approaches such as Vamana are traditionally discussed for Kapha dominant breathing conditions, but they are used only when the patient is fit for them.",
      "Gentle oil massage and steam based care are traditionally used to ease stiffness around the chest and back in suitable cases.",
      "Yoga and breathing practices such as Anulom Vilom and Bhramari support lung capacity, calmness and steady breathing when practiced in the right way.",
      "Naturopathy practices and simple nature-led routines may be advised to support the general healing capacity of the body.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Balprada Pathology Lab Support",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so the team can review health details more clearly.",
      "Tests may help in understanding general health, infection markers, allergy related findings and blood sugar levels that sometimes sit behind recurring breathing problems.",
      "Having reports in one place helps the team compare progress during follow-up visits and adjust guidance in a clear way.",
      "Breathing problems linked with diabetes, thyroid imbalance, heart concerns or weak digestion can be discussed in the same visit, since Balprada also supports these areas of care.",
    ],
  },
  {
    title: "Diet Guidance for Better Breathing",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times and keep dinner light and early.",
      "Include moong dal, barley, old rice, bottle gourd, ridge gourd, drumstick, garlic, ginger and turmeric because they are light and easy to digest.",
      "Drink warm water through the day and ask about herbal drinks such as ginger or tulsi based drinks only after consultation.",
      "Reduce curd at night, cold drinks, ice cream, bananas at night, fried food, heavy sweets and bakery items that may increase mucus.",
      "Avoid very spicy, sour and fermented foods, pickles and leftover food that may irritate the airways and weaken digestion.",
      "Avoid incompatible combinations such as milk with salty dishes, fish with milk and fruit with heavy meals.",
      "Diet rules differ for each patient, so the team explains what to take and what to avoid in a practical way that suits the family kitchen.",
    ],
  },
  {
    title: "Daily Routine and Lifestyle Habits",
    points: [
      "Wake up early, keep fixed sleep timings and avoid daytime sleep unless advised, because routine supports digestion and lung health.",
      "Take a daily walk in clean morning air and practice gentle yoga to improve stamina and circulation.",
      "Practice slow deep breathing for a few minutes every day in a quiet place, and learn the correct method before starting.",
      "Keep the bedroom clean, dry and well aired, wash bedsheets and pillow covers regularly and avoid dusty mattresses and heavy curtains.",
      "Cover the nose and mouth during dust, smoke or field work, and avoid burning waste or mosquito coils in closed rooms.",
      "Bathe with lukewarm water, dry the hair well and protect the chest and neck from cold wind.",
      "Manage stress through meditation, enough sleep and a calm evening routine.",
    ],
  },
  {
    title: "Why Choose Balprada for Asthma Care in Bilari",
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
    q: "Q1. Is Ayurvedic asthma treatment available in Bilari?",
    a: "Yes, Balprada offers Ayurvedic consultation for asthma and breathing concerns at its Main Branch in Tehsil Bilari, Moradabad district.",
  },
  {
    q: "Q2. Can asthma be cured completely with Ayurveda?",
    a: "Asthma is a long-term condition, so the team gives honest guidance on supportive care instead of fixed promises.",
  },
  {
    q: "Q3. Should I stop my inhaler?",
    a: "No, please do not stop any medicine on your own and share all current medicines during consultation.",
  },
  {
    q: "Q4. How long does treatment take?",
    a: "Duration varies from patient to patient, and chronic conditions usually need steady medicines, diet discipline and follow-up.",
  },
  {
    q: "Q5. Do I need to change my diet?",
    a: "Yes, diet guidance is an important part of care, and the team explains simple changes that suit your routine.",
  },
  {
    q: "Q6. Is yoga helpful for breathing problems?",
    a: "Gentle yoga and breathing practice can support calmness and lung capacity when learned correctly and used as advised.",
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
  "If cough, wheezing or breathlessness is affecting your comfort, sleep or daily work, visit Balprada Ayurvedic Hospital and Research Center in Bilari for a guided Ayurvedic consultation.",
  "Call or WhatsApp 8126364606 today to plan your visit and begin a careful, personalized care journey.",
  "Severe breathing difficulty is an emergency and needs urgent medical care first.",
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

export default function AyurvedicAsthmaTreatmentBilari() {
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
                Take the First Step Towards Easier Breathing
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