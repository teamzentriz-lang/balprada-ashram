import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Is Ayurveda an alternative to dialysis?",
    a: "No. Dialysis should be stopped or changed only by the treating doctor.",
  },
  {
    q: "Does the website mention dialysis?",
    a: "No. It lists kidney failure care built on assessment, diet support and monitoring.",
  },
  {
    q: "Can I continue dialysis while taking Ayurvedic advice?",
    a: "Share your schedule with the team and keep following your doctor's advice.",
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
    q: "What should I carry?",
    a: "Carry dialysis details, prescriptions, recent kidney reports and a note of symptoms.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call 8126364606 or 9410447000, message on WhatsApp or use the website form.",
  },
];

const introPoints = [
  "Families in Kashipur whose loved one is on dialysis, or has been advised dialysis, often search for an Ayurvedic option and wonder whether it can replace dialysis.",
  "Dialysis is a medical treatment decided by the patient's treating doctor, and Ayurvedic care should never be treated as a substitute for it or used to delay or stop it.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "Its website lists kidney failure care as careful assessment, diet support and continuous monitoring, and it does not claim to replace dialysis or to cure kidney failure.",
  "This page explains how supportive Ayurvedic consultation can be approached alongside existing medical care, what to carry, how to reach the branches from Kashipur and what to ask before you begin.",
];

const honestPoints = [
  "Dialysis takes over part of the work of the kidneys when they can no longer clear waste and fluid properly, and stopping it without medical advice can be dangerous.",
  "The Balprada website does not mention dialysis, does not describe Ayurvedic care as an alternative to it and does not state any outcome for kidney failure.",
  "Ayurvedic consultation is described on the website as assessment, diet guidance, lifestyle correction and supportive care, planned around the individual patient.",
  "Any patient on dialysis should keep their dialysis schedule and prescribed medicines exactly as advised by their treating doctor.",
  "Questions about reducing or changing dialysis must go to the treating doctor and the dialysis team, not to an Ayurvedic clinic.",
];

const safetyPoints = [
  "Tell the consultation team clearly that the patient is on dialysis or has been advised dialysis, and share the schedule.",
  "Do not stop, skip or change dialysis sessions or prescribed medicines without the treating doctor's advice.",
  "Share every medicine, supplement, herbal product and home remedy before starting anything new, because kidney patients need extra care with what they take.",
  "Sudden breathlessness, chest pain, very little urine, vomiting, confusion or marked swelling need urgent medical care first, since the clinic is described for guided consultation and follow-up.",
  "Avoid products sold online or by others that promise to replace dialysis, because the Balprada website makes no such promise.",
];

const approachPoints = [
  "The website states that reduced kidney function requires careful assessment, diet support and continuous monitoring.",
  "Care begins with the complete health picture, so symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are all considered before any Ayurvedic guidance.",
  "Diagnostic reports may be reviewed where relevant, which is why patients are advised to carry their latest and earlier reports.",
  "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, depending on the individual patient.",
  "Progress is reviewed regularly so that guidance can remain practical and responsible.",
];

const relatedPoints = [
  ["Kidney Failure:", "reduced kidney function that requires careful assessment, diet support and continuous monitoring."],
  ["Swelling:", "persistent swelling that may need kidney, liver and metabolic assessment with guided care."],
  ["Diabetes-Related Kidney Concern:", "kidney stress linked to diabetes, approached through diet, sugar control and follow-up."],
  ["Kidney Stones:", "Ayurvedic consultation that supports urinary comfort, hydration routines and dietary discipline."],
  "Patients should describe all their symptoms during consultation, since swelling, urinary changes and sugar levels can be connected.",
];

const consultPoints = [
  ["Consultation:", "the concern, history, reports and current medication are reviewed before the next care step is suggested."],
  ["Ayurvedic plan:", "care is planned with Balprada's Ayurvedic medicines, diet discipline and lifestyle correction where suitable."],
  ["Supportive facilities:", "yoga, naturopathy, Panchakarma and pathology support help make the journey more complete."],
  ["Follow-up:", "regular review helps the team observe progress, adjust guidance and support long-term discipline."],
  "Patients on dialysis should ask the team how any advice will fit with their dialysis schedule and existing medicines.",
];

const dietPoints = [
  "The website lists diet guidance and lifestyle correction as part of the kidney care plan, without publishing a fixed diet chart.",
  "Diet and fluid advice for dialysis patients is very individual and usually set by the treating doctor or dialysis team, so any Ayurvedic advice must not conflict with it.",
  "Ask the team to explain food choices and daily habits in simple language, and write them down for the family.",
  "Do not start any herbal remedy, protein supplement or home treatment on your own, since some products can strain the kidneys.",
  "Follow-up is where the team reviews how the routine is working and adjusts guidance.",
];

const facilityPoints = [
  "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after review.",
  "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
  "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
  "Guided meditation and breath awareness support emotional steadiness and restorative rest during a long health journey.",
  "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
  "Patients on dialysis should ask whether each of these is suitable for them before starting, since weakness and fluid balance can limit what is safe.",
];

const labPoints = [
  "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
  "The Kidney Function Test (KFT) covers creatinine, urea and BUN, uric acid and electrolytes, using a blood sample for kidney-health assessment and ongoing monitoring.",
  "Urine Routine & Microscopy uses a fresh urine sample and covers sugar, protein, pus cells, epithelial cells, crystals and physical examination.",
  "Other listed tests include Complete Blood Count (CBC), Liver Function Test (LFT), Diabetes Profile, Lipid Profile, Thyroid Profile and Vitamin B12 & Vitamin D.",
  "Reporting time can vary and the website does not state prices, so please confirm these details with the lab.",
];

const opdPoints = [
  "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
  "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
  "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit with all reports.",
  "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies.",
  "Dialysis patients should plan visits around their dialysis days and call ahead to confirm timing.",
];

const branchPoints = [
  "Balprada does not have a branch in Kashipur, so patients travel to one of its two branches in the Moradabad region.",
  ["Main Branch:", "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily from 10:00 AM to 2:00 PM. Phone: 8126364606."],
  ["Moradabad Branch:", "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday consultation availability is listed, so call before visiting. Phone: 9410447000."],
  <>
    Email for both branches:{" "}
    <a
      href="mailto:balpradaindia@gmail.com"
      className="text-blue-900 underline"
    >
      balpradaindia@gmail.com
    </a>
    , and WhatsApp requests can be sent to 8126364606.
  </>,
  "The website does not publish distances, travel times or stay arrangements from Kashipur, so please confirm these details with the team before travelling.",
];

const carryPoints = [
  "Your dialysis schedule, recent dialysis summaries and the name of the unit that provides dialysis, if applicable.",
  "Previous prescriptions and a list of all current medicines, including pain relievers, supplements and home remedies.",
  "Recent kidney function reports, urine tests, scans and discharge summaries.",
  "Blood sugar, HbA1c and blood pressure records if the patient has diabetes or hypertension.",
  "A clear note of symptoms such as swelling, tiredness or urinary changes, and how long they have lasted.",
  "A family member who knows the patient's history, since travelling can be tiring for dialysis patients.",
];

const tipsPoints = [
  "Call the branch a day before travelling to confirm availability and ask which reports are most useful.",
  "Plan the trip around dialysis days, and avoid travelling when the patient is unwell or very tired.",
  "Keep reports in one folder in date order, so that the team can see how the values have changed over time.",
  "Ask how follow-up will work and whether review can be planned to reduce the number of long journeys.",
];

const medicinePoints = [
  "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
  "The website does not name specific medicines or herbs for kidney care, so patients should ask the team what is being advised and why.",
  "Medicines should be taken only as advised after consultation, and prescribed medicines should not be stopped without the treating doctor's advice.",
  "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products, and enquiries can be made by phone or the contact form.",
];

const ashramPoints = [
  "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
  "Reviews on the website describe kidney, liver and chronic illness care at Balprada Ashram, genuine herbal preparations and a serene, healing atmosphere.",
  "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable during a difficult time.",
  "Balprada Jansewa Sansthan extends the mission beyond the clinic through elder care, residential support initiatives and Gaushala-based service.",
];

const bookPoints = [
  "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
  "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
  "Use the Book Appointment page on the website, select your preferred branch and choose Kidney Care as the health concern.",
  "The website does not state a confirmation time, so if you do not hear back, call the branch directly.",
];

const questionPoints = [
  "Ask what the plan includes, how long it may continue and how often follow-up will be needed.",
  "Ask how Ayurvedic care will fit with the patient's dialysis schedule and current medicines.",
  "Ask whether recent reports can be used, so that repeated testing is avoided where possible.",
  "Ask for the cost of the complete plan together, so that you understand the total before you start.",
  "Ask which warning signs mean the patient should seek urgent medical care at once.",
];

const whyPoints = [
  ["Experience:", "35 years of Ayurvedic care since 1991, built on seva and community service."],
  ["Focus:", "kidney and urinary care is a listed care area, with in-house lab support for kidney function testing."],
  ["Access:", "open 7 days a week with free OPD consultation on the 15th of every month."],
  ["Completeness:", "consultation, in-house medicines, pathology support and supportive facilities in one ecosystem."],
  ["Responsibility:", "care is planned after individual assessment, with regular review and no promise of replacing dialysis or curing kidney failure."],
];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {items.map((item, i) => (
        <li key={i}>
          {Array.isArray(item) ? (
            <>
              <span className="font-semibold">{item[0]}</span> {item[1]}
            </>
          ) : (
            item
          )}
        </li>
      ))}
    </ul>
  );
}

function Section({ title, items }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 font-serif text-3xl text-gray-900">{title}</h2>
      <Bullets items={items} />
    </section>
  );
}

export default function BalpradaDialysisSupportKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Supportive Care for Dialysis Patients in Kashipur:
                Balprada Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Looking for Ayurvedic Support Along with Dialysis Near
                Kashipur?
              </h2>
              <Bullets items={introPoints} />
            </section>

            <Section
              title="An Honest Note on Dialysis and Ayurveda"
              items={honestPoints}
            />
            <Section
              title="Safety Points for Patients on or Near Dialysis"
              items={safetyPoints}
            />
            <Section
              title="How Balprada Approaches Kidney Care"
              items={approachPoints}
            />
            <Section
              title="Related Kidney and Urinary Care Areas"
              items={relatedPoints}
            />
            <Section title="How the Consultation Works" items={consultPoints} />
            <Section title="Diet and Lifestyle Support" items={dietPoints} />
            <Section
              title="Supportive Facilities Under One Ecosystem"
              items={facilityPoints}
            />
            <Section
              title="Tests Available in the In-House Lab"
              items={labPoints}
            />
            <Section
              title="Free OPD and Consultation Timings"
              items={opdPoints}
            />
            <Section
              title="Branch Locations for Kashipur Patients"
              items={branchPoints}
            />
            <Section title="What to Carry for a Consultation" items={carryPoints} />
            <Section
              title="Tips for Families Travelling from Kashipur"
              items={tipsPoints}
            />
            <Section
              title="In-House Medicines and Herbal Wellness"
              items={medicinePoints}
            />
            <Section
              title="Ashram Environment and Patient Experience"
              items={ashramPoints}
            />
            <Section title="How to Book from Kashipur" items={bookPoints} />
            <Section
              title="Questions to Ask Before You Begin"
              items={questionPoints}
            />
            <Section
              title="Why Kashipur Families Consider Balprada"
              items={whyPoints}
            />

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Kidney Care Consultation
              </h2>

              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                confirm your branch, visit day and the reports to carry.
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
                      <a href="tel:8126364606" className="hover:underline">
                        8126364606
                      </a>
                      <span className="text-gray-400">|</span>
                      <a href="tel:9410447000" className="hover:underline">
                        9410447000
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