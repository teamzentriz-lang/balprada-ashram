import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

export const metadata = {
  title: "Online Consultation Ayurvedic Doctor Kashipur | Balprada",
  description:
    "Looking for an online consultation with an Ayurvedic doctor in Kashipur? Book by form, call or WhatsApp, learn OPD timings, free OPD on the 15th and what to carry to Balprada.",
  keywords:
    "online consultation Ayurvedic doctor Kashipur, Ayurvedic doctor Kashipur, Ayurvedic doctor online appointment, Ayurvedic consultation Kashipur, Ayurvedic hospital Kashipur, Ayurvedic hospital near Kashipur, Ayurvedic treatment Kashipur, book Ayurvedic appointment online, Ayurvedic WhatsApp appointment, Balprada Ayurvedic Hospital, Balprada Ayurvedic Hospital & Research Center, Ayurvedic hospital Moradabad, Ayurvedic hospital Bilari, free OPD Ayurvedic hospital, Ayurvedic OPD timings, Ayurvedic treatment for kidney, Ayurvedic treatment for liver, Ayurvedic treatment for diabetes, Ayurvedic cancer supportive care, Panchakarma treatment, Ayurvedic pathology lab, Ayurvedic hospital since 1991, Ayurvedic hospital for outstation patients",
};

const faqs = [
  {
    q: "Does Balprada offer online consultation?",
    a: "The website does not mention it, so please ask the team directly.",
  },
  {
    q: "Can I book an appointment online?",
    a: "Yes. Use the website's appointment form, or call or WhatsApp the branch.",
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
    a: "Carry prescriptions, recent reports, current medicines and a note of symptoms.",
  },
  {
    q: "Is a lab available?",
    a: "Yes. The lab supports blood and urine tests, and calling ahead confirms specific tests.",
  },
  {
    q: "Can I stop my current medicines?",
    a: "No. Medicines should be changed only on professional advice.",
  },
];

const introPoints = [
  "Many families in Kashipur first search for an online consultation because it feels easier than travelling, especially when the patient is elderly, unwell or busy with work.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "The website does not describe video consultation, remote consultation, online report review or medicine courier, so this page does not promise any of these.",
  "What the website does confirm is that patients can connect through phone or WhatsApp before visiting, send an appointment request online and then attend a guided in-person consultation.",
  "This page explains how to use these online steps from Kashipur so that your visit to the branch is better planned and more useful.",
];

const onlineSteps = [
  "Send an appointment request through the website's Book Appointment page by selecting your preferred branch and health concern and pressing Submit Request.",
  "Call the Main Branch on 8126364606 or the Moradabad Branch on 9410447000 to confirm availability before travelling.",
  "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
  <>
    Email{" "}
    <a
      href="mailto:balpradaindia@gmail.com"
      className="text-blue-900 underline"
    >
      balpradaindia@gmail.com
    </a>{" "}
    if you want to share your question in writing.
  </>,
  "Ask the team on the call or message whether any other way of consultation is possible for your situation, instead of assuming.",
];

const inPersonPoints = [
  "The care journey starts with a consultation where the concern, history, reports and current medication are reviewed before the next care step is suggested.",
  "Ayurvedic planning uses medicines, diet discipline and lifestyle correction together, so the plan is shaped around the individual patient.",
  "Panchakarma, yoga, naturopathy and physiotherapy are planned only after individual assessment, which is difficult to do without meeting the patient.",
  "In-house pathology support allows blood and urine tests to be reviewed along with the consultation.",
  "Follow-up helps the team observe progress, adjust guidance and support long-term discipline.",
];

const branchPoints = [
  "Balprada does not have a branch in Kashipur, so patients travel to one of its two branches in the Moradabad region.",
  [
    "Main Branch:",
    "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily from 10:00 AM to 2:00 PM. Phone: 8126364606.",
  ],
  [
    "Moradabad Branch:",
    "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Sunday consultation availability is listed, so call before visiting. Phone: 9410447000.",
  ],
  "The website does not publish distances or travel times from Kashipur, so please confirm these details with the team before travelling.",
];

const opdPoints = [
  "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
  "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
  "Free OPD consultation is available on the 15th of every month, which is a good day for a first visit.",
  "Calling a day or two before the 15th helps you confirm the branch, timing and documents to carry.",
  "Emergency cases should use urgent medical care first, since the clinic is described for guided consultation and follow-up.",
];

const prepPoints = [
  "Write down the main symptoms, how long they have lasted and what makes them better or worse.",
  "Note every medicine, supplement and home remedy the patient currently takes, including doses if known.",
  "Keep recent reports ready, such as blood tests, kidney and liver function tests, scans and discharge summaries.",
  "Prepare a short note on daily diet, sleep and routine, because diet discipline and lifestyle correction are part of the plan.",
  "Write your questions about branch choice, free OPD, lab tests and follow-up, so that nothing is missed during the call or message.",
];

const concernBlocks = [
  {
    h: "Kidney and Urinary Care",
    items: [
      "Ayurvedic consultation and lifestyle care are offered for kidney function, swelling, stones and diabetes-linked kidney concerns.",
      "Listed care areas include kidney failure, kidney stones and swelling, and patients on prescribed medicines or dialysis should share every detail with the team.",
    ],
  },
  {
    h: "Liver and Digestive Care",
    items: [
      "Medicine, diet and routine-based care is offered for liver health, fatty liver, jaundice and weak digestion.",
      "Symptoms, food habits and reports such as liver function tests are reviewed before the plan is suggested.",
    ],
  },
  {
    h: "Diabetes and Thyroid Care",
    items: [
      "Personalized Ayurvedic and lifestyle support is offered for blood sugar, thyroid function, energy, weight and metabolic balance.",
      "Listed areas include diabetes, hypothyroidism and hyperthyroidism, and recent HbA1c and thyroid reports are useful to carry.",
    ],
  },
  {
    h: "Heart and Lifestyle Care",
    items: [
      "Integrated Ayurvedic and lifestyle care is offered for heart health, blood pressure, diabetes, weight and stress concerns.",
      "Blood pressure, diabetes and obesity are listed care areas, supported by yoga and routine correction where suitable.",
    ],
  },
  {
    h: "Cancer Supportive Care",
    items: [
      "Sensitive Ayurvedic supportive care is offered for strength, diet, energy and emotional balance during serious illness.",
      "This care is meant to work alongside conventional treatment, not replace it, so families should carry all oncology reports.",
    ],
  },
  {
    h: "Women's Wellness",
    items: [
      "Private and personalized care is offered for hormonal balance, menstrual health and weakness.",
      "Women patients can raise their concern on the phone or WhatsApp first and ask how the visit will be arranged.",
    ],
  },
];

const labPoints = [
  "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
  "Tests listed on the website include Complete Blood Count (CBC), Thyroid Profile, Liver Function Test (LFT), Kidney Function Test (KFT), Diabetes Profile, Lipid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
  "Other routine and advised investigations may also be available, so call the lab to confirm the exact test, preparation, price and reporting time.",
  "Sharing recent reports in advance on the call helps the team tell you whether any tests may need to be repeated.",
];

const facilityPoints = [
  "Panchakarma therapies are planned to support cleansing, balance and recovery according to individual assessment, and suitability and frequency are decided only after review.",
  "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
  "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
  "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
  "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
];

const processPoints = [
  [
    "First contact:",
    "call, WhatsApp or submit the appointment form to confirm branch, day and what to carry.",
  ],
  [
    "Consultation:",
    "the concern, history, reports and current medication are reviewed in person before the next care step is suggested.",
  ],
  [
    "Ayurvedic plan:",
    "care is planned with Balprada's Ayurvedic medicines, diet discipline and lifestyle correction where suitable.",
  ],
  [
    "Supportive facilities:",
    "yoga, naturopathy, Panchakarma and pathology support help make the journey more complete.",
  ],
  [
    "Follow-up:",
    "regular review may include reports, symptoms, food routine and medicine response, and patients should ask how follow-up will work for them.",
  ],
];

const tipsPoints = [
  "Call the branch a day before travelling to confirm availability and ask which documents are most useful for your concern.",
  "Plan to reach the branch early within the 10:00 AM to 2:00 PM window, so that consultation, any lab testing and your questions do not feel rushed.",
  "Carry medicines in their original strips or bottles, because current medication is reviewed before the next care step is suggested.",
  "Share your daily food routine honestly, since diet discipline is an important part of the Ayurvedic plan and follow-up.",
  "Ask the team how follow-up will work for your condition and whether review can be planned around your travel from Kashipur.",
  "The website does not publish distances, stay arrangements or a confirmation time for requests, so confirm these directly by phone.",
];

const questionPoints = [
  "Ask which branch is better for the patient's concern and whether consultation is available on your planned day.",
  "Ask whether any part of follow-up can be handled by phone or WhatsApp, since the website does not state this.",
  "Ask which documents and reports to carry for the first visit.",
  "Ask whether your visit date falls on the free OPD day.",
  "Ask for the cost of the complete plan together, so that you understand the total before you begin.",
];

const productPoints = [
  "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
  "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products.",
  "Product enquiries can be shared through the contact form or by phone.",
  "Prescribed medicines should be changed or stopped only on professional advice, and medicines should not be taken on the basis of online information alone.",
];

const ashramPoints = [
  "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
  "Patient reviews on the website mention excellent guidance from the team, genuine herbal preparations and a calm, healing atmosphere.",
  "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable.",
  "Balprada Jansewa Sansthan extends the mission beyond the clinic through elder care, residential support initiatives and Gaushala-based service.",
];

const carryPoints = [
  "Previous prescriptions and all current medicines, including those for blood pressure, diabetes, thyroid, kidney or heart conditions.",
  "Recent reports such as blood tests, kidney and liver function tests, scans and discharge summaries.",
  "A clear note of symptoms, how long they have lasted and your daily diet routine.",
  "A family member who knows the patient's history, especially for elderly or seriously ill patients.",
];

const whyPoints = [
  ["Experience:", "35 years of Ayurvedic care since 1991, built on seva and community service."],
  ["Access:", "open 7 days a week with free OPD consultation on the 15th of every month."],
  ["Easy first contact:", "phone, WhatsApp, email and an online appointment form."],
  [
    "Completeness:",
    "consultation, in-house medicines, pathology support, Panchakarma, yoga, naturopathy and physiotherapy in one ecosystem.",
  ],
  [
    "Clarity:",
    "patients are encouraged to confirm every arrangement directly with the team before travelling.",
  ],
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

export default function BalpradaOnlineConsultationKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Online Consultation for Ayurvedic Care Near Kashipur: Balprada
                Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Looking for an Online Consultation with an Ayurvedic Doctor in
                Kashipur?
              </h2>
              <Bullets items={introPoints} />
            </section>

            <Section
              title="What You Can Do Online Before Your Visit"
              items={onlineSteps}
            />
            <Section
              title="Why an In-Person Consultation Still Matters in Ayurveda"
              items={inPersonPoints}
            />
            <Section
              title="Branch Locations for Kashipur Patients"
              items={branchPoints}
            />
            <Section
              title="OPD Timings and Free OPD on the 15th"
              items={opdPoints}
            />
            <Section
              title="How to Prepare Your Questions Online"
              items={prepPoints}
            />

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Health Concerns Supported with Ayurvedic Care
              </h2>
              <div className="space-y-8">
                {concernBlocks.map((block) => (
                  <div key={block.h}>
                    <h3 className="mb-3 font-semibold text-gray-900">
                      {block.h}
                    </h3>
                    <Bullets items={block.items} />
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                In-House Pathology Lab
              </h2>
              <Bullets items={labPoints} />
            </section>

            <Section
              title="Panchakarma and Supportive Facilities"
              items={facilityPoints}
            />
            <Section
              title="Care Process: From First Contact to Follow-Up"
              items={processPoints}
            />
            <Section
              title="Tips for Kashipur Patients Planning the Visit"
              items={tipsPoints}
            />
            <Section
              title="Questions to Ask on the Phone or WhatsApp"
              items={questionPoints}
            />
            <Section
              title="Herbal Medicines and Products"
              items={productPoints}
            />
            <Section
              title="Ashram Environment and Patient Experience"
              items={ashramPoints}
            />
            <Section
              title="What to Carry for Your First Visit"
              items={carryPoints}
            />
            <Section
              title="Why Kashipur Patients Choose Balprada"
              items={whyPoints}
            />

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Visit to Balprada
              </h2>

              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                confirm your branch, visit day and the documents to carry.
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