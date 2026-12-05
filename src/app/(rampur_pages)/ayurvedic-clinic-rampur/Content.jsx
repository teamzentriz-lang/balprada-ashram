import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicClinicRampur() {
  const faqs = [
    {
      q: "Q1. Does Balprada have a clinic in Rampur?",
      a: "No Rampur branch is listed. The listed branches are in Moradabad district.",
    },
    {
      q: "Q2. What are the clinic timings?",
      a: "Consultation is listed as 10:00 AM to 2:00 PM. Call before visiting, especially the Moradabad Branch.",
    },
    {
      q: "Q3. Is the clinic open on Sundays?",
      a: "The website says the ashram and clinic are open seven days a week. Vaidya availability at the Moradabad Branch is listed for Sundays.",
    },
    {
      q: "Q4. Is consultation free?",
      a: "Free OPD is announced for the 15th of every month. No daily free consultation is stated.",
    },
    {
      q: "Q5. Do I need an appointment?",
      a: "Confirm with the team before travelling, because the pages reviewed do not say.",
    },
    {
      q: "Q6. Is Panchakarma needed at every visit?",
      a: "No. Suitability is decided after individual assessment.",
    },
    {
      q: "Q7. Can I get tests done there?",
      a: "The pathology lab supports blood, urine and diagnostic testing. Confirm the test, price and timing first.",
    },
    {
      q: "Q8. Can the clinic guarantee a cure?",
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
                Ayurvedic Clinic Rampur: What to Expect Before You Visit
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are searching for an Ayurvedic clinic in Rampur, it
                  helps to know what a visit involves before you travel or
                  book.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has no
                  Rampur branch listed on its website. Its two listed branches
                  are in Moradabad district.
                </li>
                <li>
                  This guide describes what a visit to Balprada's Ashram
                  and Clinic can look like, so Rampur families can plan
                  realistically.
                </li>
                <li>
                  It does not rank clinics or compare providers. It is
                  published for Balprada, so we have an interest in your
                  choice.
                </li>
                <li>
                  Confirm every practical detail with the team before
                  travelling.
                </li>
              </ul>
            </section>




            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Does an Ayurvedic Clinic Visit Usually Involve?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  A consultation where your concern, history, reports and
                  current medicines are reviewed.
                </li>
                <li>
                  A plan that may include Ayurvedic medicines, diet discipline
                  and lifestyle correction where suitable.
                </li>
                <li>
                  Supportive facilities, if they are advised for you after
                  assessment.
                </li>
                <li>Follow-up reviews to observe progress and adjust guidance.</li>
                <li>
                  Not every patient needs every step, and plans differ from
                  person to person.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Does Balprada's Ashram and Clinic Offer?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada describes its care as blending Ayurvedic wisdom,
                  in-house herbal medicines, experienced doctors and a peaceful
                  ashram environment.
                </li>
                <li>
                  The website states that the organisation has operated since
                  1991.
                </li>
                <li>The Main Branch is listed as the Ashram and Clinic.</li>
                <li>
                  The website says the ashram and clinic are open seven days a
                  week for guided consultation and follow-up care.
                </li>
                <li>
                  Listed facilities include Panchakarma, yoga, naturopathy,
                  meditation, physiotherapy and a pathology lab.
                </li>
                <li>
                  Listed care areas include kidney, liver, cancer supportive
                  care, heart and lifestyle, diabetes and thyroid, and
                  women's wellness.
                </li>
                <li>
                  None of these listings guarantees a result or suitability for
                  every patient.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Visit, Step by Step
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Before You Leave Rampur
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Contact the team and confirm the branch, date and arrival
                      time.
                    </li>
                    <li>
                      Ask whether an appointment is needed and which reports to
                      bring.
                    </li>
                    <li>
                      Arrange an attendant if the patient needs help travelling
                      or explaining the history.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. On Arrival
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The terms recommend arriving at least 15 minutes before
                      your scheduled OPD time.
                    </li>
                    <li>
                      Carry your phone, so the team can reach you if
                      arrangements change.
                    </li>
                    <li>Keep documents in one folder, arranged by date.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. During Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Explain your main concern and how long it has been
                      present.
                    </li>
                    <li>
                      Share your medicines, allergies, diet routine and past
                      illnesses.
                    </li>
                    <li>
                      Ask what each part of the advised plan is meant to
                      support.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. After the Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Repeat the instructions in your own words to check that
                      you understood.
                    </li>
                    <li>
                      Ask about charges, the next review and whom to contact
                      with questions.
                    </li>
                    <li>Note any test or facility that was advised, and why.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Is the Clinic Open?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>The published consultation timing is 10:00 AM to 2:00 PM.</li>
                <li>
                  The Main Branch is listed daily from 10:00 AM to 2:00 PM.
                </li>
                <li>
                  The Moradabad Branch lists Sunday vaidya availability and
                  asks visitors to call before visiting.
                </li>
                <li>
                  Free OPD consultation is announced for the 15th of every
                  month.
                </li>
                <li>
                  The reviewed pages do not describe 24-hour or emergency
                  services.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Are the Branches?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch: Ashram and Clinic
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415.
                    </li>
                    <li>Phone and WhatsApp: 8126364606.</li>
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
                      Phone: 9410447000. &quot;Delhi Road&quot; is part of the
                      Moradabad address and does not mean the branch is in
                      Delhi.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Email and Maps
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Email: balpradaindia@gmail.com.</li>
                    <li>
                      The{" "}
                      <Link
                        href="https://www.balpradaindia.com/contact"
                        className="text-blue-700 underline"
                      >
                        contact page
                      </Link>{" "}
                      provides map links for both addresses.
                    </li>
                    <li>
                      This page gives no distance or travel time from Rampur,
                      because the website publishes none.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Prepare Your Questions?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  What is your assessment of my concern, and what remains
                  uncertain?
                </li>
                <li>Do I need any further tests or another specialist's opinion?</li>
                <li>
                  What is the purpose of each medicine, diet change or therapy?
                </li>
                <li>
                  What risks, side effects and precautions should I know about?
                </li>
                <li>How will progress be checked, and when should I return?</li>
                <li>Which symptoms mean I should seek help sooner?</li>
                <li>
                  Which parts of the plan are essential, and which are optional?
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Carry to the Clinic?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions and a list of current medicines.</li>
                <li>Recent blood, urine, scan or other reports.</li>
                <li>
                  Home readings, such as blood sugar or blood pressure, if you
                  monitor them.
                </li>
                <li>Notes on symptoms, duration, diet and sleep.</li>
                <li>A written list of questions.</li>
                <li>Any earlier discharge summary, if relevant.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Facilities May Support Your Care?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada says Panchakarma therapies are planned to support
                      cleansing, balance and recovery according to individual
                      assessment.
                    </li>
                    <li>Suitability and frequency are decided after assessment.</li>
                    <li>
                      Share existing conditions, medicines and mobility concerns
                      before beginning.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Yoga, Naturopathy and Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga is described as supporting balance across body, mind
                      and breath.
                    </li>
                    <li>
                      Naturopathy is described as using simple, nature-led
                      practices and supportive routines.
                    </li>
                    <li>
                      Guided meditation and breath awareness are listed to
                      support emotional steadiness and restful recovery.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Physiotherapy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Physiotherapy is listed to support safe movement,
                      mobility, strength and recovery alongside the wider plan.
                    </li>
                    <li>
                      Ask whether it is advised for you and available at your
                      chosen branch.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Pathology Support
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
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
                      Contact the laboratory to confirm the exact test,
                      preparation, price and reporting time.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What If You Visit for a Family Member?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Take the patient's permission before sharing their health
                  details.
                </li>
                <li>
                  Bring the person who manages their medicines and knows the
                  history.
                </li>
                <li>For a child, a parent or guardian should attend.</li>
                <li>
                  Tell the team about walking, hearing, swallowing or memory
                  difficulties.
                </li>
                <li>
                  Ask for simple written instructions that the caregiver can
                  follow.
                </li>
                <li>
                  Share the confirmed visit details with everyone arranging
                  transport.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Handle Follow-Up Visits?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The website says follow-up depends on the patient's
                  condition.
                </li>
                <li>
                  The team may review reports, symptoms, food routine and
                  medicine response over time.
                </li>
                <li>
                  Keep a simple diary of medicine timing, symptoms and any
                  unwanted effects.
                </li>
                <li>
                  Bring new reports and any prescriptions from other providers.
                </li>
                <li>
                  Say honestly if you missed medicines or found the routine
                  difficult.
                </li>
                <li>
                  Seek prompt care for worsening symptoms instead of waiting for
                  the planned review.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Do You Make Sense of Medicine Instructions?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask for each medicine's name, ingredients, dose, timing
                  and duration.
                </li>
                <li>
                  Ask whether it should be taken with food and how to store it.
                </li>
                <li>
                  Tell the clinic about every other medicine and supplement you
                  use.
                </li>
                <li>
                  Herbal does not automatically mean safe, so ask about side
                  effects and interactions.
                </li>
                <li>
                  Do not stop or change prescribed medicines without advice from
                  your treating doctor.
                </li>
                <li>
                  Seek emergency care for breathing difficulty, facial swelling
                  or fainting after any product.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Plan Costs?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The website pages reviewed do not publish consultation fees,
                  medicine prices or therapy rates.
                </li>
                <li>
                  Ask for consultation, medicine, test and therapy charges
                  separately.
                </li>
                <li>Ask how many days each medicine supply covers.</li>
                <li>
                  Add travel, food and an attendant's expenses to your own
                  budget.
                </li>
                <li>
                  Do not assume that medicines, tests or therapies are free on
                  the free OPD day.
                </li>
                <li>
                  The terms say payments must use methods made available on the
                  website or at hospital premises.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Know About Changing Your Appointment?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Appointments depend on availability and may be rescheduled
                  where necessary.
                </li>
                <li>
                  The terms ask for cancellation or rescheduling requests at
                  least 24 hours in advance.
                </li>
                <li>
                  Refunds, where applicable, go to the original payment method
                  within a reasonable timeframe.
                </li>
                <li>Keep a record of your message and the reply.</li>
                <li>
                  Read the full{" "}
                  <Link
                    href="https://www.balpradaindia.com/terms-conditions"
                    className="text-blue-700 underline"
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  before paying anything.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Use Online Listings Before Visiting?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Treat a listing as a starting point, and confirm details with
                  the clinic.
                </li>
                <li>
                  Check that the listing refers to Rampur in Uttar Pradesh and
                  to the correct branch.
                </li>
                <li>
                  Phone numbers, timings and fees on directories can be
                  outdated, so use the official website numbers.
                </li>
                <li>
                  Read recent comments about communication, waiting time and
                  clarity of charges.
                </li>
                <li>
                  A review is one person's experience and cannot predict
                  your result.
                </li>
                <li>
                  Never share medical reports or phone numbers in public
                  comments.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Mistakes Should You Avoid Before Travelling?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Leaving Rampur before confirming the branch, date and arrival
                  time.
                </li>
                <li>
                  Assuming the Moradabad Branch has the same hours as the Main
                  Branch.
                </li>
                <li>
                  Treating a submitted form or an unanswered message as a
                  confirmed visit.
                </li>
                <li>
                  Forgetting previous reports or the list of current medicines.
                </li>
                <li>
                  Assuming free OPD means free medicines, tests or therapies.
                </li>
                <li>
                  Planning only the outward journey and not the return.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Judge Any Clinic Before Committing?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask who will assess you, and verify their qualification and
                  registration with the issuing authority.
                </li>
                <li>
                  Check that your history, reports, allergies and medicines are
                  reviewed before advice is given.
                </li>
                <li>
                  Be cautious about guaranteed cures or advice to stop
                  prescribed treatment.
                </li>
                <li>Ask how referrals and urgent problems are handled.</li>
                <li>Confirm charges, follow-up and contact arrangements.</li>
                <li>Apply these same checks to Balprada.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can Rampur Patients Book a Visit?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Use the{" "}
                  <Link
                    href="https://www.balpradaindia.com/appointment"
                    className="text-blue-700 underline"
                  >
                    appointment page
                  </Link>{" "}
                  and choose a preferred branch and health concern.
                </li>
                <li>
                  Or call or WhatsApp 8126364606, or call the Moradabad Branch
                  on 9410447000.
                </li>
                <li>
                  Say that you will travel from Rampur and mention your
                  preferred date.
                </li>
                <li>
                  A submitted request is not a confirmed slot. Check the date
                  and time with the team.
                </li>
                <li>The pages reviewed do not state a response time.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Seek Urgent Care Instead?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Go to the nearest hospital for chest pain, severe breathing
                  difficulty, fainting, heavy bleeding, seizures or sudden
                  weakness.
                </li>
                <li>
                  Do not wait for a clinic visit, message reply or free OPD day
                  in an emergency.
                </li>
                <li>
                  Continue prescribed medicines, dialysis or cancer treatment
                  unless your treating medical team advises a change.
                </li>
                <li>
                  Cancer supportive care must not replace or delay oncology
                  treatment.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Plan Your Visit to Balprada
              </h2>


              <p className="mb-6 text-black">
                Keep your reports ready, choose your branch and confirm the day
                before you leave.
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
                FAQs About Ayurvedic Clinics in Rampur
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