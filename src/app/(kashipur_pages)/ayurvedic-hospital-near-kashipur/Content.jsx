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
    title: "Why Kashipur Families Search for an Ayurvedic Hospital Nearby",
    points: [
      "When someone in the family has a long-standing problem such as kidney trouble, liver disease, diabetes, thyroid imbalance, high blood pressure or constant weakness, the search for an Ayurvedic hospital near Kashipur usually starts after routine treatment has not given the steadiness the family hoped for.",
      "People want a hospital that is reachable, clearly timed and honest about what it offers. They also want one place where the doctor, the tests, the medicines and the supportive therapies are all available, so that the family does not have to run between different clinics.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers this kind of organised care. It has served patients since 1991 and carries 35 years of experience in natural Ayurvedic care, which is why it is worth considering for a journey from Kashipur.",
    ],
  },
  {
    title: "Where Balprada Is Located in Relation to Kashipur",
    points: [
      "Balprada does not list a branch inside Kashipur or Uttarakhand at present. The hospital works from two branches in the Moradabad region of Uttar Pradesh, and Kashipur families travel by road to reach them.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. The ashram and clinic run here daily with consultation from 10:00 AM to 2:00 PM.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Vaidya ji is available at this branch on Sundays, and visitors are asked to call before going.",
      },
      "Please check the exact distance and travel time on a map for your own route, and call before leaving so that the branch, the doctor and the day are confirmed.",
    ],
  },
  {
    title: "OPD Timings and Free Consultation Day",
    points: [
      "The ashram and clinic stay open seven days a week for guided consultation and follow-up care.",
      "Consultation timing is 10:00 AM to 2:00 PM, so a family travelling from Kashipur should plan to arrive well before closing time and not at the last hour.",
      "Free OPD consultation is available on the 15th of every month, which is a useful way to take a first opinion before planning longer treatment.",
      {
        text: "Main Branch phone and WhatsApp: 8126364606. Moradabad Branch phone: 9410447000. Email: ",
        email: "balpradaindia@gmail.com",
        after: ".",
      },
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital and Research Center",
    points: [
      "The institution began in 1991 on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji, who joined Ayurvedic healing with social service and often reminded people to keep a positive mind in difficult circumstances.",
      "Balprada brings together an Ayurvedic chikitsalaya, research, herbal wellness, pathology, yoga, naturopathy and ashram-based service in one trusted ecosystem.",
      "The mission is to provide reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "The vision is to become a trusted Ayurvedic wellness and jansewa centre where traditional knowledge, modern organisation and community care work together for healthier lives.",
    ],
  },
];

const treatments = [
  {
    title: "Kidney and Urinary Care",
    points: [
      "Ayurvedic consultation and lifestyle care for kidney failure, kidney stones, swelling and diabetes-linked kidney concerns.",
      "The doctor reviews symptoms, history, current treatment, food habits, sleep, stress and routine, and reads diagnostic reports where relevant.",
    ],
  },
  {
    title: "Liver and Digestive Care",
    points: [
      "Medicine, diet and routine-based care for fatty liver, jaundice and weak digestion.",
      "The care plan may combine Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, with progress reviewed regularly.",
    ],
  },
  {
    title: "Cancer Supportive Care",
    points: [
      "Sensitive Ayurvedic support for strength and recovery, diet guidance and stress support during serious illness.",
      "This support is meant to stand beside the treatment your oncologist advises and never to replace it.",
    ],
  },
  {
    title: "Heart, Blood Pressure and Weight",
    points: [
      "Integrated Ayurvedic and lifestyle care for blood pressure, diabetes, obesity and stress.",
      "Food discipline, physical activity and routine building are used together with Ayurvedic medicines where they are suitable.",
    ],
  },
  {
    title: "Diabetes and Thyroid",
    points: [
      "Personalised support for blood sugar, hypothyroidism, hyperthyroidism, energy, weight and metabolic balance.",
      "Food discipline, physical activity and regular blood sugar monitoring support long-term management, and the in-house lab helps track progress.",
    ],
  },
  {
    title: "Women Wellness",
    points: [
      "Private and sensitive care for hormonal balance, menstrual health, weakness and maternal wellness, including guidance on nutrition, rest and wellbeing.",
      "Consultation stays personal and unhurried, because women often need time and privacy to explain their concerns properly.",
    ],
  },
];

const sectionsAfterTreatments = [
  {
    title: "Facilities Inside the Hospital",
    points: [
      {
        label: "Panchakarma:",
        text: "traditional procedures planned after individual assessment, with doctor-guided planning, recovery support and guidance on food, rest and daily routine.",
      },
      {
        label: "Yoga:",
        text: "the wellness programme includes breath and posture practice, routine building and stress support, and it is coordinated with the wider treatment plan.",
      },
      {
        label: "Naturopathy:",
        text: "simple nature-led practices, detox support and lifestyle correction work with the natural healing capacity of the body.",
      },
      {
        label: "Meditation:",
        text: "guided meditation and breath awareness support emotional steadiness, restorative rest and better sleep.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation support safe movement, strength and recovery.",
      },
      "Before starting yoga or panchakarma, tell the team about your existing conditions, current medicines and any mobility concerns, so that participation stays safe.",
    ],
  },
  {
    title: "The Ashram Environment",
    points: [
      "Balprada Ashram brings naturopathy, yoga, meditation, panchakarma and physiotherapy together in a peaceful setting backed by 35 years of experience.",
      "The website gallery shows glimpses of the ashram, the chikitsalaya, service work and the natural environment, including herbs, a panchakarma therapy room and yoga.",
      "A quiet, nature-led setting helps patients rest, follow their routine and keep a calm mind during long treatment.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that the doctor can review health details clearly and plan care with more confidence.",
      "Frequently requested tests include Complete Blood Count, Thyroid Profile, Liver Function Test, Kidney Function Test, Diabetes Profile with HbA1c, Lipid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "Please call the lab to confirm the exact test, preparation, price and reporting time before you travel from Kashipur.",
    ],
  },
  {
    title: "Herbal Medicines and Products",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch and research-led herbal wellness support.",
      "Balprada Enterprises offers herbal tea, spices, Ayurvedic oils, avaleh, herbal flour, gram flour, pickle, murabba and dalia, and takes custom herbal product enquiries based on availability and suitability.",
      "The Organic Food page lists naturally grown seasonal farm products. Availability follows the harvest, so please ask on WhatsApp before you plan to buy.",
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
    title: "How the Care Process Works",
    points: [
      {
        label: "Step one, Consultation:",
        text: "the doctor reviews your concern, history, reports and current medication before suggesting the next step.",
      },
      {
        label: "Step two, Ayurvedic plan:",
        text: "Balprada medicines, diet discipline and lifestyle correction are planned where suitable.",
      },
      {
        label: "Step three, Supportive facilities:",
        text: "yoga, naturopathy, panchakarma and pathology support are added when the doctor feels they will help.",
      },
      {
        label: "Step four, Follow-up:",
        text: "regular review helps the team watch progress, adjust guidance and support long-term discipline.",
      },
    ],
  },
  {
    title: "Learn Before You Visit: The Balprada Blog",
    points: [
      "The blog carries patient guides such as panchakarma explained step by step, dos and donts during Ayurvedic treatment, Ayurvedic habits for healthy blood sugar and Ayurvedic tips for better sleep.",
      "Diet articles include weekly meal plans for fatty liver and for kidney patients, foods that strain the kidneys, and food combinations to avoid.",
      "Safety articles explain how to check herbal medicines for heavy metals, how to read labels and licences, and what kadha, churna, ras and bhasma mean.",
    ],
  },
  {
    title: "Jansewa and Community Service",
    points: [
      "Balprada Jansewa Sansthan carries seva beyond the clinic through Balprada Vridhashram for elderly and unsupported people, Navtarun Ashram for children in need, residential school support and Gaushala seva.",
      "The monthly free OPD on the 15th is a visible example of this service-first approach.",
      "Patients often say this caring spirit is what makes the hospital feel different from an ordinary clinic.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      "Thirty-five years of continuous service since 1991 give families confidence that the hospital has guided many people through long-standing and complicated conditions with patience and discipline.",
      "The full treatment journey is available together, including the doctor, the in-house lab, Balprada medicines and supportive therapies, so families are not forced to move between several places during a stressful time.",
      "The calm ashram environment, away from city noise, helps patients rest properly, follow routine and stay positive, which matters greatly during long treatment.",
      "Clear OPD timings, a free consultation day and simple booking by phone, WhatsApp or the online form make the first visit easy for families travelling from another state.",
      "The hospital respects your existing medical care and asks you to continue emergency and specialist treatment while Ayurvedic guidance supports strength, digestion, diet and lifestyle.",
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "Google reviewers on the Balprada website give 5.0 star ratings and praise the guidance of Vaidya ji and the hospital team.",
      "Patients mention the natural ashram surroundings, Ayurvedic discipline and genuine herbal preparations as reasons they felt supported during recovery.",
      "Visitors describe the staff as humble and kind, and say they felt welcomed and cared for during their visit.",
    ],
  },
  {
    title: "How to Judge an Ayurvedic Hospital Before You Travel",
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
        text: "clear timings, phone numbers and simple booking matter greatly when you are travelling from another city.",
      },
    ],
  },
  {
    title: "Plan Your Visit from Kashipur",
    points: [
      "Book through the Book Appointment page by choosing your branch and concern, or message 8126364606 on WhatsApp.",
      "Carry old prescriptions, current medicines, recent reports and a note of your symptoms and daily diet.",
      "Bring a family member who can follow the advice with you and support the routine at home.",
      "Start early and reach before OPD closes at 2:00 PM, and ask at the first visit how often you should return so that travel can be planned.",
      "For emergencies such as severe pain, breathlessness, heavy bleeding or loss of consciousness, go to the nearest emergency hospital first.",
    ],
  },
];

const faqs = [
  {
    q: "Is there a Balprada hospital in Kashipur?",
    a: "No branch in Kashipur or Uttarakhand is listed at present. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
  },
  {
    q: "What are the OPD timings?",
    a: "OPD is from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week. Please call before visiting.",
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

export default function BalpradaAyurvedicHospitalNearKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Hospital near Kashipur: Balprada Ayurvedic Hospital and
              Research Center for Kashipur Families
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