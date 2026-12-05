import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicDoctorNearMeRampur() {
  const faqs = [
    {
      q: "Q1. Does Balprada have a branch in Rampur?",
      a: "No Rampur branch is listed. The listed branches are in Moradabad district.",
    },
    {
      q: "Q2. How do I find a doctor near me?",
      a: "Search by locality, shortlist two or three options and verify each before booking.",
    },
    {
      q: "Q3. How can I check a doctor's registration?",
      a: "Ask for the registration number and verify it with the issuing authority.",
    },
    {
      q: "Q4. Is the nearest clinic always best?",
      a: "No. Suitability, safety and clear communication matter as well as distance.",
    },
    {
      q: "Q5. Is consultation free at Balprada?",
      a: "Free OPD is announced for the 15th of every month. No daily free consultation is stated.",
    },
    {
      q: "Q6. Can I walk in without an appointment?",
      a: "Confirm with the team before travelling, because the pages reviewed do not say.",
    },
    {
      q: "Q7. Can any doctor guarantee a cure?",
      a: "No guarantee should be assumed. Outcomes vary between patients.",
    },
    {
      q: "Q8. What if I have an emergency?",
      a: "Go to the nearest hospital immediately.",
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
                Ayurvedic Doctor Near Me Rampur: How to Find and Shortlist One
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  When you search for an Ayurvedic doctor near me in Rampur,
                  results depend on where you are searching from.
                </li>
                <li>
                  This guide shows how to find nearby options, shortlist them
                  and check them before you book.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has no
                  Rampur branch listed on its website. Its two listed branches
                  are in Moradabad district.
                </li>
                <li>
                  Balprada is therefore an option only if you are willing to
                  travel, and this page gives no distance or travel time from
                  Rampur.
                </li>
                <li>
                  It does not name or rank any doctor. It is published for
                  Balprada, so we have an interest in your choice.
                </li>
              </ul>
            </section>





            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Does &quot;Near Me&quot; Really Mean?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  It can mean the closest clinic on a map, or the closest one
                  that suits your health concern.
                </li>
                <li>
                  A nearby clinic is not automatically the right one, and a
                  farther clinic is not automatically better.
                </li>
                <li>
                  Think about how often you will need to return, because
                  follow-up visits add up.
                </li>
                <li>
                  Consider who will travel with the patient and how comfortable
                  the journey will be.
                </li>
                <li>
                  Balance distance with safety, suitability and clear
                  communication.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 1: Decide What You Need
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Write down your main concern and how long you have had it.
                </li>
                <li>
                  Decide whether you want a first consultation, a second
                  opinion or a follow-up.
                </li>
                <li>
                  Note any urgent symptoms. Urgent problems need a hospital,
                  not a search for a clinic.
                </li>
                <li>List your current medicines and any ongoing treatment.</li>
                <li>Decide who will attend with you.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 2: Build a Nearby Shortlist
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Map and Search Results
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Search with your exact locality, not only the city name.
                    </li>
                    <li>
                      Open each listing and read the address, timings and
                      recent comments.
                    </li>
                    <li>
                      Confirm that the result is in Rampur, Uttar Pradesh.
                      Other places can share the name.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Directories and Websites
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Check whether the listing is for an individual practice, a
                      clinic or a hospital.
                    </li>
                    <li>Note whether a result is sponsored.</li>
                    <li>
                      Treat phone numbers and fees on directories as
                      unconfirmed until you call.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Local Recommendations
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask family and neighbours about communication, waiting
                      time and clarity of charges.
                    </li>
                    <li>
                      Use recommendations to build a shortlist, not to make a
                      diagnosis.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Keep It Short
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Shortlist two or three options, so you can compare them
                      properly.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 3: Verify Before You Book
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask for the practitioner's full name and degree, such as
                  BAMS.
                </li>
                <li>
                  Ask for the registration number and the issuing council or
                  board, then confirm with that authority.
                </li>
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
                <li>
                  Check that the verified person is the one who will assess
                  you.
                </li>
                <li>
                  Pause if you are promised a guaranteed cure, or told to stop
                  prescribed medicines.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 4: Call and Ask Practical Questions
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Which doctor will I meet, and on which days are they
                  available?
                </li>
                <li>What is the exact address and consultation timing?</li>
                <li>
                  Do I need an appointment, or are walk-in visits accepted?
                </li>
                <li>Which reports and medicines should I bring?</li>
                <li>What charges can you share in advance?</li>
                <li>How are follow-up questions handled?</li>
                <li>Can the patient attend with a family member?</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions Specific to Rampur
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Check the route and travel time yourself, at the time of day
                  you will travel.
                </li>
                <li>Ask about holidays and days when the doctor is unavailable.</li>
                <li>
                  Confirm whether parking, seating or accessibility matter for
                  your family.
                </li>
                <li>
                  Ask whether follow-up can be arranged on a day that suits you.
                </li>
                <li>
                  Confirm that the number you called is the one for the branch
                  you plan to visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When a Nearby Option May Not Be Enough
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  You are told the clinic does not assess your concern.
                </li>
                <li>
                  Your question about safety or credentials is not answered.
                </li>
                <li>
                  Advice conflicts with instructions from your treating medical
                  team.
                </li>
                <li>
                  You want a second opinion on a long-standing concern.
                </li>
                <li>
                  You are willing to travel for a clinic that suits your needs
                  better.
                </li>
                <li>
                  In these cases, compare a farther option using the same
                  checks.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada as an Option for Rampur Patients Willing to Travel
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Balprada states that it has operated since 1991.</li>
                <li>
                  Its approach includes consultation, Ayurvedic medicines, diet
                  and lifestyle guidance and follow-up where suitable.
                </li>
                <li>
                  Listed care areas include kidney, liver, cancer supportive
                  care, heart and lifestyle, diabetes and thyroid, and
                  women's wellness.
                </li>
                <li>
                  Listed facilities include Panchakarma, yoga, naturopathy,
                  meditation, physiotherapy and a pathology lab.
                </li>
                <li>
                  These listings do not prove suitability for every patient.
                </li>
                <li>
                  Ask who will assess you, and verify their qualification and
                  registration before you visit.
                </li>
                <li>
                  Explore the{" "}
                  <Link
                    href="https://www.balpradaindia.com/treatments"
                    className="text-blue-700 underline"
                  >
                    treatment areas
                  </Link>{" "}
                  to see whether your concern is listed.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada Branch Details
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
                      Listed daily from 10:00 AM to 2:00 PM. Phone and
                      WhatsApp: 8126364606.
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
                      Sunday vaidya availability is listed. Call 9410447000
                      before visiting.
                    </li>
                    <li>
                      &quot;Delhi Road&quot; is part of the Moradabad address
                      and does not mean the branch is in Delhi.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Free OPD</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Free OPD consultation is announced for the 15th of every
                      month, with consultation timing of 10:00 AM to 2:00 PM.
                    </li>
                    <li>
                      Do not assume medicines, tests or therapies are free.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Do You Search Safely Online?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Use the official website for phone numbers, and avoid numbers
                  copied from unknown pages.
                </li>
                <li>
                  Be careful with advertisements that promise a certain cure or
                  a fixed recovery date.
                </li>
                <li>
                  Never share an OTP, card PIN, UPI PIN or banking password to
                  arrange a visit.
                </li>
                <li>
                  Verify any payment request through a listed phone number
                  before paying.
                </li>
                <li>
                  Do not post medical reports or phone numbers in public
                  comments.
                </li>
                <li>
                  Read the{" "}
                  <Link
                    href="https://www.balpradaindia.com/privacy-policy"
                    className="text-blue-700 underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  before submitting personal details on any website.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Do Reviews Fit Into Your Decision?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Reviews can describe waiting time, communication and billing,
                  but they do not verify clinical ability.
                </li>
                <li>
                  Read the score together with the number of ratings and how
                  recent the comments are.
                </li>
                <li>
                  Check that a review refers to the branch you plan to visit.
                </li>
                <li>
                  Notice repeated patterns, and treat a single comment as one
                  account.
                </li>
                <li>
                  Be cautious about near-identical reviews or promises that
                  everyone will be cured.
                </li>
                <li>
                  Use reviews to prepare questions, then verify the important
                  facts yourself.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What If You Are Searching for a Family Member?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Take the patient's permission before sharing their health
                  details.
                </li>
                <li>
                  For a child, ask whether the practitioner assesses children,
                  and attend as a parent or guardian.
                </li>
                <li>
                  For an older relative, check seating, walking access and
                  whether instructions suit memory or swallowing needs.
                </li>
                <li>
                  Bring the person who manages the medicines and knows the
                  history.
                </li>
                <li>
                  Ask for simple written instructions that the caregiver can
                  follow.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Carry to a Consultation?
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
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Avoid Wasted Trips?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Confirm the branch, date and arrival time before leaving.</li>
                <li>
                  Ask whether the doctor you need is available on your chosen
                  day.
                </li>
                <li>Keep the reports and medicine list in one folder.</li>
                <li>
                  Do not treat an unanswered message or a submitted form as a
                  confirmed visit.
                </li>
                <li>
                  Save the branch number on your phone in case you are delayed.
                </li>
                <li>
                  Reconfirm close to your travel date, especially before
                  holidays.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Compare Your Shortlist Simply
              </h2>


              <p className="mb-4 text-gray-700">
                Use the same list for each option, marking Yes, No or Not
                confirmed.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Identity, qualification and registration verified.</li>
                <li>Allergies, illnesses and current medicines considered.</li>
                <li>No guaranteed cure or unsafe advice.</li>
                <li>Charges explained as far as they are known.</li>
                <li>Follow-up and contact arrangements clear.</li>
                <li>Travel and timing workable for your family.</li>
                <li>
                  Resolve the safety items first. Do not offset a safety concern
                  with convenience.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Plan Costs and the Whole Journey
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask for consultation, medicine, test and therapy charges
                  separately.
                </li>
                <li>
                  The website pages reviewed do not publish Balprada's
                  consultation fees, medicine prices or therapy rates.
                </li>
                <li>Ask how many days each medicine supply covers.</li>
                <li>
                  Add travel, food and an attendant's expenses to your
                  budget.
                </li>
                <li>Plan the return journey, not only the outward one.</li>
                <li>
                  Check the{" "}
                  <Link
                    href="https://www.balpradaindia.com/terms-conditions"
                    className="text-blue-700 underline"
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  for payment and cancellation points before paying.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Book With Balprada?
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
                What Should You Do After the First Visit?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Write down whether your main questions were answered.</li>
                <li>
                  Check that you know when to return and which symptoms need
                  prompt attention.
                </li>
                <li>
                  Compare the instructions with your current prescriptions and
                  ask about any conflict.
                </li>
                <li>
                  Do not stop or change prescribed medicines without advice from
                  your treating doctor.
                </li>
                <li>
                  Tell the practitioner if the routine is difficult, instead of
                  silently skipping parts of it.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Seek Urgent Care?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Go to the nearest hospital for chest pain, severe breathing
                  difficulty, fainting, heavy bleeding, seizures or sudden
                  weakness.
                </li>
                <li>
                  Do not delay emergency care while searching for a doctor or
                  waiting for an appointment.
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
              <h2 className="mb-4 font-serif text-3xl">Take the Next Step</h2>


              <p className="mb-6 text-black">
                Verify your shortlist, prepare your records and confirm the
                details before you travel.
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
                FAQs About Finding an Ayurvedic Doctor Near Me in Rampur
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