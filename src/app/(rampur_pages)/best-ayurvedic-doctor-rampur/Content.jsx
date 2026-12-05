import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function BestAyurvedicDoctorRampur() {
  const faqs = [
    {
      q: "Q1. Does this guide identify the best doctor?",
      a: "No. It helps you compare options without naming a winner.",
    },
    {
      q: "Q2. Is years of experience enough?",
      a: "No. Also verify credentials and consider safety, fit and communication.",
    },
    {
      q: "Q3. Does a high rating guarantee good treatment?",
      a: "No. Ratings cannot guarantee suitability or results.",
    },
    {
      q: "Q4. Should I choose the lowest fee?",
      a: "Compare the expected total cost and what is included, after checking safety.",
    },
    {
      q: "Q5. Can I ask for another opinion?",
      a: "Yes. It can help when important questions or safety concerns remain.",
    },
    {
      q: "Q6. Is Balprada located in Rampur?",
      a: "Its website lists no Rampur branch. The listed branches are in Moradabad district.",
    },
    {
      q: "Q7. Can any doctor guarantee a cure?",
      a: "Treat blanket cure guarantees with caution. Outcomes vary.",
    },
    {
      q: "Q8. What if registration cannot be verified?",
      a: "Resolve the issue with the issuing authority before choosing that practitioner.",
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
                Best Ayurvedic Doctor Rampur: How to Compare and Decide
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are searching for the best Ayurvedic doctor Rampur has
                  to offer, this guide will help you decide who is suitable for
                  your needs.
                </li>
                <li>
                  It does not name or rank any doctor, because we have not
                  independently assessed practitioners.
                </li>
                <li>
                  One person's best choice may be unsuitable for another
                  with a different health concern or safety need.
                </li>
                <li>
                  This guide is published for Balprada Ayurvedic Hospital &amp;
                  Research Center, so we have an interest in your decision.
                </li>
                <li>
                  Balprada's website lists no Rampur branch. Its two
                  listed branches are in Moradabad district.
                </li>
              </ul>
            </section>


            

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should &quot;Best&quot; Mean for You?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Verifiable:</span>{" "}
                  Qualification and registration can be checked.
                </li>
                <li>
                  <span className="font-semibold">Suitable:</span> The
                  doctor's scope of practice fits your concern.
                </li>
                <li>
                  <span className="font-semibold">Safe:</span> Existing
                  illnesses, allergies and medicines are taken seriously.
                </li>
                <li>
                  <span className="font-semibold">Honest:</span> Benefits,
                  limits, risks and uncertainty are discussed without
                  guarantees.
                </li>
                <li>
                  <span className="font-semibold">Clear:</span> You understand
                  the advice and know what to do next.
                </li>
                <li>
                  <span className="font-semibold">Practical:</span> Visits,
                  charges and follow-up are manageable for your family.
                </li>
                <li>
                  Popularity, advertising and a confident manner cannot replace
                  these checks.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Define Your Needs Before You Compare
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Write Down Your Main Goal
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Decide what you need from the visit, such as understanding
                      supportive care, reviewing a long-standing concern or
                      asking about diet.
                    </li>
                    <li>
                      State your goal without assuming which medicine or therapy
                      you should receive.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. List Your Non-Negotiables
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Note requirements such as coordination with current
                      treatment, privacy, accessible seating or understandable
                      instructions.
                    </li>
                    <li>
                      Decide who should attend with you and which language you
                      are comfortable using.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Check Your Practical Limits
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Consider travel, time away from work, the likely budget
                      and the possibility of repeat visits.
                    </li>
                    <li>
                      Choose realistic options, but do not let convenience
                      override safety.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 1: Apply the Must-Pass Checks
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Qualification
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask for the practitioner's full name and degree,
                      such as BAMS.
                    </li>
                    <li>
                      Ask for details of any specialist qualification being
                      claimed.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Registration
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Request the registration number and issuing council or
                      board.
                    </li>
                    <li>
                      Verify the record with that authority. The{" "}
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
                  <h3 className="mb-3 font-semibold text-gray-900">Identity</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Confirm that the verified person is the one who will
                      assess you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Safety</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Do not proceed if you are told to stop prescribed
                      medicines without discussion with your treating medical
                      team.
                    </li>
                    <li>
                      Pause if a cure is guaranteed before proper assessment.
                    </li>
                    <li>
                      If an essential detail cannot be verified, resolve it
                      before choosing, even if online ratings are high.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 2: Compare Relevant Experience Carefully
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ask what kinds of concerns the doctor commonly assesses.
                </li>
                <li>Ask when a patient with your concern would need referral.</li>
                <li>
                  Distinguish a stated area of interest from a recognised
                  specialist qualification.
                </li>
                <li>
                  Do not assume that more years in practice automatically means
                  a better fit.
                </li>
                <li>
                  Ask how your age, other illnesses and current medicines could
                  affect advice.
                </li>
                <li>
                  Avoid relying on claimed success percentages unless their
                  source and meaning are clear.
                </li>
                <li>
                  Even relevant experience cannot predict an individual result.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 3: Test the Quality of Communication
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Notice whether you can describe your concern without being
                  rushed past important details.
                </li>
                <li>
                  Ask the doctor to explain the assessment in everyday language.
                </li>
                <li>
                  Check whether questions about side effects and alternatives
                  receive direct answers.
                </li>
                <li>
                  Ask what remains uncertain and what information is still
                  needed.
                </li>
                <li>
                  See whether your preferences, routine and practical
                  difficulties are considered.
                </li>
                <li>Make sure instructions are specific enough to follow.</li>
                <li>
                  A pleasant conversation is helpful, but it should accompany
                  careful and safe advice.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step 4: Compare the Proposed Plan
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Purpose</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask what each medicine, diet change or therapy is intended
                      to support.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Safety</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask about risks, interactions, situations to avoid and
                      warning signs.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Review</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask how progress will be checked and when the plan should
                      be reconsidered.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Alternatives
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask whether there are other reasonable options and when
                      another medical opinion is needed.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Commitment
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Find out which parts are essential, which are optional and
                      what happens if the routine is difficult to follow.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A longer list of medicines or therapies does not
                      necessarily mean a better plan.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Does Your Situation Change the Comparison?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Several current medicines:
                  </span>{" "}
                  Give priority to a careful review of interactions and clear
                  coordination with your treating medical team.
                </li>
                <li>
                  <span className="font-semibold">An older patient:</span>{" "}
                  Check whether instructions suit memory, swallowing, walking
                  and caregiver needs.
                </li>
                <li>
                  <span className="font-semibold">
                    Pregnancy or breastfeeding:
                  </span>{" "}
                  Ask specifically about safety before accepting any medicine or
                  therapy.
                </li>
                <li>
                  <span className="font-semibold">A child:</span> Confirm that
                  the practitioner assesses children and that a parent or
                  guardian can take part.
                </li>
                <li>
                  <span className="font-semibold">Serious illness:</span> Keep
                  specialist care in place and ask exactly how any supportive
                  advice fits with it.
                </li>
                <li>
                  <span className="font-semibold">A distant follow-up:</span>{" "}
                  Ask which reviews need an in-person visit and whom to contact
                  between visits.
                </li>
                <li>
                  Recheck your scorecard if your health, medicines or practical
                  needs change.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Use This Rampur Doctor Comparison Scorecard
              </h2>


              <p className="mb-4 text-gray-700">
                Compare up to three options. Mark each item Yes, No or Not
                confirmed.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Must pass: Identity, qualification and registration verified.
                </li>
                <li>
                  Must pass: Allergies, illnesses and current medicines
                  considered.
                </li>
                <li>Must pass: No guaranteed cure or unsafe advice.</li>
                <li>Fit: Relevant scope of practice discussed.</li>
                <li>Communication: Explanation and next step understood.</li>
                <li>Medicines: Names and instructions provided clearly.</li>
                <li>Referral: Limits and need for other care discussed.</li>
                <li>Cost: Expected charges explained as far as they are known.</li>
                <li>Follow-up: Review and contact process clear.</li>
                <li>Access: Branch, timing and travel workable.</li>
                <li>
                  Resolve every must-pass item first. Do not offset a safety
                  concern with good points elsewhere.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Look Beyond Ratings and Recommendations
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Online reviews may describe waiting time, communication or
                  billing, but they do not verify clinical ability.
                </li>
                <li>
                  A family recommendation can help you create a shortlist, not
                  make a diagnosis.
                </li>
                <li>
                  Check whether a directory result is sponsored and whether the
                  profile is current.
                </li>
                <li>
                  Confirm that it refers to the correct person and to Rampur in
                  Uttar Pradesh.
                </li>
                <li>
                  Be careful with videos or testimonials that suggest everyone
                  will have the same result.
                </li>
                <li>
                  Compare each recommendation with your must-pass checks and
                  individual needs.
                </li>
                <li>
                  Never copy another patient's prescription, even if the
                  symptoms sound similar.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Compare Costs Without Choosing Only by Price
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Ask about the first consultation and follow-up fees.</li>
                <li>
                  Check likely medicine, testing and therapy charges separately.
                </li>
                <li>Ask how many days a medicine supply covers.</li>
                <li>Include travel, food and an attendant's expenses.</li>
                <li>
                  Understand package inclusions, exclusions and cancellation
                  conditions before payment.
                </li>
                <li>
                  A higher price does not prove higher quality, and a low first
                  visit does not show the total cost.
                </li>
                <li>
                  Ask what can be estimated now and what may change after
                  assessment.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Seek a Second Opinion?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The diagnosis, purpose of treatment or next step remains
                  unclear.
                </li>
                <li>
                  Advice conflicts with instructions from your treating medical
                  team.
                </li>
                <li>
                  You are asked to delay a recommended investigation or
                  procedure.
                </li>
                <li>
                  Symptoms are worsening, or an unexpected reaction occurs.
                  Urgent symptoms need immediate care.
                </li>
                <li>
                  A costly or lengthy plan is presented without clear review
                  points.
                </li>
                <li>
                  You feel pressured to decide before important questions are
                  answered.
                </li>
                <li>
                  Take relevant reports and a medicine list, and obtain advice
                  from an appropriately qualified professional.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Review Your Choice After the First Visit?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Write down whether your main questions were answered.</li>
                <li>
                  Compare the instructions you received with your current
                  prescriptions and ask about any conflict.
                </li>
                <li>
                  Check that you know when to return and which symptoms need
                  prompt attention.
                </li>
                <li>
                  Note whether charges matched the information shared with you,
                  and ask about any difference.
                </li>
                <li>
                  Tell the practitioner if the routine is difficult, instead of
                  silently skipping parts of it.
                </li>
                <li>
                  You may reconsider your choice if concerns remain. Seek safe
                  guidance before changing medicines, and keep copies of your
                  records.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Questions Help You Make the Final Choice?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Have I verified the person responsible for my consultation?</li>
                <li>Do I understand why this care option is being suggested?</li>
                <li>
                  Do I know its limits, possible risks and the signs that need
                  action?
                </li>
                <li>Has my current treatment been considered?</li>
                <li>
                  Can I follow the instructions and afford the expected visits?
                </li>
                <li>Do I know when progress will be reviewed?</li>
                <li>
                  Can I ask further questions without being pressured to buy?
                </li>
                <li>
                  If any important answer is missing, ask again before
                  committing.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Consider Balprada Using the Same Checks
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
                  These listings do not prove that it is the best option for
                  every patient.
                </li>
                <li>
                  Ask who will assess you and verify that person's
                  qualification and registration.
                </li>
                <li>
                  Explore the{" "}
                  <Link
                    href="https://www.balpradaindia.com/treatments"
                    className="text-blue-700 underline"
                  >
                    treatment areas
                  </Link>{" "}
                  and confirm that your concern can be addressed.
                </li>
                <li>
                  Cancer supportive care must not replace or delay oncology
                  treatment.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can Rampur Patients Contact and Visit Balprada?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Prepare Your Enquiry
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Share your main concern, preferred branch and possible
                      visit dates.
                    </li>
                    <li>
                      Keep prescriptions, reports, medicines and symptom notes
                      ready.
                    </li>
                    <li>
                      Use the{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        appointment page
                      </Link>
                      , or call or WhatsApp 8126364606.
                    </li>
                  </ul>
                </div>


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
                      Call 9410447000 to confirm availability before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Before Travelling
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Confirm your date, branch, arrival time and the person you
                      will consult.
                    </li>
                    <li>
                      Free OPD consultation is announced for the 15th of every
                      month, 10:00 AM to 2:00 PM. Confirm arrangements and do
                      not assume other services are free.
                    </li>
                    <li>
                      A submitted request should not be treated as confirmed
                      until you check with the team.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Stop Comparing and Seek Urgent Care?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Go to the nearest hospital for chest pain, severe breathing
                  difficulty, fainting, heavy bleeding, seizures or sudden
                  weakness.
                </li>
                <li>
                  Do not delay emergency care while checking reviews or
                  arranging an Ayurvedic consultation.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Make Your Choice and Take the Next Step
              </h2>


              <p className="mb-6 text-black">
                Verify essential details, review unanswered questions and
                choose according to your needs.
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
                FAQs About Choosing an Ayurvedic Doctor in Rampur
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