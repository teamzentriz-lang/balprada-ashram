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

const sectionsBeforeTreatments = [
  {
    title: "What Makes an Ayurvedic Hospital a Top Choice for Kashipur Families",
    points: [
      "When families in Kashipur, Uttarakhand search for a top Ayurvedic hospital, they are usually looking for much more than a famous name. They want a place that listens, reads reports carefully, prepares reliable medicines, explains diet and routine clearly and stays available for follow-up.",
      "A strong Ayurvedic hospital combines several things under one system: experienced doctors, an in-house pharmacy, a diagnostic lab, supportive therapies such as panchakarma and yoga, a calm healing environment and honest guidance about what Ayurveda can and cannot do.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers this combination. It has served patients since 1991 and carries 35 years of experience in natural Ayurvedic care, which is why many families from nearby states and districts choose to travel here.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital and Research Center",
    points: [
      "Balprada began in 1991 on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji, who joined Ayurvedic healing with social service. His belief that positivity gives courage in difficult times still guides the spirit of the hospital.",
      "The institution brings together an Ayurvedic chikitsalaya, research, herbal wellness, pathology, yoga, naturopathy and ashram-based service, so that patients can find most of what they need in one trusted place.",
      "Its mission is to provide reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "Its vision is to be a trusted Ayurvedic wellness and jansewa centre where traditional knowledge, modern organisation and community care work together for healthier lives.",
    ],
  },
  {
    title: "Location: How Uttarakhand Patients Reach Balprada",
    points: [
      "Balprada does not list a branch in Kashipur or anywhere in Uttarakhand at present. Patients from Kashipur travel to the Moradabad region in Uttar Pradesh, where two branches are open for consultation.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. The ashram and clinic run daily from 10:00 AM to 2:00 PM.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Vaidya ji is available on Sundays, and visitors are asked to call before going.",
      },
      "Because branch availability can differ, always call or send a WhatsApp message before leaving Kashipur, and confirm the doctor, the branch and the day of your visit.",
    ],
  },
  {
    title: "OPD Timings and Free Consultation Day",
    points: [
      "The ashram and clinic stay open seven days a week for guided consultation and follow-up care.",
      "Consultation timing is 10:00 AM to 2:00 PM, so travellers from Kashipur should plan to reach in good time and not rush at the end of OPD.",
      "Free OPD consultation is available on the 15th of every month, which helps families take a first opinion before deciding on longer treatment.",
      {
        text: "Main Branch phone and WhatsApp: 8126364606. Moradabad Branch phone: 9410447000. Email: ",
        email: "balpradaindia@gmail.com",
        after: ".",
      },
    ],
  },
];

const treatments = [
  {
    title: "Kidney and Urinary Care",
    points: [
      "Ayurvedic consultation and lifestyle care for kidney failure, kidney stones, swelling and diabetes-linked kidney concerns.",
      "The doctor reviews symptoms, history, current treatment, food habits, sleep, stress and routine, along with reports, before planning care.",
    ],
  },
  {
    title: "Liver and Digestive Care",
    points: [
      "Medicine, diet and routine-based care for fatty liver, jaundice and weak digestion.",
      "Food discipline is explained in practical terms, because it plays a large part in recovery.",
    ],
  },
  {
    title: "Cancer Supportive Care",
    points: [
      "Sensitive Ayurvedic support for strength, recovery, diet and emotional balance during serious illness.",
      "This support is meant to stand beside your oncologist treatment, never to replace it.",
    ],
  },
  {
    title: "Heart, Blood Pressure and Weight",
    points: [
      "Integrated Ayurvedic and lifestyle care for blood pressure, diabetes, obesity and stress.",
      "Yoga, meditation and routine building are used together with medicines where suitable.",
    ],
  },
  {
    title: "Diabetes and Thyroid",
    points: [
      "Personalised support for blood sugar, hypothyroidism, hyperthyroidism, energy, weight and metabolic balance.",
      "Regular tests help the doctor see how the body is responding over time.",
    ],
  },
  {
    title: "Women Wellness",
    points: [
      "Private and sensitive care for hormonal balance, menstrual health and weakness.",
      "Consultation stays calm and respectful, with a focus on long-term balance.",
    ],
  },
];

const sectionsAfterTreatments = [
  {
    title: "Facilities That Make the Hospital Complete",
    points: [
      {
        label: "Panchakarma:",
        text: "traditional procedures planned after individual assessment, with doctor guidance and recovery support. Patients should share existing conditions, current medicines and mobility concerns before starting.",
      },
      {
        label: "Yoga and meditation:",
        text: "breath, posture and guided practice build discipline, calm, emotional steadiness and better sleep.",
      },
      {
        label: "Naturopathy:",
        text: "simple nature-led practices, detox support and lifestyle correction work with the natural healing capacity of the body.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation support safe movement and strength.",
      },
      {
        label: "Peaceful ashram environment:",
        text: "a quiet, nature-led setting helps patients rest and keep their routine.",
      },
    ],
  },
  {
    title: "Doctors and Team",
    points: [
      "Dr. U. S. Sharma, CMS, has more than 20 years of experience in Ayurvedic practice according to the team page and consults for kidney, liver and other chronic health concerns.",
      "Dr. Chetan Anand of Balprada Herbal Wellness Private Limited has more than 7 years of experience in herbal product research and development and advises in free health camps.",
      "A research team and service-minded staff support patients, and reviewers often describe the team as humble, kind and welcoming.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that doctors can review health details clearly and plan care with more confidence.",
      "Common tests include Complete Blood Count, Thyroid Profile, Liver Function Test, Kidney Function Test, Diabetes Profile with HbA1c, Lipid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "Please call the lab to confirm the test, preparation, price and reporting time before you travel.",
    ],
  },
  {
    title: "Herbal Medicines and Products",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch and research-led herbal wellness support.",
      "Balprada Enterprises offers herbal tea, spices, Ayurvedic oils, avaleh, herbal flour, gram flour, pickle, murabba and dalia, and takes custom herbal product enquiries based on availability and suitability.",
      "The website shows no online checkout, so product enquiries are handled by phone, WhatsApp or email.",
    ],
  },
  {
    title: "Learning Resources on the Balprada Blog",
    points: [
      "The blog carries practical guides written for patients, including panchakarma explained step by step, dos and donts during Ayurvedic treatment and Ayurvedic habits for healthy blood sugar.",
      "Diet articles include weekly meal plans for fatty liver and for kidney patients, foods that strain the kidneys and food combinations to avoid.",
      "Safety articles explain how to check herbal medicines for heavy metals, how to read labels and licences, and what kadha, churna, ras and bhasma mean.",
      "Kidney meal plans on the blog advise checking with your nephrologist first, which shows a careful and responsible approach.",
    ],
  },
  {
    title: "The Balprada Care Process",
    points: [
      {
        label: "Step one, Consultation:",
        text: "the doctor reviews your concern, history, reports and current medication.",
      },
      {
        label: "Step two, Ayurvedic plan:",
        text: "Balprada medicines, diet discipline and lifestyle correction are planned where suitable.",
      },
      {
        label: "Step three, Supportive facilities:",
        text: "yoga, naturopathy, panchakarma and pathology support are added when helpful.",
      },
      {
        label: "Step four, Follow-up:",
        text: "regular review helps the team watch progress, adjust guidance and support long-term discipline.",
      },
    ],
  },
  {
    title: "Jansewa and Community Service",
    points: [
      "Balprada Jansewa Sansthan carries seva beyond the clinic through Balprada Vridhashram for elderly and unsupported people, Navtarun Ashram for children in need, residential school support and Gaushala seva.",
      "The monthly free OPD on the 15th is a visible example of this service-first approach.",
      "Patients often say this caring spirit is what makes the hospital feel different.",
    ],
  },
  {
    title: "Why Families from Kashipur and Uttarakhand Trust Balprada",
    points: [
      "Thirty-five years of continuous service since 1991 give families confidence that the hospital has guided many people through long-standing and complicated conditions with patience and discipline.",
      "The full treatment journey is available together, including the doctor, the in-house lab, Balprada medicines and supportive therapies, so families are not forced to move between several places during a stressful time.",
      "The calm ashram environment, away from city noise, helps patients rest properly, follow routine and stay positive, which matters greatly during long treatment.",
      "Clear OPD timings, a free consultation day and simple booking by phone, WhatsApp or the online form make the first visit easy for families travelling from another state.",
      "The hospital respects your existing medical care and asks you to continue emergency and specialist treatment while Ayurvedic guidance supports strength, digestion, diet and lifestyle.",
    ],
  },
  {
    title: "Dos and Donts During Ayurvedic Treatment",
    points: [
      "Do keep a simple diary of symptoms, food, sleep and energy, and show it to the doctor at every follow-up, so that advice can change according to real information.",
      "Do follow the diet and routine as a family, because shared discipline is easier to maintain than a plan that only one person follows.",
      "Do keep all reports in a single folder and bring the latest ones to each visit, so that the doctor can compare changes over time.",
      "Do not change or stop any other medicine on your own, and tell the doctor about every supplement and home remedy you use.",
      "Do not expect overnight results in a chronic condition. Regular review and steady habits matter more than quick changes, and the team will explain what to expect in your case.",
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "Google reviewers on the Balprada website give 5.0 star ratings and praise the guidance of Vaidya ji and the hospital team.",
      "Patients mention the natural ashram surroundings, Ayurvedic discipline and genuine herbal preparations as reasons they felt supported.",
      "Visitors describe the staff as humble and kind, and say they felt welcomed and cared for.",
    ],
  },
  {
    title: "How to Judge a Top Ayurvedic Hospital Before You Visit",
    points: [
      {
        label: "Check experience:",
        text: "look for a long record of service. Balprada has served patients since 1991.",
      },
      {
        label: "Check process:",
        text: "a trustworthy hospital begins with consultation and report review, not with a ready-made packet of medicine.",
      },
      {
        label: "Check quality:",
        text: "look for organised pharmacy processes, a diagnostic lab and clear information about medicine forms and safety.",
      },
      {
        label: "Check honesty:",
        text: "a good hospital tells you that Ayurveda is a supportive path and asks you to seek emergency care first when needed.",
      },
      {
        label: "Check access:",
        text: "clear timings, phone numbers and simple booking matter greatly for families travelling from another state.",
      },
    ],
  },
  {
    title: "Planning Your Visit from Kashipur",
    points: [
      "Book through the Book Appointment page by choosing your branch and concern, or message 8126364606 on WhatsApp.",
      "Carry old prescriptions, current medicines, recent reports and a note of your symptoms and daily diet.",
      "Bring a family member who can follow the advice with you and support the routine at home.",
      "For emergencies such as severe pain, breathlessness, heavy bleeding or loss of consciousness, go to the nearest emergency hospital first.",
    ],
  },
];

const faqs = [
  {
    q: "Is there a Balprada hospital in Kashipur, Uttarakhand?",
    a: "No branch in Kashipur or Uttarakhand is listed at present. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
  },
  {
    q: "What are the OPD timings?",
    a: "OPD is from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week.",
  },
  {
    q: "Is there a free OPD day?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Which conditions are treated?",
    a: "Kidney, liver, cancer supportive care, heart and lifestyle, diabetes and thyroid, and women wellness.",
  },
  {
    q: "Are tests and medicines available on site?",
    a: "Yes, there is an in-house pathology lab and a herbal wellness pharmacy.",
  },
  {
    q: "Can I stop my current medicines?",
    a: "No. Never stop a prescribed medicine without advice, and tell the doctor everything you take.",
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

export default function BalpradaTopAyurvedicHospitalKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Top Ayurvedic Hospital Kashipur Uttarakhand: Balprada Ayurvedic
              Hospital and Research Center for Uttarakhand Patients
            </h1>

            {sectionsBeforeTreatments.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                points={section.points}
              />
            ))}

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Treatments Available at Balprada
              </h2>

              <div className="space-y-8 text-gray-700">
                {treatments.map((item) => (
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

            {sectionsAfterTreatments.map((section) => (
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