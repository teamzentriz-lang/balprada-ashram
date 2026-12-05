import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicConsultationCostRampur() {
  const faqs = [
    {
      q: "Q1. How much does an Ayurvedic consultation cost at Balprada?",
      a: "The website does not publish a consultation fee. Please call 8126364606 or 9410447000 to ask.",
    },
    {
      q: "Q2. Is there a free consultation?",
      a: "Yes. Balprada holds a free OPD on the 15th of every month. The website does not say which branch hosts it, so please call to confirm.",
    },
    {
      q: "Q3. Is the first consultation free?",
      a: "Only on the free OPD day. On other days, please ask about the fee when you call.",
    },
    {
      q: "Q4. Do medicines cost extra?",
      a: "Please ask when you book. Medicines may be part of your plan, and Balprada produces herbal medicines in-house.",
    },
    {
      q: "Q5. Do I need to pay for tests?",
      a: "If tests are advised, ask what they involve and what they cost. The Pathology Lab offers blood, urine and other diagnostic tests.",
    },
    {
      q: "Q6. How can I pay?",
      a: "The website does not describe payment methods, so please ask when you call.",
    },
    {
      q: "Q7. Is there a Balprada centre inside Rampur city?",
      a: "No. Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q8. Do I need an appointment?",
      a: "The website advises connecting by phone or WhatsApp before visiting. You can also send an appointment request online.",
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
                Ayurvedic Consultation Cost in Rampur: What to Know Before You
                Go
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Before booking a first visit, most people ask the same simple
                  question: how much will the consultation cost? If you live in
                  Rampur and are thinking about an Ayurvedic consultation, it
                  is sensible to find out in advance, especially if you will be
                  travelling for it. This page explains what is known about
                  consultation costs at Balprada Ayurvedic Hospital &amp;
                  Research Center, what the free OPD means for you, and how to
                  get a clear answer before you set out.
                </li>
                <li>
                  Balprada's centres are in neighbouring Moradabad
                  district, and patients from Rampur are welcome. We have not
                  printed a fee here, and the reason is simple: the website
                  does not publish one, and we will not invent a number.
                </li>
              </ul>
            </section>




            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Free OPD on the 15th of Every Month
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Free OPD is available on the 15th of every month.

                </li>
                <li>
                  This is the most useful fact for anyone worried about cost.
                  If you are visiting for the first time, or you are unsure
                  whether Ayurvedic care is right for you, the 15th gives you a
                  way to have a consultation without a fee for the visit
                  itself.
                </li>
              </ul>


              <p className="mb-4 mt-6 text-gray-700">
                A few practical points will help you use it well:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Call ahead to confirm
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The website does not say which branch hosts it or whether
                      any conditions apply, so please check before travelling.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Expect more people
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A free day is often busier, so plan to arrive early in
                      the consultation window.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Bring your records
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      With more patients, a well-organised folder of reports
                      and prescriptions helps your time go further.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Ask about next steps
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask what a follow-up would involve, so you can plan any
                      later costs.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where You Will Be Going
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. The Main
                  Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and the Moradabad Branch is at F-19, Sector-13, New
                  Moradabad, on Delhi Road. Both are in the district next to
                  Rampur.{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
                <li>
                  Because you will travel, the real cost of a consultation
                  includes more than the fee. Fares, fuel, food and a morning
                  away from work all count. When you plan your budget, add
                  these to whatever the team tells you about the fee.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What a Consultation Fee Usually Covers
              </h2>


              <p className="mb-4 text-gray-700">
                Fees differ from place to place, so it helps to know what to
                ask about rather than assume. In general, a consultation
                involves the following:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Time for assessment
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Your symptoms, history, digestion, sleep, diet and routine
                      are discussed, and your reports and current medicines are
                      reviewed.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Advice on next steps
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      This may include guidance on food and routine, suggestions
                      for tests, or a plan for follow-up.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. A plan, if one is needed
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Sometimes a plan includes Ayurvedic medicines or
                      supportive therapies.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Whether medicines, tests or therapies are included in a
                      consultation fee or charged separately is a point to
                      confirm when you call. We do not want to guess.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What May Be Charged Separately
              </h2>


              <p className="mb-4 text-gray-700">
                Even when you know the consultation fee, other items can add to
                the total. Ask whether any of these apply to your visit:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Ayurvedic medicines
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada produces herbal medicines in-house. Ask whether
                      they are provided at the consultation and how they are
                      charged.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Diagnostic tests
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The Pathology Lab offers blood, urine and other
                      diagnostic tests. If tests are advised, ask what they
                      involve and what they will cost.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Supportive therapies
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga, naturopathy, physiotherapy, meditation and
                      Panchakarma may be suggested where suitable.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Follow-up visits
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask whether follow-up consultations are charged in the
                      same way as the first.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      You do not need to commit to any of these at your first
                      visit. A consultation is a chance to understand your
                      options before you decide.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why You Should Not Rely on a Number You Find Elsewhere
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  You may come across fee figures on social media or in
                  conversation. Please treat them carefully. Prices can change,
                  they may refer to a different branch or day, and they may
                  include or exclude items you did not expect. The only
                  dependable source is the centre itself, so confirm directly.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Get a Clear Answer Before You Travel
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 1: Call or message
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Reach out on 8126364606 (calls and WhatsApp) or
                      9410447000. You can also send an appointment request
                      online.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 2: Ask about the fee
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask what the consultation fee is, and whether it applies
                      on the day you plan to visit.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 3: Ask what is included
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Find out whether medicines, tests or follow-up are part
                      of it or charged separately.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 4: Check the free OPD
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      If your plans are flexible, ask whether you could visit on
                      the 15th instead.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 5: Note it down
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Write the answer down, or ask for it on WhatsApp, so you
                      have a reference.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask About Consultation Cost
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>What is the consultation fee on the day I plan to visit?</li>
                <li>
                  Is the free OPD on the 15th available at the branch I want to
                  attend?
                </li>
                <li>
                  Is the fee for the first visit different from follow-up
                  visits?
                </li>
                <li>Are medicines included, or charged separately?</li>
                <li>If tests are needed, what will they involve?</li>
                <li>
                  Can I pay on the day, and what payment options are accepted?
                </li>
                <li>
                  The website does not describe payment methods, so it is worth
                  asking about this on the phone.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ways to Keep Costs Sensible
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Bring all your reports:</span>{" "}
                  Previous prescriptions, recent test results and scans can
                  prevent repeat tests.
                </li>
                <li>
                  <span className="font-semibold">
                    Keep your records in order:
                  </span>{" "}
                  One folder, in date order, makes the consultation shorter and
                  more focused.
                </li>
                <li>
                  <span className="font-semibold">Call before you travel:</span>{" "}
                  Confirm availability so you do not make a wasted trip.
                </li>
                <li>
                  <span className="font-semibold">
                    Ask for the plan in stages:
                  </span>{" "}
                  Find out what is essential now and what can wait until after
                  your first review.
                </li>
                <li>
                  <span className="font-semibold">Consider the free OPD:</span>{" "}
                  If you are unsure, the 15th is a low-cost way to begin.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Consultation Timings
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Consultation runs daily, from 10:00 AM to 2:00 PM. The
                      ashram and clinic are open seven days a week.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Moradabad Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Consultation is available on Sundays, and the page advises
                      calling before visiting to confirm availability. Hours at
                      this branch are not listed on the website.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Arrive early in the 10:00 AM to 2:00 PM window rather
                      than near the end, and call a day ahead if you can.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Branch Addresses and Contact Details
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415. Phone
                      and WhatsApp: 8126364606.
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
                      Uttar Pradesh 244001. Phone: 9410447000.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Email</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>balpradaindia@gmail.com</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Book
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Online appointment form
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The form asks for patient details, a preferred branch and
                      a health concern, and then you submit your request.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. WhatsApp
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Use the WhatsApp appointment link or write to
                      8126364606.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">3. Phone</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Call 8126364606 for the Main Branch or 9410447000 for the
                      Moradabad Branch.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The page says the team can guide you with consultation
                      timing and the next step. The appointment page also says
                      patients can connect through phone or WhatsApp before
                      visiting, so please do that rather than arriving without
                      notice.{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Bring to Your First Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent reports and scans</li>
                <li>A list of every medicine you take</li>
                <li>Notes on your symptoms and how long you have had them</li>
                <li>A short description of your diet and routine</li>
                <li>
                  Bring a family member who knows your history, especially for
                  older patients.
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