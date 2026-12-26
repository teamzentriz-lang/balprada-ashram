import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Weight Loss Treatment in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center offers Ayurvedic consultation for weight management and obesity at its Main Branch in Tehsil Bilari, District Moradabad, so patients from Bilari and nearby villages can get guided care close to home.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up with a focus on sustainable results rather than crash dieting.",
    "Every plan begins with understanding the whole person, including symptoms, medical history, current treatment, food habits, sleep, stress and daily routine, because Ayurveda sees weight gain as a result of metabolism and habits working together.",
    "Patients with slow weight loss, belly fat, heaviness, low energy or weight that returns after dieting can visit the OPD for a calm, unhurried assessment in the peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Understanding Weight Gain in Ayurveda",
    points: [
      "Ayurveda describes excess weight under Sthaulya, where fat tissue, known as Meda, increases beyond the body need and begins to block the normal flow of channels and energy.",
      "The main imbalance is seen in Kapha, which is heavy, oily and slow, and when Kapha rises, patients feel sluggish, sleepy and prone to gaining weight even on small meals.",
      "Weak digestive fire, known as Agni, is considered a root reason, because food is not fully digested and turns into Ama and extra fat instead of usable energy.",
      "Vata and Pitta may also play a role, since irregular eating, stress eating and hormonal changes can disturb appetite and metabolism.",
      "Treatment therefore focuses on improving Agni, reducing Kapha and correcting daily habits along with the visible weight, which is why two patients with the same weight may receive different guidance.",
    ],
  },
  {
    title: "Common Weight Concerns Supported at Balprada",
    points: [
      "General overweight and obesity, where weight has increased slowly over the years and daily movement feels heavy.",
      "Belly fat and abdominal weight, where the waist keeps increasing even when the rest of the body looks normal.",
      "Weight gain after childbirth or during hormonal change, where patients need gentle and private care.",
      "Weight gain linked with thyroid imbalance, where tiredness, swelling and slow metabolism go along with the weight.",
      "Weight gain linked with diabetes or high blood pressure, which Balprada also supports under its heart and lifestyle care.",
      "Weight regain after strict dieting, where patients lose weight for a short time and gain it back again.",
    ],
  },
  {
    title: "Causes and Triggers Ayurveda Looks At",
    points: [
      "Heavy, oily, sweet and cold foods, fried snacks, sweets, bakery items and cold drinks are seen as common reasons for increased Kapha and fat.",
      "Eating before the previous meal is digested, frequent snacking and late night dinners weaken Agni and slow metabolism.",
      "Daytime sleep, long sitting hours and lack of exercise are traditionally considered major contributors to weight gain.",
      "Mental stress, worry, boredom and emotional eating can push patients to eat more than the body needs.",
      "Poor sleep and irregular sleep timings disturb appetite and hormones and may make weight loss harder.",
      "Incompatible food combinations, such as milk with salty dishes and fruit with heavy meals, are considered a hidden trigger.",
      "Family tendency, hormonal change, thyroid trouble and long use of some medicines may also add to weight gain, so a full history is important.",
    ],
  },
  {
    title: "Early Signs You Should Not Ignore",
    points: [
      "Steady weight gain over a few months without a clear change in food.",
      "Rising waist size, tight clothes and heaviness in the body.",
      "Breathlessness or tiredness after light walking or climbing stairs.",
      "Sleepiness after meals and low energy through the day.",
      "Knee or back discomfort that increases with weight.",
      "Sudden weight gain with swelling of the face or feet, or chest pain with breathlessness, needs urgent medical care first and should not wait for an OPD visit.",
    ],
  },
  {
    title: "How Balprada Plans Ayurvedic Weight Care",
    points: [
      "Consultation: the team listens to the full history, weight pattern, triggers, previous diets, current medicines and daily routine before suggesting the next step.",
      "Review of reports: patients are encouraged to bring earlier prescriptions and test reports so that the plan can be made with clear information.",
      "Personalized plan: Ayurvedic medicines, diet guidance, food timing and lifestyle correction are planned according to the individual, not as a fixed package.",
      "Supportive facilities: yoga, naturopathy, panchakarma, physiotherapy and pathology support may be added where suitable to make the care journey more complete.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the patient disciplined over the long term.",
      "Honest expectations: healthy weight loss is gradual, and results depend on the starting weight, duration, patient routine and response to care, so no fixed weight target is promised.",
      "Existing medicines: patients who take regular tablets for thyroid, diabetes or blood pressure should not stop them on their own and should share the details during consultation.",
    ],
  },
  {
    title: "Ayurvedic Medicines and Herbal Support",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Traditional herbs and ingredients such as Triphala, Guggulu, Guduchi, Punarnava, Musta, Trikatu, Ginger and Vidanga are commonly used in Ayurveda for metabolism and Kapha balance, and their use is decided only after assessment.",
      "Gentle powders, tablets and herbal drinks may be suggested in suitable cases, depending on whether the problem is slow digestion, water retention or heaviness.",
      "Patients should not start or stop any medicine on their own, and should share every current medicine so that the team can plan safely.",
      "Self-medication with fat burner products, strong herbal powders or unverified online remedies can harm the body and weaken digestion, so a guided consultation is always better.",
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after careful review.",
      "In Ayurveda, dry herbal powder massage, known as Udvartana, is traditionally used to reduce heaviness and Kapha, but it is advised only in suitable cases.",
      "Cleansing approaches such as Virechana are traditionally discussed for fat and Kapha related conditions, but they are used only when the patient is fit for them.",
      "Yoga and breathing practices support metabolism, circulation, flexibility and calmness, which is useful because stress and weight gain often travel together.",
      "Physiotherapy supports safe movement, mobility and strength, especially for patients with knee or back discomfort.",
      "Naturopathy practices and simple nature-led routines may be advised to support the general healing capacity of the body.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Balprada Pathology Lab Support",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so the team can review health details more clearly.",
      "Tests may help in understanding blood sugar, thyroid function, cholesterol, liver related findings and other factors that sometimes lie behind weight gain.",
      "Having reports in one place helps the team compare progress during follow-up visits and adjust guidance in a clear way.",
      "Weight problems linked with diabetes, thyroid imbalance, blood pressure or fatty liver can be discussed in the same visit, since Balprada also supports these areas of care.",
    ],
  },
  {
    title: "Diet Guidance for Healthy Weight",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times and avoid eating again until the previous meal is digested.",
      "Make lunch the main meal of the day and keep dinner light and early, since digestion is considered strongest at midday.",
      "Include moong dal, barley, millets, bottle gourd, ridge gourd, bitter gourd, green leafy vegetables and seasonal vegetables because they are light and easy to digest.",
      "Drink warm water through the day and ask about herbal drinks such as ginger or cumin based water only after consultation.",
      "Reduce sugar, sweets, fried snacks, bakery items, refined flour, cold drinks and packaged food that increase Kapha and fat.",
      "Avoid frequent snacking, skipping breakfast and eating while watching screens or in a hurry.",
      "Avoid incompatible combinations such as milk with salty dishes, curd at night and fruit with heavy meals.",
      "Diet rules differ for each patient, so the team explains what to take and what to avoid in a practical way that suits the family kitchen.",
    ],
  },
  {
    title: "Daily Routine and Lifestyle Habits",
    points: [
      "Wake up early, keep fixed sleep timings and avoid daytime sleep unless advised, because routine supports digestion and metabolism.",
      "Walk briskly for thirty to forty minutes daily and increase activity slowly, especially if you have joint or heart concerns.",
      "Practice gentle yoga and slow breathing every day, and learn the correct method before starting.",
      "Take dinner at least two to three hours before bed and walk slowly for ten minutes after meals.",
      "Manage stress through meditation, hobbies and enough sleep, so that emotional eating does not take over.",
    ],
  },
  {
    title: "Why Choose Balprada for Weight Care in Bilari",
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
    q: "Q1. Is Ayurvedic weight loss treatment available in Bilari?",
    a: "Yes, Balprada offers Ayurvedic consultation for weight management and obesity at its Main Branch in Tehsil Bilari, Moradabad district.",
  },
  {
    q: "Q2. How much weight can I lose in a month?",
    a: "Results vary from patient to patient, so the team gives honest guidance on gradual and sustainable weight care instead of fixed targets.",
  },
  {
    q: "Q3. Do I need to follow a strict diet?",
    a: "You need a practical diet plan with regular meal timings, and the team explains simple changes that suit your routine.",
  },
  {
    q: "Q4. Can I stop my thyroid or diabetes tablets?",
    a: "No, please do not stop any medicine on your own and share all current medicines during consultation.",
  },
  {
    q: "Q5. Is exercise necessary?",
    a: "Daily walking and gentle yoga are an important part of lifestyle correction, and the team advises what suits your health.",
  },
  {
    q: "Q6. Will the weight come back later?",
    a: "Long-term routine, food timing and follow-up help patients maintain progress, which is why follow-up is part of care.",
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
  "If weight gain is affecting your comfort, energy or confidence, visit Balprada Ayurvedic Hospital and Research Center in Bilari for a guided Ayurvedic consultation.",
  "Call or WhatsApp 8126364606 today to plan your visit and begin a careful, personalized care journey.",
  "Sudden swelling, chest pain or severe breathlessness needs urgent medical care first.",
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

export default function AyurvedicWeightLossTreatmentBilari() {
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
                Take the First Step Towards Healthy Weight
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