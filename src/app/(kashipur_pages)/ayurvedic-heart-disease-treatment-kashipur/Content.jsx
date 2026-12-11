import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

/*
  Point formats:
  - "plain text"
  - { label: "Bold label:", text: "rest of the sentence" }
  - { text: "text before link ", email: "balpradaindia@gmail.com", after: " text after link" }
*/

const sections = [
  {
    title: "Looking for Ayurvedic Heart Disease Treatment Near Kashipur?",
    points: [
      "Families in Kashipur dealing with heart-related concerns often look for Ayurvedic guidance that supports daily habits, stress, weight and blood pressure alongside the treatment advised by their cardiologist.",
      "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
      "Heart and Lifestyle Care is a listed care area on the website, described as integrated Ayurvedic and lifestyle care for heart, blood pressure, diabetes, weight and stress concerns.",
      "The website uses heart as a general care category and does not name specific heart diseases or claim to treat them, so this page does not promise to treat or cure any heart condition.",
      "This page explains what the heart and lifestyle care covers, what to carry, how to reach the branches from Kashipur and what to ask before you begin.",
    ],
  },
  {
    title: "Heart Care Needs Medical Supervision First",
    points: [
      "Heart conditions can become serious quickly, so Ayurvedic and lifestyle care should be taken only as supportive guidance alongside the patient's cardiologist or treating doctor.",
      "Chest pain, pressure or tightness, pain spreading to the arm or jaw, sudden breathlessness, fainting, cold sweats or palpitations with weakness need emergency medical care immediately.",
      "Patients with a diagnosed heart condition should continue all prescribed medicines, tests and check-ups exactly as advised.",
      "The website states no cautions or warning signs for heart patients, so families should not wait for any advice from a clinic during an emergency.",
      "Questions about changing heart medicines, stents, surgery or devices belong to the treating cardiologist.",
    ],
  },
  {
    title: "What Heart and Lifestyle Care Covers on the Website",
    points: [
      "The website describes a personalized plan based on food habits, movement, stress management, Ayurvedic consultation and regular monitoring, tailored to each patient's health status.",
      {
        label: "Blood pressure:",
        text: "routine, stress management and monitored care support blood pressure control.",
      },
      {
        label: "Diabetes:",
        text: "food, activity, medicines and regular testing form the core of diabetes care.",
      },
      {
        label: "Obesity:",
        text: "sustainable weight care focuses on metabolism, habits and realistic routines.",
      },
      {
        label: "Stress:",
        text: "yoga, sleep routines and guided care are offered to reduce lifestyle stress.",
      },
    ],
  },
  {
    title: "How the Consultation Works",
    points: [
      {
        label: "Consultation:",
        text: "symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before any Ayurvedic guidance is suggested.",
      },
      {
        label: "Reports:",
        text: "diagnostic reports may be reviewed where relevant, so patients should carry their latest cardiac and blood reports.",
      },
      {
        label: "Plan:",
        text: "the care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      },
      {
        label: "Follow-up:",
        text: "progress is reviewed regularly so that guidance can remain practical and responsible.",
      },
      "Ask the team to explain every part of the plan in simple language, and write it down for the family.",
    ],
  },
  {
    title: "Blood Pressure and Heart Health",
    points: [
      "High blood pressure is closely linked with heart health, and the website lists blood pressure care as part of the same category.",
      "The blood pressure page says routine, stress management and monitored care support blood pressure control.",
      "The website does not state target blood pressure values, specific diets or specific medicines for blood pressure.",
      "Patients should keep taking their prescribed blood pressure medicines and should never stop them because of any other advice.",
      "Keep a simple record of home blood pressure readings and bring it to consultation.",
    ],
  },
  {
    title: "Diabetes, Weight and the Heart",
    points: [
      "The website places diabetes and obesity in the same care category as heart and blood pressure, since lifestyle and metabolism are closely connected.",
      "Diabetes care is described as food, activity, medicines and regular testing, and patients should not change diabetes medicines without their doctor's advice.",
      "Sustainable weight care is described as a focus on metabolism, habits and realistic routines.",
      "Patients with several of these concerns should describe all of them in consultation, so that the plan is joined up.",
      "The website does not give weight targets or diet charts, so ask the team to explain what is suitable for you.",
    ],
  },
  {
    title: "Stress, Sleep and Yoga",
    points: [
      "The website says yoga, sleep routines and guided care are offered to reduce lifestyle stress.",
      "Yoga and Ayurveda support balance across body, mind and breath, helping patients build discipline, strength and calm.",
      "Sessions are described as breath and posture practice, routine building and stress support, and suitability is decided after individual assessment.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning, which is especially important for heart patients.",
      "Ask whether any posture or breathing practice should be avoided in your condition.",
    ],
  },
  {
    title: "Meditation and Breath Awareness",
    points: [
      "The website says guided meditation and breath awareness support emotional steadiness, restorative rest and a calmer healing journey.",
      "Listed elements are guided meditation, breath awareness, and stress and sleep support.",
      "The programme works alongside Ayurvedic consultation, and the team supports safe participation.",
      "Frequency and suitability are decided after individual assessment.",
      "Patients feeling very anxious or low should also talk to their doctor or a trusted family member.",
    ],
  },
  {
    title: "Lifestyle Correction and Food Habits",
    points: [
      "The website lists diet guidance and lifestyle correction as part of the care plan, and it mentions food habits without publishing a specific diet.",
      "Food advice for heart patients should be personal and should match the cardiologist's instructions about salt, fluids and medicines.",
      "Ask the team to write down food timing and daily routine in simple language for the whole family.",
      "Gentle movement and daily routine are part of the lifestyle approach, but the website does not give exercise specifics.",
      "Heart patients should ask the cardiologist how much activity is safe before starting anything new.",
    ],
  },
  {
    title: "Lipid Profile and Other Tests in the In-House Lab",
    points: [
      "The Lipid Profile is described as cholesterol and triglyceride measurements supporting cardiovascular risk assessment, using a blood sample.",
      "Listed markers are total cholesterol, HDL and LDL, triglycerides, and VLDL and ratios.",
      "The lab page says fasting may be advised depending on the clinician's request, so please confirm while booking.",
      "Other listed tests include Diabetes Profile with blood sugar and HbA1c, Kidney Function Test, Liver Function Test, Complete Blood Count, Thyroid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
      "The lab does not list ECG, echo or other cardiac tests, so those should continue with the cardiologist, and the lab page says to confirm the exact test, preparation, price and reporting time.",
    ],
  },
  {
    title: "Free OPD and Consultation Timings",
    points: [
      "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
      "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit.",
      "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies.",
      "Heart patients should plan travel carefully and avoid long journeys when unwell.",
    ],
  },
  {
    title: "Branch Locations for Kashipur Patients",
    points: [
      "Balprada does not have a branch in Kashipur, so patients travel to one of its two branches in the Moradabad region.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily from 10:00 AM to 2:00 PM. Phone: 8126364606.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday consultation availability is listed, so call before visiting. Phone: 9410447000.",
      },
      {
        text: "Email for both branches: ",
        email: "balpradaindia@gmail.com",
        after: ", and WhatsApp requests can be sent to 8126364606.",
      },
      "The website does not publish distances, travel times or stay arrangements from Kashipur, so please confirm these details with the team before travelling.",
    ],
  },
  {
    title: "What to Carry for a Heart and Lifestyle Consultation",
    points: [
      "Previous prescriptions and a list of all current medicines, including blood thinners, blood pressure and diabetes medicines.",
      "Recent cardiac reports such as ECG, echo, angiography or discharge summaries, if available.",
      "Recent blood tests, including lipid profile, blood sugar and HbA1c.",
      "A record of home blood pressure readings and weight, if you keep one.",
      "A clear note of symptoms such as breathlessness, tiredness, swelling or palpitations, and how long they have lasted.",
      "A family member who knows the patient's history and can help with travel.",
    ],
  },
  {
    title: "Tips for Families Travelling from Kashipur",
    points: [
      "Call the branch a day before travelling to confirm availability and ask which reports are most useful.",
      "Carry medicines in their original strips and take them on time during the journey.",
      "Keep reports in one folder in date order, so that the team can see how the values have changed.",
      "Know the nearest emergency facility, since the website does not describe emergency services.",
    ],
  },
  {
    title: "In-House Medicines and Herbal Wellness",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "The website does not name specific medicines or herbs for heart care, so ask the team what is being advised and why.",
      "Medicines should be taken only as advised after consultation, and prescribed heart medicines should never be stopped without the cardiologist's advice.",
      "Tell the team about every supplement and herbal product, since some can interact with heart medicines.",
    ],
  },
  {
    title: "How to Book from Kashipur",
    points: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
      "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
      "Use the Book Appointment page on the website, select your preferred branch and choose Heart as the health concern.",
      "The website does not state a confirmation time, so if you do not hear back, call the branch directly.",
    ],
  },
  {
    title: "Questions to Ask Before You Begin",
    points: [
      "Ask what the plan includes, how long it may continue and how often review will be needed.",
      "Ask how it will fit with the cardiologist's treatment and current medicines.",
      "Ask whether any herb, supplement, yoga posture or therapy could be unsuitable for your condition.",
      "Ask for the cost of the complete plan together, so that you understand the total before you start.",
      "Ask which warning signs mean you should go for emergency care at once.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      {
        label: "Experience:",
        text: "35 years of Ayurvedic care since 1991, built on seva and community service.",
      },
      {
        label: "Focus:",
        text: "Heart and Lifestyle Care is a listed care area covering heart, blood pressure, diabetes, weight and stress.",
      },
      {
        label: "Access:",
        text: "open 7 days a week with free OPD consultation on the 15th of every month.",
      },
      {
        label: "Responsibility:",
        text: "care is planned after individual assessment, with regular review and no promise of cure.",
      },
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada treat heart disease?",
    a: "The website lists heart and lifestyle care, not treatment of specific heart diseases.",
  },
  {
    q: "Can I stop my heart medicines?",
    a: "No. Change them only on your cardiologist's advice.",
  },
  {
    q: "What if I have chest pain?",
    a: "Seek emergency medical care immediately.",
  },
  {
    q: "Is a lipid test available?",
    a: "Yes. The lab lists a Lipid Profile, and calling ahead confirms details.",
  },
  {
    q: "Is there a branch in Kashipur?",
    a: "No. Balprada has branches at Bilari and in New Moradabad.",
  },
  {
    q: "What are the OPD timings?",
    a: "Consultation runs from 10:00 AM to 2:00 PM, and the clinic is open 7 days a week.",
  },
  {
    q: "Is there a free OPD?",
    a: "Yes. Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call 8126364606 or 9410447000, message on WhatsApp or use the website form.",
  },
];

function Point({ point }) {
  if (typeof point === "string") {
    return <li>{point}</li>;
  }

  if (point.email) {
    return (
      <li>
        {point.text}
        <a
          href={`mailto:${point.email}`}
          className="text-blue-900 hover:underline"
        >
          {point.email}
        </a>
        {point.after}
      </li>
    );
  }

  return (
    <li>
      <span className="font-semibold">{point.label}</span> {point.text}
    </li>
  );
}

function Section({ title, points }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 font-serif text-3xl text-gray-900">{title}</h2>

      <ul className="list-disc space-y-3 pl-5 text-gray-700">
        {points.map((point, index) => (
          <Point key={index} point={point} />
        ))}
      </ul>
    </section>
  );
}

export default function BalpradaAyurvedicHeartCareKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Heart Care and Lifestyle Support for Kashipur Patients:
              Balprada Ayurvedic Hospital &amp; Research Center
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                points={section.points}
              />
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation at Balprada
              </h2>

              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                plan your consultation, confirm OPD timings and choose the
                branch that suits you.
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