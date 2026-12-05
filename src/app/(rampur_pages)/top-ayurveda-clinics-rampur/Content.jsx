import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function TopAyurvedaClinicsRampur() {
  const faqs = [
    {
      q: "Q1. Which is the top Ayurveda clinic in Rampur?",
      a: "This guide names no winner. The right choice depends on your health needs and the checks above.",
    },
    {
      q: "Q2. Is Balprada located in Rampur?",
      a: "Its website lists no Rampur branch. Both listed branches are in Moradabad district.",
    },
    {
      q: "Q3. How can I check an Ayurveda doctor?",
      a: "Ask for the name, degree and registration number, then verify them with the issuing authority.",
    },
    {
      q: "Q4. Are online ratings enough?",
      a: "No. Also check qualifications, claims, charges and follow-up.",
    },
    {
      q: "Q5. Can an Ayurveda clinic guarantee a cure?",
      a: "Be cautious of such promises. Health outcomes vary between patients.",
    },
    {
      q: "Q6. Should I stop my current medicines?",
      a: "Do not stop or change them without advice from your treating doctor.",
    },
    {
      q: "Q7. Is Balprada's consultation free every day?",
      a: "No daily free consultation is stated. Free OPD is announced for the 15th of every month.",
    },
    {
      q: "Q8. What should I bring to the clinic?",
      a: "Bring prescriptions, recent reports, current medicines and notes on symptoms and diet.",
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
                Top Ayurveda Clinics in Rampur: How to Choose the Right One
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Searching for top Ayurveda clinics in Rampur can bring up
                  directories, doctor profiles and clinic listings, but a list
                  position alone does not show which provider suits you.
                </li>
                <li>
                  This guide does not rank clinics. We have not independently
                  inspected or compared providers in Rampur.
                </li>
                <li>
                  Instead, it gives you practical checks you can apply to any
                  clinic before you book.
                </li>
                <li>
                  It is published for Balprada Ayurvedic Hospital &amp;
                  Research Center, so we have an interest in your choice.
                </li>
                <li>
                  Balprada's website lists no Rampur branch. Its two
                  listed branches are in Moradabad district, so it is an option
                  only if you are willing to travel.
                </li>
              </ul>
            </section>



            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should a Good Ayurveda Clinic Offer?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  A proper consultation that covers your concern, medical
                  history, reports and current medicines.
                </li>
                <li>
                  A named doctor whose qualification and registration you can
                  check.
                </li>
                <li>
                  A clear explanation of the advised plan, its limits and the
                  next review.
                </li>
                <li>
                  Honest guidance on when you need another specialist, a
                  hospital or urgent care.
                </li>
                <li>
                  Clear information about medicines, charges and follow-up.
                </li>
                <li>
                  Respect for your questions, privacy and comfort, without
                  pressure to buy a package.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                10 Checks to Compare Ayurveda Clinics
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Doctor's Qualification
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask for the doctor's full name and degree, such as
                      BAMS, and any further qualification relevant to your
                      concern.
                    </li>
                    <li>
                      Do not rely only on a signboard title or a social media
                      introduction.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Professional Registration
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask for the registration number and the council or board
                      that issued it.
                    </li>
                    <li>
                      Verify it with that authority. The{" "}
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
                      If you cannot confirm a record, ask the clinic to explain
                      and check with the issuing authority.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Relevant Experience
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask how often the doctor sees patients with concerns like
                      yours.
                    </li>
                    <li>
                      Experience is useful, but it does not guarantee an
                      outcome.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Depth of Assessment
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Notice whether the doctor asks about symptoms, duration,
                      diet, routine, allergies and existing illness.
                    </li>
                    <li>
                      Be careful if medicines are suggested before your history
                      is understood.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Medicine Transparency
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask for the name, dose, timing and duration of each
                      medicine.
                    </li>
                    <li>
                      Check the packaging for ingredients, manufacturer, batch
                      number and expiry date, where applicable.
                    </li>
                    <li>
                      Ask about possible side effects and interactions with
                      your current medicines.
                    </li>
                    <li>
                      Do not assume that herbal always means risk-free.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Use of Reports
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A careful clinic should look at your earlier results
                      before advising repeat tests.
                    </li>
                    <li>
                      Ask why each new test is needed and how it may affect
                      your plan.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    7. Responsible Claims
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Be cautious about guaranteed cures, fixed recovery dates
                      or results promised for everyone.
                    </li>
                    <li>
                      Question any advice to stop prescribed medicines or delay
                      needed medical care.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    8. Clear Charges
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask about consultation, medicines, tests, therapies and
                      follow-up separately.
                    </li>
                    <li>Check what a package includes before paying.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    9. Follow-Up Support
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask when your next review is due and whom to contact if
                      symptoms change.
                    </li>
                    <li>
                      Find out what to do if a medicine does not suit you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    10. Practical Access
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Confirm the exact address, timings and doctor's
                      availability.
                    </li>
                    <li>
                      Choose a location your family can realistically reach for
                      repeat visits.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Match the Clinic to Your Health Need
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Long-standing concerns:
                  </span>{" "}
                  Ask how progress will be reviewed, which reports will be
                  tracked and when the plan will be reconsidered.
                </li>
                <li>
                  <span className="font-semibold">Panchakarma interest:</span>{" "}
                  Ask who assesses suitability, who performs the procedure, how
                  hygiene is maintained and what precautions apply.
                </li>
                <li>
                  <span className="font-semibold">Serious illness:</span>{" "}
                  Confirm that the clinic is willing to work alongside your
                  current treating doctor and does not ask you to abandon
                  ongoing care.
                </li>
                <li>
                  <span className="font-semibold">Elderly patients:</span>{" "}
                  Check seating, mobility needs, waiting arrangements and
                  whether an attendant should come along.
                </li>
                <li>
                  <span className="font-semibold">
                    Women's health concerns:
                  </span>{" "}
                  Ask about privacy and share any pregnancy or breastfeeding
                  details before taking medicine or therapy.
                </li>
                <li>
                  <span className="font-semibold">Children:</span> Ask whether
                  the doctor sees children, and attend with a parent or
                  guardian.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask When You Call
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Which doctor will I meet, and on which days is the doctor
                  available?
                </li>
                <li>What is the exact clinic address and consultation timing?</li>
                <li>Do I need an appointment, or are walk-in visits accepted?</li>
                <li>Which reports and medicine details should I bring?</li>
                <li>What charges can you share before the visit?</li>
                <li>How are follow-up questions handled between visits?</li>
                <li>
                  Does the patient need to attend the first consultation in
                  person?
                </li>
                <li>
                  How will I be informed if the doctor's availability
                  changes?
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Warning Signs to Notice Before You Commit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The clinic will not tell you who will treat you or share
                  qualification details.
                </li>
                <li>
                  You are promised a certain cure before anyone reviews your
                  history or reports.
                </li>
                <li>
                  You are told to stop prescribed medicines without speaking to
                  your treating doctor.
                </li>
                <li>
                  Medicines are unlabelled, or nobody can explain what you are
                  being given.
                </li>
                <li>
                  You are pushed to pay for a long package immediately.
                </li>
                <li>
                  Your questions about side effects, charges or referral are
                  dismissed.
                </li>
                <li>
                  If you notice these signs, pause, ask for written details and
                  seek another qualified opinion.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Use Online Listings and Reviews
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Treat words such as &quot;top&quot; or &quot;best&quot; as a
                  starting point for your own checks, not as proof.
                </li>
                <li>
                  Find out whether a listing is sponsored and how its order is
                  decided.
                </li>
                <li>
                  Confirm that the listing refers to Rampur in Uttar Pradesh.
                  Other places and localities can share the same name.
                </li>
                <li>
                  Read recent reviews for comments on communication, waiting
                  time and clarity of charges.
                </li>
                <li>
                  Remember that one patient's experience cannot predict
                  your health outcome.
                </li>
                <li>
                  Call the clinic to confirm details, because online phone
                  numbers, fees and timings can become outdated.
                </li>
                <li>
                  Avoid sharing medical reports publicly in comments or with
                  unverified contacts.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                A Simple Clinic Comparison Sheet
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Shortlist two or three clinics and write down the same details
                  for each:
                </li>
                <li>Doctor's name, qualification and verified registration</li>
                <li>Experience with your health concern</li>
                <li>Address, timings and appointment process</li>
                <li>Consultation fee and other confirmed charges</li>
                <li>How medicines are explained and labelled</li>
                <li>Follow-up arrangement and referral advice</li>
                <li>
                  Mark anything unconfirmed as &quot;to be checked&quot; rather
                  than filling it with assumptions.
                </li>
                <li>
                  Choose based on safety, suitability and clarity, not on
                  advertising or distance alone.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada: An Option for Rampur Patients Willing to Travel
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center was started
                  in 1991 by Sw. Vaidya Vijay Pal Singh Ji.
                </li>
                <li>
                  It is an ashram-based setting whose approach includes
                  consultation, Ayurvedic medicines, diet and lifestyle
                  guidance, and follow-up.
                </li>
                <li>The website states 35 years of experience.</li>
                <li>
                  It is not presented here as a Rampur clinic or as a ranked
                  number one choice. Apply the same checks to Balprada.
                </li>
                <li>
                  Ask the team for your consulting doctor's qualification
                  and registration details before you visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Health Concerns Listed by Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Kidney and urinary care:
                  </span>{" "}
                  Includes kidney function, swelling, stones and
                  diabetes-linked kidney concerns.
                </li>
                <li>
                  <span className="font-semibold">
                    Liver and digestive care:
                  </span>{" "}
                  Includes fatty liver, jaundice and weak digestion.
                </li>
                <li>
                  <span className="font-semibold">
                    Cancer supportive care:
                  </span>{" "}
                  Focuses on strength, diet, energy and emotional balance
                  during serious illness.
                </li>
                <li>
                  <span className="font-semibold">
                    Heart and lifestyle care:
                  </span>{" "}
                  Includes blood pressure, diabetes, weight and stress
                  concerns.
                </li>
                <li>
                  <span className="font-semibold">
                    Diabetes and thyroid care:
                  </span>{" "}
                  Includes blood sugar and thyroid-related support.
                </li>
                <li>
                  <span className="font-semibold">Women's wellness:</span>{" "}
                  Includes hormonal balance, menstrual health and weakness.
                </li>
                <li>
                  See{" "}
                  <Link
                    href="https://www.balpradaindia.com/treatments"
                    className="text-blue-700 underline"
                  >
                    Balprada's treatment areas
                  </Link>
                  . A listed concern does not mean the same plan or result for
                  every patient.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Doctor and Supportive Facilities
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Consulting Doctor
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      <Link
                        href="https://www.balpradaindia.com/team/dr-u-s-sharma"
                        className="text-blue-700 underline"
                      >
                        Dr. U. S. Sharma
                      </Link>{" "}
                      is listed as CMS, with more than 20 years of Ayurvedic
                      practice.
                    </li>
                    <li>
                      The website says he consults for kidney, liver and other
                      chronic health concerns.
                    </li>
                    <li>Confirm his branch and availability before travelling.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Supportive Facilities
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada lists Panchakarma, yoga, naturopathy,
                      meditation, physiotherapy and pathology support.
                    </li>
                    <li>
                      Therapy suitability should be assessed individually, so
                      share your medical conditions, medicines and mobility
                      concerns first.
                    </li>
                    <li>
                      Ask which facilities are available at your chosen branch.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Pathology Support
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      <Link
                        href="https://www.balpradaindia.com/pathology-lab"
                        className="text-blue-700 underline"
                      >
                        Balprada Pathology Lab
                      </Link>{" "}
                      supports blood, urine and diagnostic testing.
                    </li>
                    <li>
                      Contact the laboratory to confirm the test, preparation,
                      price and reporting time.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Branch Details for Rampur Families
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
                      Sunday vaidya availability is listed. Call 9410447000
                      before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD Day
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The website announces free OPD consultation on the 15th
                      of every month, with consultation timing of 10:00 AM to
                      2:00 PM.
                    </li>
                    <li>
                      Do not assume medicines, tests or therapies are free.
                      Confirm the branch and doctor before leaving Rampur.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Prepare for Your First Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Carry previous prescriptions, recent reports and your current
                  medicines.
                </li>
                <li>
                  Write down your symptoms, when they started and what makes
                  them better or worse.
                </li>
                <li>
                  Note your diet routine, allergies, past surgeries and ongoing
                  illnesses.
                </li>
                <li>
                  Tell the doctor if you are pregnant, planning pregnancy or
                  breastfeeding.
                </li>
                <li>
                  Take a family member along if the patient needs help with
                  travel or remembering instructions.
                </li>
                <li>
                  Keep your questions ready, including when you should return
                  and which warning signs need immediate care.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Seek Urgent Medical Care?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Go to the nearest hospital for chest pain, severe breathing
                  difficulty, fainting, heavy bleeding, seizures or sudden
                  weakness.
                </li>
                <li>
                  Do not wait for a clinic appointment or a free OPD day in an
                  emergency.
                </li>
                <li>
                  Do not stop or change prescribed medicines, dialysis or
                  cancer treatment without your treating doctor's advice.
                </li>
                <li>
                  Ayurvedic support should not delay a diagnosis or treatment
                  that you urgently need.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation With Balprada
              </h2>


              <p className="mb-6 text-black">
                Compare your options, verify the doctor and confirm practical
                details before deciding. If Balprada suits your needs, request
                an appointment and choose your preferred branch. Call
                8126364606 or WhatsApp the team, and confirm your visit time
                before travelling.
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
                FAQs About Ayurveda Clinics in Rampur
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