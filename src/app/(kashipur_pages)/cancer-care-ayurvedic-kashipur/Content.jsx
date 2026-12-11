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
    q: "What does supportive care cover?",
    a: "Strength and recovery, diet guidance, stress support and regular review.",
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
  "Families in Kashipur facing a cancer diagnosis often look for gentle support for strength, food, energy and emotional balance, in addition to the treatment advised by their oncology team.",
  "Balprada Ayurvedic Hospital & Research Center in the Moradabad region of Uttar Pradesh has served patients since 1991 and carries 35 years of experience in Ayurvedic care.",
  "Cancer Supportive Care is a listed care area on the website, described as sensitive Ayurvedic supportive care for strength, diet, energy and emotional balance during serious illness.",
  "The website states that care is planned responsibly alongside the patient's primary medical treatment, and it does not claim to treat or cure cancer.",
  "This page explains what supportive care covers, what to carry, how to reach the branches from Kashipur and what to ask before you begin.",
];

const sections = [
  {
    title: "What Supportive Care Means and What It Does Not",
    items: [
      "Supportive care aims to help the patient with strength, nutrition, routine and quality of life while the main medical treatment continues.",
      "It is not a replacement for surgery, chemotherapy, radiation or any other treatment advised by the patient's oncologist.",
      "The Balprada website makes no claim that Ayurvedic care cures cancer, shrinks tumours or stops its spread, and no such claim should be expected from this page.",
      "Families should be cautious of any product, person or website that promises to cure cancer through herbs or medicines alone.",
      "Decisions about cancer treatment should always be taken with the treating oncology team.",
    ],
  },
  {
    title: "Important Safety Points for Cancer Patients",
    items: [
      "Never stop, delay or change chemotherapy, radiation, surgery or prescribed medicines because of Ayurvedic advice, and always follow the oncologist's plan.",
      "Tell the oncology team and the Ayurvedic consultation team about each other, so that everyone knows what the patient is taking.",
      "Share every medicine, supplement, herbal product and home remedy before starting anything new, because some products can interact with cancer treatment.",
      "Fever, uncontrolled pain, bleeding, breathlessness, severe vomiting or sudden weakness need urgent medical care first, since the clinic is described for guided consultation and follow-up.",
      "The website does not state cautions or interactions for cancer patients, so patients should ask the team how their care will fit with ongoing treatment.",
    ],
  },
  {
    title: "Four Areas of Cancer Supportive Care on the Website",
    items: [
      ["Strength and Recovery:", "guided routines and nutrition support energy and recovery."],
      ["Diet Guidance:", "simple, digestible food guidance adapted to the patient's condition."],
      ["Stress Support:", "a calm environment, counselling and routine support for emotional steadiness."],
      ["Regular Consultation:", "regular review to adjust supportive care to changing needs."],
      "The website does not describe the specific diets, methods or plans in detail, so patients should ask the team to explain what is advised for them.",
    ],
  },
  {
    title: "How the Consultation Works",
    items: [
      ["Consultation:", "the concern, history, reports and current medication and treatment are reviewed before the next care step is suggested."],
      ["Supportive plan:", "care is planned around strength, nutrition, routine and quality of life, and kept responsible alongside the primary medical treatment."],
      ["Supportive facilities:", "yoga, naturopathy, meditation and pathology support may help make the journey more complete where suitable."],
      ["Follow-up:", "regular review helps the team observe how the patient is doing and adjust supportive care to changing needs."],
      "Ask the team to explain each part of the plan in simple language, and repeat anything that is unclear.",
    ],
  },
  {
    title: "Diet Guidance During Serious Illness",
    items: [
      "The website describes diet guidance as simple, digestible food guidance adapted to the patient's condition, without publishing a fixed diet chart.",
      "Appetite, taste, digestion and energy can change during cancer treatment, so food advice needs to be personal and should come from consultation.",
      "Share the oncology team's food instructions, since some treatments need specific precautions.",
      "Ask the team to write down food timing and daily routine in simple language for the family.",
      "Do not start herbal juices, supplements or special diets on your own, since some can interfere with treatment.",
    ],
  },
  {
    title: "Stress Support and Emotional Balance",
    items: [
      "The website lists stress support through a calm environment, counselling and routine support for emotional steadiness.",
      "A serious diagnosis affects the whole family, so caregivers can also ask about calm routines and support.",
      "Guided meditation and breath awareness support emotional steadiness and restorative rest.",
      "Yoga supports balance across body, mind and breath, but patients should ask which practices are suitable for their strength and stage of treatment.",
      "Patients feeling very low or hopeless should also speak to their oncology team or a trusted family member.",
    ],
  },
  {
    title: "Supportive Facilities Under One Ecosystem",
    items: [
      "Yoga supports balance across body, mind and breath and helps patients build discipline, strength and calm.",
      "Naturopathy works with the body's natural healing capacity through simple, nature-led practices and supportive routines.",
      "Professional physiotherapy supports safe movement, mobility, strength and recovery alongside the wider care plan.",
      "Panchakarma therapies are planned only after individual assessment, and patients on active cancer treatment should ask whether any therapy is suitable for them.",
      "Patients should check with the oncology team before starting any physical therapy or cleansing procedure.",
    ],
  },
  {
    title: "Tests Available in the In-House Lab",
    items: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing support so that progress can be reviewed more clearly.",
      "Listed tests include Complete Blood Count (CBC), Liver Function Test (LFT), Kidney Function Test (KFT), Diabetes Profile, Lipid Profile, Thyroid Profile, Urine Routine & Microscopy and Vitamin B12 & Vitamin D.",
      "The lab does not list any cancer-specific or tumour-marker test, so cancer diagnosis and monitoring must continue with the patient's oncology team.",
      "The lab page says to contact the laboratory to confirm the exact test, preparation, price and reporting time.",
      "Carrying recent oncology reports and blood tests helps the team understand the patient's current condition.",
    ],
  },
  {
    title: "Free OPD and Consultation Timings",
    items: [
      "The ashram and clinic remain open 7 days a week for guided consultation and follow-up care.",
      "Consultation timing is 10:00 AM to 2:00 PM, and patients are advised to call before visiting to confirm branch-specific availability.",
      "Free OPD consultation is available on the 15th of every month, which can be a practical day for a first visit.",
      "The free OPD covers consultation, and the website does not state prices for medicines, tests or therapies.",
      "Patients should plan visits around their treatment schedule and call ahead to confirm timing.",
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
    title: "Tips for Families Travelling from Kashipur",
    items: [
      "Call the branch a day before travelling to confirm availability and ask which reports are most useful.",
      "Plan the trip around treatment days, and avoid long travel when the patient is very weak or unwell.",
      "Keep reports in one folder in date order, so that the team can see the full picture quickly.",
      "Ask how follow-up will work and whether review can be planned to reduce the number of long journeys.",
    ],
  },
  {
    title: "In-House Medicines and Herbal Wellness",
    items: [
      "Balprada Herbal Wellness Private Limited prepares traditional and specialized Ayurvedic medicines under organized conditions with modern support systems.",
      "The website does not name specific medicines or herbs for cancer supportive care, so patients should ask the team what is being advised and why.",
      "Medicines should be taken only as advised after consultation, and prescribed medicines should never be stopped without the treating doctor's advice.",
      "Balprada Enterprises works with herbal flour, gram flour, tea, spices, oils, avaleh, pickles, murabba and other Ayurvedic products, and enquiries can be made by phone or the contact form.",
    ],
  },
  {
    title: "Ashram Environment and Patient Experience",
    items: [
      "Balprada brings naturopathy, yoga, meditation, Panchakarma and physiotherapy together in a peaceful care environment backed by 35 years of experience.",
      "Reviews on the website describe kidney, liver and chronic illness care at Balprada Ashram, genuine herbal preparations and a serene, healing atmosphere.",
      "Visitors describe the staff as humble and kind, which can help patients and families feel comfortable during a difficult time.",
      "Balprada Jansewa Sansthan extends the mission beyond the clinic through elder care, residential support initiatives and Gaushala-based service.",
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
      ["Focus:", "Cancer Supportive Care is a listed care area with strength, diet, stress and regular review."],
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

export default function BalpradaCancerSupportiveKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Cancer Supportive Care for Kashipur Patients:
                Balprada Ayurvedic Hospital &amp; Research Center
              </h1>
              <h2 className="mb-4 font-serif text-2xl text-gray-900">
                Looking for Ayurvedic Cancer Care Near Kashipur?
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