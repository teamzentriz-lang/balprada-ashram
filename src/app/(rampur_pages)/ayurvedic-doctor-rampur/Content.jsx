import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicDoctorInRampur() {
  const faqs = [
    {
      q: "Q1. Does Balprada have a Rampur branch?",
      a: "No Rampur branch is listed. Its listed branches are in Moradabad district.",
    },
    {
      q: "Q2. How can I verify an Ayurvedic doctor?",
      a: "Check the name, qualification and registration with the issuing authority.",
    },
    {
      q: "Q3. What should I take to my first visit?",
      a: "Take prescriptions, reports, current medicines and symptom and diet notes.",
    },
    {
      q: "Q4. Can I continue my current medicines?",
      a: "Share the full list. Do not stop or change prescribed medicines without your treating doctor's advice.",
    },
    {
      q: "Q5. Is Panchakarma necessary for every patient?",
      a: "No. Suitability is decided after assessment.",
    },
    {
      q: "Q6. Can an Ayurvedic doctor guarantee recovery?",
      a: "No guarantee should be assumed. Outcomes vary between patients.",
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
                Ayurvedic Doctor in Rampur: What to Know Before You Consult
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are searching for an Ayurvedic doctor in Rampur, start
                  by checking qualifications, then see whether the consultation
                  suits your health needs.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has no
                  Rampur branch listed on its website. Its two listed branches
                  are in Moradabad district.
                </li>
                <li>
                  Rampur patients who are willing to travel can consider
                  Balprada after confirming consultation availability.
                </li>
                <li>
                  This guide explains what to check, what to share and what to
                  ask. It does not rank or profile individual practitioners.
                </li>
                <li>
                  It is published for Balprada, so we have an interest in your
                  choice. Apply the same checks to every provider.
                </li>
              </ul>
            </section>





            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Might You Consider an Ayurvedic Consultation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  You have a long-standing concern and want to understand what
                  Ayurvedic care can and cannot offer.
                </li>
                <li>
                  You want guidance on diet and daily routine alongside your
                  health plan.
                </li>
                <li>
                  You are considering Ayurvedic medicines and want a proper
                  assessment before using them.
                </li>
                <li>
                  You are interested in Panchakarma and need to know whether it
                  is suitable.
                </li>
                <li>
                  You are receiving other treatment and want to ask about
                  supportive care safely.
                </li>
                <li>
                  A new, severe or rapidly worsening symptom needs prompt
                  medical diagnosis. Do not delay it while arranging an
                  Ayurvedic visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Verify an Ayurvedic Doctor?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Ask for the Full Name and Qualification
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Request the practitioner's full name and degree,
                      such as BAMS.
                    </li>
                    <li>
                      Ask about further qualifications if the practitioner
                      claims a special area of expertise.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Check Registration
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask for the registration number and the name of the
                      council or board that issued it.
                    </li>
                    <li>Confirm the record with that authority.</li>
                    <li>
                      The{" "}
                      <a
                        href="https://ncismindia.org/"
                        className="text-blue-700 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        National Commission for Indian System of Medicine
                      </a>{" "}
                      is the national regulator for Indian systems of medicine,
                      including Ayurveda.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Match the Details
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Check that the name and registration details refer to the
                      person who will actually assess you.
                    </li>
                    <li>
                      A signboard, directory profile or social media page
                      should not be your only proof.
                    </li>
                    <li>
                      If something cannot be confirmed, ask for clarification
                      before starting treatment.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens During a Consultation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  At Balprada, the consultation stage reviews your concern,
                  history, reports and current medication before the next step
                  is suggested.
                </li>
                <li>
                  An Ayurvedic plan may include Balprada's medicines, diet
                  discipline and lifestyle correction where suitable.
                </li>
                <li>
                  Supportive facilities may be considered according to your
                  needs.
                </li>
                <li>Follow-up helps observe progress and adjust guidance.</li>
                <li>
                  The length and details of a consultation can differ, and not
                  everyone needs the same plan.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Tell the Doctor?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Your Main Concern
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Explain what troubles you most and what you hope to
                      understand from the visit.
                    </li>
                    <li>
                      Say when it started, how often it happens and whether it
                      is changing.
                    </li>
                    <li>
                      Mention anything that seems to make it better or worse.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Your Health History
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Share diagnosed conditions, past surgeries, hospital
                      stays and major illnesses.
                    </li>
                    <li>
                      Report drug, food or herb allergies and any earlier
                      unwanted reaction.
                    </li>
                    <li>Mention relevant family health history if asked.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Medicines and Supplements
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      List prescription medicines, over-the-counter products,
                      herbal remedies and supplements.
                    </li>
                    <li>Include their dose and timing if known.</li>
                    <li>
                      Bring packages or clear photographs when names are
                      difficult to remember.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Daily Routine
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Describe your meals, sleep, activity, work routine and
                      stress.
                    </li>
                    <li>Be honest about tobacco or alcohol use.</li>
                    <li>
                      Mention fasting practices and any diet you already follow.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Special Considerations
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Tell the doctor about pregnancy, pregnancy plans or
                      breastfeeding.
                    </li>
                    <li>
                      Share kidney, liver, heart or bleeding problems, even if
                      you are visiting for something else.
                    </li>
                    <li>
                      Mention mobility, hearing or memory difficulties that may
                      affect instructions or therapy.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Describe Your Symptoms Clearly?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Start with one main concern, then mention other problems in
                  order of importance.
                </li>
                <li>
                  Use everyday words. You do not need to know Ayurvedic or
                  medical terms.
                </li>
                <li>
                  Explain how the problem affects eating, sleeping, walking or
                  working.
                </li>
                <li>
                  Mention what you have already tried and what happened
                  afterwards.
                </li>
                <li>
                  Separate what you have noticed yourself from what an earlier
                  diagnosis or report says.
                </li>
                <li>
                  If you are unsure about a date or detail, say so instead of
                  guessing.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Records Should You Carry?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions and a current medicine list.</li>
                <li>Recent blood, urine or other test reports.</li>
                <li>Relevant scan reports and discharge summaries.</li>
                <li>
                  Home readings, such as blood sugar or blood pressure, if you
                  have been monitoring them.
                </li>
                <li>Notes on symptoms, duration and diet routine.</li>
                <li>A written list of your most important questions.</li>
                <li>
                  Arrange documents by date and keep copies of important
                  originals.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Questions Should You Ask the Doctor?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  What is your assessment of my concern, and what remains
                  uncertain?
                </li>
                <li>Do I need any further tests or another specialist's opinion?</li>
                <li>What is the purpose of each part of the advised plan?</li>
                <li>What are the possible risks, side effects and precautions?</li>
                <li>
                  Could it affect my current medicines or health conditions?
                </li>
                <li>What diet or routine changes matter most?</li>
                <li>
                  How will progress be checked, and when should I return?
                </li>
                <li>Which symptoms mean I need help sooner?</li>
                <li>
                  Are there other options, and which parts of the plan are
                  optional?
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Recognise a Careful Consultation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  You have a chance to explain your concern and ask questions.
                </li>
                <li>
                  Your history, reports, allergies and current medicines are
                  considered.
                </li>
                <li>
                  Instructions are explained in language you understand.
                </li>
                <li>Limits and uncertainty are discussed honestly.</li>
                <li>
                  Referral or urgent care is advised when the situation
                  requires it.
                </li>
                <li>
                  Be cautious if someone promises a certain cure or tells you
                  to abandon prescribed treatment.
                </li>
                <li>
                  You can pause before buying a long package that has not been
                  explained clearly.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What If You Are Already Receiving Other Treatment?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Tell every treating professional about all the care you are
                  using.
                </li>
                <li>
                  Carry the latest prescription from your current treating
                  doctor.
                </li>
                <li>
                  Ask whether the proposed Ayurvedic product could interact
                  with any medicine.
                </li>
                <li>
                  Keep scheduled reviews, tests and procedures unless the
                  doctor managing them advises otherwise.
                </li>
                <li>
                  If two instructions conflict, ask before changing your
                  routine.
                </li>
                <li>
                  Never replace insulin, blood thinners, heart medicines,
                  dialysis or cancer treatment on your own.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Consult for a Child or Elderly Relative?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask in advance whether consultation is available for the
                  patient's age and concern.
                </li>
                <li>A parent or guardian should accompany a child.</li>
                <li>
                  Involve an older patient in decisions and take permission
                  before sharing their records.
                </li>
                <li>
                  Bring one family member who understands the medicine routine
                  and history.
                </li>
                <li>
                  Mention falls, swallowing difficulty, memory problems or
                  multiple medicines.
                </li>
                <li>
                  Ask for simple written instructions that the caregiver can
                  follow.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Health Areas Can You Discuss With Balprada?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Kidney and urinary care:
                  </span>{" "}
                  Kidney function, swelling, stones and diabetes-linked kidney
                  concerns.
                </li>
                <li>
                  <span className="font-semibold">
                    Liver and digestive care:
                  </span>{" "}
                  Fatty liver, jaundice and weak digestion.
                </li>
                <li>
                  <span className="font-semibold">
                    Cancer supportive care:
                  </span>{" "}
                  Strength, diet, energy and emotional balance. It does not
                  replace oncology treatment.
                </li>
                <li>
                  <span className="font-semibold">
                    Heart and lifestyle care:
                  </span>{" "}
                  Blood pressure, diabetes, weight and stress concerns.
                </li>
                <li>
                  <span className="font-semibold">
                    Diabetes and thyroid care:
                  </span>{" "}
                  Blood sugar, thyroid function and metabolic balance.
                </li>
                <li>
                  <span className="font-semibold">Women's wellness:</span>{" "}
                  Hormonal balance, menstrual health and weakness.
                </li>
                <li>
                  See the{" "}
                  <Link
                    href="https://www.balpradaindia.com/treatments"
                    className="text-blue-700 underline"
                  >
                    treatment areas
                  </Link>
                  . For other concerns, ask whether suitable care is available
                  before travelling.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Supportive Facilities Are Listed?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada lists Panchakarma, yoga, naturopathy, meditation,
                  physiotherapy and pathology support.
                </li>
                <li>
                  Panchakarma suitability and frequency are decided after
                  individual assessment.
                </li>
                <li>
                  Share health conditions and mobility concerns before starting
                  yoga or any physical therapy.
                </li>
                <li>
                  The{" "}
                  <Link
                    href="https://www.balpradaindia.com/pathology-lab"
                    className="text-blue-700 underline"
                  >
                    Balprada Pathology Lab
                  </Link>{" "}
                  supports blood, urine and diagnostic testing.
                </li>
                <li>
                  Confirm which facility is available at your chosen branch. A
                  listed facility is not automatically part of your plan.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Understand Medicine Instructions?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask for each medicine's name, ingredients, dose, timing
                  and duration.
                </li>
                <li>
                  Ask whether it should be taken with food and how it should be
                  stored.
                </li>
                <li>Check how to space it from other medicines, if needed.</li>
                <li>
                  Find out what to do if you miss a dose or notice a reaction.
                </li>
                <li>Do not assume that every herbal product is safe.</li>
                <li>
                  Do not stop or change prescribed medicines without advice from
                  your treating doctor.
                </li>
                <li>
                  For breathing difficulty, facial swelling or fainting after
                  any product, seek emergency care.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Prepare for Follow-Up?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Record medicine use, symptoms, food routine and any unwanted
                  effects.
                </li>
                <li>
                  Bring new reports and prescriptions, including advice received
                  from other providers.
                </li>
                <li>
                  Say honestly if you missed medicines or found the routine
                  difficult.
                </li>
                <li>
                  Ask what progress is expected to be measured and when the plan
                  should be reconsidered.
                </li>
                <li>
                  Seek prompt care for worsening symptoms instead of waiting for
                  the planned review.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Understand Before Leaving the Consultation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Repeat the medicine and routine instructions in your own
                  words.
                </li>
                <li>
                  Check which instructions are temporary and when they should be
                  reviewed.
                </li>
                <li>
                  Ask about any word on the prescription that you cannot read or
                  understand.
                </li>
                <li>Confirm which tests, if any, are needed and why.</li>
                <li>Note the next review date, if one is advised.</li>
                <li>Ask how to raise a question after returning to Rampur.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can Rampur Patients Book a Consultation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Use the{" "}
                  <Link
                    href="https://www.balpradaindia.com/appointment"
                    className="text-blue-700 underline"
                  >
                    appointment page
                  </Link>
                  , select a preferred branch and health concern, then submit
                  your request.
                </li>
                <li>
                  You can also call or WhatsApp 8126364606, or call the
                  Moradabad Branch on 9410447000.
                </li>
                <li>
                  Mention that you will travel from Rampur and ask who will
                  assess you.
                </li>
                <li>
                  Ask for the qualification and registration information you
                  want to verify.
                </li>
                <li>Confirm your date, arrival time and branch before leaving.</li>
                <li>
                  Do not treat an unanswered request as a confirmed appointment.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada Branches and OPD Details
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415.
                    </li>
                    <li>
                      Listed daily from 10:00 AM to 2:00 PM. Phone: 8126364606.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Moradabad Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001.
                    </li>
                    <li>
                      Sunday consultation availability is listed. Call
                      9410447000 before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD and Charges
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Free OPD consultation is announced for the 15th of every
                      month, with consultation timing of 10:00 AM to 2:00 PM.
                    </li>
                    <li>
                      Confirm branch availability and do not assume medicines,
                      tests or therapies are free.
                    </li>
                    <li>
                      Ask about consultation charges on other days and any
                      other expected costs.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Is Emergency Care Needed?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Go to the nearest hospital for chest pain, severe breathing
                  difficulty, fainting, heavy bleeding, seizures or sudden
                  weakness.
                </li>
                <li>Do not wait for an appointment, message reply or free OPD day.</li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Arrange Your Consultation
              </h2>


              <p className="mb-6 text-black">
                Verify the practitioner, prepare your records and confirm
                practical details before visiting.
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


                <Link href="/appointment">
                  <button className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                    Request an Appointment
                  </button>
                </Link>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                FAQs About Seeing an Ayurvedic Doctor in Rampur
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