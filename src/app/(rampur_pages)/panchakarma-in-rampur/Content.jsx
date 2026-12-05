import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function PanchakarmaInRampur() {
  const faqs = [
    {
      q: "Q1. Is there a Panchakarma centre in Rampur at Balprada?",
      a: "No. Balprada's centres are in Moradabad district, at Bilari and in New Moradabad. Patients from Rampur are welcome at either centre.",
    },
    {
      q: "Q2. How long does Panchakarma take?",
      a: "It depends on your assessment. The doctor decides the plan and how often it is repeated, so please ask about the schedule when you call.",
    },
    {
      q: "Q3. Do I need a consultation before Panchakarma?",
      a: "Yes. Panchakarma at Balprada is planned alongside Ayurvedic consultation and guided by a doctor, so a consultation is the starting point.",
    },
    {
      q: "Q4. Is Panchakarma safe for everyone?",
      a: "No. Suitability is decided after individual assessment. Share your existing conditions, medicines and mobility concerns with the doctor before starting.",
    },
    {
      q: "Q5. Should I stop my regular medicines before Panchakarma?",
      a: "No, not on your own. Tell the vaidya about every medicine you take and discuss any change with your treating doctor.",
    },
    {
      q: "Q6. What does Panchakarma cost?",
      a: "Please call 8126364606 or 9410447000 to ask. Costs depend on the plan the doctor recommends.",
    },
    {
      q: "Q7. Can I try a free consultation first?",
      a: "Yes. Balprada holds a free OPD on the 15th of every month, so you can meet a vaidya before deciding.",
    },
  ];


  return (
    <main className="bg-white">
      <Banner />


      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Panchakarma in Rampur: Doctor-Guided Ayurvedic Cleansing at
                Balprada
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are looking for Panchakarma in Rampur, the first thing
                  to know is where the care actually happens.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has its
                  centres in neighbouring Moradabad district, and patients from
                  Rampur and nearby towns are welcome.
                </li>
                <li>
                  Balprada plans its Panchakarma therapies to support
                  cleansing, balance and recovery according to individual
                  assessment.
                </li>
                <li>
                  This page explains what Panchakarma is, how Balprada
                  approaches it, who should ask about it, what to carry to your
                  first visit, and how to reach the centre from Rampur.
                </li>
                <li>
                  It is written to help you decide, not to push you toward a
                  treatment. Call 8126364606 or book an appointment when you
                  are ready.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Panchakarma Near Rampur: Where Balprada Fits In
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. Its Main
                  Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and its Moradabad Branch is at F-19, Sector-13, New
                  Moradabad, on Delhi Road.
                </li>
                <li>
                  Both are in the district that borders Rampur. You can find
                  directions on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    contact page
                  </Link>
                  .
                </li>
                <li>
                  We mention this upfront because Panchakarma is not a single
                  visit. It involves planning, and sometimes repeat visits, so
                  you should know the travel involved before you commit.
                </li>
                <li>
                  Phone ahead, confirm the centre and the vaidya's
                  availability, and then plan your journey.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Is Panchakarma?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The word comes from two Sanskrit roots: pancha, meaning five,
                  and karma, meaning action.
                </li>
                <li>
                  In classical Ayurveda, Panchakarma refers to a set of
                  cleansing and rebalancing procedures meant to help the body
                  release accumulated imbalance and return to a steadier state.
                </li>
                <li>
                  Ayurvedic texts describe the main procedures as vamana,
                  virechana, basti, nasya and raktamokshana, usually preceded
                  by preparatory steps such as oil-based therapies and
                  sweating.
                </li>
                <li>
                  Not every person needs every procedure. Which ones are
                  suitable, in what order and how often is a clinical decision,
                  and it is made by the doctor after assessing you, not chosen
                  from a menu.
                </li>
                <li>
                  Panchakarma is also not a quick detox or a wellness trend. It
                  is a supervised part of a larger Ayurvedic plan that includes
                  diet, daily routine and medicines.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Panchakarma Is Planned at Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  At Balprada, Panchakarma is not offered in isolation. It
                  works alongside Ayurvedic consultation, and planning is
                  doctor-guided.
                </li>
                <li>
                  That means your first step is a consultation, where the
                  vaidya listens to your symptoms, history, digestion, routine
                  and current medicines before deciding whether Panchakarma
                  suits you. Read more about the programme on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/facilities/panchakarma"
                    className="text-blue-700 underline"
                  >
                    Panchakarma facility page
                  </Link>
                  .
                </li>
                <li>
                  The team explains the programme, supports safe participation
                  and coordinates it with the wider treatment plan.
                </li>
                <li>
                  How often it is done and whether it is suitable are decided
                  after individual assessment. You should expect questions, not
                  a fixed package.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Usual Stages of a Panchakarma Journey
              </h2>


              <p className="mb-6 text-gray-700">
                Although every plan is individual, Ayurvedic Panchakarma
                generally moves through three phases.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Preparation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The body is prepared before any main procedure.
                    </li>
                    <li>
                      This usually involves attention to diet, digestion and
                      routine, and the doctor reviews your reports and
                      medicines.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. The Main Procedures
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The selected therapies are carried out under supervision.
                    </li>
                    <li>
                      The doctor chooses these based on your condition,
                      strength and constitution.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Recovery
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      After cleansing, the body needs rest and careful
                      re-introduction of normal routines.
                    </li>
                    <li>
                      Balprada lists recovery support as part of its
                      Panchakarma care, and this stage matters as much as the
                      procedures themselves.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The exact length and content of each phase depend on your
                      assessment. Please ask about the schedule when you call.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who May Want to Ask About Panchakarma
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  People often approach Ayurvedic centres for long-standing
                  concerns such as digestive trouble, tiredness, stress,
                  weakness, or lifestyle-related conditions.
                </li>
                <li>
                  Balprada's care areas include kidney and urinary care,
                  liver and digestive care, cancer supportive care, heart and
                  lifestyle care, diabetes and thyroid care, and women's
                  wellness. You can see the full list on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/"
                    className="text-blue-700 underline"
                  >
                    Balprada website
                  </Link>
                  .
                </li>
                <li>
                  If you live with one of these concerns, you can ask the
                  vaidya whether Panchakarma has a place in your plan.
                </li>
                <li>
                  In many cases the answer will be that other care comes first,
                  and that is a normal and honest outcome of a good
                  consultation.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who Should Be Careful
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Panchakarma is not suitable for everyone. People who are very
                  weak, acutely unwell, pregnant, or recovering from major
                  illness or surgery need particular caution, and some
                  conditions need other care first.
                </li>
                <li>
                  This is general Ayurvedic practice, and the final decision
                  rests with the doctor who examines you.
                </li>
                <li>
                  Balprada asks patients to share existing conditions, current
                  medicines and mobility concerns before starting. Please be
                  complete and honest here.
                </li>
                <li>
                  If you take medicines for kidney disease, diabetes, blood
                  pressure, a heart condition or cancer, do not stop them on
                  your own. Discuss any change with your treating doctor.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Panchakarma Works Best With Supportive Care
              </h2>


              <p className="mb-4 text-gray-700">
                Balprada places Panchakarma beside its other facilities rather
                than apart from them.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Yoga:</span> Breath and
                  posture practice, routine building and stress support. See
                  the{" "}
                  <Link
                    href="https://www.balpradaindia.com/facilities"
                    className="text-blue-700 underline"
                  >
                    facilities page
                  </Link>
                  .
                </li>
                <li>
                  <span className="font-semibold">Naturopathy:</span> Natural
                  therapies, detox support and lifestyle correction.
                </li>
                <li>
                  <span className="font-semibold">Physiotherapy:</span> Mobility
                  assessment, guided rehabilitation, and strength and recovery
                  support.
                </li>
                <li>
                  <span className="font-semibold">Meditation:</span> Guided
                  meditation and breath awareness for stress, sleep and
                  emotional steadiness.
                </li>
                <li>
                  These matter because cleansing alone rarely changes a
                  long-standing pattern. Food, movement, sleep and stress all
                  play a part, and the plan is stronger when they are handled
                  together.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pathology Support
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The Pathology Lab offers blood, urine and other diagnostic
                  tests to help doctors review health details.
                </li>
                <li>
                  Reports help the doctor judge whether Panchakarma is
                  appropriate and track how you respond over time.
                </li>
                <li>
                  Bring your latest reports even if you plan to repeat tests at
                  Balprada. More details are available on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/faq"
                    className="text-blue-700 underline"
                  >
                    FAQ page
                  </Link>
                  .
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Preparing for Your First Visit From Rampur
              </h2>


              <p className="mb-4 text-gray-700">
                To make the consultation useful, bring:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent reports and scans</li>
                <li>A list of all current medicines</li>
                <li>Notes on symptoms and how long you have had them</li>
                <li>A short description of your daily diet and routine</li>
                <li>Details of any mobility problems</li>
                <li>
                  Also bring a family member who knows your history, especially
                  if the patient is elderly. Keep all reports in one folder, in
                  date order.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Visiting Balprada From Rampur
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </li>
                    <li>Phone and WhatsApp: 8126364606</li>
                    <li>Timings: Daily, 10:00 AM to 2:00 PM</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Moradabad Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001
                    </li>
                    <li>Phone: 9410447000</li>
                    <li>
                      A vaidya is available on Sundays, so call before
                      visiting.
                    </li>
                    <li>Email: balpradaindia@gmail.com</li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Please call to confirm which centre will carry out your
                      planned therapies, since this depends on your plan and
                      the vaidya's availability.
                    </li>
                    <li>
                      Balprada also holds a free OPD on the 15th of every
                      month. If you are unsure whether Panchakarma is right for
                      you, this can be a no-cost way to meet a vaidya first.
                      Call ahead to confirm timings.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Families From Rampur Choose Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Doctor-guided planning, not a fixed package</li>
                <li>
                  A combined approach of consultation, medicines, diet, yoga
                  and recovery support
                </li>
                <li>In-house herbal medicines</li>
                <li>A calm, ashram-based setting</li>
                <li>
                  Care that has continued since 1991, rooted in seva
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Panchakarma Consultation at Balprada
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                plan your Panchakarma consultation, confirm vaidya
                availability and discuss your health concerns before you
                travel from Rampur.
              </p>


              <div className="mb-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-1 shrink-0 text-black"
                  />


                  <div>
                    <p className="font-semibold">Main Branch</p>
                    <p className="text-black">
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </p>
                  </div>
                </div>


                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-1 shrink-0 text-black"
                  />


                  <div>
                    <p className="font-semibold">Moradabad Branch</p>
                    <p className="text-black">
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001
                    </p>
                  </div>
                </div>


                <div className="flex items-start gap-3">
                  <Phone
                    size={20}
                    className="mt-1 shrink-0 text-black"
                  />


                  <div>
                    <p className="font-semibold">Contact Balprada</p>


                    <div className="flex flex-wrap items-center gap-3 text-black">
                      <a
                        href="tel:8126364606"
                        className="hover:underline"
                      >
                        8126364606
                      </a>


                      <span className="text-gray-400">|</span>


                      <a
                        href="tel:9410447000"
                        className="hover:underline"
                      >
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
                  <button className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                    Explore Treatments
                  </button>
                </Link>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Frequently Asked Questions (FAQs)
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