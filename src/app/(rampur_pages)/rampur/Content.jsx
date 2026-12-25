"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, MessageCircle, Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import ContactPanel from "../../_components/ContactPanel";
import Banner from "./Banner";

const SITE = "https://Balprada";

const rampurCategories = [
  {
    title: "Hospital & Clinic",
    slugs: [
      "best-ayurvedic-hospital-rampur-up",
      "ayurvedic-hospital-rampur-to-bilari",
      "rampur-to-balprada-ayurvedic-hospital",
      "balprada-ayurvedic-hospital-for-rampur-patients",
      "ayurvedic-hospital-near-rampur-moradabad-road",
      "ayurvedic-hospital-near-rampur-with-indoor-admission",
      "best-ayurvedic-hospital-near-rampur-for-kidney-liver",
      "ayurvedic-hospital-rampur",
      "ayurvedic-hospital-near-me-rampur",
      "best-ayurvedic-hospital-in-rampur",
      "top-ayurveda-clinics-rampur",
      "ayurvedic-hospital-appointment-online-rampur",
      "ayurvedic-hospital-rating-rampur",
      "ayurvedic-hospital-near-me-rampur-contact",
      "ayurvedic-clinic-rampur",
      "best-ayurvedic-clinic-in-rampur",
    ],
  },
  {
    title: "Doctor & Consultation",
    slugs: [
      "ayurvedic-doctor-in-rampur",
      "best-ayurvedic-doctor-rampur",
      "ayurvedic-doctor-near-me-rampur",
      "ayurvedic-doctor-rampur-2024",
      "ayurvedic-doctor-rampur",
      "ayurvedic-consultation-rampur",
      "ayurvedic-consultation-cost-rampur",
    ],
  },
  {
    title: "General Ayurvedic Treatment",
    slugs: [
      "ayurvedic-treatment-centre-rampur",
      "ayurvedic-treatment-rampur",
      "ayurvedic-treatment-cost-in-rampur",
      "what-are-the-best-ayurvedic-treatments-in-rampur",
      "ayurvedic-treatment-near-me-rampur",
    ],
  },
  {
    title: "Kidney Treatment",
    slugs: [
      "kidney-failure-ayurvedic-treatment-rampur",
      "ayurvedic-kidney-stone-treatment-rampur",
      "creatinine-treatment-ayurvedic-rampur",
      "dialysis-alternative-ayurvedic-rampur",
      "ayurvedic-kidney-care-rampur",
    ],
  },
  {
    title: "Liver Treatment",
    slugs: [
      "ayurvedic-liver-failure-treatment-rampur",
      "liver-cirrhosis-treatment-ayurvedic-rampur",
      "jaundice-ayurvedic-treatment-rampur",
      "ayurvedic-fatty-liver-treatment-rampur",
      "liver-care-ayurvedic-rampur",
    ],
  },
  {
    title: "Panchakarma",
    slugs: [
      "panchakarma-in-rampur",
      "panchakarma-therapy-in-rampur",
      "how-to-book-panchakarma-treatment-in-ayurvedic-hospital-rampur",
      "ayurvedic-hospital-with-panchakarma-in-rampur-cost",
      "what-is-panchakarma-in-ayurvedic-hospital-rampur",
      "book-panchakarma-treatment-in-ayurvedic-hospital-rampur",
    ],
  },
  {
    title: "Cancer Care",
    slugs: ["cancer-treatment-ayurvedic-rampur"],
  },
  {
    title: "Heart Disease & Blood Pressure",
    slugs: [
      "ayurvedic-heart-disease-treatment-rampur",
      "ayurvedic-high-bp-treatment-rampur",
    ],
  },
  {
    title: "Diabetes & Thyroid",
    slugs: [
      "diabetes-ayurvedic-treatment-rampur",
      "thyroid-ayurvedic-treatment-rampur",
      "ayurvedic-treatment-for-diabetes-rampur",
      "ayurvedic-medicine-for-diabetes-rampur",
    ],
  },
  {
    title: "Bone & Joint Treatment",
    slugs: [
      "slip-disc-treatment-ayurvedic-rampur",
      "ayurvedic-arthritis-treatment-rampur",
    ],
  },
  {
    title: "Women's Health / PCOD",
    slugs: ["pcod-ayurvedic-treatment-rampur"],
  },
  {
    title: "Gallbladder Treatment",
    slugs: ["ayurvedic-gall-bladder-stone-treatment-rampur"],
  },
  {
    title: "Neurological Treatment",
    slugs: ["paralysis-treatment-ayurvedic-rampur"],
  },
];

function slugLabel(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// A point is a plain string, or { before, href, label, after } for a point containing a link.
const introPoints = [
  "Families in Rampur who want Ayurvedic guidance for a long-standing health problem can visit Balprada Ayurvedic Hospital, which serves patients through its branches in the neighbouring Moradabad district of Uttar Pradesh.",
  "This page brings together the main information a Rampur patient needs before travelling, including areas of care, the consultation process, therapies, lab testing, branch addresses, visiting hours and ways to book.",
  "Balprada began its journey in 1991 with a focus on Ayurvedic healing and social service, and it continues to guide people dealing with chronic and serious health concerns in a patient and disciplined way.",
  "The hospital does not have a branch inside Rampur, so please choose the Bilari or Moradabad location according to your visiting day, your health condition and the kind of support you need.",
];

const sections = [
  {
    title: "Why Rampur Families Consider Balprada",
    subs: [
      {
        h: "Experience Since 1991",
        points: [
          "Balprada has been associated with Ayurvedic care for more than three decades, with attention to long-term health concerns that usually need regular review, steady routines and patience from both the patient and the family.",
          "The approach looks at your complete health picture, including digestion, appetite, sleep, daily habits, stress, past illness and current medicines, instead of looking only at one symptom or one laboratory number.",
        ],
      },
      {
        h: "Care Under One Roof",
        points: [
          "Consultation, self-prepared Ayurvedic medicines, diet guidance, lifestyle planning, supportive therapies and pathology testing are available within the same organisation, which can reduce the effort of visiting several different places.",
          "Patients are encouraged to return for follow-up reviews, so that the plan can be adjusted according to symptoms, test reports, comfort level and the progress actually seen over time.",
        ],
      },
      {
        h: "Service Spirit",
        points: [
          "Jansewa, or community service, is part of the vision of Balprada, and a free OPD consultation is held on the 15th of every month for people who wish to seek guidance.",
          "Rampur patients planning to use the free OPD should call before travelling to confirm timing, registration and any charges that may apply to medicines, tests or therapies.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns We Support",
    subs: [
      {
        h: "Kidney and Urinary Care",
        points: [
          "Guidance is available for people living with kidney failure, raised creatinine, kidney stones and body swelling, with careful attention to reports, diet, fluid intake, blood pressure, blood sugar and overall strength.",
          "Ayurvedic care should be taken alongside your kidney specialist treatment, and you must never stop or postpone dialysis, prescribed medicines or an advised procedure without clear medical advice.",
        ],
      },
      {
        h: "Liver and Digestive Care",
        points: [
          "Support is offered for fatty liver, jaundice and weak digestion, with a plan that may include Ayurvedic medicines, simple and suitable food, regular meal timing and changes in daily habits.",
          "Yellow eyes, a swollen abdomen, black stool, blood in vomit or unusual confusion can signal a serious problem, so these signs need immediate hospital care before any routine consultation.",
        ],
      },
      {
        h: "Diabetes and Thyroid Care",
        points: [
          "People with diabetes, hypothyroidism or hyperthyroidism can receive guidance on food choices, physical activity, sleep, stress and regular testing, which together play an important role in long-term health management.",
          "Please continue insulin, thyroid tablets and other prescribed medicines, because any change in dose should be decided by your treating physician after checking recent blood reports.",
        ],
      },
      {
        h: "Heart and Lifestyle Care",
        points: [
          "Lifestyle support is available for blood pressure, diabetes and obesity, focusing on practical routines that a Rampur patient can realistically follow at home, at work and during family occasions.",
          "Chest pain, sudden breathlessness, weakness on one side of the body or difficulty in speaking are emergencies, and the nearest emergency hospital should be approached without any delay.",
        ],
      },
      {
        h: "Women Wellness",
        points: [
          "Women can seek guidance for menstrual health, hormonal balance and general weakness, with privacy, careful listening and a plan that considers age, diet, routine, stress and existing medical conditions.",
          "Heavy bleeding, severe pain, possible pregnancy or sudden unexplained changes should be discussed immediately, since further testing or specialist referral may be necessary before beginning any remedy.",
        ],
      },
      {
        h: "Cancer Supportive Care",
        points: [
          "Balprada offers supportive care focused on strength, recovery, diet guidance and emotional stress during serious illness, with the aim of helping patients and families through a demanding period.",
          "This support is not a replacement for surgery, chemotherapy, radiotherapy or other oncology treatment, and every herbal medicine should be disclosed to your cancer specialist before use.",
        ],
      },
    ],
  },
  {
    title: "How Your Treatment Journey Works",
    subs: [
      {
        h: "Step 1: Consultation",
        points: [
          "Your first visit begins with a discussion about your main complaint, how long it has been present, earlier treatment, current medicines, allergies, eating habits and what you hope to improve.",
          "Sharing honest and complete information helps in understanding your condition properly, especially when you are dealing with more than one health problem at the same time.",
        ],
      },
      {
        h: "Step 2: Personal Plan",
        points: [
          "A plan is prepared according to your individual assessment and may include Ayurvedic medicines, food recommendations, things to avoid, daily routine advice and suitable supportive therapies.",
          "Ask how each medicine should be taken, how long it should be continued, which side effects to watch for and when you should return for your next review.",
        ],
      },
      {
        h: "Step 3: Supportive Therapies and Testing",
        points: [
          "Depending on your needs, the plan may include Panchakarma, yoga, naturopathy, meditation, physiotherapy or diagnostic tests, and not every patient will require every service.",
          "Therapies are selected after checking suitability, because age, strength, pregnancy, heart condition, kidney function and recent surgery can affect what is safe for you.",
        ],
      },
      {
        h: "Step 4: Regular Follow-Up",
        points: [
          "Follow-up visits allow symptoms and reports to be reviewed, helping decide whether the current plan should continue, change or be combined with advice from another specialist.",
          "Results differ from person to person, so no fixed timeline or guaranteed cure should be expected, particularly for chronic and advanced health conditions.",
        ],
      },
    ],
  },
  {
    title: "Facilities and Supportive Therapies",
    subs: [
      {
        h: "Panchakarma",
        points: [
          "Panchakarma includes traditional Ayurvedic procedures that are planned after individual assessment, along with food, rest and daily routine guidance to support the recovery process.",
          { before: "Read about the therapy before your visit at ", href: `${SITE}/facilities/panchakarma`, label: `${SITE}/facilities/panchakarma`, after: " and ask about preparation, number of sittings, duration and cost." },
        ],
      },
      {
        h: "Yoga, Naturopathy, Meditation and Physiotherapy",
        points: [
          "Yoga and meditation can support flexibility, breathing, relaxation and a calmer daily routine when practices are chosen according to the comfort and physical capacity of the patient.",
          "Naturopathy and physiotherapy offer additional support for lifestyle correction and movement, and you should mention any injury, joint problem or surgery before starting these activities.",
        ],
      },
      {
        h: "Ashram Based Care and Organic Food",
        points: [
          "The Balprada Ashram and Clinic in Bilari is open seven days a week for guided consultation and follow-up, offering a setting that encourages disciplined routines and mindful living.",
          "Patients who need indoor admission or an overnight stay should confirm availability, eligibility, food arrangements and charges by phone before leaving Rampur.",
        ],
      },
    ],
  },
  {
    title: "Pathology Lab for Rampur Patients",
    subs: [
      {
        h: "Tests Commonly Requested",
        points: [
          "Balprada Labs offers frequently requested investigations such as complete blood count, thyroid profile, liver function test, kidney function test, lipid profile and urine routine examination.",
          "A diabetes profile including blood sugar and HbA1c, along with vitamin B12 and vitamin D testing, is also listed for patients who need these reports during assessment or follow-up.",
        ],
      },
      {
        h: "Before Your Test",
        points: [
          "Contact the branch to confirm whether fasting is needed, what sample will be collected, the test price and when you can expect your report.",
          "Carry earlier reports from Rampur or elsewhere, because comparing old and new values can give a clearer picture than relying on a single result.",
        ],
      },
    ],
  },
  {
    title: "Branch Addresses, Timings and Contact Details",
    subs: [
      {
        h: "Main Branch in Bilari",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
          "Consultation hours are daily from 10:00 AM to 2:00 PM, and patients can reach this branch by phone or WhatsApp on 8126364606.",
        ],
      },
      {
        h: "Moradabad Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001.",
          "Consultation at this branch is available only on Sundays, so call 9410447000 and confirm before you begin your journey from Rampur.",
        ],
      },
      {
        h: "Email and Appointment",
        points: [
          { before: "Send general enquiries to ", href: "mailto:balpradaindia@gmail.com", label: "balpradaindia@gmail.com", after: ", or request a visit through ", href2: `${SITE}/appointment`, label2: `${SITE}/appointment`, after2: "" },
          { before: "Location maps for both branches are available at ", href: `${SITE}/contact`, label: `${SITE}/contact`, after: "" },
        ],
      },
    ],
  },
  {
    title: "Plan Your Visit from Rampur",
    subs: [
      {
        h: "What to Carry",
        points: [
          "Bring previous prescriptions, recent blood and urine reports, ultrasound or other imaging results, discharge summaries and a written list of every medicine or supplement you currently take.",
          "Note your main symptoms, their starting date, foods that increase discomfort and the questions you want answered, so that nothing important is missed during the consultation.",
        ],
      },
      {
        h: "Travel Tips",
        points: [
          "Check the branch, day and timing before leaving, and start early enough to reach comfortably within consultation hours, especially during winter fog or heavy rain.",
          "Elderly, weak or seriously ill patients should travel with a family member, and anyone with unstable symptoms should visit a nearby emergency facility instead of making a long journey.",
        ],
      },
    ],
  },
  {
    title: "Daily Care Between Visits",
    subs: [
      {
        h: "Food and Routine at Home",
        points: [
          "Follow the food and routine advice given for your own condition, because a diet that suits one person may be unsuitable for someone with kidney disease, diabetes or liver trouble.",
          "Keep regular meal and sleep timings, and ask before adding any home remedy, churna, juice or supplement, since even natural products can affect medicines or test results.",
        ],
      },
      {
        h: "Keeping a Health Record",
        points: [
          "Write down symptoms, blood pressure, sugar readings or body weight if you have been advised to monitor them, and bring this record to every follow-up visit from Rampur.",
          "Contact the branch if new discomfort appears after starting a medicine, and seek urgent hospital care for severe allergy, breathing difficulty, fainting or a sharp fall in urine output.",
        ],
      },
    ],
  },
];

const faqs = [
  { q: "Does Balprada have a branch in Rampur?", a: "No. Rampur patients can visit the Bilari main branch or the Moradabad branch." },
  { q: "What are the main branch timings?", a: "The main branch offers consultation daily from 10:00 AM to 2:00 PM." },
  { q: "When can I visit the Moradabad branch?", a: "Consultation is available on Sundays. Call 9410447000 before visiting." },
  { q: "Is there a free OPD?", a: "Yes, a free OPD consultation is held on the 15th of every month." },
  { q: "Can I continue my allopathic medicines?", a: "Do not stop prescribed medicines on your own. Share your complete medicine list during consultation." },
  { q: "Can Ayurveda replace dialysis?", a: "No. Never skip or stop dialysis without advice from your kidney specialist." },
  { q: "Is indoor admission available?", a: "Please call the main branch to confirm admission, stay and charges." },
  { q: "How much does treatment cost?", a: "Cost depends on your condition, medicines, tests and therapies. Ask the branch for details." },
  { q: "How long does treatment take?", a: "Duration varies with the condition, its stage and your response, so regular review is important." },
];

const linkClass = "break-words text-[#8a4b16] hover:text-[#5f3210] hover:underline";

function ExtLink({ href, children }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function Point({ point }) {
  if (typeof point === "string") {
    return <li>{point}</li>;
  }
  return (
    <li>
      {point.before}
      <ExtLink href={point.href}>{point.label}</ExtLink>
      {point.after}
      {point.href2 ? (
        <>
          <ExtLink href={point.href2}>{point.label2}</ExtLink>
          {point.after2}
        </>
      ) : null}
    </li>
  );
}

function PointList({ points }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {points.map((point, i) => (
        <Point key={i} point={point} />
      ))}
    </ul>
  );
}

export default function RampurHubContent() {
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Treatment for Rampur Patients at Balprada Ayurvedic Hospital
              </h1>
              <PointList points={introPoints} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-6 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>
                <div className="space-y-6">
                  {section.subs.map((sub) => (
                    <div key={sub.h}>
                      <h3 className="mb-3 text-xl font-semibold text-gray-900">
                        {sub.h}
                      </h3>
                      <PointList points={sub.points} />
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Frequently Asked Questions
              </h2>
              <div className="space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.q} className="rounded-lg border border-gray-200 p-5">
                    <h3 className="mb-2 font-semibold text-gray-900">Q. {faq.q}</h3>
                    <p className="text-gray-700">A. {faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12 overflow-hidden rounded-2xl border border-[#d8c7aa] bg-[#faf7f0]">
              <div className="border-b border-[#e5dac8] bg-gradient-to-r from-[#f3eadb] to-[#fffdf8] px-6 py-7 sm:px-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a4b16]">
                  Rampur patients
                </p>
                <h2 className="font-serif text-3xl text-gray-900">
                  Book Your Consultation
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                  Share your health concern briefly, confirm the most suitable branch and day, and keep your recent reports ready for a more useful visit.
                </p>
              </div>

              <div className="grid gap-4 p-6 sm:grid-cols-3 sm:px-8">
                <a
                  href="tel:8126364606"
                  className="group flex min-h-36 flex-col rounded-xl border border-[#dfd2bd] bg-white p-5 text-gray-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a4b16] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#8a4b16] focus:ring-offset-2"
                >
                  <Phone size={22} className="mb-4 text-[#8a4b16] transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-semibold">Call us</span>
                  <span className="mt-1 text-sm text-gray-600">8126364606</span>
                  <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wide text-[#8a4b16] group-hover:underline">
                    Tap to call
                  </span>
                </a>

                <a
                  href="https://wa.me/918126364606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-36 flex-col rounded-xl border border-[#dfd2bd] bg-white p-5 text-gray-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a4b16] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#8a4b16] focus:ring-offset-2"
                >
                  <MessageCircle size={22} className="mb-4 text-[#8a4b16] transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-semibold">WhatsApp</span>
                  <span className="mt-1 text-sm text-gray-600">8126364606</span>
                  <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wide text-[#8a4b16] group-hover:underline">
                    Start a chat
                  </span>
                </a>

                <Link
                  href="/appointment"
                  className="group flex min-h-36 flex-col rounded-xl border border-[#dfd2bd] bg-white p-5 text-gray-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a4b16] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#8a4b16] focus:ring-offset-2"
                >
                  <CalendarDays size={22} className="mb-4 text-[#8a4b16] transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-semibold">Request appointment</span>
                  <span className="mt-1 text-sm text-gray-600">Choose a preferred slot</span>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-semibold uppercase tracking-wide text-[#8a4b16] group-hover:underline">
                    Book online <ArrowUpRight size={14} />
                  </span>
                </Link>
              </div>

              <div className="border-t border-[#e5dac8] px-6 py-5 text-sm leading-6 text-gray-600 sm:px-8">
                Health information on this page is for general awareness only and does not replace diagnosis, emergency care or personalised advice from a qualified medical professional.
              </div>
            </section>

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Rampur Ayurvedic Pages
              </h2>
              <ul className="mb-6 list-disc pl-5 text-gray-700">
                <li>Select a category to view its available Rampur pages.</li>
              </ul>

              <div className="space-y-3">
                {rampurCategories.map((category, index) => {
                  const isOpen = openCategory === index;
                  return (
                    <div key={category.title} className="overflow-hidden rounded-lg border border-gray-300 bg-white">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-gray-900"
                        onClick={() => setOpenCategory(isOpen ? null : index)}
                        aria-expanded={isOpen}
                      >
                        <span>
                          {category.title}
                          <span className="ml-2 text-sm font-normal text-gray-500">
                            ({category.slugs.length})
                          </span>
                        </span>
                        <ChevronDown
                          size={20}
                          className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {isOpen && (
                        <ul className="grid gap-2 border-t border-gray-200 px-5 py-4 md:grid-cols-2">
                          {category.slugs.map((slug) => (
                            <li key={slug}>
                              <Link
                                href={`/${slug}`}
                                className="block rounded-lg px-3 py-2 text-[#8a4b16] transition-colors duration-200 hover:bg-green-50 hover:text-green-700 hover:underline"
                              >
                                {slugLabel(slug)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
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
      <ContactPanel />
    </main>
  );
}