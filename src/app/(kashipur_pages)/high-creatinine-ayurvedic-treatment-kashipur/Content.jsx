import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Does Balprada claim to lower creatinine?",
    a: "No. The website makes no such claim.",
  },
  {
    q: "Which test shows creatinine?",
    a: "The lab lists a Kidney Function Test that includes creatinine.",
  },
  {
    q: "Can I stop my current medicines?",
    a: "No. Change them only on your treating doctor's advice.",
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
    a: "Carry your latest creatinine report, earlier reports, prescriptions and a note of symptoms.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call 8126364606 or 9410447000, message on WhatsApp or use the website form.",
  },
];

const introPoints = [
  "A high creatinine result in a blood report worries many families in Kashipur, and they often look for Ayurvedic guidance that works alongside proper medical assessment, diet support and regular monitoring.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "Kidney and Urinary Care is a listed care area on the website, covering kidney failure, kidney stones, swelling and diabetes-related kidney concern.",
  "The website does not make any claim about lowering creatinine, so this page explains what the consultation covers and does not promise a particular result.",
  "This page also covers what creatinine means in simple words, which reports to carry, how to reach the branches from Kashipur and what to ask before you begin.",
];

const meaningPoints = [
  "Creatinine is a waste product measured in a blood test, and it is one of the markers used to look at how well the kidneys are working.",
  "A high creatinine value can point towards reduced kidney function, but it can also be affected by dehydration, medicines, muscle mass, infection or other health conditions.",
  "A single report does not tell the whole story, so the value should always be read together with symptoms, history and other tests by a qualified professional.",
  "Balprada's Kidney Function Test (KFT) covers creatinine, urea and BUN, uric acid and electrolytes, using a blood sample for kidney-health assessment and ongoing monitoring.",
  "Patients should never try to judge the seriousness of a report on their own, and should discuss the result in consultation.",
];

const safetyPoints = [
  "High creatinine can be a sign of a serious kidney problem, so Ayurvedic care should be taken as supportive guidance alongside the patient's existing medical care, not as a replacement for it.",
  "Patients who are on dialysis or taking prescribed medicines should continue them as advised and should never stop or change them without their treating doctor's advice.",
  "Sudden breathlessness, very little urine, vomiting, confusion or marked swelling need urgent medical care first, since the clinic is described for guided consultation and follow-up.",
  "Tell the consultation team about every medicine, pain reliever, supplement and home remedy, because kidney patients need extra care with what they take.",
  "No outcome, recovery or reduction in creatinine is promised on the website, and responses differ from patient to patient.",
];

const approachPoints = [
  "The website states that reduced kidney function requires careful assessment, diet support and continuous monitoring.",
  "Care begins with the complete health picture, so symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are all considered before any Ayurvedic guidance.",
  "Diagnostic reports may be reviewed where relevant, which is why patients are advised to carry their latest and earlier reports.",
  "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, depending on the individual patient.",
  "Progress is reviewed regularly so that guidance can remain practical and responsible.",
];

const relatedPoints = [
  ["Swelling:", "the website says persistent swelling may need kidney, liver and metabolic assessment with guided care."],
  ["Diabetes-related kidney concern:", "kidney stress linked to diabetes is approached through diet, sugar control and follow-up."],
  ["Kidney stones:", "Ayurvedic consultation supports urinary comfort, hydration routines and dietary discipline."],
  ["Kidney failure:", "reduced kidney function requires careful assessment, diet support and continuous monitoring."],
  "Patients should describe all their symptoms during consultation, since swelling, urinary changes and sugar levels can be connected to a high creatinine report.",
];

const labPoints = [
  "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
  "The Kidney Function Test (KFT) is listed for kidney-health assessment and ongoing monitoring, and Urine Routine & Microscopy covers sugar, protein, pus cells, epithelial cells, crystals and physical examination.",
  "The Diabetes Profile covers blood sugar and HbA1c testing for screening and longer-term glucose monitoring, which matters for diabetes-related kidney concern.",
  "Other listed tests include Complete Blood Count (CBC), Liver Function Test (LFT), Lipid Profile, Thyroid Profile and Vitamin B12 & Vitamin D.",
  "Hydration and fasting instructions depend on the requested profile and reporting time can vary, and the website does not state prices, so please confirm these details with the lab.",
];

const consultPoints = [
  ["Consultation:", "the concern, history, reports and current medication are reviewed before the next care step is suggested."],
  ["Ayurvedic plan:", "care is planned with Balprada's Ayurvedic medicines, diet discipline and lifestyle correction where suitable."],
  ["Supportive facilities:", "yoga, naturopathy, Panchakarma and pathology support help make the journey more complete."],
  ["Follow-up:", "regular review helps the team observe progress, adjust guidance and support long-term discipline."],
  "Ask the team to explain what your creatinine report means for the plan and what will be monitored over time.",
];

const dietPoints = [
  "The website lists diet guidance and lifestyle correction as part of the kidney care plan, without publishing a fixed diet chart.",
  "Diet advice for patients with high creatinine depends on reports, symptoms and current treatment, so it should come from the consultation and not from general online advice.",
  "Avoid starting any herbal remedy, protein supplement or home treatment on your own, since some products can strain the kidneys.",
  "Ask the team to explain food choices, fluid routine and daily habits in simple language, and write them down.",
  "Patients with diabetes should ask how sugar control and diet will be handled together.",
];

const opdPoints = [
  "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
  "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
  "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit with your report.",
  "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies.",
  "Calling a day or two before the 15th helps you confirm the branch, timing and the documents to carry.",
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
  "Your latest creatinine or kidney function report, along with earlier reports in date order.",
  "Previous prescriptions and a list of all current medicines, including pain relievers, supplements and home remedies.",
  "Recent urine tests, ultrasound or other scan reports, and discharge summaries if you have them.",
  "Blood sugar and HbA1c reports if the patient has diabetes, and blood pressure readings if available.",
  "A clear note of symptoms such as swelling, tiredness or urinary changes, and how long they have lasted.",
  "A family member who knows the patient's history, especially for elderly or seriously ill patients.",
];

const tipsPoints = [
  "Call the branch a day before travelling to confirm availability and ask which reports are most useful.",
  "Plan to reach the branch early within the 10:00 AM to 2:00 PM window, so that consultation and lab testing do not feel rushed.",
  "Keep reports in one folder in date order, so that the team can see how the values have changed over time.",
];

const facilityPoints = [
  "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability is decided only after review.",
  "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
  "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
  "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
  "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
  "Patients with high creatinine should ask which of these are suitable for their condition before starting any of them.",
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
  "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable during a worrying time.",
  "Balprada Jansewa Sansthan extends the mission beyond the clinic through elder care, residential support initiatives and Gaushala-based service.",
];

const bookPoints = [
  "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
  "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
  "Use the Book Appointment page on the website, select your preferred branch and choose Kidney Care as the health concern.",
  "The website does not state a confirmation time, so if you do not hear back, call the branch directly.",
];

const questionPoints = [
  "Ask what the plan includes, how long it may continue and how often follow-up and repeat tests will be needed.",
  "Ask how Ayurvedic care will fit with the patient's current medicines and any dialysis routine.",
  "Ask whether recent reports can be used, so that repeated testing is avoided where possible.",
  "Ask for the cost of the complete plan together, so that you understand the total before you start.",
  "Ask what warning signs mean the patient should seek urgent medical care.",
];

const whyPoints = [
  ["Experience:", "35 years of Ayurvedic care since 1991, built on seva and community service."],
  ["Focus:", "kidney and urinary care is a listed care area, with in-house lab support for kidney function testing."],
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

export default function BalpradaHighCreatinineKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                High Creatinine Ayurvedic Treatment for Kashipur Patients:
                Balprada Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Looking for High Creatinine Ayurvedic Treatment Near Kashipur?
              </h2>
              <Bullets items={introPoints} />
            </section>

            <Section
              title="What Does a High Creatinine Report Mean?"
              items={meaningPoints}
            />
            <Section
              title="Important Safety Points for Patients with High Creatinine"
              items={safetyPoints}
            />
            <Section
              title="How Balprada Approaches Kidney Care"
              items={approachPoints}
            />
            <Section
              title="Related Concerns Linked with Kidney Health"
              items={relatedPoints}
            />
            <Section
              title="Tests Available in the In-House Lab"
              items={labPoints}
            />
            <Section title="How the Consultation Works" items={consultPoints} />
            <Section title="Diet and Lifestyle Support" items={dietPoints} />
            <Section
              title="Free OPD and Consultation Timings"
              items={opdPoints}
            />
            <Section
              title="Branch Locations for Kashipur Patients"
              items={branchPoints}
            />
            <Section
              title="What to Carry for a High Creatinine Consultation"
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