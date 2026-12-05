import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicTreatmentCostRampur() {
  const faqs = [
    {
      q: "Q1. What is the cost of Ayurvedic treatment at Balprada?",
      a: "The reviewed pages publish no fixed price. Contact the team and ask for an itemised estimate.",
    },
    {
      q: "Q2. Is consultation free every day?",
      a: "No daily free consultation is stated. Free OPD is announced for the 15th of every month.",
    },
    {
      q: "Q3. Are medicines free on the 15th?",
      a: "The announcement mentions free consultation only. Confirm medicine charges separately.",
    },
    {
      q: "Q4. Does Balprada have a hospital in Rampur?",
      a: "No Rampur branch is listed. The listed branches are in Moradabad district.",
    },
    {
      q: "Q5. Can I get an exact quote by phone?",
      a: "This is not promised. Some charges may only become clear after assessment.",
    },
    {
      q: "Q6. Is Panchakarma necessary for everyone?",
      a: "No. Suitability and frequency are decided after individual assessment.",
    },
    {
      q: "Q7. How much do lab tests cost?",
      a: "Contact the laboratory to confirm the price, preparation and reporting time for each test.",
    },
    {
      q: "Q8. Can I cancel my appointment?",
      a: "The terms ask for cancellation or rescheduling requests at least 24 hours in advance.",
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
                Ayurvedic Treatment Cost in Rampur: How to Plan Your Budget
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurvedic treatment cost in Rampur has no single answer,
                  because health concerns, reports and care plans differ.
                </li>
                <li>
                  The Balprada website pages reviewed for this guide do not
                  publish consultation fees, medicine prices, therapy rates or
                  treatment packages.
                </li>
                <li>
                  We therefore quote no rupee figures here. An unverified
                  number could upset your family's budget.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has no
                  Rampur branch on its website. Its two listed branches are in
                  Moradabad district.
                </li>
                <li>
                  This guide helps Rampur families ask the right questions and
                  prepare a realistic estimate before committing to care.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Can Make Up Your Total Cost?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The doctor reviews your concern, history, reports and
                      current medicines before suggesting the next step.
                    </li>
                    <li>
                      Ask what the first consultation costs on your chosen
                      date, and whether follow-up visits are charged
                      separately.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Ayurvedic Medicines
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada describes care planned with its Ayurvedic
                      medicines, along with diet discipline and lifestyle
                      correction where suitable.
                    </li>
                    <li>
                      Medicine expense may depend on what is advised and for
                      how long, so ask for the cost of each supply period.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Pathology Tests
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Reports can help the doctor understand your condition and
                      review progress.
                    </li>
                    <li>
                      Ask which tests are necessary now, which can wait, and
                      whether your recent reports are sufficient.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Panchakarma and Supportive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada lists Panchakarma, yoga, naturopathy,
                      meditation, physiotherapy and pathology among its
                      facilities.
                    </li>
                    <li>
                      Not every patient needs every facility. Ask which ones
                      are advised for you and how each is charged.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Follow-Up and Travel
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Follow-up depends on the patient's condition, and
                      the team may review reports, symptoms, food routine and
                      medicine response.
                    </li>
                    <li>
                      Add your family's travel, food, attendant expense
                      and lost working time to your own budget.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Factors Can Change the Estimate?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Health concern:</span>{" "}
                  Different concerns may call for different assessments and
                  follow-up.
                </li>
                <li>
                  <span className="font-semibold">Medical history:</span>{" "}
                  Long-standing illness or several conditions may need a more
                  detailed review.
                </li>
                <li>
                  <span className="font-semibold">Existing reports:</span> The
                  doctor will decide whether earlier results are still useful
                  or new tests are needed.
                </li>
                <li>
                  <span className="font-semibold">Therapy suitability:</span>{" "}
                  For Panchakarma, frequency and suitability are decided after
                  individual assessment.
                </li>
                <li>
                  <span className="font-semibold">Length of care:</span> More
                  visits and medicine supplies can raise the overall expense,
                  even when one visit seems affordable.
                </li>
                <li>
                  <span className="font-semibold">
                    Changes in the plan:
                  </span>{" "}
                  Your first estimate may need revision after a review, so ask
                  again whenever advice changes.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Free OPD on the 15th of Every Month
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada states that free OPD consultation is available on
                  the 15th of every month.
                </li>
                <li>The published consultation timing is 10:00 AM to 2:00 PM.</li>
                <li>
                  The announcement refers to consultation. Do not assume
                  medicines, tests, Panchakarma or other services are free.
                </li>
                <li>
                  Call before travelling to confirm the branch, doctor
                  availability and how the day will run.
                </li>
                <li>
                  The announcement does not say which doctor or services will
                  be available, so ask about both.
                </li>
                <li>
                  Do not delay urgent care while waiting for a free OPD day.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can Rampur Patients Get a Cost Estimate?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 1: Collect Your Records
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Bring previous prescriptions, recent reports and current
                      medicines.
                    </li>
                    <li>
                      Write down your symptoms, how long you have had them and
                      your diet routine.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 2: Contact the Team
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Call or WhatsApp the main number, 8126364606, or call the
                      Moradabad Branch on 9410447000.
                    </li>
                    <li>You can also email balpradaindia@gmail.com.</li>
                    <li>
                      Say you are travelling from Rampur, name your health
                      concern and ask which charges can be shared in advance.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 3: Send an Appointment Request
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The online form asks you to choose a Preferred Branch:
                      Main Branch or Moradabad Branch.
                    </li>
                    <li>
                      Health Concern choices are Kidney Care, Liver Care,
                      Cancer Support, Heart Care, Diabetes &amp; Thyroid Care,
                      Women's Health and Other.
                    </li>
                    <li>
                      Submitting a request should not be treated as a confirmed
                      time or a price quote. Confirm both with the team.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 4: Ask Again After Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A clearer estimate is more realistic once the doctor has
                      assessed you.
                    </li>
                    <li>
                      Request a written breakdown, if the team can provide one,
                      before starting optional or longer-term services.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                A Ready Message You Can Send for an Estimate
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Copy this message, fill in the blanks and send it on
                  WhatsApp: &quot;Namaste. I am from Rampur. The
                  patient's age is ___ and the main health concern is ___
                  for ___ months or years.&quot;
                </li>
                <li>
                  &quot;We have recent reports and current medicines. We want
                  to visit the ___ Branch on ___.&quot;
                </li>
                <li>
                  &quot;Please confirm doctor availability, consultation fee
                  and any other charges that can be shared before our
                  visit.&quot;
                </li>
                <li>
                  Ask which reports the team wants to see and how you should
                  share them.
                </li>
                <li>
                  Note the date of the reply and the name of the person you
                  spoke with, so your family can check details later.
                </li>
                <li>
                  A reply before consultation may cover only some charges, so
                  do not treat it as your complete treatment budget.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Avoid Unplanned Expenses
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Confirm the branch and doctor before booking transport.</li>
                <li>
                  Carry earlier reports, so the doctor can see what has already
                  been tested.
                </li>
                <li>
                  Ask for the price of a medicine supply or test before you
                  agree to it.
                </li>
                <li>
                  Check how many days each supply covers before comparing two
                  estimates.
                </li>
                <li>
                  Compare like with like: one estimate may include tests or
                  therapies that another leaves out.
                </li>
                <li>
                  Keep bills, prescriptions and reports together in one folder
                  for follow-up and any insurance query.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask Before You Start
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>What is the consultation fee for today and for follow-up?</li>
                <li>
                  What will the advised medicines cost, and how many days will
                  they last?
                </li>
                <li>Which tests are needed now, and what is the price of each?</li>
                <li>
                  Is any therapy advised? What is the charge per session, and
                  how many sessions are expected?
                </li>
                <li>
                  Are food, accommodation or other services relevant to my
                  plan, and are they charged separately?
                </li>
                <li>
                  When is the next review, and what expense should I expect
                  then?
                </li>
                <li>Which items are essential, and which are optional?</li>
                <li>Which payment methods are accepted at the hospital?</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                A Simple Budget Worksheet for Your Family
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Copy these lines into a notebook and fill them only with
                  amounts confirmed by the team or paid by you.
                </li>
                <li>
                  First visit: Consultation + tests + first medicine supply.
                </li>
                <li>
                  Therapies: Confirmed charge per session × advised number of
                  sessions.
                </li>
                <li>
                  Each follow-up: Review fee, if any + repeat tests + next
                  medicine supply.
                </li>
                <li>
                  Family expense: Travel + food + attendant cost + any lost
                  income.
                </li>
                <li>
                  Planning total: First visit + therapies + expected follow-ups
                  + family expense.
                </li>
                <li>
                  Mark unknown amounts as &quot;to be confirmed&quot; instead
                  of guessing, and avoid counting any item twice.
                </li>
                <li>
                  Review the total after every consultation, and tell the team
                  early if the plan is difficult to afford.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Estimate Pathology Test Costs
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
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
                <li>Frequently requested tests listed on the website include:</li>
                <li>
                  Complete Blood Count, Thyroid Profile, Liver Function Test
                  and Kidney Function Test
                </li>
                <li>
                  Diabetes Profile, Lipid Profile, Urine Routine &amp;
                  Microscopy, and Vitamin B12 &amp; Vitamin D
                </li>
                <li>
                  The website asks patients to contact the laboratory to
                  confirm the exact test, preparation, price and reporting
                  time.
                </li>
                <li>
                  Ask about all four in one call, so you can plan your visit
                  properly.
                </li>
                <li>
                  A listed test is not automatically required for you. Follow
                  qualified medical advice.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Payment, Rescheduling and Cancellation Terms
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada's{" "}
                  <Link
                    href="https://www.balpradaindia.com/terms-conditions"
                    className="text-blue-700 underline"
                  >
                    Terms &amp; Conditions
                  </Link>
                  , marked last updated on 20 August 2026, say payments must
                  use methods made available on the website or at hospital
                  premises.
                </li>
                <li>
                  Ask which methods are currently available before you travel.
                </li>
                <li>
                  Appointments depend on doctor availability and may be
                  rescheduled by Balprada where necessary.
                </li>
                <li>
                  Request any cancellation or rescheduling at least 24 hours in
                  advance.
                </li>
                <li>
                  The terms say refunds, where applicable, go to the original
                  payment method within a reasonable timeframe. Ask whether
                  your payment qualifies.
                </li>
                <li>
                  The terms recommend arriving at least 15 minutes before your
                  scheduled OPD time.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Will Health Insurance Cover Ayurvedic Treatment?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Some health insurance policies include AYUSH cover, but your
                  claim depends on the policy wording and its conditions.
                </li>
                <li>
                  Do not assume that outpatient consultation, medicines or
                  therapies will be reimbursed.
                </li>
                <li>
                  Ask your insurer in writing about hospital eligibility,
                  admission conditions, exclusions, documents and prior
                  approval.
                </li>
                <li>
                  The Balprada pages reviewed do not state cashless facilities
                  or insurer tie-ups. Confirm this directly before relying on
                  insurance.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Choosing a Branch and Visit Time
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
                      The website lists Sunday vaidya availability. Call
                      9410447000 before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Before Leaving Rampur
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Confirm that the service you need is available at your
                      selected branch on that date.
                    </li>
                    <li>Check your route and current travel fare yourself.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Care Areas Does Balprada List?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Kidney and urinary care, plus liver and digestive care.</li>
                <li>
                  Cancer supportive care, which focuses on strength, diet,
                  energy and emotional balance.
                </li>
                <li>
                  Heart and lifestyle care, diabetes and thyroid care, and
                  women's wellness.
                </li>
                <li>
                  Balprada has served since 1991 and is built on the seva
                  sankalp of Sw. Vaidya Vijay Pal Singh Ji.
                </li>
                <li>
                  <Link
                    href="https://www.balpradaindia.com/team/dr-u-s-sharma"
                    className="text-blue-700 underline"
                  >
                    Dr. U. S. Sharma
                  </Link>{" "}
                  is listed with more than 20 years of Ayurvedic practice,
                  consulting for kidney, liver and other chronic concerns.
                  Confirm availability before your visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Compare Value and Safety, Not Only Price
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  A low first bill does not show the cost of the full plan, and
                  a high price does not prove better care.
                </li>
                <li>
                  Choose a provider who reviews your reports, explains charges
                  and discusses follow-up clearly.
                </li>
                <li>
                  Balprada's terms state that outcomes vary and specific
                  results are not guaranteed.
                </li>
                <li>
                  Be cautious about any promise of a guaranteed cure from any
                  provider.
                </li>
                <li>
                  Do not stop or change prescribed medicines, dialysis or
                  cancer treatment without your treating doctor's advice.
                </li>
                <li>
                  Tell the doctor about all medicines, allergies, pregnancy and
                  existing conditions.
                </li>
                <li>
                  For chest pain, severe breathing difficulty, fainting, heavy
                  bleeding or other emergencies, go to the nearest hospital
                  immediately.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Get Your Questions Answered Before You Travel
              </h2>


              <p className="mb-6 text-black">
                Keep your reports ready and ask for the charges that apply to
                your situation. Call 8126364606 or WhatsApp the team to plan
                your visit from Rampur.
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
                FAQs About Ayurvedic Treatment Cost in Rampur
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