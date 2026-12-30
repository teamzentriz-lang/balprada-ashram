import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const introPoints = [
  "Finding the right place for a long standing health concern can be difficult, since many clinics use similar promises while patients need clear guidance, safety and steady follow up.",
  "People searching for a top Ayurvedic treatment centre in Moradabad should compare services, medicine quality, testing support, honest communication and referral advice rather than trusting a title alone.",
  "Balprada Ayurvedic Hospital and Research Center brings consultation, self prepared medicines, lifestyle guidance, supportive therapies and pathology services together for planned Ayurvedic care.",
  "The right choice depends on your condition, travel comfort and medical needs, and no centre can honestly guarantee the same result for every person.",
];

const sections = [
  {
    title: "About Balprada",
    groups: [
      {
        sub: "A Service Based Beginning",
        points: [
          "The institution was founded in 1991 by Sw. Vaidya Vijay Pal Singh Ji with a focus on Ayurvedic healing and social service.",
          "Its work includes a hospital and research centre, clinic, ashram, pathology lab and herbal wellness services, giving patients access to several forms of support.",
          "The stated aim is to provide reliable care for chronic and serious concerns through consultation, medicines, lifestyle advice and a compassionate approach.",
        ],
      },
      {
        sub: "Community Activities",
        points: [
          "Jansewa work includes free and subsidised healthcare for underprivileged people, along with support for elderly persons, children in need, schooling and Gaushala seva.",
          "Patients seeking financial support should ask directly about eligibility, because fixed concession amounts and formal selection rules are not listed on the website.",
        ],
      },
    ],
  },
  {
    title: "Signs of a Good Ayurvedic Treatment Centre",
    groups: [
      {
        sub: "Careful Assessment",
        points: [
          "A sound centre asks about symptoms, past illnesses, current medicines, allergies, digestion, sleep, work routine and reports before suggesting a treatment plan.",
          "It recognises when pain, weakness or breathlessness may need urgent hospital care, further testing or a specialist rather than only herbal medicine.",
          "Patients should have time to ask questions and should understand what is being treated, how progress will be measured and when review is needed.",
        ],
      },
      {
        sub: "Clear and Safe Communication",
        points: [
          "Medicines should have understandable instructions for dose, timing, food restrictions, duration and storage, with advice about possible unwanted effects.",
          "Charges for consultation, medicines, tests and therapies should be discussed openly, especially when treatment may continue for several weeks or months.",
          "Guaranteed cure claims and advice to stop all modern medicines without proper discussion are warning signs that deserve serious caution.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns Supported",
    groups: [
      {
        sub: "Kidney and Urinary Care",
        points: [
          "Patients may seek support for kidney failure, kidney stones and swelling, with attention to diet, fluid guidance, medicine review and regular test monitoring.",
          "Advanced kidney disease needs specialist supervision, and Ayurvedic care must not delay dialysis, transplant assessment or emergency treatment when these are required.",
        ],
      },
      {
        sub: "Liver and Digestive Care",
        points: [
          "Fatty liver, jaundice and weak digestion can be discussed with reports, food habits, weight changes, alcohol use and present treatment.",
          "Severe jaundice, abdominal swelling, black stools, vomiting blood or confusion require urgent medical assessment before planning routine supportive care.",
        ],
      },
      {
        sub: "Diabetes, Thyroid and Heart Health",
        points: [
          "Guidance for diabetes, thyroid imbalance, blood pressure and obesity includes practical attention to meals, activity, sleep, stress and regular measurements.",
          "Existing insulin, thyroid, heart or blood pressure medicines should be continued unless the prescribing professional changes them after review.",
        ],
      },
      {
        sub: "Cancer Support and Women Wellness",
        points: [
          "Cancer supportive care focuses on strength, food and stress, and it should be coordinated with surgery, chemotherapy, radiotherapy and oncology follow up.",
          "Women wellness services address menstrual health, hormonal balance, weakness and maternal wellbeing, with special care during pregnancy and breastfeeding.",
        ],
      },
    ],
  },
  {
    title: "Consultation and Ayurvedic Medicines",
    groups: [
      {
        sub: "Understanding the Person",
        points: [
          "Ayurveda considers constitution, digestion and the balance of Vata, Pitta and Kapha along with the main complaint and everyday habits.",
          "This view can help organise lifestyle advice, but it should be considered beside modern diagnosis and test results when illness is serious.",
        ],
      },
      {
        sub: "Herbal Medicine Guidance",
        points: [
          "Balprada prepares medicines in its own pharmacy, and patients can ask how to identify each preparation and use it correctly at home.",
          "Herbal products may affect the liver, kidneys, blood sugar, blood pressure or other medicines, so disclose every supplement before beginning treatment.",
          "Stop a suspected product and seek medical advice for rash, facial swelling, breathing difficulty, yellow eyes, persistent vomiting or unusual weakness.",
        ],
      },
    ],
  },
  {
    title: "Facilities That Support Treatment",
    groups: [
      {
        sub: "Panchakarma",
        points: [
          "Panchakarma is planned after individual assessment for cleansing, balance and recovery, with attention to preparation, food, rest and aftercare.",
          "It is not suitable for everyone, particularly some pregnant, weak or seriously ill patients, so give a complete medical history before any procedure.",
        ],
      },
      {
        sub: "Yoga and Meditation",
        points: [
          "Breath and posture practice may help patients build routine, calm and strength when movements are matched to their physical ability.",
          "Guided meditation and breath awareness aim to support emotional steadiness and restful sleep, without replacing care for serious mental health concerns.",
        ],
      },
      {
        sub: "Naturopathy and Physiotherapy",
        points: [
          "Naturopathy uses nature based practices and routine correction, which should remain gentle and appropriate to the patient strength and medical history.",
          "Physiotherapy supports safe movement, mobility and rehabilitation, especially when weakness, stiffness or reduced activity affects daily work and independence.",
        ],
      },
      {
        sub: "Pathology Services",
        points: [
          "The pathology lab provides blood, urine and other diagnostic testing, helping connect the care plan with measurable changes over time.",
          "Confirm available tests, fasting requirements, collection timing and report delivery, and carry previous results for comparison during consultation.",
        ],
      },
    ],
  },
  {
    title: "The Care Journey",
    groups: [
      {
        sub: "Step by Step Planning",
        points: [
          "Begin by calling or sending a message with the main concern, then confirm the appropriate branch, visit timing and documents to carry.",
          "During consultation, discuss symptoms, expectations, past treatment, budget and practical difficulties, so that the plan can be realistic.",
          "Medicines, diet and routine guidance may be combined with selected facilities only where they have a clear purpose and are considered suitable.",
          "Follow up reviews symptoms, test values, side effects and daily challenges, allowing changes or further referral when progress is unsatisfactory.",
        ],
      },
      {
        sub: "Realistic Progress",
        points: [
          "Some changes may be noticed within a few weeks, while chronic conditions often need longer monitoring and may not reverse completely.",
          "A simple diary of sleep, appetite, symptoms, medicines and relevant readings makes follow up more useful than relying only on memory.",
        ],
      },
    ],
  },
  {
    title: "Preparing for Your Visit",
    groups: [
      {
        sub: "What to Carry",
        points: [
          "Bring prescriptions, recent blood reports, scans, hospital discharge papers and medicine packets or clear photographs showing their names and strengths.",
          "List allergies, operations, pregnancy status and current illnesses, and bring a family member if the patient needs help explaining the history.",
        ],
      },
      {
        sub: "Questions to Ask",
        points: [
          "Ask about treatment goals, expected duration, total charges, diet limits, medicine interactions, emergency warning signs and the next review date.",
          "If you need admission or a stay, confirm present availability, nursing support, meals, attendant rules and charges before travelling.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada in Moradabad District",
    groups: [
      {
        sub: "Moradabad Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, with contact number 9410447000 for enquiries.",
          "A vaidya is available on Sundays, and visitors should call first to confirm timing and whether the branch suits their concern.",
        ],
      },
      {
        sub: "Main Branch in Bilari",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, with contact number 8126364606.",
          "Consultation runs daily from 10:00 AM to 2:00 PM, and a free OPD is offered on the 15th of every month.",
        ],
      },
    ],
  },
  {
    title: "When Emergency Care Is Needed",
    groups: [
      {
        sub: "Do Not Delay",
        points: [
          "Chest pain, severe breathlessness, fainting, stroke signs, seizure, major injury or heavy bleeding requires immediate care at an emergency hospital.",
          "Very little urine, confusion, severe abdominal pain or rapidly worsening symptoms should not wait for a Sunday consultation or monthly free OPD.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Why consider Balprada?",
    a: "It offers consultation, herbal medicines, supportive facilities and pathology services in one institution.",
  },
  {
    q: "Is Balprada officially ranked number one?",
    a: "No official ranking is listed. Compare services, safety and suitability.",
  },
  {
    q: "Is Panchakarma available?",
    a: "Yes, it is listed. Suitability depends on assessment.",
  },
  {
    q: "Are lab tests available?",
    a: "Blood, urine and diagnostic testing are listed.",
  },
  {
    q: "When is the free OPD?",
    a: "It is on the 15th of every month.",
  },
  {
    q: "Does Ayurveda guarantee a cure?",
    a: "No guaranteed cure should be expected.",
  },
  {
    q: "Can I continue current medicines?",
    a: "Do not stop them without advice from the prescriber.",
  },
  {
    q: "How can I book an appointment?",
    a: "Call 9410447000 or 8126364606, or use the appointment page.",
  },
];

export default function BalpradaTopAyurvedicTreatmentCentre() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Top Ayurvedic Treatment Centre in Moradabad
              </h1>

              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Choosing a Treatment Centre With Confidence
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
                Book a Consultation at Balprada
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