import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Women often manage family, studies, jobs and household duties together, so tiredness, painful periods or irregular cycles are easily ignored until they begin to affect daily comfort and confidence.",
  "Those searching for ayurvedic women health treatment in Moradabad usually want patient listening, privacy and a plan that considers food, sleep, stress, digestion and menstrual history together.",
  "The women wellness programme at Balprada Ayurvedic Hospital focuses on hormonal balance, menstrual health, weakness and maternal wellness through consultation, diet guidance and follow up.",
  "Ayurveda may support comfort and healthier habits, but it cannot promise a guaranteed cure, and some conditions also need gynaecological examination, scans or other medical treatment.",
];

const sections = [
  {
    title: "Ayurvedic Understanding of Women Health",
    groups: [
      {
        sub: "Balance of Doshas and Digestion",
        points: [
          "Ayurveda views health as a balance of Vata, Pitta and Kapha, supported by good digestion, proper nourishment, restful sleep and a daily routine that suits the individual.",
          "Disturbed Vata is commonly associated with pain and irregular cycles, Pitta with burning and heavy flow, and Kapha with sluggishness, heaviness and delayed periods.",
          "Weak digestion can affect how well the body is nourished, which is why appetite, gas, acidity and bowel habits are discussed even when the main complaint is menstrual.",
        ],
      },
      {
        sub: "Care Through Life Stages",
        points: [
          "Young girls may need guidance on regular meals, menstrual hygiene, iron rich food and healthy activity, especially when skipped breakfast and long study hours are common.",
          "Women in reproductive years often seek support for cycle discomfort, weakness, weight changes or family planning, and each concern deserves its own proper assessment.",
          "Around menopause, changes in sleep, mood, body heat, bones and heart health become important, so regular screening should continue along with any Ayurvedic support.",
        ],
      },
    ],
  },
  {
    title: "Common Women Health Concerns",
    groups: [
      {
        sub: "Irregular and Painful Periods",
        points: [
          "Delayed, frequent or missed periods may be related to pregnancy, stress, weight change, thyroid disorders, PCOS or medicines, so the cause should be checked before treatment.",
          "Mild cramps are common, but pain that stops school or work, worsens over time or does not respond to simple measures needs examination for problems such as endometriosis.",
          "Keeping a note of dates, number of bleeding days, pad usage and pain level makes it much easier to understand the pattern during consultation.",
        ],
      },
      {
        sub: "Heavy Bleeding",
        points: [
          "Doctors use the term abnormal uterine bleeding when flow differs from the usual pattern, including bleeding that lasts longer than seven days or is very heavy.",
          "Fibroids, polyps, hormonal disturbance, thyroid problems and blood clotting disorders are possible reasons, which cannot be separated reliably by symptoms alone.",
          "Continued heavy flow can drain iron stores and cause weakness, dizziness or breathlessness, so blood tests and timely care are important.",
        ],
      },
      {
        sub: "PCOS and Hormonal Imbalance",
        points: [
          "PCOS may show as irregular cycles, acne, extra facial or body hair, hair thinning, weight gain or difficulty in conceiving, although not every woman has all these signs.",
          "Care usually gives importance to balanced food, regular movement, better sleep and weight management where needed, along with monitoring of blood sugar and other risks.",
          "Thyroid imbalance can produce similar complaints such as fatigue, weight change and cycle disturbance, so testing helps avoid guesswork.",
        ],
      },
      {
        sub: "White Discharge and Weakness",
        points: [
          "Some clear or white discharge is normal and changes during the cycle, but itching, foul smell, unusual colour, burning or pelvic pain may point to infection.",
          "Persistent tiredness, body ache, hair fall or poor concentration can be linked with anaemia, low vitamin levels, thyroid disease, poor sleep or emotional stress.",
          "Home remedies and repeated tonics may delay the correct diagnosis, so symptoms that continue for several weeks should be reviewed properly.",
        ],
      },
    ],
  },
  {
    title: "Assessment Before Treatment",
    groups: [
      {
        sub: "Health History",
        points: [
          "The consultation reviews the menstrual cycle, pregnancies, miscarriages, breastfeeding, digestion, sleep, stress, work routine and past illnesses in a private and respectful manner.",
          "Patients should bring old prescriptions, ultrasound reports, blood results and a list of current medicines, including contraceptive or hormone tablets and any supplements.",
          "Tell the team clearly if you are pregnant, may be pregnant, are breastfeeding or are planning a baby, because this changes which medicines and therapies are safe.",
        ],
      },
      {
        sub: "Tests That May Help",
        points: [
          "Depending on symptoms, haemoglobin, iron status, thyroid profile, blood sugar, urine examination, pregnancy test or pelvic ultrasound may be advised.",
          "The pathology lab at Balprada supports blood, urine and diagnostic testing, and findings that need gynaecology or other specialist care should be followed up promptly.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic Treatment Approach for Women",
    groups: [
      {
        sub: "Personalised Plan",
        points: [
          "A care plan may combine Ayurvedic medicines, digestion support, diet correction, routine changes and relaxation practices, chosen according to age, strength, symptoms and reports.",
          "The goal is to work on contributing habits and improve comfort, while tracking practical changes such as pain days, cycle pattern, energy, sleep and test values.",
          "Follow up visits allow the plan to be adjusted, and lack of improvement should lead to further assessment rather than simply adding more products.",
        ],
      },
      {
        sub: "Herbs Traditionally Used",
        points: [
          "Shatavari is widely used in Ayurveda for women, while Ashoka and Lodhra are traditionally considered for certain menstrual complaints after proper assessment.",
          "Guduchi, Amla and Triphala may be included for general support or digestion, but their suitability depends on existing illnesses and the medicines already being taken.",
          "Scientific evidence for many herbal uses is still limited, and a traditional herb is not automatically safe for everyone or for every stage of life.",
          "Pregnant and breastfeeding women should not take any herb or therapy without advice from a qualified professional.",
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
          "Abhyanga, a gentle oil massage, may support relaxation and relieve body stiffness, though it may need to be avoided during fever, skin infection or heavy bleeding.",
          "Basti, a medicated enema, and Virechana, a supervised purgation, are described for selected imbalances and require careful screening before they are considered.",
          "Shirodhara may be chosen for stress and disturbed sleep in suitable patients, as these often accompany hormonal and menstrual complaints.",
        ],
      },
      {
        sub: "Safety Points",
        points: [
          "Purification therapies are generally avoided during pregnancy, menstruation, severe weakness or anaemia, and a full health history is necessary before planning.",
          "Please confirm which procedures are currently available, who will assist female patients, how many sittings are advised and the expected charges.",
        ],
      },
    ],
  },
  {
    title: "Diet for Women Wellness",
    groups: [
      {
        sub: "Foods to Include",
        points: [
          "Eat fresh meals on time with whole grains, pulses, seasonal vegetables, green leafy vegetables, fruits, curd or milk if suitable, and a modest amount of ghee.",
          "Iron can come from chana, lentils, spinach, sesame, jaggery and dates, and adding amla or lemon to meals may help the body absorb plant iron.",
          "Calcium and protein from milk, paneer, ragi, sesame, pulses and soy support bones and muscles, especially during teenage years, breastfeeding and after menopause.",
        ],
      },
      {
        sub: "Foods and Habits to Limit",
        points: [
          "Reduce deep fried snacks, packaged foods, sugary drinks and excess tea or coffee, and avoid taking tea with meals because it can lower iron absorption.",
          "Avoid crash diets and long fasting, particularly with weakness, diabetes, pregnancy or breastfeeding, as they may disturb energy levels and menstrual cycles.",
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
          "Walking, gentle stretching and asanas such as Baddha Konasana, Balasana and Shavasana may help flexibility and relaxation when practised comfortably and regularly.",
          "Anulom Vilom and Bhramari can support calmness, while strong breathing practices and difficult postures should be avoided in pregnancy unless properly advised.",
        ],
      },
      {
        sub: "Healthy Habits",
        points: [
          "Aim for regular sleep, daily sunlight, enough water and short breaks during long work, since small steady habits are easier to continue than strict rules.",
          "Change menstrual products on time, wear breathable cotton clothing and avoid scented washes or douching, which can disturb the natural protective balance.",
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
          "Seek immediate care for bleeding that soaks a pad every hour for several hours, fainting, severe weakness or sudden severe pain in the lower abdomen.",
          "Bleeding during pregnancy, fever with pelvic pain or foul discharge, and severe headache or blurred vision during pregnancy need urgent hospital assessment.",
          "Any bleeding after menopause, a new breast lump or unusual nipple discharge should be examined soon, even when there is no pain.",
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
    q: "Can Ayurveda help irregular periods?",
    a: "It may support cycle health. The cause, including pregnancy or thyroid disease, should be checked first.",
  },
  {
    q: "Is PCOS permanently curable?",
    a: "No permanent cure can be promised. Lifestyle care and regular monitoring can help manage it.",
  },
  {
    q: "Can I take Ayurvedic medicines during periods?",
    a: "It depends on the medicine. Ask before continuing any product.",
  },
  {
    q: "Is treatment safe during pregnancy?",
    a: "Only with qualified guidance. Do not self medicate.",
  },
  {
    q: "Is white discharge always a disease?",
    a: "No. Itching, smell, colour change or pain should be checked.",
  },
  {
    q: "How long does treatment take?",
    a: "It depends on the condition, its duration and your response.",
  },
  {
    q: "Should I stop my hormone or thyroid medicines?",
    a: "Do not stop them without advice from the prescriber.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 9410447000 or 8126364606, or use the website appointment page.",
  },
];

export default function BalpradaWomenHealthAyurvedicTreatment() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Women Health Treatment in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Women Wellness Care at Balprada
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
                Book a Consultation for Women Health Care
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