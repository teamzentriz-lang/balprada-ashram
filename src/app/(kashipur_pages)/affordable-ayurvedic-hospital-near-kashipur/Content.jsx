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
    title: "Looking for an Affordable Ayurvedic Hospital Near Kashipur?",
    points: [
      "Families in Kashipur searching for an affordable Ayurvedic hospital usually want honest guidance, clear communication and a care plan that does not feel confusing or rushed.",
      "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
      "The hospital is built on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji, and service to patients remains central to its identity through Balprada Jansewa and its ashram-based approach.",
      "This page explains how Balprada makes care easier to approach, including free OPD on the 15th of every month, in-house medicines, in-house lab support and a clear consultation process.",
      "The website does not publish a price list, so this page does not state any fees and instead tells you how to ask for clarity before you begin.",
    ],
  },
  {
    title: "What Affordable Care Means for Patients",
    points: [
      "Affordable care is not only about a low bill, because it also depends on clear advice, avoiding repeated tests and understanding the full plan before starting.",
      "A patient who knows what is being advised, why it is advised and how long follow-up may continue can plan expenses and travel more comfortably.",
      "Care that combines consultation, medicines, diet discipline and lab support in one place can reduce the effort of moving between several providers.",
      "Balprada's website does not publish prices, so patients are encouraged to ask the team directly about medicines, tests and therapies.",
      "Always ask for clarity before starting any programme, especially for long-term conditions where follow-up may continue over time.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    points: [
      "Balprada was founded in 1991 with a vision of Ayurvedic healing and social service, and it now brings together a chikitsalaya, research, herbal wellness, pathology, yoga, naturopathy and ashram-based service.",
      "Its mission is to provide reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "The hospital describes its care as holistic, combining experienced doctors, in-house herbal medicines, disciplined routines and a peaceful ashram environment.",
      "Its guiding message is that all may be happy and healthy and that no one should suffer, which reflects the service-first spirit stated on the website.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Balprada offers free OPD consultation on the 15th of every month, which is stated on the homepage and the OPD page.",
      "This is a practical way for Kashipur patients to meet the doctor, share reports and understand the Ayurvedic approach before planning a longer care journey.",
      "The free OPD covers consultation, and prices for medicines, tests or therapies are not stated on the website, so these should be asked at the branch.",
      "Calling a day or two before the 15th helps you confirm the branch, the timing and the documents to carry.",
      "On other days, the ashram and clinic remain open 7 days a week, with consultation from 10:00 AM to 2:00 PM.",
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
        after: ", and WhatsApp appointment requests can be sent to 8126364606.",
      },
      "The website does not publish distances, travel times or stay arrangements from Kashipur, so please confirm these with the team before planning the trip.",
    ],
  },
  {
    title: "In-House Medicines and Herbal Wellness",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "Having in-house medicine preparation means the care plan, the medicines and the guidance come from the same ecosystem.",
      "Dr. Chetan Anand is listed with more than 7 years of experience in herbal product research and development, along with advisory work in free health camps.",
      "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products, and enquiries can be made by phone or the contact form.",
      "Prescribed medicines should be changed or stopped only by the treating doctor.",
    ],
  },
];

const concerns = [
  {
    title: "Kidney and Urinary Care",
    points: [
      "Ayurvedic consultation and lifestyle care are offered for kidney function, swelling, stones and diabetes-linked kidney concerns.",
      "Listed care areas include kidney failure, kidney stones and swelling, and the plan depends on the patient's reports and history.",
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
      "Listed areas include diabetes, hypothyroidism and hyperthyroidism, supported by HbA1c, blood sugar and thyroid profile testing in the lab.",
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
      "The lab page states that patients should contact the laboratory to confirm the exact test, preparation, price and reporting time.",
      "Carrying recent reports helps the doctor decide which tests are really needed, so that repeated testing can be avoided where possible.",
    ],
  },
  {
    title: "Supportive Facilities Under One Ecosystem",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery, and suitability and frequency are decided only after individual assessment.",
      "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
      "Naturopathy uses simple, nature-led practices and supportive routines that work with the body's natural healing capacity.",
      "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
      "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
      "Patients should ask the doctor which facilities are truly needed for their condition, so that the plan stays focused and clear.",
    ],
  },
  
  {
    title: "Care Process: From Consultation to Follow-Up",
    points: [
      {
        label: "Consultation:",
        text: "the doctor reviews the concern, history, reports and current medication before suggesting the next care step.",
      },
      {
        label: "Ayurvedic plan:",
        text: "care is planned with Balprada's Ayurvedic medicines, diet discipline and lifestyle correction where suitable.",
      },
      {
        label: "Supportive facilities:",
        text: "yoga, naturopathy, Panchakarma and pathology support help make the journey more complete.",
      },
      {
        label: "Follow-up:",
        text: "regular review helps the team observe progress, adjust guidance and support long-term discipline.",
      },
      "Ask at the first visit how long follow-up may continue, so you can plan your travel from Kashipur sensibly.",
    ],
  },
  {
    title: "Questions to Ask Before You Begin",
    points: [
      "Ask which medicines, tests and therapies are being advised and why each one is needed for your condition.",
      "Ask how long the plan may continue and how often follow-up review will be needed.",
      "Ask whether any recent reports can be used, so that repeated testing is avoided where possible.",
      "Ask for the cost of the complete plan together, so that you understand the total before you start.",
      "Ask whether the free OPD day on the 15th suits your first visit.",
    ],
  },
  {
    title: "How to Book an Appointment from Kashipur",
    points: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
      "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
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
    ],
  },
  {
    title: "Jansewa and the Ashram Environment",
    points: [
      "Balprada Jansewa Sansthan carries out social service work that includes elder care, Navtarun Ashram, residential support initiatives and Gaushala-based service.",
      "Patient reviews on the website mention excellent guidance by Vaidya ji and the hospital team, genuine herbal preparations and a calm, healing atmosphere.",
      "Visitors describe the staff as humble and kind, which can help first-time patients feel comfortable.",
      "The ashram environment brings together naturopathy, yoga, meditation, Panchakarma and physiotherapy in a peaceful setting.",
    ],
  },
  {
    title: "Why Kashipur Patients Choose Balprada",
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
        text: "consultation, in-house medicines, pathology support and supportive facilities in one ecosystem.",
      },
      {
        label: "Clarity:",
        text: "patients are encouraged to ask the team about medicines, tests and therapies before starting.",
      },
      {
        label: "Responsibility:",
        text: "care is planned after individual assessment, and emergencies are directed to urgent medical care.",
      },
    ],
  },
];

const faqs = [
  {
    q: "Is there a free OPD?",
    a: "Yes. Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Does Balprada publish a price list?",
    a: "No. The website does not state prices, so please ask the team directly.",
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
    q: "How do I book an appointment?",
    a: "Call 8126364606 or 9410447000, message on WhatsApp or use the website form.",
  },
  {
    q: "Is a lab available?",
    a: "Yes. The lab supports blood and urine tests, and calling ahead confirms specific tests.",
  },
  {
    q: "What should I carry?",
    a: "Carry prescriptions, recent reports, current medicines and a note of symptoms.",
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

export default function BalpradaAffordableAyurvedicHospitalKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Affordable Ayurvedic Hospital Near Kashipur: Balprada Ayurvedic
              Hospital &amp; Research Center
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