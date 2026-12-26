import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Infertility Treatment in Bilari at Balprada",
  points: [
    "Balprada Ayurvedic Hospital and Research Center offers private Ayurvedic consultation for infertility and conception concerns at its Main Branch in Tehsil Bilari, District Moradabad, so couples from Bilari and nearby villages can get guided care close to home.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up, and it is offered as supportive care and not as a guaranteed result.",
    "Every plan begins with understanding the person or the couple as a whole, including symptoms, medical history, current treatment, food habits, sleep, stress and daily routine, because Ayurveda sees fertility as part of overall health.",
    "Couples who have been trying to conceive for a long time, women with irregular cycles and men with fertility concerns can visit the OPD for a calm, respectful and unhurried assessment in the peaceful ashram setting.",
  ],
};

const sections = [
  {
    title: "Understanding Infertility in Ayurveda",
    points: [
      "Ayurveda describes fertility through the idea of Garbha Sambhava, which depends on four factors known as Ritu, Kshetra, Ambu and Beeja, meaning the right time, healthy reproductive system, proper nourishment and healthy reproductive tissue.",
      "In women, imbalance of Vata, Pitta or Kapha may disturb the menstrual cycle, ovulation and the health of the reproductive organs.",
      "In men, weak reproductive tissue, known as Shukra Dhatu, along with stress, poor digestion and lifestyle habits, is considered a common reason for fertility trouble.",
      "Weak digestive fire, known as Agni, and the build up of Ama are seen as root causes, because poor digestion reduces the quality of the tissues that support reproduction.",
      "Treatment therefore looks at the root imbalance in both partners rather than the visible concern alone, which is why every couple may receive different guidance.",
    ],
  },
  {
    title: "Fertility Concerns Supported at Balprada",
    points: [
      "Delay in conceiving after trying for a long time, where couples feel worried and need clear, gentle guidance.",
      "Irregular, delayed or painful periods, where the cycle does not follow a steady pattern.",
      "Hormonal imbalance and PCOD related concerns, where weight, skin changes and cycle trouble go along with difficulty in conceiving.",
      "Weak uterus related concerns and heavy or very scanty bleeding, which patients can discuss in private.",
      "Male fertility concerns such as low stamina, weakness and low sperm related findings in reports.",
      "Thyroid imbalance and weight problems that may affect the cycle and general reproductive health.",
      "Stress, anxiety and emotional strain linked with the long wait for a child.",
    ],
  },
  {
    title: "Causes and Triggers Ayurveda Looks At",
    points: [
      "Irregular meals, eating before the previous meal is digested and frequent late night eating are seen as common reasons for weak digestion and poor nourishment of the body tissues.",
      "Excess spicy, fried, sour and packaged food, cold drinks and bakery items may disturb Pitta and Kapha and affect hormonal balance.",
      "Mental stress, worry, anger and fear are treated as real contributors, since they disturb sleep, appetite and the regular cycle.",
      "Lack of sleep, late night working hours and daytime sleep can upset the natural body rhythm.",
      "Sedentary habits, weight gain and lack of exercise may add to hormonal imbalance in both men and women.",
      "Tobacco, alcohol, pan masala and long use of some medicines are traditionally considered harmful for reproductive health.",
      "Infections, thyroid trouble, diabetes and other medical conditions can play a role, so a full history and reports are important.",
    ],
  },
  {
    title: "Early Signs You Should Not Ignore",
    points: [
      "Not conceiving after one year of regular attempts, or after six months if the woman is above thirty five.",
      "Periods that are very irregular, absent for months or extremely painful.",
      "Very heavy bleeding, bleeding between cycles or unusual discharge.",
      "Sudden weight gain, facial hair, acne or hair fall along with cycle trouble.",
      "Low stamina, weakness or lack of interest that continues for a long time.",
      "Repeated pregnancy loss, which needs careful review of reports.",
      "Severe lower abdominal pain, fever, fainting or very heavy bleeding needs urgent medical care first and should not wait for an OPD visit.",
    ],
  },
  {
    title: "How Balprada Plans Ayurvedic Care for Infertility",
    points: [
      "Consultation: the team listens to the full history, duration, previous treatments, cycle pattern and daily routine before suggesting the next step, and privacy is respected throughout.",
      "Review of reports: couples are encouraged to bring earlier prescriptions, scan reports and test reports so that the plan can be made with clear information.",
      "Care for both partners: guidance may be planned for the woman, the man or both, depending on the findings.",
      "Personalized plan: Ayurvedic medicines, diet guidance and lifestyle correction are planned according to the individual, not as a fixed package.",
      "Supportive facilities: yoga, naturopathy, panchakarma and pathology support may be added where suitable to make the care journey more complete.",
      "Follow-up: regular review helps the team observe progress, adjust guidance and keep the couple disciplined over the long term.",
      "Honest expectations: infertility has many possible causes, and improvement depends on the cause, duration, age, routine and response to care, so no guarantee of conception is given.",
      "Existing treatment: couples who are taking other medicines or fertility treatment should not stop them on their own and should share the details during consultation.",
    ],
  },
  {
    title: "Ayurvedic Medicines and Herbal Support",
    points: [
      "Balprada prepares and supplies its own herbal medicines, which gives patients access to authentic formulations from a trusted source.",
      "Traditional herbs such as Shatavari, Ashoka, Lodhra, Ashwagandha, Gokshura, Kapikacchu, Amla and Guduchi are commonly used in Ayurveda for reproductive health and general strength, and their use is decided only after assessment.",
      "Gentle powders, tablets, oils and avaleh type preparations may be suggested in suitable cases, depending on whether the concern is cycle related, hormonal, digestive or weakness related.",
      "Patients should not start or stop any medicine on their own, and should share every current medicine so that the team can plan safely.",
      "Self-medication with strong herbal powders, online remedies or hormone boosting products can disturb the cycle and body balance, so a guided consultation is always better.",
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after careful review.",
      "In Ayurveda, cleansing and nourishing approaches are traditionally discussed before conception planning, but they are used only when the patient is fit for them.",
      "Gentle oil massage and warm external care may help the body feel relaxed and nourished in suitable cases.",
      "Yoga and breathing practices support circulation, flexibility and calmness, which is useful because stress and fertility concerns often travel together.",
      "Naturopathy practices and simple nature-led routines may be advised to support the general healing capacity of the body.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning any therapy.",
    ],
  },
  {
    title: "Balprada Pathology Lab Support",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so the team can review health details more clearly.",
      "Tests may help in understanding thyroid function, blood sugar, infection markers and other factors that sometimes lie behind fertility trouble.",
      "Having reports in one place helps the team compare progress during follow-up visits and adjust guidance in a clear way.",
      "Fertility concerns linked with thyroid imbalance, diabetes, weight gain or PCOD can be discussed in the same visit, since Balprada also supports these areas of care.",
    ],
  },
  {
    title: "Diet Guidance for Fertility Wellness",
    points: [
      "Eat freshly cooked, warm, simple meals at regular times and avoid eating again until the previous meal is digested.",
      "Include moong dal, seasonal vegetables, green leafy vegetables, whole grains, soaked almonds, dates and fresh fruit because they nourish the body in a light and easy way.",
      "Use cow ghee and milk in suitable amounts when advised, since they are traditionally used to support strength and reproductive tissue.",
      "Drink warm water through the day and ask about herbal drinks only after consultation.",
      "Reduce fried food, sweets, bakery items, cold drinks, packaged snacks, tea and coffee that may disturb digestion and hormones.",
      "Avoid skipping meals, crash dieting and eating in a hurry or while stressed.",
      "Avoid incompatible combinations such as milk with salty dishes, curd at night and fruit with heavy meals.",
      "Diet rules differ for each patient, so the team explains what to take and what to avoid in a practical way that suits the family kitchen.",
    ],
  },
  {
    title: "Daily Routine and Lifestyle Habits",
    points: [
      "Wake up early, keep fixed sleep timings and avoid daytime sleep unless advised, because routine supports hormones and digestion.",
      "Take a daily walk or practice gentle yoga to improve circulation, weight balance and calmness.",
      "Practice slow breathing and meditation every day to reduce stress and worry.",
      "Maintain a healthy weight, since both weight gain and sudden weight loss can disturb the cycle.",
      "Avoid tobacco, pan masala and alcohol, and avoid long sitting hours and excess heat exposure, especially for men.",
    ],
  },
  {
    title: "Why Choose Balprada for Fertility Care in Bilari",
    points: [
      "Trusted Ayurvedic care for 35 years with a service-first spirit and a peaceful ashram environment that supports calm healing.",
      "Private, sensitive and personalized care for women and couples who may feel hesitant to discuss fertility openly.",
      "In-house herbal medicines that give patients confidence in quality and authenticity.",
      "A full care ecosystem with consultation, panchakarma, yoga, naturopathy, meditation, physiotherapy and pathology support in one place.",
      "Located in Tehsil Bilari, so couples do not need to travel far for a proper Ayurvedic consultation.",
      "Free OPD consultation available on the 15th of every month, with the ashram and clinic open 7 days a week.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is Ayurvedic infertility treatment available in Bilari?",
    a: "Yes, Balprada offers Ayurvedic consultation for fertility concerns at its Main Branch in Tehsil Bilari, Moradabad district.",
  },
  {
    q: "Q2. Can Ayurveda guarantee pregnancy?",
    a: "No, infertility has many causes, so the team gives honest guidance on supportive care instead of fixed promises.",
  },
  {
    q: "Q3. Is treatment needed for both partners?",
    a: "Guidance may be planned for the woman, the man or both, depending on the reports and history.",
  },
  {
    q: "Q4. Can I continue my current fertility treatment?",
    a: "Please do not stop any medicine or treatment on your own and share all details during consultation.",
  },
  {
    q: "Q5. How long does treatment take?",
    a: "Duration varies from couple to couple, and steady medicines, diet discipline and follow-up are usually needed.",
  },
  {
    q: "Q6. Is my consultation private?",
    a: "Yes, care is given in a respectful and private manner, and personal details are treated with sensitivity.",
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
  "If the wait for a child is affecting your comfort, relationship or confidence, visit Balprada Ayurvedic Hospital and Research Center in Bilari for a private, guided Ayurvedic consultation.",
  "Call or WhatsApp 8126364606 today to plan your visit and begin a careful, personalized care journey.",
  "Severe abdominal pain, fever, fainting or heavy bleeding needs urgent medical care first.",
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

export default function AyurvedicInfertilityTreatmentBilari() {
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
                Take the First Step Towards Parenthood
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