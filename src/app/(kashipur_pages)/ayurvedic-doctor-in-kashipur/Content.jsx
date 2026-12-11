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

const sectionsBeforeConditions = [
  {
    title: "Finding the Right Ayurvedic Doctor for Kashipur Families",
    points: [
      "When a family in Kashipur searches for an Ayurvedic doctor, the real question is usually larger than a name. People want a doctor who listens carefully, reads medical reports with attention, explains the plan in simple words and stays available for follow-up as the condition changes.",
      "Chronic problems such as kidney trouble, liver disease, diabetes, thyroid imbalance, high blood pressure and long-standing weakness need patient guidance over months, not a single prescription. The right doctor treats the whole routine, including food, sleep, stress and medicines.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers this kind of guided consultation. It has served patients since 1991 and now carries 35 years of experience in natural Ayurvedic care.",
    ],
  },
  {
    title: "Balprada Ayurvedic Hospital: Where Kashipur Patients Consult",
    points: [
      "Balprada was built on the seva sankalp of Sw. Vaidya Vijay Pal Singh Ji, who started the institution in 1991 with a vision of Ayurvedic healing and community service. Doctors, in-house medicines, yoga, naturopathy, panchakarma and a pathology lab now work together here.",
      "The hospital does not list a branch in Kashipur at present. Patients from Kashipur consult at the Main Branch in Bilari or at the Moradabad Branch, so it is wise to plan the visit properly before travelling.",
      "The ashram and clinic stay open seven days a week, and consultation timing is 10:00 AM to 2:00 PM, which gives families a realistic window to reach the doctor in a single day.",
      "Free OPD consultation is available on the 15th of every month, which is a practical way to take a first opinion without any commitment to longer treatment.",
    ],
  },
  {
    title: "Meet the Doctors and Team",
    points: [
      "Dr. U. S. Sharma is listed as CMS at Balprada Ayurvedic Hospital and Research Centre. The team page describes more than 20 years of experience in Ayurvedic practice, with consultation for kidney, liver and other chronic health concerns.",
      "His area of work covers kidney and liver concerns, chronic disease care and Ayurvedic consultation, which are the conditions that bring many families to Balprada in the first place.",
      "Dr. Chetan Anand of Balprada Herbal Wellness Private Limited brings more than 7 years of experience in herbal product research and development, along with advisory work in free health camps.",
      "Behind the doctors stands a research team and service-minded staff, so that patients meet people who are humble, kind and ready to guide them through each step.",
      "Vaidya ji is available at the Moradabad Branch on Sundays. Please call before visiting so that you can confirm availability on the day you plan to come.",
    ],
  },
  {
    title: "What Makes a Good Ayurvedic Doctor: A Simple Checklist",
    points: [
      {
        label: "Listens first:",
        text: "the doctor should ask about your symptoms, how long they have lasted, your medical history, current treatment, food habits, sleep, stress and daily routine before suggesting anything.",
      },
      {
        label: "Reads your reports:",
        text: "previous prescriptions and recent test reports should be reviewed so that the plan is built around your actual condition and not around guesswork.",
      },
      {
        label: "Explains clearly:",
        text: "you should leave the consultation knowing what is advised, why it is advised and what you must do at home.",
      },
      {
        label: "Plans follow-up:",
        text: "progress should be reviewed regularly, and guidance should be adjusted according to how the body responds.",
      },
      {
        label: "Stays honest:",
        text: "a responsible doctor tells you that Ayurveda is a supportive path and asks you to use emergency medical care first when a situation is urgent.",
      },
    ],
  },
];

const conditions = [
  {
    title: "Kidney and Urinary Concerns",
    points: [
      "Kidney failure, kidney stones, swelling and diabetes-linked kidney concerns are covered through Ayurvedic consultation, diet guidance and lifestyle correction.",
      "Kidney patients should carry all recent kidney function reports and the list of medicines they already take.",
    ],
  },
  {
    title: "Liver and Digestive Concerns",
    points: [
      "Fatty liver, jaundice and weak digestion are supported through medicine, diet and routine-based care.",
      "Food discipline is explained in detail, because liver recovery depends strongly on what is eaten every day.",
    ],
  },
  {
    title: "Cancer Supportive Care",
    points: [
      "Sensitive Ayurvedic support is offered for strength, recovery, diet and emotional balance during serious illness.",
      "This care is meant to stand beside the treatment advised by your oncologist and never to replace it.",
    ],
  },
  {
    title: "Heart, Blood Pressure and Weight",
    points: [
      "Integrated Ayurvedic and lifestyle care is available for blood pressure, diabetes, obesity and stress.",
      "Yoga, meditation and daily routine are used with medicines where suitable.",
    ],
  },
  {
    title: "Diabetes and Thyroid",
    points: [
      "Personalised support is offered for blood sugar, hypothyroidism, hyperthyroidism, energy, weight and metabolic balance.",
      "Regular tests help the doctor see how the body is responding over time.",
    ],
  },
  {
    title: "Women Wellness",
    points: [
      "Private and sensitive care is available for hormonal balance, menstrual health and weakness.",
      "Women who prefer a calm, unhurried discussion will find the consultation style respectful and patient.",
    ],
  },
];

const sectionsAfterConditions = [
  {
    title: "What Happens in Your First Consultation",
    points: [
      {
        label: "Review of concern:",
        text: "the doctor listens to your main complaint and asks how it started, how it has changed and what treatment you have already taken.",
      },
      {
        label: "Review of history and reports:",
        text: "past illnesses, family history, prescriptions and test reports are read carefully before the next step is suggested.",
      },
      {
        label: "Review of lifestyle:",
        text: "food habits, sleep, stress and daily routine are discussed, because Ayurvedic care treats these as part of the treatment itself.",
      },
      {
        label: "Clear next step:",
        text: "you receive a plan that may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, along with a follow-up schedule.",
      },
    ],
  },
  {
    title: "How the Doctor Plans Your Care",
    points: [
      {
        label: "Balprada Ayurvedic medicines:",
        text: "the pharmacy under Balprada Herbal Wellness Private Limited prepares traditional and specialised medicines under organised conditions with modern support systems.",
      },
      {
        label: "Diet discipline:",
        text: "the doctor explains which foods to prefer and which to avoid for your condition, and the family is encouraged to follow the same routine together.",
      },
      {
        label: "Lifestyle correction:",
        text: "sleep timing, activity, stress management and daily habits are adjusted step by step so that changes are realistic and can be kept up.",
      },
      {
        label: "Supportive therapies:",
        text: "yoga, naturopathy, meditation, physiotherapy and panchakarma are added only when the doctor believes they will help your condition.",
      },
    ],
  },
  {
    title: "Supportive Facilities Beside the Doctor",
    points: [
      {
        label: "Panchakarma:",
        text: "traditional cleansing and recovery therapies planned after individual assessment, with guidance on food, rest and daily routine.",
      },
      {
        label: "Yoga and meditation:",
        text: "breath, posture and guided practice build discipline, calm, emotional steadiness and better sleep.",
      },
      {
        label: "Naturopathy:",
        text: "simple nature-led practices and detox support work with the natural healing capacity of the body.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation support safe movement, strength and recovery.",
      },
      {
        label: "Peaceful ashram setting:",
        text: "a quiet environment away from city noise helps patients rest and follow their routine.",
      },
    ],
  },
  {
    title: "Reports and Tests Under One Roof",
    points: [
      "The in-house Balprada Pathology Lab offers blood, urine and diagnostic testing so that the doctor can review your health details clearly.",
      "Common tests include Complete Blood Count, Thyroid Profile, Liver Function Test, Kidney Function Test, Diabetes Profile with HbA1c, Lipid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "Please call the lab to confirm the exact test, preparation, price and reporting time before you travel from Kashipur.",
    ],
  },
  {
    title: "Follow-Up and Long-Term Discipline",
    points: [
      "Follow-up depends on your condition. The team may review reports, symptoms, food routine and medicine response over time.",
      "Regular review lets the doctor change the guidance as your body responds, instead of repeating the same advice month after month.",
      "Keep your reports and a short diary of symptoms, diet and sleep, so that every follow-up visit is faster and more useful.",
      "Ask at your first visit how often you should return, so that you can plan travel from Kashipur in advance.",
    ],
  },
  {
    title: "Branches, OPD Timings and Contact Numbers",
    points: [
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily, 10:00 AM to 2:00 PM. Phone and WhatsApp: 8126364606.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday vaidya availability, call before visiting. Phone: 9410447000.",
      },
      {
        text: "Email: ",
        email: "balpradaindia@gmail.com",
        after: ". Free OPD consultation is available on the 15th of every month.",
      },
    ],
  },
  {
    title: "How to Book an Appointment",
    points: [
      {
        label: "Online form:",
        text: "open the Book Appointment page, choose your preferred branch and your main health concern such as kidney, liver, cancer support, heart, diabetes and thyroid, women health or other, and submit the request. The team follows up on timing and next steps.",
      },
      {
        label: "WhatsApp or call:",
        text: "message or call 8126364606 to confirm the branch, day and doctor before you start from Kashipur.",
      },
      "Keep your reports ready so that you can answer the team quickly when they contact you.",
    ],
  },
  {
    title: "Planning Your Visit from Kashipur",
    points: [
      "Choose the branch that suits your route, and call ahead to confirm that the doctor is available on your chosen day, especially for Sundays and the free OPD day.",
      "Leave early so that you reach well before OPD closes at 2:00 PM and can meet the doctor without hurry.",
      "Carry all prescriptions, current medicines and recent reports, and bring a family member who can help you follow the advice at home.",
      "For emergencies such as severe pain, breathlessness, heavy bleeding or loss of consciousness, go to the nearest emergency hospital first.",
    ],
  },
  {
    title: "Why Kashipur Patients Trust the Balprada Doctors",
    points: [
      {
        label: "Experience built over decades:",
        text: "with 35 years of service since 1991, the hospital has seen many long-standing and complicated cases, and its doctors approach each patient with patience and discipline.",
      },
      {
        label: "One place for the whole journey:",
        text: "consultation, in-house Ayurvedic medicines, diagnostic tests and supportive therapies are available together, so families do not have to run between several places during an already stressful time.",
      },
      {
        label: "Careful, practical advice:",
        text: "the doctor explains diet and routine in plain words, and the plan is shaped around what your family can realistically follow at home.",
      },
      {
        label: "A service-first spirit:",
        text: "the hospital grew from a mission of seva and jansewa, which is why patients often describe the team as humble, kind and caring.",
      },
      {
        label: "Respect for your existing treatment:",
        text: "you are encouraged to continue specialist and emergency care while Ayurvedic guidance supports strength, digestion and lifestyle.",
      },
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "Google reviewers on the Balprada website give 5.0 star ratings and praise the guidance of Vaidya ji and the hospital team.",
      "Patients mention the natural ashram surroundings, genuine herbal preparations and Ayurvedic discipline as reasons they felt supported during recovery.",
      "Visitors describe the staff as humble and kind, and say they felt welcomed and cared for during their visit.",
    ],
  },
];

const faqs = [
  {
    q: "Is there an Ayurvedic doctor of Balprada in Kashipur?",
    a: "No Kashipur branch is listed at present. Patients consult at the Main Branch in Bilari or at the Moradabad Branch.",
  },
  {
    q: "Who is the senior doctor at Balprada?",
    a: "Dr. U. S. Sharma, CMS, consults for kidney, liver and other chronic concerns.",
  },
  {
    q: "What are the consultation timings?",
    a: "Consultation is from 10:00 AM to 2:00 PM, and the clinic is open seven days a week. Please call before visiting.",
  },
  {
    q: "Is there a free consultation day?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "What should I carry for the first visit?",
    a: "Carry old prescriptions, recent reports, current medicines and a note of your symptoms and diet.",
  },
  {
    q: "Can I stop my current medicines?",
    a: "No. Never stop a prescribed medicine without advice, and tell the doctor about everything you take.",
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

export default function BalpradaAyurvedicDoctorKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Doctor in Kashipur: Consult the Doctors at Balprada
              Ayurvedic Hospital and Research Center
            </h1>

            {sectionsBeforeConditions.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                points={section.points}
              />
            ))}

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Conditions You Can Consult About
              </h2>

              <div className="space-y-8 text-gray-700">
                {conditions.map((item) => (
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

            {sectionsAfterConditions.map((section) => (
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