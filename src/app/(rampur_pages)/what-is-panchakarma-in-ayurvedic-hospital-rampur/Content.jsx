import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function WhatIsPanchakarmaRampur() {
  const faqs = [
    {
      q: "Q1. What is Panchakarma in simple words?",
      a: "It is a set of supervised Ayurvedic cleansing and rebalancing procedures, planned by a doctor and followed by recovery.",
    },
    {
      q: "Q2. Is Panchakarma available in Rampur city at Balprada?",
      a: "No. Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q3. Do I need a doctor's consultation first?",
      a: "Yes. Panchakarma at Balprada is planned alongside Ayurvedic consultation and is doctor-guided.",
    },
    {
      q: "Q4. Is Panchakarma safe for everyone?",
      a: "No. Suitability is decided after individual assessment, so share your conditions, medicines and mobility concerns beforehand.",
    },
    {
      q: "Q5. How long does Panchakarma take?",
      a: "It depends on your assessment. The doctor decides the plan, so please ask when you call.",
    },
    {
      q: "Q6. Can I stop my regular medicines?",
      a: "Not on your own. Tell the vaidya about every medicine and discuss changes with your treating doctor.",
    },
    {
      q: "Q7. Is there a free way to meet the doctor first?",
      a: "Yes, through the free OPD on the 15th of every month.",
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
                What Is Panchakarma in an Ayurvedic Hospital? A Clear Guide for
                Rampur Patients
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you have heard the word Panchakarma from a relative, a
                  neighbour or an Ayurvedic doctor and wondered what it really
                  means, you are not alone. The term is used loosely, and it is
                  often confused with massage, steam baths or a quick detox.
                </li>
                <li>
                  This guide explains what Panchakarma is, how it works inside
                  an Ayurvedic hospital, who it may and may not suit, and how
                  patients from Rampur can ask about it at Balprada Ayurvedic
                  Hospital &amp; Research Center in neighbouring Moradabad
                  district.
                </li>
                <li>
                  At Balprada, Panchakarma therapies are planned to support
                  cleansing, balance and recovery according to individual
                  assessment.
                </li>
                <li>
                  Everything below is meant to help you understand the idea
                  before you decide anything. More details are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/facilities/panchakarma"
                    className="text-blue-700 underline"
                  >
                    Panchakarma facility page
                  </Link>
                  .
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Panchakarma Meaning in Simple Words
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The word Panchakarma comes from two Sanskrit words: pancha,
                  meaning five, and karma, meaning action or procedure.
                </li>
                <li>
                  In Ayurveda it refers to a group of cleansing and rebalancing
                  procedures that are carried out under a doctor's
                  supervision.
                </li>
                <li>
                  The idea behind it is straightforward. Ayurveda holds that
                  health depends on balance in the body, and that imbalance can
                  build up over time through food, routine, stress and season.
                </li>
                <li>
                  Panchakarma is the classical way of helping the body release
                  that build-up and return to a steadier state, usually after
                  the body has been properly prepared.
                </li>
                <li>
                  It is a medical process, not a beauty treatment. It is
                  planned by a vaidya, adjusted to the person, and followed by
                  a period of careful recovery.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where the Idea Comes From
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Panchakarma is described in classical Ayurvedic texts and has
                  been part of the Ayurvedic tradition in India for centuries.
                </li>
                <li>
                  It grew out of the belief that treating a person means
                  looking at the whole body, not a single symptom.
                </li>
                <li>
                  Modern Ayurvedic hospitals keep this framework and add
                  practical tools. At Balprada, for example, the Pathology Lab
                  offers blood, urine and other diagnostic tests to help
                  doctors review health details.
                </li>
                <li>
                  Traditional examination and present-day reports can be read
                  together, which helps the doctor plan with more confidence.
                  More details are on the{" "}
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
                The Idea Behind It: Balance in the Body
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurvedic texts describe three governing principles in the
                  body, called vata, pitta and kapha.
                </li>
                <li>
                  Each person has a particular balance of these, and a doctor
                  looks at how that balance has shifted when planning care.
                </li>
                <li>
                  You do not need to master these terms to benefit from a
                  consultation. What matters is that the vaidya treats you as
                  an individual.
                </li>
                <li>
                  Two people with the same complaint can have different
                  patterns behind it, which is why their plans may look quite
                  different. This is also why Panchakarma is never handed out
                  as a standard package.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Five Classical Procedures
              </h2>


              <p className="mb-6 text-gray-700">
                Ayurvedic texts describe five main procedures. In general terms
                they are:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Vamana
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A procedure aimed at clearing excess from the upper part
                      of the body.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Virechana
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A procedure aimed at cleansing through the digestive
                      tract.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Basti
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A procedure using medicated preparations, considered
                      central in classical Ayurveda.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Nasya
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A procedure that works through the nasal route, mainly
                      for the head and neck region.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Raktamokshana
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A procedure related to purifying the blood, used only in
                      selected situations.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      This is general Ayurvedic knowledge, and it is not a
                      menu. Which procedures, if any, suit a particular person
                      is decided by the doctor after assessment.
                    </li>
                    <li>
                      Some people may need only one or two, and some may be
                      advised other care first.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Three Phases of Panchakarma
              </h2>


              <p className="mb-6 text-gray-700">
                Classical Ayurveda describes Panchakarma in three phases.
                Understanding them helps explain why it takes planning.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Preparation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Before the main procedures, the body is prepared.
                    </li>
                    <li>
                      This usually involves attention to diet, digestion and
                      routine, and may include supportive therapies advised by
                      the doctor.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. The Main Procedures
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The chosen cleansing procedures are carried out under
                      supervision.
                    </li>
                    <li>
                      The doctor decides the choice, the order and the number
                      of sessions.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Recovery
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      After cleansing, the body needs rest and a careful return
                      to normal food and activity.
                    </li>
                    <li>
                      Balprada lists recovery support as part of its
                      Panchakarma care.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Skipping preparation or recovery is a common mistake.
                      Each phase supports the others.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Panchakarma Is Not
              </h2>


              <p className="mb-4 text-gray-700">
                A few corrections can save you time and worry:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    It is not a quick detox:
                  </span>{" "}
                  It is a supervised clinical process that needs assessment and
                  follow-up.
                </li>
                <li>
                  <span className="font-semibold">
                    It is not one standard package:
                  </span>{" "}
                  Frequency and suitability are decided after individual
                  assessment.
                </li>
                <li>
                  <span className="font-semibold">
                    It is not a replacement for emergency care:
                  </span>{" "}
                  For emergencies, seek urgent medical care first.
                </li>
                <li>
                  <span className="font-semibold">
                    It is not a promise of cure:
                  </span>{" "}
                  Ayurvedic care for long-standing concerns is generally steady
                  and gradual, and no outcome can be guaranteed.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Panchakarma Works at an Ayurvedic Hospital
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Inside an Ayurvedic hospital, Panchakarma is one part of a
                  wider plan. At Balprada, it works alongside Ayurvedic
                  consultation, and planning is doctor-guided.
                </li>
                <li>
                  The team explains the programme, supports safe participation
                  and coordinates it with the wider treatment plan.
                </li>
                <li>In practice, this means:</li>
                <li>
                  <span className="font-semibold">
                    You see the vaidya first:
                  </span>{" "}
                  The doctor listens to your symptoms, history, digestion,
                  sleep, diet and routine.
                </li>
                <li>
                  <span className="font-semibold">
                    Your reports are reviewed:
                  </span>{" "}
                  Previous prescriptions, test results and current medicines
                  all matter.
                </li>
                <li>
                  <span className="font-semibold">
                    A decision is made together:
                  </span>{" "}
                  The doctor tells you whether Panchakarma suits you now, and
                  what else might help.
                </li>
                <li>
                  <span className="font-semibold">Follow-up continues:</span>{" "}
                  Your progress is reviewed over time and the plan can change.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who May Ask About Panchakarma
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  People often approach Ayurvedic centres for long-standing
                  concerns. Balprada's care areas include kidney and
                  urinary care, liver and digestive care, cancer supportive
                  care, heart and lifestyle care, diabetes and thyroid care,
                  and women's wellness. The full list is on the{" "}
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
                  The honest answer will sometimes be that it does not, or that
                  other care should come first. That is a normal outcome of a
                  good consultation.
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
                  illness or surgery need particular caution.
                </li>
                <li>
                  This is general Ayurvedic practice, and the doctor who
                  examines you makes the final decision.
                </li>
                <li>
                  Patients are asked to share existing conditions, current
                  medicines and mobility concerns before starting.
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
                Supportive Care Beside Panchakarma
              </h2>


              <p className="mb-6 text-gray-700">
                Cleansing rarely works well on its own. Balprada's other
                facilities are meant to work with it:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Yoga and Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Breath and posture practice, routine building, and
                      support for stress and sleep.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Naturopathy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Natural, lifestyle-based methods, including detox support
                      and lifestyle correction.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Physiotherapy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mobility assessment, guided rehabilitation, and strength
                      and recovery support.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Pathology Lab
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Blood, urine and other diagnostic tests that help doctors
                      review your health.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Diet and daily routine also matter. Many patients find
                      that the advice on food and habits is as important as any
                      procedure.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask the Vaidya About Panchakarma
              </h2>


              <p className="mb-4 text-gray-700">
                A short list of questions can make your consultation far more
                useful:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Is Panchakarma suitable for my condition right now?</li>
                <li>
                  What will the preparation involve, and what should I do at
                  home?
                </li>
                <li>
                  Which procedures, if any, do you recommend for me, and why?
                </li>
                <li>How many visits might I need, and over what period?</li>
                <li>What recovery and diet should I follow afterwards?</li>
                <li>What should I do about my current medicines?</li>
                <li>
                  Write the answers down, or ask for them on WhatsApp, so that
                  you can follow the plan once you are home.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Rampur Patients Can Ask About Panchakarma
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. The Main
                  Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and the Moradabad Branch is at F-19, Sector-13, New
                  Moradabad, on Delhi Road.
                </li>
                <li>
                  Both are in the district next to Rampur, and patients from
                  Rampur are welcome. Directions are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    contact page
                  </Link>
                  .
                </li>
              </ul>


              <div className="mt-6 space-y-8 text-gray-700">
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
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Email</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>balpradaindia@gmail.com</li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Please ask which branch will carry out your planned
                      therapy, since this is not stated on the website.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Preparing for Your First Visit
              </h2>


              <p className="mb-4 text-gray-700">
                Bring the following so the consultation is useful:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent reports and scans</li>
                <li>A list of every medicine you take</li>
                <li>Notes on your symptoms and how long you have had them</li>
                <li>A short description of your diet and routine</li>
                <li>Details of any mobility problems</li>
                <li>
                  Bring a family member who knows your history, especially if
                  the patient is elderly.
                </li>
                <li>
                  Balprada also holds a free OPD on the 15th of every month,
                  which can be a good way to meet a vaidya first. Call ahead to
                  confirm.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Ask About Panchakarma at Balprada
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                discuss whether Panchakarma suits you, confirm vaidya
                availability and plan your visit from Rampur.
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