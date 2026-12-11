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
    title: "What to Look for in an Ayurvedic Treatment Centre near Kashipur",
    points: [
      "A genuine Ayurvedic treatment centre is more than a counter that hands out herbal medicines. It should combine proper consultation, report review, quality medicines, supportive therapies, diagnostic testing and follow-up under a single, organised system.",
      "Families in Kashipur who live with chronic conditions such as kidney trouble, liver disease, diabetes, thyroid imbalance or high blood pressure usually need a centre that can guide them for months, with clear explanations and regular review at each stage.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region fits this description. It has served patients since 1991, carries 35 years of experience in natural Ayurvedic care and brings ashram-based healing together with clinical guidance.",
    ],
  },
  {
    title: "About Balprada Ayurvedic Hospital and Research Center",
    points: [
      "The institution began in 1991 on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji, who combined Ayurvedic healing with social service. His message of staying positive in difficult circumstances still shapes the culture of the centre.",
      "Balprada brings together an Ayurvedic chikitsalaya, research, herbal wellness, pathology, yoga, naturopathy and ashram-based social service in one trusted ecosystem.",
      "The stated mission is to give reliable Ayurvedic care for chronic and serious health conditions through consultation, self-prepared medicines, lifestyle guidance and compassionate service.",
      "The vision is to become a trusted Ayurvedic wellness and jansewa centre where traditional knowledge, modern organisation and community care work together for healthier lives.",
    ],
  },
  {
    title: "Where the Treatment Centre Is and How Kashipur Patients Reach It",
    points: [
      "Balprada does not list a branch inside Kashipur at present. Patients from Kashipur travel to the Moradabad region, where two branches serve visitors.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. The ashram and clinic run here daily from 10:00 AM to 2:00 PM.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Vaidya ji is available on Sundays, and visitors should call before going.",
      },
      "Always call or send a WhatsApp message before leaving Kashipur, so that you can confirm the branch, the doctor and the day that suit your visit.",
    ],
  },
  {
    title: "OPD Timings and Free Consultation Day",
    points: [
      "The ashram and clinic stay open seven days a week for guided consultation and follow-up care.",
      "Consultation timing is 10:00 AM to 2:00 PM, so Kashipur families should plan to arrive well before the afternoon.",
      "Free OPD consultation is available on the 15th of every month, which makes it easier to take a first opinion before planning longer care.",
      {
        text: "Call or WhatsApp 8126364606 for the Main Branch and 9410447000 for the Moradabad Branch. Email: ",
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
      "Care begins with a full review of symptoms, medical history, current treatment, food habits, sleep, stress and daily routine, and diagnostic reports are reviewed where relevant.",
    ],
  },
  {
    title: "Liver and Digestive Care",
    points: [
      "Medicine, diet and routine-based care for fatty liver, jaundice and weak digestion.",
      "Food discipline and daily routine are explained clearly, because they carry a large share of the recovery.",
    ],
  },
  {
    title: "Cancer Supportive Care",
    points: [
      "Sensitive support for strength and recovery, diet guidance and stress support during serious illness.",
      "This care is supportive and is meant to stand beside the treatment your oncologist advises, not replace it.",
    ],
  },
  {
    title: "Heart and Lifestyle Care",
    points: [
      "Integrated Ayurvedic and lifestyle care for blood pressure, diabetes, obesity and stress.",
      "Yoga, meditation and routine building are combined with medicines where they are suitable.",
    ],
  },
  {
    title: "Diabetes and Thyroid Care",
    points: [
      "Personalised support for blood sugar, hypothyroidism, hyperthyroidism, energy, weight and metabolic balance.",
      "Tests from the in-house lab help the doctor watch progress over time.",
    ],
  },
  {
    title: "Women Wellness",
    points: [
      "Private and sensitive care for hormonal balance, menstrual health and weakness.",
      "Consultation stays calm and unhurried, with a focus on diet, lifestyle and long-term balance.",
    ],
  },
];

const sectionsAfterTreatments = [
  {
    title: "Facilities Inside the Treatment Centre",
    points: [
      {
        label: "Panchakarma:",
        text: "traditional procedures planned after individual assessment, with doctor-guided planning, recovery support and guidance on food, rest and daily routine. Please share your existing conditions, current medicines and any mobility concerns before starting, so that the team can support safe participation.",
      },
      {
        label: "Yoga:",
        text: "breath and posture practice builds discipline, strength and calm, and helps with stress.",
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
        text: "mobility assessment and guided rehabilitation support safe movement, strength and recovery alongside the wider plan.",
      },
    ],
  },
  {
    title: "The Ashram Environment",
    points: [
      "Balprada Ashram brings naturopathy, yoga, meditation, panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
      "A quiet, nature-led setting away from city noise helps patients rest properly and follow the daily routine that Ayurvedic treatment depends on.",
      "The ashram and clinic remain open seven days a week, so patients and families can plan visits with flexibility.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that the doctor can review health details clearly and coordinate care with more confidence.",
      "Frequently requested tests include Complete Blood Count, Thyroid Profile, Liver Function Test, Kidney Function Test, Diabetes Profile with HbA1c, Lipid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "Other doctor-advised tests may also be available. Please call the lab to confirm the test, preparation, price and reporting time before you travel.",
    ],
  },
  {
    title: "Ayurvedic Pharmacy and Herbal Wellness",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialised Ayurvedic medicines under organised conditions with modern support systems, with organised pharmacy processes at the Main Branch.",
      "The pharmacy covers traditional Ayurvedic medicines, patent Ayurvedic medicines and research-led herbal wellness support.",
      "Because medicines are prepared in-house, the doctor can plan your care around Balprada preparations and explain how and when each one should be taken.",
    ],
  },
  {
    title: "Organic Food from the Balprada Farm",
    points: [
      "The website lists naturally grown farm products from Balprada, including potatoes, barley daliya, multigrain atta, fresh amla, natural raw honey, seasonal mangoes, whole grains and pulses, fresh turmeric and herbs, and an organic family combo.",
      "All products are seasonal and follow the harvest, so please ask for current availability by WhatsApp on 8126364606 or by phone before you plan to buy.",
      "Simple, clean food supports the diet discipline that doctors advise for kidney, liver, diabetes and heart concerns.",
    ],
  },
  {
    title: "The Care Process Step by Step",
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
    title: "Doctors and Team",
    points: [
      "Dr. U. S. Sharma, CMS, has more than 20 years of experience in Ayurvedic practice according to the team page and consults for kidney, liver and other chronic concerns.",
      "Dr. Chetan Anand of Balprada Herbal Wellness Private Limited brings more than 7 years of experience in herbal product research and development and advises in free health camps.",
      "Vaidya ji is available at the Moradabad Branch on Sundays, so please call first to confirm.",
    ],
  },
  {
    title: "Jansewa and Community Service",
    points: [
      "Balprada Jansewa Sansthan carries the spirit of seva beyond the clinic through elder care, Navtarun Ashram, residential support initiatives and Gaushala-based service.",
      "The monthly free OPD on the 15th is one visible example of this service-first approach.",
      "Many patients and families say that this humble, caring spirit is what makes the centre feel different.",
    ],
  },
  {
    title: "Why Kashipur Families Choose Balprada as Their Treatment Centre",
    points: [
      "Thirty-five years of continuous service since 1991 give families confidence that the centre has guided many people through long-standing and complicated health conditions with patience and discipline.",
      "Everything needed for a complete treatment journey is available together, including the doctor, the in-house lab, Balprada medicines and supportive therapies, so families are not forced to run between several places.",
      "The calm ashram setting, away from the noise and rush of the city, helps patients rest, follow routine and stay positive, which matters greatly during long treatment.",
      "Clear OPD timings, a free consultation day and simple booking by phone, WhatsApp or the online form make the first visit easy for families travelling from another city.",
      "The centre respects your existing medical care and asks you to continue emergency and specialist treatment while Ayurvedic guidance supports strength, digestion, diet and lifestyle.",
    ],
  },
  {
    title: "Tips to Get the Most from Your Treatment",
    points: [
      "Keep a simple diary of symptoms, food, sleep and energy, and show it to the doctor at every follow-up, so that advice can be adjusted using real information.",
      "Follow the diet and routine as a family, because shared discipline is far easier to maintain than a plan that only one person follows.",
      "Do not change or stop any other medicine on your own. Tell the doctor about everything you take, including supplements and home remedies.",
      "Keep every report in a single folder and bring the latest ones to each visit, so that the doctor can compare changes over time.",
      "Be patient and consistent. Chronic conditions usually need regular review and steady habits instead of quick changes, and the team will explain what to expect for your case.",
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "Google reviewers on the Balprada website give 5.0 star ratings and describe excellent guidance from Vaidya ji and the hospital team.",
      "Patients mention the natural ashram surroundings, Ayurvedic discipline and genuine herbal preparations as reasons they felt supported during recovery.",
      "Visitors describe the staff as humble and kind, and say they felt welcomed and cared for.",
    ],
  },
  {
    title: "How to Book and Prepare Your Visit",
    points: [
      "Open the Book Appointment page, choose the branch and your main concern, and submit the form, or message 8126364606 on WhatsApp.",
      "Carry old prescriptions, current medicines, recent reports and a note of your symptoms and daily diet.",
      "Bring a family member who can follow the advice with you and support the routine at home.",
      "Leave early to reach before OPD closes at 2:00 PM. For emergencies such as severe pain, breathlessness, heavy bleeding or loss of consciousness, go to the nearest emergency hospital first.",
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada have a treatment centre in Kashipur?",
    a: "No Kashipur branch is listed at present. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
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
    q: "Which treatments are available?",
    a: "Kidney, liver, cancer supportive care, heart and lifestyle, diabetes and thyroid, and women wellness.",
  },
  {
    q: "Does the centre have a lab and pharmacy?",
    a: "Yes, there is an in-house pathology lab and a herbal wellness pharmacy.",
  },
  {
    q: "Should I stop my current medicines?",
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

export default function BalpradaAyurvedicTreatmentCentreKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Treatment Centre Kashipur: Balprada Ayurvedic Hospital
              and Research Center for Kashipur Patients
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
                Treatment Programmes Offered at the Centre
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