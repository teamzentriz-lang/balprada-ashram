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

const sectionsBeforeConcerns = [
  {
    title: "Looking for an Ayurvedic Hospital with Indoor Admission Near Kashipur?",
    points: [
      "Families in Kashipur who search for an Ayurvedic hospital with indoor admission usually want a place where the patient can be observed, guided and supported more closely than in a short OPD visit.",
      "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
      "The hospital is built on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji and combines consultation, in-house medicines, Panchakarma, yoga, naturopathy, physiotherapy and pathology support in an ashram-based environment.",
      "The facilities page of the website refers to in-patient care, Panchakarma units, a pathology lab, a pharmacy and ashram-based healing in its description.",
      "The website does not publish details such as bed numbers, room types, admission rules or stay duration, so this page tells you what is confirmed and what to ask the team before planning an admission.",
    ],
  },
  {
    title: "What the Website Confirms About Admission and Stay",
    points: [
      "The facilities page description mentions in-patient care together with Panchakarma units, a pathology lab, a pharmacy and ashram-based healing.",
      "The visible pages describe the ashram and clinic as open 7 days a week for guided consultation and follow-up care.",
      "The website does not state the number of beds, the type of rooms, visiting rules or the admission process, so none of these should be assumed.",
      "Whether admission is suitable for a particular patient is decided by the doctor after assessment, not by the patient's request alone.",
      "Always call before travelling, because branch-specific availability and arrangements can differ.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    points: [
      "Balprada was founded in 1991 with a vision of Ayurvedic healing and social service, and it now brings together a chikitsalaya, research, herbal wellness, pathology, yoga, naturopathy and ashram-based service.",
      "Its mission is to provide reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "The hospital describes its care as holistic, combining experienced doctors, in-house herbal medicines, disciplined routines and a peaceful ashram environment.",
      "Its guiding message is that all may be happy and healthy and that no one should suffer.",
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
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Vaidya ji is available on Sundays, so call before visiting. Phone: 9410447000.",
      },
      {
        text: "Email for both branches: ",
        email: "balpradaindia@gmail.com",
        after: ", and WhatsApp requests can be sent to 8126364606.",
      },
      "The website does not publish distances or travel times from Kashipur, so please confirm these details with the team before travelling.",
    ],
  },
  {
    title: "OPD First: How Admission Is Usually Decided",
    points: [
      "The care journey begins with consultation, where the doctor reviews the concern, history, reports and current medication before suggesting the next care step.",
      "Consultation timing is 10:00 AM to 2:00 PM, and free OPD consultation is available on the 15th of every month.",
      "A first OPD visit is the practical way to ask the doctor whether in-patient care is suitable for the patient's condition.",
      "The doctor can then explain the plan, the supportive facilities involved and how follow-up will continue.",
      "Emergency cases should use urgent medical care first, since the website directs emergencies to urgent care and describes the clinic as a place for guided consultation and follow-up.",
    ],
  },
  {
    title: "Panchakarma and Supportive Care",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability and frequency are decided only after the doctor's review.",
      "The programme includes traditional procedures, doctor-guided planning, recovery support and guidance on food, rest and daily routine.",
      "Patients should share existing conditions, medicines and mobility concerns before beginning Panchakarma so that participation stays safe.",
      "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
      "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
      "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
      "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
    ],
  },
];

const concerns = [
  {
    title: "Kidney and Urinary Care",
    points: [
      "Ayurvedic consultation and lifestyle care are offered for kidney function, swelling, stones and diabetes-linked kidney concerns.",
      "Listed care areas include kidney failure, kidney stones and swelling, and patients on prescribed medicines or dialysis should share every detail with the doctor.",
    ],
  },
  {
    title: "Liver and Digestive Care",
    points: [
      "Medicine, diet and routine-based care is offered for liver health, fatty liver, jaundice and weak digestion.",
      "The doctor reviews symptoms, food habits and reports such as liver function tests before suggesting the plan.",
    ],
  },
  {
    title: "Diabetes and Thyroid Care",
    points: [
      "Personalized Ayurvedic and lifestyle support is offered for blood sugar, thyroid function, energy, weight and metabolic balance.",
      "Listed areas include diabetes, hypothyroidism and hyperthyroidism, supported by lab testing where needed.",
    ],
  },
  {
    title: "Heart and Lifestyle Care",
    points: [
      "Integrated Ayurvedic and lifestyle care is offered for heart health, blood pressure, diabetes, weight and stress concerns.",
      "Blood pressure, diabetes and obesity are listed care areas, supported by yoga and routine correction where suitable.",
    ],
  },
  {
    title: "Cancer Supportive Care",
    points: [
      "Sensitive Ayurvedic supportive care is offered for strength, diet, energy and emotional balance during serious illness.",
      "This care is meant to work alongside conventional treatment, not replace it, so families should carry all oncology reports.",
    ],
  },
  {
    title: "Women's Wellness",
    points: [
      "Private and personalized care is offered for hormonal balance, menstrual health and weakness.",
    ],
  },
];

const sectionsAfterConcerns = [
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that doctors can review patient condition and progress more clearly.",
      "Tests listed on the website include Complete Blood Count (CBC), Thyroid Profile, Liver Function Test (LFT), Kidney Function Test (KFT), Diabetes Profile, Lipid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
      "Other routine and doctor-advised investigations may also be available, so call the lab to confirm the exact test, preparation, price and reporting time.",
      "For patients considering a longer stay, lab support in the same ecosystem can make it easier for the doctor to review progress.",
    ],
  },
  {
    title: "Ashram Environment and Jansewa",
    points: [
      "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
      "Patient reviews on the website mention excellent guidance by Vaidya ji and the hospital team, genuine herbal preparations and a calm, healing atmosphere.",
      "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable.",
      "Balprada Jansewa Sansthan carries out social service work, including Balprada Vridhashram for elderly and unsupported people, Navtarun Ashram for children in need, residential support initiatives and Gaushala-based service.",
      "These Jansewa services are separate social service work and should not be confused with a patient admission arrangement.",
    ],
  },
  {
    title: "Questions to Ask Before Planning an Indoor Admission",
    points: [
      "Ask whether in-patient care is suitable for the patient's condition and why the doctor advises it.",
      "Ask which branch handles admission and whether arrangements are available on your planned dates.",
      "Ask how long a stay may be advised and which therapies or routines will be included.",
      "Ask whether an attendant or family member can stay with the patient and what the visiting rules are.",
      "Ask about diet, medicines and daily routine during the stay.",
      "Ask for the cost of the complete plan together, so that you understand the total before you begin.",
      "Ask what to do in case of a sudden health problem and which urgent medical care is nearby.",
    ],
  },
  {
    title: "Preparing the Patient and Family for a Longer Visit",
    points: [
      "Share the complete medical history honestly, including every medicine, supplement and home remedy the patient is currently taking.",
      "Keep recent reports in one folder, so the doctor and lab team can find them quickly during consultation.",
      "Decide in advance which family member will accompany the patient, since arrangements for attendants should be confirmed with the team.",
      "Plan the travel from Kashipur around the 10:00 AM to 2:00 PM consultation window, and confirm the doctor's availability by phone first.",
      "Prepare questions about food, rest and daily routine, because diet discipline and lifestyle correction are part of the Ayurvedic plan.",
      "Keep the contact numbers of both branches saved on your phone for any follow-up question after the visit.",
    ],
  },
  
  {
    title: "How to Book from Kashipur",
    points: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
      "Send a WhatsApp message to 8126364606 with the patient's name, main concern and your question about indoor admission.",
      "Use the Book Appointment page on the website, select your preferred branch and health concern and submit the request.",
      "The website does not state a confirmation time, so if you do not hear back, call the branch directly.",
    ],
  },
  {
    title: "What to Carry for Your First Visit",
    points: [
      "Previous prescriptions and all current medicines, including those for blood pressure, diabetes, thyroid, kidney or heart conditions.",
      "Recent reports such as blood tests, kidney and liver function tests, scans and discharge summaries.",
      "A clear note of symptoms, how long they have lasted and your daily diet routine.",
      "A family member who knows the patient's history, especially for elderly or seriously ill patients.",
      "A list of questions about admission, so that nothing important is missed.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      {
        label: "Experience:",
        text: "35 years of Ayurvedic care since 1991 under the legacy of Sw. Vaidya Vijay Pal Singh Ji.",
      },
      {
        label: "Access:",
        text: "OPD open 7 days a week with free consultation on the 15th of every month.",
      },
      {
        label: "Completeness:",
        text: "consultation, in-house medicines, pathology support, Panchakarma, yoga, naturopathy and physiotherapy in one ecosystem.",
      },
      {
        label: "Environment:",
        text: "a calm ashram setting backed by patient reviews on the website.",
      },
      {
        label: "Responsibility:",
        text: "care is planned after individual assessment, and prescribed medicines are not stopped without the treating doctor's advice.",
      },
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada offer indoor admission?",
    a: "The facilities page mentions in-patient care, but details are not published, so please call to confirm.",
  },
  {
    q: "Are bed numbers and room types published?",
    a: "No. The website does not state these details.",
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
  {
    q: "Is a lab available?",
    a: "Yes. The lab supports blood and urine tests, and calling ahead confirms specific tests.",
  },
  {
    q: "Can I stop my current medicines?",
    a: "No. Medicines should be changed only by your treating doctor.",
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

export default function BalpradaAyurvedicHospitalIndoorAdmissionKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Hospital with Indoor Admission for Kashipur Patients:
              Balprada Ayurvedic Hospital &amp; Research Center
            </h1>

            {sectionsBeforeConcerns.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                points={section.points}
              />
            ))}

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Health Concerns Supported with Ayurvedic Care
              </h2>

              <div className="space-y-8 text-gray-700">
                {concerns.map((item) => (
                  <div key={item.title}>
                    <h3 className="mb-3 font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <ul className="list-disc space-y-3 pl-5">
                      {item.points.map((point, index) => (
                        <Point key={index} point={point} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {sectionsAfterConcerns.map((section) => (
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