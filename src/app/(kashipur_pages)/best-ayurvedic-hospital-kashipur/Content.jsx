import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

export const metadata = {
  title: "Best Ayurvedic Hospital Kashipur | Balprada Ayurvedic Care",
  description:
    "Looking for the best Ayurvedic hospital near Kashipur? Balprada offers trusted Ayurvedic care since 1991 for kidney, liver, diabetes and more. Call 8126364606.",
  keywords:
    "best ayurvedic hospital Kashipur, ayurvedic hospital Kashipur, ayurvedic treatment Kashipur, ayurvedic doctor Kashipur, Balprada Ayurvedic Hospital, Balprada Ayurveda, ayurvedic hospital near Kashipur, ayurvedic hospital Moradabad, ayurvedic hospital Bilari, ayurvedic treatment for kidney, ayurvedic treatment for liver, ayurvedic cancer support, ayurvedic diabetes treatment, ayurvedic thyroid treatment, panchakarma treatment, ayurvedic ashram, naturopathy and yoga, free OPD ayurvedic hospital, ayurvedic pathology lab, ayurvedic hospital since 1991, Ayurvedic Hospital and Research Center, ayurvedic treatment Uttarakhand patients",
};

/*
  Point formats:
  - "plain text"
  - { label: "Bold label:", text: "rest of the sentence" }
  - { text: "text before link ", email: "balpradaindia@gmail.com" }
*/

const sections = [
  {
    title: "Why Kashipur Families Look for a Trusted Ayurvedic Hospital",
    points: [
      "Many families in Kashipur and nearby areas of Uttarakhand search for the best Ayurvedic hospital when a long-term illness such as kidney trouble, liver disease, diabetes or thyroid imbalance does not settle with routine medicines alone and they want a gentler, lifestyle-based approach alongside their doctor.",
      "A good Ayurvedic hospital is not only a clinic with herbal medicines. It should offer proper consultation, report review, diet guidance, supportive therapies, diagnostic testing and regular follow-up, so that the whole treatment journey stays organised and easy to understand.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region brings these elements together under one roof and has been serving patients since 1991, which is why many families from nearby districts choose to travel here for consultation.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital and Research Center",
    points: [
      "Balprada was founded in 1991 on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji, with a vision of Ayurvedic healing combined with community service. The institution now carries 35 years of experience in natural Ayurvedic care.",
      "The hospital blends Ayurvedic wisdom, in-house herbal medicines, experienced doctors and a peaceful ashram environment, so that patients can focus on long-term healing instead of quick fixes.",
      "Care at Balprada covers consultation, Ayurvedic medicines, yoga, panchakarma, naturopathy, meditation, physiotherapy, diet guidance, pathology support and follow-up, all planned around the individual patient.",
      "The mission is to provide reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "Alongside treatment, Balprada runs wider jansewa activities including elder care, Navtarun Ashram, residential support initiatives and Gaushala-based service, which reflects its service-first spirit.",
    ],
  },
  {
    title: "Location and Branches for Patients Coming from Kashipur",
    points: [
      "Balprada does not currently list a branch inside Kashipur. Patients from Kashipur travel to the Moradabad region, where the hospital operates two branches that are easy to reach by road.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. This is where the ashram and clinic run daily, with consultation from 10:00 AM to 2:00 PM.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Vaidya ji is available at this branch on Sundays, and patients are asked to call before visiting.",
      },
      "Because availability can differ between branches, Kashipur patients should always call or send a WhatsApp message before starting their journey so that the visit is not wasted.",
    ],
  },
  {
    title: "OPD Timings and Free OPD Day",
    points: [
      "The ashram and clinic remain open seven days a week for guided consultation and follow-up care.",
      "OPD consultation timing is 10:00 AM to 2:00 PM, so it is sensible to plan your travel from Kashipur to arrive well before the afternoon.",
      "Free OPD consultation is available on the 15th of every month, which is helpful for families who want a first opinion before planning longer treatment.",
      {
        text: "Main Branch phone and WhatsApp: 8126364606. Moradabad Branch phone: 9410447000. Email: ",
        email: "balpradaindia@gmail.com",
      },
      "Appointments can also be requested through the Book Appointment page on the Balprada website.",
    ],
  },
];

const treatments = [
  {
    title: "Kidney and Urinary Care",
    points: [
      "Ayurvedic consultation and lifestyle care for kidney function, swelling, kidney stones, kidney failure and diabetes-linked kidney concerns.",
      "The doctor reviews your reports, current medicines and diet before suggesting a plan, because kidney patients need careful and individual guidance.",
    ],
  },
  {
    title: "Liver and Digestive Care",
    points: [
      "Medicine, diet and routine-based care for fatty liver, jaundice and weak digestion.",
      "Patients are guided on food discipline and daily routine, which play a large part in liver recovery and digestive strength.",
    ],
  },
  {
    title: "Cancer Supportive Care",
    points: [
      "Sensitive Ayurvedic supportive care for strength, recovery, diet and emotional balance during serious illness.",
      "This care is supportive in nature and is meant to work alongside the treatment advised by your oncologist, not to replace it.",
    ],
  },
  {
    title: "Heart and Lifestyle Care",
    points: [
      "Integrated Ayurvedic and lifestyle care for blood pressure, diabetes, obesity and stress.",
      "Diet correction, yoga and routine building are used together with Ayurvedic medicines where suitable.",
    ],
  },
  {
    title: "Diabetes and Thyroid Care",
    points: [
      "Personalised support for blood sugar, hypothyroidism, hyperthyroidism, energy, weight and metabolic balance.",
      "Regular tests in the in-house lab help the doctor track progress over time.",
    ],
  },
  {
    title: "Women Wellness",
    points: [
      "Private and sensitive Ayurvedic care for hormonal balance, menstrual health and general weakness.",
      "Consultation focuses on lifestyle, diet and long-term balance rather than short-term relief.",
    ],
  },
];

const sectionsAfterTreatments = [
  {
    title: "Facilities That Complete the Care Journey",
    points: [
      {
        label: "Panchakarma:",
        text: "Traditional cleansing and recovery therapies are planned after individual assessment, with doctor-guided planning and guidance on food, rest and daily routine.",
      },
      {
        label: "Yoga:",
        text: "Breath and posture practice helps patients build discipline, strength and calm, and supports stress management.",
      },
      {
        label: "Naturopathy:",
        text: "Simple nature-led practices, detox support and lifestyle correction work with the natural healing capacity of the body.",
      },
      {
        label: "Meditation:",
        text: "Guided meditation and breath awareness support emotional steadiness, better sleep and a calmer healing journey.",
      },
      {
        label: "Physiotherapy:",
        text: "Professional mobility assessment and guided rehabilitation support safe movement, strength and recovery alongside the wider care plan.",
      },
      {
        label: "Ashram environment:",
        text: "A peaceful, nature-led setting helps patients follow the routine and discipline that Ayurvedic care depends on.",
      },
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab offers blood, urine and diagnostic testing so that doctors can review health details clearly and adjust care using reports.",
      "Frequently requested tests include Complete Blood Count, Thyroid Profile, Liver Function Test, Kidney Function Test, Diabetes Profile with HbA1c, Lipid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "Other routine and doctor-advised investigations may also be available. Please call the lab to confirm the exact test, preparation, price and reporting time before you travel.",
    ],
  },
  {
    title: "The Balprada Care Process Step by Step",
    points: [
      {
        label: "Step one, Consultation:",
        text: "The doctor reviews your concern, medical history, reports and current medication before suggesting the next care step.",
      },
      {
        label: "Step two, Ayurvedic plan:",
        text: "Care is planned using Balprada Ayurvedic medicines, diet discipline and lifestyle correction where suitable.",
      },
      {
        label: "Step three, Supportive facilities:",
        text: "Yoga, naturopathy, panchakarma and pathology support are added when the doctor feels they will help.",
      },
      {
        label: "Step four, Follow-up:",
        text: "Regular review helps the team observe progress, adjust guidance and support long-term discipline. Follow-up depends on your condition and may include report review, symptoms, food routine and medicine response.",
      },
    ],
  },
  {
    title: "Doctors and Team",
    points: [
      "Dr. U. S. Sharma, CMS at Balprada Ayurvedic Hospital and Research Centre, has more than 20 years of experience in Ayurvedic practice and consults for kidney, liver and other chronic health concerns.",
      "Dr. Chetan Anand of Balprada Herbal Wellness Private Limited brings more than 7 years of experience in herbal product research and development, along with advisory work in free health camps.",
      "The wider team of vaidyas, researchers and service-minded staff works together so that each patient receives attention and respect.",
    ],
  },
  {
    title: "In-House Herbal Medicines and Products",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialised Ayurvedic medicines under organised conditions with modern support systems.",
      "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products, and product enquiries can be made by phone or through the contact form.",
      "The organic food section of the website supports patients who want clean, simple food as part of their routine.",
    ],
  },
  {
    title: "What Patients Say About Balprada",
    points: [
      "Patients on Google Reviews describe excellent service and guidance from Vaidya ji and the hospital team, with 5.0 star ratings shown on the website.",
      "Reviewers mention the natural ashram surroundings, Ayurvedic discipline and genuine herbal preparations as the reasons they felt supported during recovery.",
      "Visitors also describe the staff as humble, kind and welcoming, which matters when a family is already worried about a loved one.",
    ],
  },
  {
    title: "Why Kashipur Patients Choose Balprada",
    points: [
      "A long legacy of 35 years since 1991 gives families confidence that the hospital has handled many chronic and complicated cases with patience, discipline and a service-first attitude.",
      "Complete care under one roof means you can meet the doctor, get tests done in the in-house lab, receive Balprada Ayurvedic medicines and plan yoga, naturopathy or panchakarma without moving between different places.",
      "The calm ashram setting, away from the noise of the city, helps patients rest properly, follow routine and stay mentally positive, which is an important part of any long treatment.",
      "Clear timings, a free OPD day on the 15th of every month and easy phone or WhatsApp booking make the first visit simple for families who are travelling from another city.",
      "The supportive approach respects your existing medical care. Patients are encouraged to continue emergency and specialist treatment while Ayurvedic care supports strength, digestion, diet and lifestyle.",
    ],
  },
  {
    title: "How to Choose the Best Ayurvedic Hospital for Your Family",
    points: [
      {
        label: "Check experience:",
        text: "look for an institution with a long record. Balprada has served patients since 1991.",
      },
      {
        label: "Check the process:",
        text: "a trustworthy hospital begins with proper consultation and report review, not with a ready-made medicine packet.",
      },
      {
        label: "Check supporting facilities:",
        text: "a diagnostic lab, therapy rooms and trained staff make care more complete and safer.",
      },
      {
        label: "Check honesty:",
        text: "a good hospital explains that Ayurveda is a supportive path and tells you to seek urgent medical care in emergencies.",
      },
      {
        label: "Check accessibility:",
        text: "clear timings, phone numbers and a simple way to book make follow-up care realistic for families travelling from Kashipur.",
      },
    ],
  },
  {
    title: "What to Bring for Your First Consultation",
    points: [
      "Previous prescriptions and all current medicines, including the names and doses you take every day.",
      "Recent reports such as kidney, liver, thyroid, sugar or imaging reports, as they help the doctor understand your condition faster.",
      "A clear note of your symptoms, how long you have had them and your usual diet and daily routine.",
      "A family member who can listen to the advice with you and help you follow the diet and routine at home.",
    ],
  },
  {
    title: "Plan Your Visit from Kashipur",
    points: [
      "Call or WhatsApp 8126364606 first to confirm the branch, the day and the doctor available, especially if you plan to come on a Sunday or on the free OPD day.",
      "Start early and aim to reach before the 2:00 PM end of OPD so that you are not rushed during consultation.",
      "Ask about the follow-up schedule at the first visit so that you can plan the next trips and keep treatment regular.",
      "For emergencies such as severe pain, breathlessness, heavy bleeding or loss of consciousness, go to the nearest emergency hospital first.",
    ],
  },
];

const faqs = [
  {
    q: "Is there a Balprada branch in Kashipur?",
    a: "No branch in Kashipur is listed at present. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
  },
  {
    q: "What are the OPD timings?",
    a: "OPD is from 10:00 AM to 2:00 PM, and the clinic is open seven days a week. Please call before visiting.",
  },
  {
    q: "Is free consultation available?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Which conditions are treated?",
    a: "Kidney, liver, cancer supportive care, heart and lifestyle concerns, diabetes, thyroid and women wellness.",
  },
  {
    q: "Are tests available at the hospital?",
    a: "Yes, the Balprada Pathology Lab provides blood, urine and other diagnostic tests.",
  },
  {
    q: "Can Ayurveda replace my current medicines?",
    a: "No. Do not stop any prescribed medicine without advice from your doctor, and tell the vaidya about everything you take.",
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
        <a href={`mailto:${point.email}`} className="text-blue-900 hover:underline">
          {point.email}
        </a>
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

export default function BalpradaKashipurAyurvedicHospital() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Best Ayurvedic Hospital for Kashipur Patients: Balprada Ayurvedic
              Hospital and Research Center
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                points={section.points}
              />
            ))}

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Ayurvedic Treatments Available at Balprada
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