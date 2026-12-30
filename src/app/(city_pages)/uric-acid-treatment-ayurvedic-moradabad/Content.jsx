import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "High uric acid is a common finding in routine blood reports, and many people notice it only after pain, swelling or stiffness in the joints begins to disturb walking, sleep and daily work.",
  "People looking for uric acid treatment ayurvedic in Moradabad often want guidance that covers the report, the symptoms, the diet, the digestion and the daily routine together, instead of looking at one number alone.",
  "Balprada Ayurvedic Hospital offers Ayurvedic consultation, herbal medicines, diet guidance, yoga, naturopathy, Panchakarma and pathology support, so that care can be planned according to the needs of each person.",
  "Ayurveda may support comfort and healthier habits, but no treatment should promise a guaranteed cure, and progress must be checked through symptoms and repeat blood tests.",
];

const sections = [
  {
    title: "Understanding Uric Acid and Gout",
    groups: [
      {
        sub: "What Is Uric Acid",
        points: [
          "Uric acid is a waste product formed when the body breaks down purines, which come from its own cells and also from certain foods and drinks used in everyday life.",
          "The kidneys remove much of this waste through urine, so levels may rise when the body produces more than usual, when the kidneys remove too little, or when both happen together.",
          "Doctors use the term hyperuricemia for a raised level, and serum urate above 6.8 mg/dL is one commonly used medical definition, although laboratory ranges may differ.",
        ],
      },
      {
        sub: "When Uric Acid Becomes Gout",
        points: [
          "Gout develops when excess urate forms needle shaped crystals in and around a joint, which can trigger sudden pain, warmth, redness and swelling that may become severe within hours.",
          "A raised report does not always mean gout, since many people have high values without any joint symptoms and need assessment of their overall health rather than hurried treatment.",
          "Repeated attacks that are not properly managed can gradually damage joints and may lead to firm lumps under the skin, known as tophi, around toes, fingers or elbows.",
        ],
      },
      {
        sub: "Uric Acid in Ayurveda",
        points: [
          "Ayurveda describes a condition called Vatarakta, in which disturbed Vata and vitiated blood are linked with pain, burning, tenderness and swelling that often begin in the small joints.",
          "Weak digestion, accumulation of Ama, sedentary habits and unsuitable food combinations are considered important contributors and are reviewed carefully while planning care.",
          "Vatarakta is often compared with gout, but the two ideas are not identical, so Ayurvedic assessment works best when it is read along with modern blood reports.",
        ],
      },
    ],
  },
  {
    title: "Common Symptoms of High Uric Acid",
    groups: [
      {
        sub: "Joint Related Signs",
        points: [
          "Sudden pain at the base of the big toe, often starting at night, is a well known sign, and even the weight of a bedsheet may feel uncomfortable during an attack.",
          "The ankle, foot, knee, wrist, fingers or elbow can also be affected, with shiny red skin, local heat, stiffness and difficulty in bearing weight or holding objects.",
          "An attack may settle within days or a couple of weeks, but relief does not prove that urate has come down or that another episode will not occur later.",
        ],
      },
      {
        sub: "Urinary and Kidney Signs",
        points: [
          "Some people develop uric acid kidney stones, which may cause pain in the side or back, burning while passing urine, blood in the urine or nausea.",
          "Reduced urine, swelling of the feet or face, unusual tiredness or poor appetite in a person with high uric acid should lead to prompt kidney function testing.",
        ],
      },
    ],
  },
  {
    title: "Causes and Risk Factors",
    groups: [
      {
        sub: "Food and Drink Factors",
        points: [
          "Regular intake of red meat, organ meat, some seafood and alcohol, especially beer, can add to the urate load and may bring on attacks in people who are already prone.",
          "Sweetened soft drinks, packaged juices and foods rich in added fructose are also linked with higher uric acid, even though they do not taste heavy or rich.",
          "Drinking too little water, long fasting and crash dieting can disturb urate balance, so weight reduction should be slow, steady and properly guided.",
        ],
      },
      {
        sub: "Health and Lifestyle Factors",
        points: [
          "Excess body weight, high blood pressure, diabetes, heart disease and reduced kidney function are frequently associated with raised uric acid and should be managed together.",
          "Certain medicines, including some diuretics used for blood pressure, can raise urate levels, but they should never be stopped without advice from the prescriber.",
          "A family history of gout, increasing age and male sex raise the likelihood, while the risk in women often increases after menopause.",
        ],
      },
    ],
  },
  {
    title: "Tests and Assessment Before Treatment",
    groups: [
      {
        sub: "Blood and Urine Tests",
        points: [
          "A serum uric acid test is the starting point, and it may be combined with creatinine, urea, blood sugar, lipid profile and urine examination for a wider picture.",
          "The level can appear normal during an attack, so guidance advises repeating the test at least 2 weeks after the flare settles when gout is still strongly suspected.",
          "Joint fluid examination or imaging may be advised when the diagnosis is unclear, because infection, injury and other types of arthritis can look very similar.",
        ],
      },
      {
        sub: "Health History Review",
        points: [
          "Share when the pain started, which joints were affected, how often attacks return, what you usually eat and drink, and whether there is any history of kidney stones.",
          "Carry old reports, prescriptions and the names of all medicines and supplements, including painkillers purchased directly from a chemist without written advice.",
          "The pathology facility at Balprada supports blood, urine and diagnostic testing, which helps compare values before and during the care plan.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic Treatment Approach for Uric Acid",
    groups: [
      {
        sub: "Personalised Care Plan",
        points: [
          "Care usually begins by identifying the food habits, routine patterns and health conditions that may be keeping uric acid high or provoking repeated joint trouble.",
          "The plan may include Ayurvedic medicines, digestion support, diet correction and gentle activity, selected according to age, strength, body constitution, kidney function and current treatment.",
          "Follow up visits help review pain, swelling, attack frequency, weight and blood reports, so that the plan can be changed on the basis of actual progress.",
        ],
      },
      {
        sub: "Ayurvedic Herbs Traditionally Used",
        points: [
          "Guduchi, also called Giloy, is widely described for Vatarakta, but it has been associated with liver injury in some people and needs caution in liver or autoimmune conditions.",
          "Punarnava and Gokshura are traditionally used for urinary support, while Manjistha and Triphala may be considered for other aspects of the individual assessment.",
          "Classical formulations such as Kaishore Guggulu or Amritadi preparations may be suggested for suitable patients, with dose and duration decided individually.",
          "Herbal products can interact with medicines and vary in quality, so avoid unlabelled powders and self prescribed combinations, particularly if the kidneys are weak.",
        ],
      },
      {
        sub: "Existing Urate Lowering Medicines",
        points: [
          "Medicines such as allopurinol or febuxostat are often prescribed for long term control, and stopping them suddenly can allow uric acid to rise again.",
          "A common treatment goal for people with gout is to keep uric acid below 6 mg/dL, though your own target may differ according to your health.",
        ],
      },
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    groups: [
      {
        sub: "Therapies Described in Ayurveda",
        points: [
          "Virechana is a supervised purification process that may be considered in selected cases with Pitta and blood involvement, after checking strength and medical history.",
          "Basti, a medicated enema, is described for Vata related disorders, but it is not suitable for everyone and must be planned only after proper screening.",
          "External applications may be used for comfort, while vigorous massage or heat over a hot, red and swollen joint should be avoided during an acute attack.",
        ],
      },
      {
        sub: "Safety Before Any Therapy",
        points: [
          "Purification therapies may affect fluid balance, so patients with kidney disease, heart disease, weakness or pregnancy need special caution before anything is planned.",
          "Ask the hospital which procedures are available, whether they suit your reports, how many sittings are advised and what the expected charges will be.",
        ],
      },
    ],
  },
  {
    title: "Uric Acid Diet as per Ayurveda",
    groups: [
      {
        sub: "Foods to Prefer",
        points: [
          "Choose fresh, warm and light meals such as old rice, wheat, barley, moong dal, bottle gourd, ridge gourd, pointed gourd and other seasonal vegetables cooked with little oil.",
          "Include suitable fruits and low fat dairy if they agree with you, and adjust the choices carefully when diabetes or kidney disease is also present.",
          "Drink water regularly through the day, but follow your prescribed fluid limit if you have kidney failure, heart failure or significant swelling.",
        ],
      },
      {
        sub: "Foods and Habits to Limit",
        points: [
          "Reduce alcohol, organ meat, red meat, high purine seafood, sugary drinks and frequent sweets, and note which items appear to come before your own attacks.",
          "Limit very salty, deep fried, sour and heavily processed foods, which may add to digestive discomfort, weight gain or blood pressure concerns.",
          "Diet helps overall health but has limits, and UK guidance states there is not enough evidence that any specific diet prevents flares or lowers urate.",
        ],
      },
    ],
  },
  {
    title: "Yoga and Daily Routine",
    groups: [
      {
        sub: "Movement and Relaxation",
        points: [
          "Between attacks, walking, gentle stretching and simple asanas may help maintain weight and joint movement, starting slowly and increasing only as comfort allows.",
          "Pranayama such as Anulom Vilom and Bhramari can support relaxation, while painful joints should be rested and protected during a flare.",
        ],
      },
      {
        sub: "Healthy Daily Habits",
        points: [
          "Keep regular meal and sleep timings, avoid long sitting, and do not skip meals or follow extreme fasting plans in an attempt to reduce uric acid quickly.",
          "Maintain a simple diary of pain episodes, food, water, medicines and test values, which makes each review more useful and accurate.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Urgent Medical Help",
    groups: [
      {
        sub: "Warning Signs",
        points: [
          "Seek immediate care for a hot swollen joint with fever or chills, because a joint infection can resemble gout and may cause damage very quickly.",
          "Severe side pain, inability to pass urine, blood in urine, persistent vomiting or sudden breathlessness also require urgent medical evaluation.",
          "Skin rash, mouth sores or fever after starting a uric acid medicine may signal a serious reaction and should be reported at once.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada Ayurvedic Hospital",
    groups: [
      {
        sub: "Moradabad Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, with contact number 9410447000 for appointments and enquiries.",
          "A vaidya is available on Sundays at this branch, so please call before visiting to confirm availability and timing.",
        ],
      },
      {
        sub: "Main Branch in Bilari",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, with contact number 8126364606.",
          "The main branch is open daily from 10:00 AM to 2:00 PM, and free OPD consultation is offered on the 15th of every month.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Can Ayurveda cure high uric acid permanently?",
    a: "A permanent cure cannot be guaranteed. Regular care, diet and testing are important.",
  },
  {
    q: "What is the normal uric acid level?",
    a: "Ranges vary by laboratory, age and sex. Check the range on your report.",
  },
  {
    q: "Is dal harmful in high uric acid?",
    a: "Moderate amounts of dal usually suit many people. Kidney patients may need limits.",
  },
  {
    q: "Does lemon water cure uric acid?",
    a: "No. It can add to fluid intake but is not a treatment.",
  },
  {
    q: "Can I stop allopurinol after starting Ayurvedic medicines?",
    a: "Do not stop it on your own. Consult the prescriber first.",
  },
  {
    q: "How often should uric acid be tested?",
    a: "It depends on your condition. Testing is often more frequent while treatment is being adjusted.",
  },
  {
    q: "Can high uric acid affect the kidneys?",
    a: "It is linked with kidney stones and kidney problems. Get kidney function checked.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 9410447000 or 8126364606, or use the website appointment page.",
  },
];

export default function BalpradaUricAcidAyurvedicTreatment() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Uric Acid Treatment Ayurvedic in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Ayurvedic Care for High Uric Acid at Balprada
              </h2>

              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                {introPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>

                <div className="space-y-8 text-gray-700">
                  {section.groups.map((group) => (
                    <div key={group.sub}>
                      <h3 className="mb-3 font-semibold text-gray-900">
                        {group.sub}
                      </h3>
                      <ul className="list-disc space-y-3 pl-5">
                        {group.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation for Uric Acid Care
              </h2>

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