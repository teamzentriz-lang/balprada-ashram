import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Migraine is much more than an ordinary headache, as it can bring throbbing pain, nausea and strong sensitivity to light or sound that disturbs work, study, family time and sleep for many hours or even days.",
  "People searching for migraine ayurvedic treatment in Moradabad often want a plan that looks beyond the painful day and also considers food habits, digestion, sleep, stress and the daily routine that may be feeding repeated attacks.",
  "Balprada Ayurvedic Hospital brings together Ayurvedic consultation, herbal medicines, diet guidance, yoga, meditation, naturopathy, Panchakarma and pathology support, so that care can be planned around the needs of each individual.",
  "Ayurveda may help support comfort and healthier habits, but it does not promise a permanent cure, and results differ with the pattern of headache, its duration, other health conditions and how regularly advice is followed.",
];

const sections = [
  {
    title: "Understanding Migraine",
    groups: [
      {
        sub: "What Happens During a Migraine",
        points: [
          "Migraine is a neurological condition in which the brain and its pain pathways become highly sensitive, which explains why light, noise, smell and movement can feel unbearable during an attack.",
          "The pain is often felt on one side of the head and may be pulsing or pounding, although many people experience it on both sides, behind the eyes, near the temples or towards the neck.",
          "An attack commonly lasts from 4 to 72 hours when untreated, and some people feel tired, dull or unable to concentrate for a day after the main headache has settled.",
        ],
      },
      {
        sub: "Migraine in Ayurveda",
        points: [
          "Classical Ayurveda describes a condition called Ardhavabhedaka, meaning pain affecting half of the head, and its features are often compared with what modern medicine recognises as migraine.",
          "It is commonly understood through an imbalance of Vata and Pitta, sometimes with Kapha involvement, and the assessment looks at which qualities appear most strongly in the person.",
          "Vata related headache is usually linked with variable, sharp pain and poor sleep, while Pitta related headache is associated with burning, irritability and worsening with heat or missed meals.",
          "Ayurveda also gives importance to Agni, or digestive strength, because acidity, constipation and irregular eating frequently accompany repeated headaches in many people.",
        ],
      },
    ],
  },
  {
    title: "Common Symptoms of Migraine",
    groups: [
      {
        sub: "Warning Phase and Aura",
        points: [
          "Some people notice early signals hours or a day before the pain, such as frequent yawning, food cravings, neck stiffness, mood changes, tiredness or passing urine more often than usual.",
          "A smaller group experiences aura, which may include flashing lights, zigzag lines, blind spots, tingling or difficulty in speaking, usually developing gradually and settling within about an hour.",
          "A first episode of visual loss, weakness or speech difficulty should never be assumed to be migraine, because similar symptoms can occur in a stroke and need emergency care.",
        ],
      },
      {
        sub: "Attack and Recovery Phase",
        points: [
          "The attack phase may include moderate to severe head pain, nausea, vomiting, dizziness and a strong wish to lie down in a quiet, dark room away from people and screens.",
          "Routine activities such as climbing stairs, bending forward or walking quickly can increase the pain, which is one feature that helps separate migraine from a simple tension headache.",
          "After the pain reduces, many people feel drained, sleepy or foggy, so it helps to resume work gently, drink enough water and eat a light meal on time.",
        ],
      },
    ],
  },
  {
    title: "Causes and Triggers of Migraine",
    groups: [
      {
        sub: "Daily Habit Triggers",
        points: [
          "Skipping breakfast, long gaps between meals and fasting can set off attacks in sensitive people, especially when the day also involves heavy work, travel or exposure to strong sun.",
          "Too little sleep, late nights, oversleeping on holidays and frequently changing sleep timings can disturb the body rhythm and increase the chance of another episode.",
          "Low water intake, excess tea or coffee, and sudden stopping of caffeine are common but overlooked reasons for headaches that keep returning through the week.",
          "Long hours on mobile phones or computers without breaks may strain the eyes and neck, which can add to the discomfort of a person already prone to migraine.",
        ],
      },
      {
        sub: "Environmental and Body Triggers",
        points: [
          "Summer heat, humidity, bright glare, loud noise, smoke and strong perfumes are frequently reported triggers, particularly for people who travel or work outdoors in and around Moradabad.",
          "Emotional pressure, worry and even the relaxation that follows a stressful period can bring on an attack, so stress care should be a regular practice and not only an emergency step.",
          "Hormonal changes around menstruation, pregnancy or menopause can influence the frequency of migraine in women and should be mentioned clearly during consultation.",
          "Family history also matters, since migraine often runs in families, and triggers that affect one person may have no effect at all on another.",
        ],
      },
    ],
  },
  {
    title: "Assessment Before Treatment",
    groups: [
      {
        sub: "Health History Review",
        points: [
          "The first step is a careful discussion about when the headaches began, how often they occur, how long they last, where the pain is felt and what usually makes it better or worse.",
          "Digestion, bowel habits, appetite, sleep, menstrual cycle, work schedule and emotional stress are reviewed, as each of these can shape the Ayurvedic understanding of the problem.",
          "Patients should carry previous prescriptions, scan reports, blood test results and the names of all medicines being used, including painkillers bought without a prescription.",
        ],
      },
      {
        sub: "Tests and Headache Diary",
        points: [
          "Migraine is mainly identified from the history and examination, though blood pressure checks, eye testing, blood tests or imaging may be advised to rule out other causes.",
          "A headache diary kept for a few weeks can record the date, duration, severity, food, sleep, possible trigger and medicine taken, giving a clearer picture than memory alone.",
          "The pathology facility at Balprada supports blood, urine and diagnostic testing when required, and any finding that needs specialist review should be followed up without delay.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic Treatment Approach for Migraine",
    groups: [
      {
        sub: "Personalised Care Plan",
        points: [
          "Treatment usually begins with Nidana Parivarjana, which means identifying and reducing the causes and triggers that repeatedly disturb the body, instead of depending only on relief during pain.",
          "The plan may combine Ayurvedic medicines, food changes, a regular routine and relaxation practices, selected according to body constitution, strength, age, digestion and existing illnesses.",
          "Regular follow up helps review the number of headache days, severity, sleep and painkiller use, so that the plan can be adjusted on the basis of real progress.",
        ],
      },
      {
        sub: "Ayurvedic Herbs and Medicines",
        points: [
          "Herbs such as Brahmi, Shankhpushpi, Ashwagandha, Yashtimadhu and Amla are traditionally used to support calmness, sleep or digestion, but none of them is suitable for every person.",
          "Classical formulations like Pathyadi Kwath and Godanti preparations may be considered after assessment, with the dose and duration decided individually and never copied from another patient.",
          "Self medication can be risky for people with high blood pressure, kidney or liver disease, pregnancy or regular allopathic medicines, so every product should be disclosed and checked.",
          "Current prescribed migraine or blood pressure medicines should not be stopped suddenly, and any change must be discussed with the professional who prescribed them.",
        ],
      },
    ],
  },
  {
    title: "Panchakarma and Supportive Therapies",
    groups: [
      {
        sub: "Therapies Used in Ayurveda",
        points: [
          "Nasya involves placing medicated oil or liquid in the nostrils in a measured way, and it is traditionally used for disorders of the head when the person is found suitable.",
          "Shirodhara is a gentle, continuous pouring of warm or cool liquid over the forehead, chosen to support relaxation and better sleep in people whose headaches follow stress.",
          "Shiro Abhyanga, or head massage with suitable oil, may ease tightness around the scalp and neck, although pressure and oil selection should suit personal comfort.",
          "Virechana, a supervised purification procedure, may be considered in selected Pitta related cases, but it is not appropriate for weak, pregnant or seriously ill patients.",
        ],
      },
      {
        sub: "Safety Before Panchakarma",
        points: [
          "The suitability and frequency of Panchakarma at Balprada are decided after individual assessment, so patients should share existing conditions, current medicines and mobility concerns beforehand.",
          "Please ask the hospital which specific procedures are currently available, what preparation is needed, how many sittings are advised and what the expected charges will be.",
        ],
      },
    ],
  },
  {
    title: "Migraine Diet as per Ayurveda",
    groups: [
      {
        sub: "Foods to Prefer",
        points: [
          "Eat fresh, warm and simple meals at regular times, such as moong dal, rice, chapati, daliya, seasonal vegetables and a modest amount of ghee if it suits your health.",
          "Drink water through the day and include suitable fruits such as soaked raisins, pomegranate or sweet seasonal fruits, adjusting choices if you have diabetes or kidney disease.",
          "Keep dinner light and finish it at least two hours before sleep, which may support digestion and reduce night time heaviness or acidity.",
        ],
      },
      {
        sub: "Foods to Limit",
        points: [
          "Reduce very spicy, sour, fried, heavily salted and fermented foods if you notice that they increase acidity, burning or headache in your own case.",
          "Aged cheese, processed meats, instant foods, excess chocolate, alcohol and too much caffeine are possible triggers for some people and deserve careful observation.",
          "Avoid removing many foods at once without reason, because an overly restricted diet can cause weakness and missed nutrition, which may worsen headaches.",
        ],
      },
    ],
  },
  {
    title: "Yoga, Pranayama and Daily Routine",
    groups: [
      {
        sub: "Relaxing Practices",
        points: [
          "Gentle practices such as Anulom Vilom, Bhramari and slow abdominal breathing may help calm the mind when practised regularly in a quiet and comfortable place.",
          "Easy postures like Shavasana, Balasana and mild neck and shoulder stretches can release tension, but forceful movements should be avoided during an active attack.",
          "Meditation and yoga nidra can support stress management and sleep quality, and even ten to fifteen minutes daily is a practical starting point.",
        ],
      },
      {
        sub: "Healthy Routine",
        points: [
          "Wake and sleep at similar times every day, including Sundays, because a steady rhythm is one of the simplest ways to lower avoidable strain on a sensitive nervous system.",
          "Take short screen breaks, protect the head and eyes in harsh sunlight and walk regularly at a comfortable pace during cooler hours of the day.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Urgent Medical Help",
    groups: [
      {
        sub: "Danger Signs",
        points: [
          "Go to an emergency hospital at once for a sudden, explosive or worst ever headache, especially if it reaches full strength within a minute or so.",
          "Weakness of the face, arm or leg, confusion, fainting, seizure, loss of vision or slurred speech require immediate medical care and should not be treated at home.",
          "Headache with fever and stiff neck, headache after a head injury, or new severe headache during pregnancy or after the age of 50 also needs urgent evaluation.",
        ],
      },
      {
        sub: "Overuse of Painkillers",
        points: [
          "Taking common painkillers on 15 or more days a month, or triptans and combination medicines on 10 or more days, can lead to rebound headaches over time.",
          "If you need pain relief frequently, seek a proper review instead of increasing the quantity yourself, as repeated use may also affect the stomach and kidneys.",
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
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, with contact number 9410447000 for appointments and visit related enquiries.",
          "A vaidya is available on Sundays at this branch, and visitors are advised to call before coming to confirm availability and timing.",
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
    q: "Can Ayurveda cure migraine permanently?",
    a: "No permanent cure can be guaranteed. Ayurvedic care aims to support fewer triggers, better routine and improved comfort.",
  },
  {
    q: "How long does treatment take?",
    a: "It varies from person to person. Progress is usually reviewed over several weeks to a few months.",
  },
  {
    q: "Is Shirodhara useful for migraine?",
    a: "It may support relaxation in suitable patients. Evidence is still limited, so assessment is important.",
  },
  {
    q: "Can I continue my current medicines?",
    a: "Do not stop them on your own. Share the full list during consultation.",
  },
  {
    q: "Which food triggers migraine most?",
    a: "Triggers differ for everyone. Skipped meals, alcohol and excess caffeine are common ones.",
  },
  {
    q: "Can children receive Ayurvedic care for migraine?",
    a: "Children need careful medical evaluation first. Adult medicines and doses must not be used.",
  },
  {
    q: "Is Panchakarma safe during pregnancy?",
    a: "Purification procedures are generally avoided in pregnancy. Always inform the team if pregnant or planning pregnancy.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 9410447000 or 8126364606, or use the appointment page on the website.",
  },
];

export default function BalpradaMigraineAyurvedicTreatment() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Migraine Ayurvedic Treatment in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Ayurvedic Care for Migraine at Balprada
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
                Book a Consultation for Migraine Care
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