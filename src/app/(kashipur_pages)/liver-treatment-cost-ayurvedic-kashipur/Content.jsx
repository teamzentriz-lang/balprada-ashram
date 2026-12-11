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

const sections = [
  {
    title: "Wondering About Liver Treatment Cost in Ayurveda Near Kashipur?",
    points: [
      "Families in Kashipur who are planning Ayurvedic liver care often ask about cost first, because liver conditions can need consultation, tests, medicines and follow-up over time.",
      "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
      "The website does not publish a price list, consultation fee, medicine cost or test charges, so this page does not state any figure and does not guess one.",
      "What the website does state is a free OPD consultation on the 15th of every month, and this page shows how to use it to understand your plan before committing.",
      "This page explains what affects the cost of liver care, how to ask for the total in one place, what to carry and how to reach the branches from Kashipur.",
    ],
  },
  {
    title: "What the Website Says About Cost",
    points: [
      "No prices, consultation fees, medicine costs, test charges, payment methods or insurance details are stated on the website.",
      "The only cost-related offer stated is the free OPD consultation on the 15th of every month.",
      "Because nothing is published, any figure you see on other websites, social media or from agents should not be treated as Balprada's cost.",
      "The safest step is to call the branch or send a WhatsApp message and ask for the cost directly before you travel.",
      "Always ask for the cost of the complete plan together, so that you understand the total before you begin.",
    ],
  },
  {
    title: "Why Liver Care Cost Differs from Patient to Patient",
    points: [
      "The plan depends on the patient's reports, symptoms, history and current treatment, so two patients with a similar report may need different care.",
      "The number of consultations and follow-up reviews depends on how the patient's condition and routine are progressing.",
      "Tests needed during care, such as a Liver Function Test, depend on what the doctor feels is useful at that stage.",
      "Medicines, diet guidance and any supportive facilities are planned after individual assessment, so the plan cannot be priced in advance without consultation.",
      "Travel from Kashipur and the number of visits also add to the overall effort and expense, so planning follow-up sensibly matters.",
    ],
  },
  {
    title: "Use the Free OPD to Understand Your Plan",
    points: [
      "Free OPD consultation is available on the 15th of every month, which makes it a practical first step for a patient who wants to understand the plan before deciding.",
      "Carry your liver report and earlier reports so that the consultation can be useful from the first visit.",
      "Use the visit to ask what the plan includes, how long it may continue and how often follow-up will be needed.",
      "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies, so ask for these separately.",
      "Call a day or two before the 15th to confirm the branch, timing and documents to carry.",
    ],
  },
  {
    title: "How Balprada Approaches Liver and Digestive Care",
    points: [
      "The website says the liver supports digestion, metabolism and immunity, and its care combines Ayurvedic consultation, food guidance, routine correction and monitored herbal care.",
      {
        label: "Fatty liver:",
        text: "lifestyle correction and guided Ayurvedic care support liver metabolism.",
      },
      {
        label: "Jaundice:",
        text: "assessment, diet discipline and monitored care are described as important for recovery.",
      },
      {
        label: "Weak digestion:",
        text: "digestive strength is supported through food timing, daily routine and suitable medicines.",
      },
      {
        label: "Metabolic imbalance:",
        text: "liver health, weight, sugar balance and daily routine are looked at together.",
      },
    ],
  },
  {
    title: "Important Safety Points for Liver Patients",
    points: [
      "A liver problem can sometimes be serious, so Ayurvedic care should be taken as supportive guidance alongside the patient's existing medical care, not as a replacement for it.",
      "Patients on prescribed medicines should continue them as advised and should never stop or change them without their treating doctor's advice.",
      "Yellowing of the eyes or skin, dark urine, severe vomiting, swelling of the abdomen, extreme weakness or confusion need urgent medical care first, since the clinic is described for guided consultation and follow-up.",
      "Tell the consultation team about every medicine, supplement, herbal product and home remedy, because some products can affect the liver.",
      "No outcome or recovery is promised on the website, and responses differ from patient to patient.",
    ],
  },
  {
    title: "Questions to Ask About Cost Before You Begin",
    points: [
      "Ask for the cost of the complete plan together, including consultation, medicines and any tests, so that you understand the total before you start.",
      "Ask which tests are really needed now and whether recent reports can be used, so that repeated testing is avoided where possible.",
      "Ask how long the plan may continue and how often follow-up review will be needed.",
      "Ask whether any therapy or supportive facility is being advised, and why it is needed for your condition.",
      "Ask for the advice in writing, so that the whole family understands the plan and the expected visits.",
    ],
  },
  {
    title: "How the Consultation Works",
    points: [
      {
        label: "Consultation:",
        text: "the concern, history, reports and current medication are reviewed before the next care step is suggested.",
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
      "Ask the team to explain each part of the plan in simple language, and repeat anything that is unclear.",
    ],
  },
  {
    title: "Tests Available in the In-House Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
      "The Liver Function Test (LFT) is described as a comprehensive profile of enzymes, proteins and bilirubin related to liver health, covering bilirubin, SGOT and SGPT, alkaline phosphatase, and protein and albumin.",
      "The LFT uses a blood sample, and the lab page says fasting may be advised, so please confirm while booking.",
      "Test requirements and reporting time can vary, and the lab page states no prices, so please ask the lab for the test charge before you proceed.",
      "Other listed tests include CBC, Diabetes Profile, Lipid Profile and Thyroid Profile.",
    ],
  },
  {
    title: "Ways to Avoid Unnecessary Expense",
    points: [
      "Carry all recent reports, so that the team can tell you whether any test really needs to be repeated.",
      "Share every medicine and supplement you take, so that advice is not duplicated or unsafe.",
      "Ask for a clear follow-up plan, so that you do not travel more often than needed.",
      "Plan your first visit on the free OPD day if it suits your schedule, and confirm timing by phone first.",
    ],
  },
  {
    title: "Diet and Lifestyle Support",
    points: [
      "The website lists food guidance and routine correction as part of liver care, without publishing a fixed diet chart or a list of foods to avoid.",
      "Diet advice depends on the reports, symptoms and current treatment, so it should come from the consultation and not from general online advice.",
      "Ask the team to explain food timing, daily routine and habits in simple language, and write them down for the family.",
      "Patients with weight or sugar concerns should ask how these will be handled together with liver care.",
    ],
  },
  {
    title: "OPD Timings",
    points: [
      "The ashram and clinic remain open 7 days a week, with consultation from 10:00 AM to 2:00 PM, and patients should call before visiting.",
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
      "The website does not publish distances, travel times or stay arrangements from Kashipur, so please confirm these details with the team before travelling.",
    ],
  },
  {
    title: "What to Carry for a Liver Care Consultation",
    points: [
      "Your latest Liver Function Test report with SGPT, SGOT and bilirubin values, along with earlier reports in date order.",
      "Previous prescriptions and a list of all current medicines, including pain relievers, supplements and home remedies.",
      "Ultrasound or other scan reports, and discharge summaries if you have them.",
      "Blood sugar, HbA1c and lipid reports if the patient has diabetes, weight or cholesterol concerns.",
      "A clear note of symptoms such as tiredness, indigestion, pain, yellowing or appetite changes, and how long they have lasted.",
      "A family member who knows the patient's history, especially for elderly or seriously ill patients.",
    ],
  },
  {
    title: "Supportive Facilities Under One Ecosystem",
    points: [
      "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after review.",
      "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
      "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
      "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
      "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
      "Patients should ask which of these are suitable for their condition before starting any of them.",
    ],
  },
  {
    title: "In-House Medicines and Herbal Wellness",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "The website does not name specific medicines or herbs for liver care, and it does not state their prices, so ask the team what is being advised and why.",
      "Medicines should be taken only as advised after consultation, and prescribed medicines should not be stopped without the treating doctor's advice.",
      "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products, and enquiries can be made by phone or the contact form.",
    ],
  },
  {
    title: "Ashram Environment and Patient Experience",
    points: [
      "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
      "Reviews on the website describe kidney, liver and chronic illness care at Balprada Ashram, genuine herbal preparations and a serene, healing atmosphere.",
      "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable.",
      "Balprada Jansewa Sansthan extends the mission beyond the clinic through elder care, residential support initiatives and Gaushala-based service.",
    ],
  },
  {
    title: "How to Book from Kashipur",
    points: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability and ask about cost before travelling.",
      "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
      "Use the Book Appointment page on the website, select your preferred branch and choose Liver Care as the health concern.",
      "The website does not state a confirmation time, so if you do not hear back, call the branch directly.",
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
        text: "open 7 days a week with free OPD consultation on the 15th of every month.",
      },
      {
        label: "Completeness:",
        text: "consultation, in-house medicines, pathology support and supportive facilities in one ecosystem.",
      },
      {
        label: "Clarity:",
        text: "patients are encouraged to ask for the complete plan and total cost before they begin.",
      },
      {
        label: "Responsibility:",
        text: "care is planned after individual assessment, with regular review and no promise of results.",
      },
    ],
  },
];

const faqs = [
  {
    q: "What is the liver treatment cost at Balprada?",
    a: "The website publishes no prices, so please ask the team directly.",
  },
  {
    q: "Is consultation free?",
    a: "Free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Are medicine and test prices listed?",
    a: "No. The website does not state them, so confirm before you proceed.",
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
    q: "Which liver test is available?",
    a: "The lab lists a Liver Function Test that includes SGOT and SGPT.",
  },
  {
    q: "Can I stop my current medicines?",
    a: "No. Change them only on your treating doctor's advice.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call 8126364606 or 9410447000, message on WhatsApp or use the website form.",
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

export default function BalpradaLiverTreatmentCostAyurvedaKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Liver Treatment Cost in Ayurveda for Kashipur Patients: Balprada
              Ayurvedic Hospital &amp; Research Center
            </h1>

            {sections.map((section) => (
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