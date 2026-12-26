import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Skin Disease Treatment in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center provides Ayurvedic consultation for skin problems at its Main Branch in Tehsil Bilari, District Moradabad, so patients from Bilari and nearby villages can get guided care close to home.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet discipline, supportive therapies and regular follow-up instead of a one-time prescription.",
    "Every skin plan begins with understanding the patient as a whole person, including digestion, routine, stress, sleep, past treatments and current medicines, because Ayurveda sees the skin as a mirror of inner balance.",
    "Patients with long-standing itching, rashes, dryness, patches or recurring flare-ups can visit the OPD for a calm, unhurried assessment in the peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Understanding Skin Diseases in Ayurveda",
    points: [
      "Ayurveda describes skin disorders under the broad idea of Twacha Roga and Kushtha, which covers a wide range of conditions from mild itching to chronic patches and scaling.",
      "The skin is believed to be influenced by the three doshas (Vata, Pitta and Kapha) along with the blood tissue (Rakta) and the quality of digestion and metabolism.",
      "When digestion is weak, undigested waste known as Ama can build up and, according to Ayurvedic thought, may disturb the blood and show on the skin as redness, itching, oozing or dryness.",
      "Vata type skin problems are usually dry, rough, cracked or scaly, Pitta type problems are red, hot, burning or inflamed, and Kapha type problems are thick, sticky, heavy or oozing.",
      "Treatment therefore focuses on the root imbalance as well as the visible symptom, which is why two patients with similar looking rashes may receive different guidance.",
    ],
  },
  {
    title: "Common Skin Problems Supported at Balprada",
    points: [
      "Eczema and itchy dermatitis, where the skin becomes dry, red, inflamed or weepy and the itching often disturbs sleep and daily work.",
      "Psoriasis and scaly patches, where thick silvery scales appear on the scalp, elbows, knees or back and tend to come and go with stress and seasons.",
      "Fungal infections such as ringworm, where circular itching patches appear in the groin, underarms, neck or body folds and often return in humid weather.",
      "Scabies and persistent itching, where small bumps and night time itching spread within the household if care is delayed.",
      "Urticaria and skin allergies, where sudden hives, swelling and itching appear after food, dust, weather change or unknown triggers.",
      "Acne, pimples and oily skin, where blocked pores and inflammation affect the face, chest and back, especially during hormonal or digestive imbalance.",
      "White patches, pigmentation and dull skin tone, where patients seek long-term supportive care along with realistic expectations.",
    ],
  },
  {
    title: "Causes and Triggers Ayurveda Looks At",
    points: [
      "Irregular meals, eating before the previous meal is digested and frequent late night eating are seen as common reasons for weak digestion and skin trouble.",
      "Incompatible food combinations, such as milk with salty or sour items, fish with milk, or too much cold and hot food together, are considered a hidden trigger.",
      "Excess spicy, fried, sour, fermented and packaged food may increase Pitta and aggravate burning, redness and eruptions.",
      "Daytime sleep, lack of exercise and sedentary habits can increase Kapha and add to heaviness, oozing and thick patches.",
      "Mental stress, anger, worry and poor sleep are treated as real contributors, since many patients notice flare-ups during emotionally difficult periods.",
      "Harsh soaps, chemical creams, unhygienic clothing, damp clothes and sharing towels can irritate sensitive skin and spread infection.",
      "Seasonal changes, dust, pollution and water quality may also play a role, which is why seasonal guidance is part of the plan.",
    ],
  },
  {
    title: "Early Signs You Should Not Ignore",
    points: [
      "Itching that continues for more than two weeks or becomes worse at night.",
      "Red, dark or pale patches that slowly increase in size or number.",
      "Dry, rough or scaly skin that does not improve with regular moisturizing.",
      "Oozing, cracking, burning or pain in the affected area.",
      "Repeated skin problems every season or after certain foods.",
      "Any rapid swelling of the face, lips or breathing difficulty needs urgent medical care first and should not wait for an OPD visit.",
    ],
  },
  {
    title: "How Balprada Plans Ayurvedic Skin Care",
    points: [
      "Consultation: the team listens to the full history, duration, triggers, previous treatments and daily routine before suggesting the next step.",
      "Review of reports: patients are encouraged to bring earlier prescriptions and test reports so that the plan can be made with clear information.",
      "Personalized plan: Ayurvedic medicines, diet discipline and lifestyle correction are planned according to the individual, not as a fixed package.",
      "Supportive facilities: yoga, naturopathy, panchakarma and pathology support may be added where suitable to make the care journey more complete.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over the long term.",
      "Honest expectations: chronic skin conditions often need patience, and improvement depends on the condition, its duration, the patient routine and response to care.",
    ],
  },
  {
    title: "Ayurvedic Medicines and Herbal Support",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Traditional herbs such as Neem, Manjistha, Haridra, Khadira, Guduchi, Sariva and Chitrak are commonly used in Ayurveda for skin and blood purification support, and their use is decided only after assessment.",
      "Internal medicines may be combined with external applications such as medicated oils, pastes and washes, depending on whether the skin is dry, inflamed or oozing.",
      "Patients should not start or stop any medicine on their own, and should share every current medicine so that the team can plan safely.",
      "Self-medication with steroid creams or mixed home remedies can hide the real problem and sometimes worsen it, so a guided consultation is always better.",
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after careful review.",
      "In Ayurveda, cleansing approaches such as Virechana are traditionally discussed for Pitta and blood related skin conditions, but they are used only when the patient is fit for them.",
      "Oil based therapies and gentle external care may help the skin feel softer and calmer in suitable cases.",
      "Yoga and breathing practices support digestion, circulation and calmness, which is useful because stress and skin flare-ups often travel together.",
      "Naturopathy practices and simple nature-led routines may be advised to support the general healing capacity of the body.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Balprada Pathology Lab Support",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so the team can review health details more clearly.",
      "Tests may help in understanding general health, infection markers, blood sugar levels and other factors that sometimes lie behind recurring skin problems.",
      "Having reports in one place helps the team compare progress during follow-up visits and adjust guidance in a clear way.",
      "Skin problems linked with diabetes, thyroid imbalance, liver or kidney concerns can be discussed in the same visit, since Balprada also supports these areas of care.",
    ],
  },
  {
    title: "Diet Guidance for Healthier Skin",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times and avoid eating again until the previous meal is digested.",
      "Include seasonal vegetables, bottle gourd, ridge gourd, pumpkin, green leafy vegetables and moong dal because they are light and easy to digest.",
      "Use cow ghee in small amounts when advised, since it is traditionally used to support dry and irritated skin.",
      "Drink warm water through the day and ask about herbal drinks only after consultation.",
      "Reduce very spicy, oily, fried, sour and fermented foods, pickles, bakery items and cold drinks that may aggravate inflammation.",
      "Avoid incompatible combinations such as milk with salty dishes, curd at night and fruit with heavy meals.",
      "Diet rules differ for each patient, so the team explains what to take and what to avoid in a practical way that suits the family kitchen.",
    ],
  },
  {
    title: "Daily Routine and Lifestyle Habits",
    points: [
      "Wake up early, keep fixed sleep timings and avoid daytime sleep unless advised, because routine supports digestion and skin repair.",
      "Take a daily walk or practice gentle yoga to improve circulation and reduce stress.",
      "Bathe with lukewarm water instead of very hot water and use mild, chemical free cleansers.",
      "Dry the skin gently, especially in folds, and wear clean, loose cotton clothes that allow air to pass.",
      "Wash towels, bedsheets and innerwear regularly and avoid sharing personal items during infection.",
      "Avoid scratching, as repeated scratching breaks the skin and can lead to infection and darker marks.",
      "Manage stress through breathing practice, meditation and enough sleep.",
    ],
  },
  {
    title: "Why Choose Balprada for Skin Care in Bilari",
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

const visitPoints = [
  "Main Branch address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
  "OPD timing: daily, 10:00 AM to 2:00 PM.",
  "Phone and WhatsApp: 8126364606 for appointments and branch-specific availability.",
  "Email: balpradaindia@gmail.com for general inquiries.",
  "Moradabad Branch: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, phone 9410447000, with availability on Sundays, so please call before visiting.",
  "Please bring earlier prescriptions, recent reports and a note of symptoms, diet and sleep routine, and call or WhatsApp before your visit.",
];

const faqs = [
  {
    q: "Q1. Is Ayurvedic skin disease treatment available in Bilari?",
    a: "Yes, Balprada offers Ayurvedic consultation for skin concerns at its Main Branch in Tehsil Bilari, Moradabad district.",
  },
  {
    q: "Q2. Which skin problems can I discuss at Balprada?",
    a: "You can discuss eczema, psoriasis, fungal infection, itching, allergies, acne, dry skin and pigmentation concerns during the consultation.",
  },
  {
    q: "Q3. Will Ayurvedic treatment cure my skin problem completely?",
    a: "Results depend on the condition, its duration and your routine, so the team gives honest guidance instead of fixed promises.",
  },
  {
    q: "Q4. How long does skin treatment take?",
    a: "Duration varies from patient to patient, and chronic conditions usually need steady medicines, diet discipline and follow-up.",
  },
  {
    q: "Q5. Do I need to change my diet?",
    a: "Yes, diet guidance is an important part of care, and the team explains simple changes that suit your routine.",
  },
  {
    q: "Q6. Can I stop my current creams or tablets?",
    a: "Please do not stop any medicine on your own and share all current medicines during consultation.",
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

function BulletList({ points }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default function AyurvedicSkinDiseaseTreatmentBilari() {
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

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Visiting Balprada in Bilari
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {visitPoints.map((point) => (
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