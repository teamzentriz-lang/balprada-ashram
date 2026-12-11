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
    title: "Looking for an Ayurvedic Hospital with Accommodation Near Kashipur?",
    points: [
      "Patients travelling from Kashipur often need to know whether a place to stay is available, because Ayurvedic care can involve consultation, tests, therapies and follow-up over several visits.",
      "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
      "The institution brings together a chikitsalaya, in-house herbal medicines, Panchakarma, yoga, naturopathy, physiotherapy, a pathology lab and ashram-based healing in one ecosystem.",
      "The facilities page of the website refers to in-patient care, Panchakarma units, a pathology lab, a pharmacy and ashram-based healing in its description.",
      "The website does not publish details about patient accommodation, rooms, beds, meals or stay rules, so this page explains what is confirmed and what to ask the team before you travel.",
    ],
  },
  {
    title: "What the Website Confirms and What It Does Not",
    points: [
      "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care, with consultation timing from 10:00 AM to 2:00 PM.",
      "The facilities page description mentions in-patient care and ashram-based healing, but the visible pages give no details on how a stay works.",
      "The website does not state room types, bed numbers, attendant rules, meal arrangements or any stay arrangement for patients, so none of these should be assumed.",
      "Balprada Jansewa Sansthan runs social service work such as Balprada Vridhashram for elderly and unsupported people, Navtarun Ashram for children in need and residential support initiatives, and these are separate from patient accommodation.",
      "The safest step is to call the branch, explain the patient's condition and ask directly whether accommodation can be arranged for your dates.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital & Research Center",
    points: [
      "Balprada was founded in 1991 with a vision of Ayurvedic healing and social service, and its legacy is carried forward through seva, Ayurvedic care and community work.",
      "Its mission is to provide reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "The hospital describes its care as holistic, combining experienced practitioners, in-house herbal medicines, disciplined routines and a peaceful ashram environment.",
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
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday consultation availability is listed, so call before visiting. Phone: 9410447000.",
      },
      {
        text: "Email for both branches: ",
        email: "balpradaindia@gmail.com",
        after: ", and WhatsApp requests can be sent to 8126364606.",
      },
      "The website does not publish distances, travel times or nearby stay options from Kashipur, so please confirm these details with the team before travelling.",
    ],
  },
  {
    title: "Planning a Visit When You Need to Stay Nearby",
    points: [
      "Start with a phone call or WhatsApp message to the branch, describe the patient's concern and ask whether stay arrangements are available during your visit.",
      "Ask which branch is better for your plan, since the Main Branch is ashram-based and the Moradabad Branch has specific Sunday availability.",
      "If a stay is not available at the branch, ask the team what they suggest, instead of assuming that nearby options exist.",
      "Plan for the 10:00 AM to 2:00 PM consultation window, and arrive early enough to complete consultation and any lab tests.",
      "Keep the plan flexible, because treatment advice, reports and follow-up needs are decided after assessment.",
    ],
  },
  {
    title: "Free OPD on the 15th of Every Month",
    points: [
      "Free OPD consultation is available on the 15th of every month, which is useful for a first visit before you plan a longer stay.",
      "The free OPD covers consultation, and the website does not state prices for medicines, tests, therapies or any stay arrangement.",
      "Calling a day or two before the 15th helps you confirm the branch, the timing and the documents to carry.",
      "Patients can use this visit to ask the team about accommodation, follow-up schedule and the total plan before making travel decisions.",
    ],
  },
  {
    title: "Panchakarma and Supportive Care",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability and frequency are decided only after review.",
      "The programme includes traditional procedures, guided planning, recovery support and guidance on food, rest and daily routine.",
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
      "Listed care areas include kidney failure, kidney stones and swelling, and patients on prescribed medicines or dialysis should share every detail with the team.",
    ],
  },
  {
    title: "Liver and Digestive Care",
    points: [
      "Medicine, diet and routine-based care is offered for liver health, fatty liver, jaundice and weak digestion.",
      "Symptoms, food habits and reports such as liver function tests are reviewed before the plan is suggested.",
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
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
      "Tests listed on the website include Complete Blood Count (CBC), Thyroid Profile, Liver Function Test (LFT), Kidney Function Test (KFT), Diabetes Profile, Lipid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
      "Other routine and advised investigations may also be available, so call the lab to confirm the exact test, preparation, price and reporting time.",
      "For patients travelling from another city, having lab support in the same ecosystem can reduce the effort of moving between places.",
    ],
  },
  {
    title: "Ashram Environment and Patient Experience",
    points: [
      "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
      "Patient reviews on the website mention excellent guidance from the team, genuine herbal preparations and a calm, healing atmosphere.",
      "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable.",
      "Balprada Jansewa Sansthan extends the mission beyond the clinic through elder care, residential support initiatives and Gaushala-based service.",
    ],
  },
  {
    title: "Questions to Ask About Accommodation",
    points: [
      "Ask whether accommodation is available for patients and attendants at your chosen branch.",
      "Ask what the arrangement includes, such as room type, meals and daily routine, instead of assuming.",
      "Ask whether an attendant or family member may stay with the patient and what the visiting rules are.",
      "Ask whether advance booking is needed and how far ahead you should inform the team.",
      "Ask for the cost of the complete plan together, including any stay, so that you understand the total before you begin.",
      "Ask what to do in case of a sudden health problem and which urgent medical care is nearby.",
    ],
  },
  {
    title: "Preparing the Patient and Family for the Trip",
    points: [
      "Share the complete medical history honestly, including every medicine, supplement and home remedy the patient is currently taking.",
      "Keep recent reports in one folder, so the team and lab can find them quickly during consultation.",
      "Decide in advance which family member will accompany the patient, especially for elderly or seriously ill patients.",
      "Keep the contact numbers of both branches saved on your phone for any question before or after the visit.",
      "Prepare questions about food, rest and daily routine, because diet discipline and lifestyle correction are part of the Ayurvedic plan.",
      "Emergency cases should use urgent medical care first, since the clinic is described for guided consultation and follow-up.",
    ],
  },
  {
    title: "How to Book from Kashipur",
    points: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
      "Send a WhatsApp message to 8126364606 with the patient's name, main concern and your question about accommodation.",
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
      "A list of questions about stay and follow-up, so that nothing important is missed.",
    ],
  },
  {
    title: "Herbal Medicines and Products",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products.",
      "Product enquiries can be shared through the contact form or by phone, and prescribed medicines should be changed only on professional advice.",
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
        label: "Clarity:",
        text: "patients are encouraged to confirm stay arrangements, costs and follow-up directly with the team before travelling.",
      },
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada provide accommodation?",
    a: "The website does not publish stay details, so please call to confirm.",
  },
  {
    q: "Does the site mention in-patient care?",
    a: "Only the facilities page description mentions it, without details.",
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
    a: "No. Medicines should be changed only on professional advice.",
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

export default function BalpradaAyurvedicHospitalAccommodationKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Hospital with Accommodation for Kashipur Patients:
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