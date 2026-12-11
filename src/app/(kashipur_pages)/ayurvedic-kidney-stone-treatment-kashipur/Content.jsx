import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Does Balprada offer kidney stone care?",
    a: "Yes. Kidney stones are a listed care area focused on urinary comfort, hydration and diet.",
  },
  {
    q: "Can Ayurveda dissolve stones?",
    a: "The website makes no such claim, so please ask the team.",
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
    q: "Which tests are available?",
    a: "The lab lists urine routine, kidney function and other blood tests.",
  },
  {
    q: "What should I carry?",
    a: "Carry prescriptions, scan reports, recent tests and a note of symptoms.",
  },
  {
    q: "What if the pain is severe?",
    a: "Seek urgent medical care first.",
  },
];

const introPoints = [
  "Families in Kashipur dealing with kidney stones often look for Ayurvedic guidance that supports urinary comfort, hydration routines and dietary discipline alongside proper medical assessment.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "Kidney stones are a listed care area under Kidney and Urinary Care on the website, together with kidney failure, swelling and diabetes-related kidney concern.",
  "The website describes kidney stone care as Ayurvedic consultation that supports urinary comfort, hydration routines and dietary discipline, and it does not promise to dissolve or remove stones.",
  "This page explains how the consultation works, what to carry, how to reach the branches from Kashipur and what to ask before you begin.",
];

const approachPoints = [
  "Ayurvedic consultation supports urinary comfort, hydration routines and dietary discipline, as stated on the kidney stone page.",
  "Care begins with the complete health picture, so symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are all considered before guidance is suggested.",
  "Diagnostic reports may be reviewed where relevant, so patients should carry any scan or test they already have.",
  "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, depending on the individual patient.",
  "Progress is reviewed regularly so that guidance can remain practical and responsible.",
];

const safetyPoints = [
  "Kidney stones can sometimes cause sudden and severe problems, and Ayurvedic consultation should be treated as supportive guidance, not as a substitute for urgent medical care.",
  "Severe pain, fever with chills, vomiting, blood in the urine or difficulty passing urine need urgent medical attention first.",
  "Patients who have been advised a procedure, scan or medicines by their treating doctor should not delay or stop them without that doctor's advice.",
  "Tell the consultation team about every medicine, supplement and home remedy before starting anything new.",
  "The website does not state stone types, sizes, expected outcomes or any guarantee, and responses differ from patient to patient.",
];

const relatedPoints = [
  ["Kidney Failure:", "reduced kidney function that requires careful assessment, diet support and continuous monitoring."],
  ["Kidney Stones:", "Ayurvedic consultation that supports urinary comfort, hydration routines and dietary discipline."],
  ["Swelling:", "persistent swelling that may need kidney, liver and metabolic assessment with guided care."],
  ["Diabetes-Related Kidney Concern:", "kidney stress linked to diabetes, approached through diet, sugar control and follow-up."],
  "Patients should describe all their symptoms, since urinary discomfort, swelling and sugar levels can be connected.",
];

const consultPoints = [
  ["Consultation:", "the concern, history, reports and current medication are reviewed before the next care step is suggested."],
  ["Ayurvedic plan:", "care is planned with Balprada's Ayurvedic medicines, diet discipline and lifestyle correction where suitable."],
  ["Supportive facilities:", "yoga, naturopathy, Panchakarma and pathology support help make the journey more complete."],
  ["Follow-up:", "regular review helps the team observe progress, adjust guidance and support long-term discipline."],
  "Ask the team to explain the hydration routine and food discipline in simple language and to repeat anything that is unclear.",
];

const hydrationPoints = [
  "The website lists hydration routines and dietary discipline as part of kidney stone care, without publishing specific amounts or food lists.",
  "Hydration and diet advice depends on the patient's reports, symptoms and existing health conditions, so it should come from consultation and not from general online tips.",
  "Patients with kidney failure, heart problems or swelling should be extra careful and should ask about fluids before changing their routine.",
  "Ask the team to write down the advised routine, so that the whole family can follow it consistently.",
  "Follow-up is where the team reviews how the routine is working and adjusts guidance.",
];

const testPoints = [
  "Balprada Pathology Lab provides Urine Routine & Microscopy, which uses a fresh urine sample and covers sugar, protein, pus cells, epithelial cells, crystals and physical examination.",
  "The Kidney Function Test (KFT) uses a blood sample and covers key renal markers used for kidney-health assessment and ongoing monitoring.",
  "Other tests listed include Complete Blood Count (CBC), Liver Function Test (LFT), Diabetes Profile, Lipid Profile, Thyroid Profile and Vitamin B12 & Vitamin D.",
  "The urine test page asks patients to use a clean collection container and follow collection instructions, and it says requirements and reporting time can vary.",
  "The website does not state prices for tests, so please ask the lab for details before you proceed.",
];

const opdPoints = [
  "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
  "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
  "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit.",
  "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies.",
  "Calling a day or two before the 15th helps you confirm the branch, timing and documents to carry.",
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
  "Previous prescriptions and a list of all current medicines, including pain relievers, supplements and home remedies.",
  "Ultrasound, CT scan, X-ray or other imaging reports, if available.",
  "Recent urine tests, kidney function reports and blood sugar reports.",
  "A clear note of symptoms such as pain, burning, frequent urination or swelling, and how long they have lasted.",
  "A note of daily food habits, water intake, sleep and routine, since all of these are considered during consultation.",
  "A family member who knows the patient's history, especially for elderly or seriously ill patients.",
];

const tipsPoints = [
  "Call the branch a day before travelling to confirm availability and ask which reports are most useful for the patient's concern.",
  "Plan to reach the branch early within the 10:00 AM to 2:00 PM window, so that consultation, lab testing and your questions do not feel rushed.",
  "Carry medicines in their original strips or bottles, because current medication is reviewed before the next care step is suggested.",
  "Keep reports in one folder in date order, so that the team can see how the condition has changed over time.",
  "Ask how follow-up will work and whether review can be planned around your travel from Kashipur.",
];

const facilityPoints = [
  "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after review.",
  "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
  "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
  "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
  "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
  "Patients with kidney stones should ask which of these are suitable for their condition before starting any of them.",
];

const medicinePoints = [
  "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
  "The website does not name specific medicines or herbs for kidney stone care, so patients should ask the team what is being advised and why.",
  "Medicines should be taken only as advised after consultation, and prescribed medicines should not be stopped without the treating doctor's advice.",
  "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products, and enquiries can be made by phone or the contact form.",
];

const ashramPoints = [
  "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
  "Reviews on the website describe kidney, liver and chronic illness care at Balprada Ashram, genuine herbal preparations and a serene, healing atmosphere.",
  "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable.",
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
  "Ask what hydration and diet routine is advised and how to follow it at home.",
  "Ask which tests are needed and whether recent reports can be used, so that repeated testing is avoided where possible.",
  "Ask for the cost of the complete plan together, so that you understand the total before you start.",
  "Ask which symptoms mean the patient should go for urgent medical care immediately.",
];

const whyPoints = [
  ["Experience:", "35 years of Ayurvedic care since 1991, built on seva and community service."],
  ["Focus:", "kidney stones are a listed care area, with hydration routines and dietary discipline as part of the approach."],
  ["Access:", "open 7 days a week with free OPD consultation on the 15th of every month."],
  ["Completeness:", "consultation, in-house medicines, pathology support and supportive facilities in one ecosystem."],
  ["Responsibility:", "care is planned after individual assessment, with regular review and no promise of results."],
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

export default function BalpradaKidneyStoneKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Kidney Stone Treatment for Kashipur Patients:
                Balprada Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Looking for Ayurvedic Kidney Stone Treatment Near Kashipur?
              </h2>
              <Bullets items={introPoints} />
            </section>

            <Section
              title="How Balprada Approaches Kidney Stone Care"
              items={approachPoints}
            />
            <Section
              title="Important Safety Points for Kidney Stone Patients"
              items={safetyPoints}
            />
            <Section
              title="Related Kidney and Urinary Care Areas"
              items={relatedPoints}
            />
            <Section title="How the Consultation Works" items={consultPoints} />
            <Section
              title="Hydration and Diet Discipline"
              items={hydrationPoints}
            />
            <Section
              title="Tests That Help During Consultation"
              items={testPoints}
            />
            <Section
              title="Free OPD and Consultation Timings"
              items={opdPoints}
            />
            <Section
              title="Branch Locations for Kashipur Patients"
              items={branchPoints}
            />
            <Section
              title="What to Carry for a Kidney Stone Consultation"
              items={carryPoints}
            />
            <Section
              title="Tips for Families Travelling from Kashipur"
              items={tipsPoints}
            />
            <Section
              title="Supportive Facilities Under One Ecosystem"
              items={facilityPoints}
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
                Book Your Kidney Stone Consultation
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