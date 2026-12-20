import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title:
    "Ayurvedic Treatment Centre Haldwani: Therapies and Wellness Care at Balprada",
  points: [
    "People looking for an Ayurvedic treatment centre in Haldwani often want more than a medicine counter. They look for therapies, food guidance, a calm setting and a plan that continues after the first visit.",
    "Balprada Ayurvedic Hospital and Research Center is located in Moradabad district, Uttar Pradesh, and not in Haldwani. Families from Haldwani can plan a visit to access Ayurvedic consultation and supportive wellness programmes under one system.",
    "With 35 years of experience since 1991, Balprada brings together Ayurvedic medicines, Panchakarma, naturopathy, yoga, meditation, physiotherapy and pathology support. Each service is chosen according to need and is not applied as a standard package.",
  ],
};

const sections = [
  {
    title: "What an Ayurvedic Treatment Centre Should Offer",
    subs: [
      {
        title: "Care Planned Around the Person",
        points: [
          "A responsible centre first understands your symptoms, reports, strength, appetite, sleep and present medicines. Two people with the same diagnosis may need very different food advice, therapy choices and levels of physical activity.",
          "The goals should be explained in simple language. You should know what the plan is meant to support, how progress will be checked, what it may cost and which parts of your existing medical treatment must continue.",
        ],
      },
      {
        title: "Support Beyond Medicines",
        points: [
          "Ayurveda gives attention to digestion, daily routine, seasonal habits and mental balance. Medicines form one part of care, while regular meals, rest, movement and calm breathing help patients build healthier conditions for recovery.",
          "Supportive facilities are useful only when they are safe and relevant. A good centre does not push every therapy on every patient, and it respects your limits, concerns and consent before a programme begins.",
        ],
      },
    ],
  },
  {
    title: "Panchakarma Programme at Balprada",
    subs: [
      {
        title: "Understanding Panchakarma",
        points: [
          "Panchakarma is a group of traditional Ayurvedic procedures intended to support cleansing, balance and recovery. At Balprada, it is coordinated with consultation and the wider treatment plan, after an individual assessment of the patient.",
          "Classical Ayurveda describes procedures such as Vamana, Virechana, Basti, Nasya and Raktamokshana. These are general terms from Ayurvedic tradition, so please ask the centre which procedures are currently offered and whether any is suitable for you.",
        ],
      },
      {
        title: "Before You Begin",
        points: [
          "Share every existing condition, current medicine, allergy, recent surgery and mobility concern. Ask what the procedure involves, how long each sitting takes, how many sittings are planned and what sensations or side effects may occur.",
          "Cleansing procedures can affect fluid and mineral balance. People with kidney disease, heart disease, advanced liver disease, severe weakness or low blood pressure need special caution, and some procedures may not be advisable at all.",
          "Pregnancy, breastfeeding, fever, active infection and recent bleeding should be reported before booking. Children and older adults also need careful screening, because a therapy tolerated by a healthy adult may be too demanding for them.",
        ],
      },
      {
        title: "Food, Rest and Recovery",
        points: [
          "Food, rest and daily routine guidance are important parts of Panchakarma care. Keep your schedule light, avoid hurried travel immediately after demanding procedures and follow the advice given for meals, fluids and activity.",
          "Tell the team at once if you feel faint, unusually tired, breathless or unwell during or after a session. Stopping early for safety is always better than completing a planned course while symptoms are getting worse.",
        ],
      },
    ],
  },
  {
    title: "Naturopathy, Yoga and Meditation",
    subs: [
      {
        title: "Naturopathy",
        points: [
          "Naturopathy at Balprada uses nature led practices, supportive routines, detox support and lifestyle correction. It works alongside Ayurvedic consultation and helps patients notice how daily choices influence comfort, energy and general wellbeing.",
          "Suitability and frequency are decided individually. Avoid long fasting, extreme heat or restrictive diets unless they have been checked against your sugar, blood pressure, kidney function and medicines, because natural methods can still carry risk.",
        ],
      },
      {
        title: "Yoga",
        points: [
          "Yoga supports posture, breathing, flexibility, strength and routine building. Gentle practice can help people who feel stiff or inactive, provided that movements are adapted to their age, condition and present level of comfort.",
          "Mention back problems, knee pain, high blood pressure, glaucoma, hernia or recent operations before joining. Certain bends, inverted positions and forceful breathing techniques may need to be changed or avoided completely.",
        ],
      },
      {
        title: "Meditation",
        points: [
          "Guided meditation and breath awareness support emotional steadiness, restful sleep and a calmer healing journey. They can be helpful for patients and caregivers who feel worried after living with a long standing health concern.",
          "A few quiet minutes practised daily are easier to continue than long sessions attempted occasionally. People receiving mental health treatment should continue it and treat meditation as an added support, not as a replacement.",
        ],
      },
    ],
  },
  {
    title: "Physiotherapy and Movement Support",
    subs: [
      {
        title: "Mobility and Rehabilitation",
        points: [
          "Physiotherapy at Balprada includes mobility assessment, guided rehabilitation and support for strength and recovery. It may be considered alongside Ayurvedic care for people with stiffness, reduced movement or weakness affecting daily tasks.",
          "Carry X ray, MRI and hospital records where available. Report numbness, loss of bladder or bowel control, recent falls or sudden weakness, since these may need urgent medical assessment before any exercise or manual therapy.",
        ],
      },
      {
        title: "Home Practice",
        points: [
          "Learn the correct way to perform each advised exercise and ask how often it should be repeated. Pain that becomes sharp, spreads or continues long after practice should be reported instead of being ignored.",
          "Simple changes in sitting height, sleeping position, lifting method and walking breaks can protect the body between sessions. These habits are especially important for office workers, drivers, farmers and people who stand for long hours.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns Supported at the Centre",
    subs: [
      {
        title: "Kidney and Liver Care",
        points: [
          "Ayurvedic consultation is available for kidney failure, kidney stones, swelling, fatty liver, jaundice and weak digestion. Recent function tests and ultrasound reports help decide what is appropriate and what should be avoided.",
          "Dialysis, prescribed kidney drugs and specialist liver treatment should not be interrupted. Ayurvedic support must be shared openly with your treating team, particularly when swelling, low urine or abnormal test values are present.",
        ],
      },
      {
        title: "Metabolic and Heart Concerns",
        points: [
          "Lifestyle and Ayurvedic support is offered for diabetes, thyroid conditions, blood pressure, obesity and stress. Progress should be followed through readings and tests, not judged only by changes in energy or body weight.",
          "Monitor sugar closely when meals or activity levels change, especially if you use insulin or sugar lowering tablets. Never stop heart, pressure or thyroid medicines without advice from the specialist who prescribed them.",
        ],
      },
      {
        title: "Women Wellness and Cancer Support",
        points: [
          "Private care is available for hormonal balance, menstrual health and weakness. Severe pain, unusually heavy bleeding or possible pregnancy needs timely medical assessment before herbs or therapies are considered.",
          "Cancer supportive care focuses on strength, diet and emotional balance. It does not replace oncology treatment, and every preparation or therapy should be cleared with the cancer team before use.",
        ],
      },
    ],
  },
  {
    title: "Your Care Journey at the Centre",
    subs: [
      {
        title: "Consultation and Assessment",
        points: [
          "Your visit begins with a discussion of the main concern, medical history, daily routine and goals. Recent reports are reviewed before supportive programmes are suggested, so that therapy choices match your actual condition and not only your preference.",
        ],
      },
      {
        title: "Planning and Coordination",
        points: [
          "A personalised plan may combine Ayurvedic medicines, diet discipline and one or more supportive facilities. Ask for the order of activities, the expected time each day and any preparation needed, so your family can arrange work and travel.",
        ],
      },
      {
        title: "Review and Follow Up",
        points: [
          "Follow up helps the team observe changes and adjust guidance. Keep a simple record of sleep, appetite, pain, readings and medicine timing, and share both improvements and difficulties honestly instead of waiting until the course ends.",
        ],
      },
    ],
  },
  {
    title: "Continuing Care at Home in Haldwani",
    points: [
      "Choose two or three habits that you can maintain, such as regular meal times, an earlier bedtime and a short daily walk. Gradual change is usually more practical than trying to copy the full centre routine immediately.",
      "Adjust food and activity to the weather and your health. Cold winter mornings and humid monsoon days can affect comfort differently, so ask what should change with the season and which advice should remain constant.",
    ],
  },
  {
    title: "Herbal Medicines and Diagnostic Support",
    subs: [
      {
        title: "In House Ayurvedic Pharmacy",
        points: [
          "Balprada Herbal Wellness prepares traditional and specialized Ayurvedic medicines under organised conditions. Patients should receive clear directions on dose, timing and duration, and should ask about anything on the label that they do not understand.",
          "Store medicines as advised and keep them away from children. Do not combine them with other herbal products on your own, and report rash, vomiting, yellow eyes, swelling or other new symptoms promptly.",
        ],
      },
      {
        title: "Pathology Lab",
        points: [
          "Balprada Labs provides blood, urine and diagnostic testing support. Reports help guide discussion and allow patients to compare results over time, especially for conditions that may worsen without obvious discomfort.",
          "Ask whether fasting is required before a test and when results will be ready. This is useful for Haldwani families who wish to complete testing and consultation during the same planned visit.",
        ],
      },
    ],
  },
  {
    title: "Planning Your Visit From Haldwani",
    subs: [
      {
        title: "Before You Travel",
        points: [
          "Call or WhatsApp 8126364606 to explain your concern and ask about consultation and therapy availability. Confirm whether a therapy can begin on the same day, how many visits may be needed and what charges apply.",
          "Ask directly about indoor admission, rooms and meals before planning an overnight stay. Do not assume that accommodation is available on arrival, and arrange for a companion if the patient needs help.",
        ],
      },
      {
        title: "Travel and Packing",
        points: [
          "Moradabad is roughly 105 to 120 kilometres from Haldwani by road, usually a journey of two and a half to three hours. Reaching the main branch in Bilari tehsil requires additional local travel.",
          "Carry reports, prescriptions, regular medicines, comfortable loose clothing, identification and emergency contacts. Patients with unstable symptoms should be treated locally first and should travel only when it is medically safe.",
        ],
      },
    ],
  },
  {
    title: "Centre Address and Timings",
    subs: [
      {
        title: "Main Branch and Ashram",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
          "The ashram and clinic are open seven days a week, with consultation from 10:00 AM to 2:00 PM. Email: balpradaindia@gmail.com.",
        ],
      },
      {
        title: "Moradabad Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001.",
          "Sunday availability is offered here. Call 9410447000 before visiting, and ask which therapies are provided at this branch.",
        ],
      },
      {
        title: "Free OPD Day",
        points: [
          "Free OPD consultation is available on the 15th of every month. Please confirm in advance whether therapies, medicines and tests are charged separately.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is the treatment centre in Haldwani?",
    a: "No. Balprada is in Moradabad district, Uttar Pradesh.",
  },
  {
    q: "Which facilities are available?",
    a: "Panchakarma, yoga, meditation, naturopathy, physiotherapy and pathology support.",
  },
  {
    q: "Can I book Panchakarma directly?",
    a: "An individual assessment is needed before any therapy is planned.",
  },
  {
    q: "How many sittings will I need?",
    a: "It depends on your condition, strength and assessment.",
  },
  {
    q: "Is therapy safe with other medicines?",
    a: "Share all medicines first so that suitability can be checked.",
  },
  {
    q: "Can I stay at the ashram?",
    a: "Call ahead to confirm rooms, meals, admission and charges.",
  },
  {
    q: "What are the consultation timings?",
    a: "The main branch offers consultation daily from 10:00 AM to 2:00 PM.",
  },
  {
    q: "How can I contact the centre?",
    a: "Call or WhatsApp 8126364606.",
  },
];

const bookingPoints = [
  "Choose care with clear information and realistic expectations. Share your health history honestly, ask about each therapy and select a plan that you can follow comfortably after returning to Haldwani.",
  "Call or WhatsApp 8126364606 to plan your visit to Balprada. This content is for general information only and does not replace personal medical advice or emergency treatment.",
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

export default function AyurvedicTreatmentCentreHaldwani() {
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

                {section.points && <BulletList points={section.points} />}

                {section.subs && (
                  <div className="space-y-8 text-gray-700">
                    {section.subs.map((sub) => (
                      <div key={sub.title}>
                        <h3 className="mb-3 font-semibold text-gray-900">
                          {sub.title}
                        </h3>
                        <BulletList points={sub.points} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Begin Your Wellness Journey
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {bookingPoints.map((point) => (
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