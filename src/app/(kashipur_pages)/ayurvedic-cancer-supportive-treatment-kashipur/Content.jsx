import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Does Balprada cure cancer?",
    a: "No. The website describes supportive care alongside primary treatment.",
  },
  {
    q: "Can I stop chemotherapy or radiation?",
    a: "No. Follow your oncology team's plan.",
  },
  {
    q: "What does the supportive plan include?",
    a: "Strength, diet guidance, stress support and regular review, with yoga, naturopathy or meditation if suitable.",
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
    a: "Carry oncology reports, prescriptions, recent tests and a note of symptoms.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call 8126364606 or 9410447000, message on WhatsApp or use the website form.",
  },
];

const introPoints = [
  "Families in Kashipur searching for Ayurvedic cancer supportive treatment usually want to know what the plan actually contains, who plans it and how it sits alongside the oncology team's treatment.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "The website describes Cancer Supportive Care as supportive Ayurvedic consultation focused on strength, nutrition, routine and quality of life, planned responsibly alongside the patient's primary medical treatment.",
  "It does not describe a treatment that cures cancer, so this page uses the word treatment only for supportive care and never for a cure.",
  "This page walks through the parts of a supportive plan, the facilities that may be involved, what to carry and how to reach the branches from Kashipur.",
];

const sections = [
  {
    title: "Supportive Treatment Is Not a Cancer Cure",
    items: [
      "Supportive treatment aims to help the patient feel stronger, eat more comfortably, keep a steady routine and stay emotionally balanced during serious illness.",
      "It does not replace surgery, chemotherapy, radiation or any other treatment advised by the oncology team.",
      "The Balprada website makes no claim to cure cancer, shrink tumours or prevent spread, and families should treat any such promise from any source with caution.",
      "Treatment decisions about the cancer itself should always stay with the treating oncologist.",
      "Telling both teams about each other helps everyone work from the same picture.",
    ],
  },
  {
    title: "Safety Points Before You Begin",
    items: [
      "Never stop, delay or change chemotherapy, radiation, surgery or prescribed medicines on the basis of Ayurvedic advice.",
      "Share every medicine, supplement, herbal product and home remedy, because some products can interact with cancer treatment.",
      "Fever, uncontrolled pain, bleeding, breathlessness, severe vomiting or sudden weakness need urgent medical care first, since the clinic is described for guided consultation and follow-up.",
      "The website does not state specific cautions or interactions for cancer patients, so ask the team how any advice will fit with ongoing treatment.",
      "Avoid starting herbal juices, supplements or special diets on your own.",
    ],
  },
  {
    title: "The Parts of a Supportive Plan",
    items: [
      ["Consultation:", "the team reviews symptoms, medical history, current treatment, food habits, sleep, stress and daily routine before any guidance is suggested."],
      ["Strength and Recovery:", "guided routines and nutrition support energy and recovery."],
      ["Diet Guidance:", "simple, digestible food guidance adapted to the patient's condition."],
      ["Stress Support:", "a calm environment, counselling and routine support for emotional steadiness."],
      ["Regular Consultation:", "regular review so that supportive care can be adjusted to changing needs."],
    ],
  },
  {
    title: "How a First Consultation Usually Flows",
    items: [
      "The patient or a family member shares the diagnosis, the current treatment and the main difficulty, such as weakness, poor appetite or poor sleep.",
      "The team reviews oncology reports, current medicines and any side effects the patient is dealing with.",
      "Supportive guidance is suggested for strength, nutrition and routine, and the team explains it in simple language.",
      "Any supportive facility, such as yoga, naturopathy or meditation, is discussed only after individual assessment.",
      "A review is planned so that the plan can be adjusted as the patient's needs change.",
    ],
  },
  {
    title: "Yoga as Part of the Plan",
    items: [
      "The website says yoga and Ayurveda support balance across body, mind and breath, helping patients build discipline, strength and calm.",
      "Sessions are described through breath and posture practice, routine building and stress support.",
      "Frequency and suitability are decided after individual assessment, and the programme is planned around the individual.",
      "Patients are asked to share existing conditions, medicines and mobility concerns before beginning, so that participation stays safe.",
      "The website does not state session length, group or individual format or cost, so ask the team before you plan travel.",
    ],
  },
  {
    title: "Naturopathy as Part of the Plan",
    items: [
      "The website says naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
      "Practices are listed as natural therapies, detox support and lifestyle correction, without naming individual therapies.",
      "It works alongside Ayurvedic consultation, and the team coordinates it with the wider treatment plan.",
      "Patients on active cancer treatment should ask whether any detox or therapy is suitable, and should check with the oncology team first.",
      "The website does not state what a session involves, so ask for a clear explanation before you agree to anything.",
    ],
  },
  {
    title: "Meditation and Breath Awareness",
    items: [
      "The website says guided meditation and breath awareness support emotional steadiness, restorative rest and a calmer healing journey.",
      "Listed elements are guided meditation, breath awareness, and stress and sleep support.",
      "The programme works alongside Ayurvedic consultation, and the team explains it and supports safe participation.",
      "Frequency and suitability are decided after individual assessment, and patients should share existing conditions and medicines first.",
      "Patients feeling very low or hopeless should also speak to their oncology team or a trusted family member.",
    ],
  },
  {
    title: "Physiotherapy and Gentle Movement",
    items: [
      "The website describes professional physiotherapy as support for safe movement, mobility, strength and recovery alongside the wider care plan.",
      "Patients who feel weak after treatment should ask whether guided movement is suitable and how much activity is safe.",
      "Share any recent surgery, pain, swelling or mobility limits with the team before starting.",
      "Panchakarma therapies are planned only after individual assessment, so patients on active treatment should ask whether any therapy is suitable.",
      "Check with the oncology team before starting any physical therapy or cleansing procedure.",
    ],
  },
  {
    title: "Diet Guidance During Serious Illness",
    items: [
      "The website describes diet guidance as simple, digestible food guidance adapted to the patient's condition, without publishing a fixed diet chart.",
      "Appetite, taste and digestion can change during treatment, so food advice should be personal and should come from consultation.",
      "Share the oncology team's food instructions, since some treatments need specific precautions.",
      "Ask the team to write down food timing and daily routine in simple language for the family.",
    ],
  },
  {
    title: "A Guide for Caregivers",
    items: [
      "Keep one folder with all oncology reports, prescriptions and treatment dates, so that every visit starts with the full picture.",
      "Note down changes in appetite, sleep, energy and mood between visits, because regular review depends on this information.",
      "Ask the team to explain every suggestion in simple words, and write it down if the patient is tired.",
      "Look after your own rest and food, since caregivers who are exhausted cannot support the patient well.",
      "Call the branch before travelling and plan journeys around treatment days and the patient's strength.",
    ],
  },
  {
    title: "Tests in the In-House Lab",
    items: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
      "Listed tests include Complete Blood Count (CBC), Liver Function Test (LFT), Kidney Function Test (KFT), Diabetes Profile, Lipid Profile, Thyroid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
      "The lab does not list any cancer-specific or tumour-marker test, so diagnosis and monitoring of the cancer must continue with the oncology team.",
      "The lab page says to contact the laboratory to confirm the exact test, preparation, price and reporting time.",
    ],
  },
  {
    title: "Free OPD and Consultation Timings",
    items: [
      "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
      "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit.",
      "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies.",
    ],
  },
  {
    title: "Branch Locations for Kashipur Patients",
    items: [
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
    ],
  },
  {
    title: "What to Carry for a Supportive Care Consultation",
    items: [
      "All oncology reports, such as biopsy, scans, treatment summaries and the current treatment plan.",
      "Previous prescriptions and a list of all current medicines, including those given for pain, nausea or other side effects.",
      "Recent blood tests, and the dates of chemotherapy, radiation or surgery if applicable.",
      "A clear note of symptoms such as weakness, appetite loss, sleep problems or low mood, and how long they have lasted.",
      "A family member or caregiver who knows the patient's history and can help with travel.",
    ],
  },
  {
    title: "In-House Medicines and Herbal Wellness",
    items: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "The website does not name specific medicines or herbs for cancer supportive care, so ask the team what is being advised and why.",
      "Medicines should be taken only as advised after consultation, and prescribed medicines should never be stopped without the treating doctor's advice.",
    ],
  },
  {
    title: "How to Book from Kashipur",
    items: [
      "Call 8126364606 for the Main Branch or 9410447000 for the Moradabad Branch to confirm availability before travelling.",
      "Send a WhatsApp message to 8126364606 with the patient's name, main concern and preferred visit day.",
      "Use the Book Appointment page on the website, select your preferred branch and choose Cancer Support as the health concern.",
      "The website does not state a confirmation time, so if you do not hear back, call the branch directly.",
    ],
  },
  {
    title: "Questions to Ask Before You Begin",
    items: [
      "Ask what the supportive plan includes, how long it may continue and how often review will be needed.",
      "Ask how it will fit with the oncology team's treatment and any side effects the patient has.",
      "Ask whether any herb, supplement or therapy could interfere with ongoing treatment.",
      "Ask for the cost of the complete plan together, so that you understand the total before you start.",
      "Ask which warning signs mean the patient should go for urgent medical care at once.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    items: [
      ["Experience:", "35 years of Ayurvedic care since 1991, built on seva and community service."],
      ["Focus:", "Cancer Supportive Care is a listed care area with strength, diet, stress support and regular review."],
      ["Access:", "open 7 days a week with free OPD consultation on the 15th of every month."],
      ["Responsibility:", "care is planned alongside the patient's primary medical treatment, with no promise of cure."],
    ],
  },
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

export default function BalpradaCancerSupportiveTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Cancer Supportive Treatment Plan for Kashipur
                Patients: Balprada Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Looking for Ayurvedic Cancer Supportive Treatment Near
                Kashipur?
              </h2>
              <Bullets items={introPoints} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>
                <Bullets items={section.items} />
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Supportive Care Consultation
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