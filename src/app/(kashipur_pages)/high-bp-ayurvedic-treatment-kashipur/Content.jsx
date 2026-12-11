import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Does Balprada offer high BP care?",
    a: "Yes. The website lists a Blood Pressure care page and Heart and Lifestyle Care.",
  },
  {
    q: "Can I stop my BP tablets?",
    a: "No. Change them only on your own doctor's advice.",
  },
  {
    q: "Is there a branch in Kashipur?",
    a: "No. Branches are at Bilari and in New Moradabad.",
  },
  {
    q: "What are the OPD timings?",
    a: "Consultation runs from 10:00 AM to 2:00 PM, 7 days a week.",
  },
  {
    q: "Is there a free OPD?",
    a: "Yes. Free OPD is available on the 15th of every month.",
  },
  {
    q: "Which tests are available?",
    a: "Lipid, diabetes, kidney, liver, thyroid, CBC, urine and vitamin tests are listed.",
  },
  {
    q: "How do I book?",
    a: "Call 8126364606 or 9410447000, use WhatsApp or the website form.",
  },
];

const introPoints = [
  "Many families in Kashipur live with high blood pressure for years, often alongside stress, irregular routines, weight gain or diabetes, and they look for Ayurvedic support that fits everyday life.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "The website has a dedicated Blood Pressure page, which says routine, stress management and monitored care support blood pressure control.",
  "Blood pressure also sits inside the Heart and Lifestyle Care area, which covers heart, blood pressure, diabetes, weight and stress concerns.",
  "This page explains how blood pressure care works at Balprada, what to carry, how to reach the branches from Kashipur and what to ask before starting.",
  "The website does not promise cure or quick results, and neither does this page.",
];

const sections = [
  {
    title: "Why High Blood Pressure Needs Careful, Monitored Care",
    items: [
      "High blood pressure often gives no clear symptoms, so regular measurement matters more than waiting for discomfort.",
      "It is closely linked with heart health, which is why the website places blood pressure care alongside heart and lifestyle care.",
      "Stress, poor sleep, irregular meals, low movement and weight gain are everyday factors that families commonly connect with blood pressure.",
      "Because readings can change through the day, monitored care and regular review are more useful than one-time checks.",
      "Ayurvedic guidance should work with, and not replace, the treatment already advised by the patient's own doctor.",
    ],
  },
  {
    title: "Safety First: Medicines and Warning Signs",
    items: [
      "Patients on blood pressure medicines must continue them exactly as prescribed and should never stop or reduce them because of any other advice.",
      "Any change in prescribed medicines should be discussed only with the treating doctor.",
      "Severe headache, chest pain, sudden breathlessness, blurred vision, weakness on one side, confusion, fainting or trouble speaking need emergency medical care immediately.",
      "The website gives no blood pressure targets, medicine cautions or warning-sign list, so do not wait for clinic advice in an emergency.",
      "Pregnant women, elderly patients and people with kidney or heart conditions should share their full history before any new plan.",
    ],
  },
  {
    title: "What the Blood Pressure Care Page Says",
    items: [
      ["Routine:", "daily routine is treated as part of blood pressure care, covering meal times, sleep and movement."],
      ["Stress management:", "stress is named as a key part of the approach, with support available through yoga, meditation and guided care."],
      ["Monitored support:", "care is reviewed regularly instead of being given once and forgotten."],
      ["Consultation:", "symptoms, history, current treatment, food habits, sleep, stress and routine are all considered."],
      ["Reports:", "diagnostic reports may be reviewed where relevant."],
      ["Plan:", "the plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities."],
      ["Review:", "progress is checked regularly so the plan can stay practical."],
    ],
  },
  {
    title: "How a Consultation Typically Works",
    items: [
      "Step one is a conversation about how long blood pressure has been high, what readings you see at home and which medicines you take.",
      "Step two is a review of food habits, sleep, stress, work routine and activity.",
      "Step three is a look at reports such as blood sugar, lipid profile, kidney and liver tests, if available.",
      "Step four is a plan built around your routine, which may include medicines, diet guidance and supportive facilities.",
      "Step five is follow-up, where changes in readings, sleep and energy are reviewed.",
      "Ask the team to explain the plan in simple language and note it down for the family.",
    ],
  },
  {
    title: "Routine and Daily Habits",
    items: [
      "The website lists routine as the first support for blood pressure control, so fixed meal times, regular sleep and a steady morning schedule are good topics to raise.",
      "Lifestyle correction is part of the care plan, and it focuses on realistic changes that a family can actually follow.",
      "The website does not publish a diet chart or salt limits, so ask the team what suits your condition and follow your doctor's instructions on salt and fluids.",
      "Gentle daily movement is part of the lifestyle approach, but ask what level of activity is safe for you.",
      "Small, steady changes are easier to continue than a sudden full overhaul.",
      "Involve the whole family in meals and routine, since shared habits are easier to keep.",
      "Keep a simple diary of readings, sleep and mood for a few weeks, and bring it to follow-up visits so the team can see patterns.",
      "Ask for guidance in your own language and write down each instruction before leaving the clinic.",
    ],
  },
  {
    title: "Stress Management, Yoga and Breath Practice",
    items: [
      "The website says yoga and Ayurveda support balance across body, mind and breath.",
      "Yoga sessions are described as breath and posture practice, routine building and stress support.",
      "Suitability is decided after individual assessment, so share your conditions, medicines and mobility concerns first.",
      "Ask whether any posture, breath hold or intense practice should be avoided in your case.",
      "Regular practice is described as helping patients build discipline, strength and calm.",
    ],
  },
  {
    title: "Meditation, Sleep and Calm",
    items: [
      "Guided meditation and breath awareness are listed to support emotional steadiness and restorative rest.",
      "The website lists stress and sleep support as part of the meditation programme.",
      "Poor sleep and constant worry are common companions of high blood pressure, so these sessions can be a useful part of the plan.",
      "The programme works alongside Ayurvedic consultation, and suitability is decided individually.",
      "Patients feeling persistently anxious or low should also speak to their doctor.",
    ],
  },
  {
    title: "Diabetes, Weight and Blood Pressure Together",
    items: [
      "The website groups blood pressure with diabetes and obesity because food, activity, metabolism and habits connect them.",
      "Diabetes care is described as food, activity, medicines and regular testing, and diabetes medicines must not be changed without the doctor's advice.",
      "Sustainable weight care focuses on metabolism, habits and realistic routines.",
      "Patients with more than one concern should describe all of them in a single consultation so the plan is joined up.",
      "The website does not give weight or sugar targets, so ask for guidance that fits you.",
    ],
  },
  {
    title: "Lab Tests Available at Balprada",
    items: [
      "The in-house pathology lab lists a Lipid Profile with total cholesterol, HDL and LDL, triglycerides, and VLDL and ratios.",
      "The Lipid Profile page says fasting may be advised depending on the clinician's request, so confirm while booking.",
      "The Diabetes Profile covers blood sugar and HbA1c.",
      "The Kidney Function Test covers creatinine, urea or BUN, uric acid and electrolytes, which are useful for patients with long-standing blood pressure.",
      "Other listed tests include Complete Blood Count, Liver Function Test, Thyroid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
      "The lab page does not list ECG or echo, and the website does not publish prices or reporting times, so call the lab on 8126364606 to confirm.",
    ],
  },
  {
    title: "Supportive Facilities Beyond Consultation",
    items: [
      "Yoga for breath, posture and stress support.",
      "Meditation for sleep, calm and emotional steadiness.",
      "Naturopathy for natural therapies and lifestyle correction.",
      "Physiotherapy for movement and routine support, where suitable.",
      "Panchakarma is listed among the facilities, and suitability is decided only after assessment.",
      "Not every patient needs every facility, so ask what is actually advised for you.",
    ],
  },
  {
    title: "In-House Medicines",
    items: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "The website does not name particular medicines or herbs for blood pressure, so ask the team what is advised and why.",
      "Take Ayurvedic medicines only as advised after consultation.",
      "Tell the team about every tablet, supplement and herbal product you already take.",
      "Keep taking prescribed blood pressure tablets unless your own doctor changes them.",
    ],
  },
  {
    title: "OPD Timings and Free OPD Day",
    items: [
      "The ashram and clinic remain open 7 days a week.",
      "Consultation timing is 10:00 AM to 2:00 PM, and calling before a visit is advised to confirm branch availability.",
      "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit.",
      "The website does not publish fees for medicines, tests or therapies.",
      "Patients with very high readings or symptoms should get medical care first and travel later.",
    ],
  },
  {
    title: "Branch Locations for Kashipur Patients",
    items: [
      "Balprada does not have a branch in Kashipur, so patients travel to one of two branches in the Moradabad region.",
      ["Main Branch:", "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily from 10:00 AM to 2:00 PM. Phone: 8126364606."],
      ["Moradabad Branch:", "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday availability is listed, so call first. Phone: 9410447000."],
      <>
        Email:{" "}
        <a
          href="mailto:balpradaindia@gmail.com"
          className="text-blue-900 underline"
        >
          balpradaindia@gmail.com
        </a>
        . WhatsApp: 8126364606.
      </>,
      "The website gives no distances, travel times or stay details from Kashipur, so confirm these with the team before you travel.",
    ],
  },
  {
    title: "What to Carry for Your First Visit",
    items: [
      "Previous prescriptions and a list of all current medicines, with doses.",
      "A written record of home or clinic blood pressure readings with dates and times.",
      "Recent blood tests such as sugar, HbA1c, lipid profile, kidney and liver tests.",
      "Cardiac reports such as ECG or echo, if you have them.",
      "A short note of symptoms such as headache, dizziness, tiredness, palpitations or poor sleep.",
      "A family member who knows your history and can help with travel.",
    ],
  },
  {
    title: "How to Book from Kashipur",
    items: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch.",
      "Send a WhatsApp message to 8126364606 with the patient's name, concern and preferred visit day.",
      "Use the Book Appointment form on the website, choose your preferred branch and write blood pressure as the health concern.",
      "The website states no confirmation time, so call the branch if you do not hear back.",
    ],
  },
  {
    title: "Questions to Ask Before You Begin",
    items: [
      "Ask what the plan includes, how long it may continue and how often review is needed.",
      "Ask how it will fit with your doctor's treatment and current medicines.",
      "Ask whether any herb, supplement, yoga posture or therapy could be unsuitable for you.",
      "Ask for the total cost of the plan together before you commit.",
      "Ask which warning signs mean you should seek emergency care at once.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    items: [
      ["Experience:", "35 years of Ayurvedic care since 1991, rooted in seva and community service."],
      ["Focus:", "a dedicated Blood Pressure page and a wider Heart and Lifestyle Care area."],
      ["Access:", "open 7 days a week with free OPD on the 15th of every month."],
      ["Responsibility:", "care is planned after individual assessment with regular review and no promise of cure."],
    ],
  },
];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {items.map((item, i) => (
        <li key={i}>
          {Array.isArray(item) ? (
            <>
              <span className="font-semibold">{item[0]}</span> {item[1]}
            </>
          ) : (
            item
          )}
        </li>
      ))}
    </ul>
  );
}

export default function BalpradaHighBpKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                High BP Ayurvedic Treatment in Kashipur: Blood Pressure Care at
                Balprada Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Searching for High BP Ayurvedic Treatment Near Kashipur?
              </h2>
              <Bullets items={introPoints} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>
                <Bullets items={section.items} />
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Blood Pressure Consultation
              </h2>

              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                confirm your branch, visit day and the reports to carry.
              </p>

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
                      <a href="tel:8126364606" className="hover:underline">
                        8126364606
                      </a>
                      <span className="text-gray-400">|</span>
                      <a href="tel:9410447000" className="hover:underline">
                        9410447000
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