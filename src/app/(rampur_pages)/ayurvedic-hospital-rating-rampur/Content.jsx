import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicHospitalRatingRampur() {
  const faqs = [
    {
      q: "Q1. Which Ayurvedic hospital has the best rating in Rampur?",
      a: "This guide names no winner. Scores can differ by platform and change over time.",
    },
    {
      q: "Q2. Does Balprada have a hospital in Rampur?",
      a: "Its website lists no Rampur branch. The listed branches are in Moradabad district.",
    },
    {
      q: "Q3. What is Balprada's overall rating?",
      a: "The reviewed website pages state no overall score. Check the current public listing and its source.",
    },
    {
      q: "Q4. Does a five-star review prove treatment quality?",
      a: "No. It reflects one reviewer's experience.",
    },
    {
      q: "Q5. Can reviews predict my result?",
      a: "No. Health conditions and outcomes vary.",
    },
    {
      q: "Q6. Is rating or registration more important?",
      a: "They answer different questions. Registration should be verified separately, whatever the score.",
    },
    {
      q: "Q7. How often should I check a rating?",
      a: "Check it again when you are ready to book, and read recent comments.",
    },
    {
      q: "Q8. What should I do after reading reviews?",
      a: "Contact the provider and confirm credentials, availability, charges and follow-up.",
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
                Ayurvedic Hospital Rating Rampur: How to Check Before You
                Choose
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  When you search &quot;Ayurvedic hospital rating Rampur,&quot;
                  you may want a quick way to decide which provider to trust.
                </li>
                <li>
                  A rating summarises scores from users of one platform. It is
                  not a medical assessment of the hospital.
                </li>
                <li>
                  It cannot show whether a provider is suitable or safe for
                  your health condition, or predict your result.
                </li>
                <li>
                  This guide explains how to read ratings and what else to
                  verify. It does not rank hospitals in Rampur.
                </li>
                <li>
                  It is published for Balprada Ayurvedic Hospital &amp;
                  Research Center, so we have an interest in your choice.
                </li>
                <li>
                  Balprada's website lists no Rampur branch. Its two
                  listed branches are in Moradabad district.
                </li>
              </ul>
            </section>





            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Is Balprada's Rating?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The Balprada website pages reviewed for this guide do not
                  state an overall hospital rating.
                </li>
                <li>
                  Its homepage has a Google reviews section showing selected
                  patient or visitor experiences.
                </li>
                <li>
                  The review cards we could view showed individual scores of
                  5.0.
                </li>
                <li>
                  A few individual scores are not an overall average, so they
                  do not show that Balprada is a &quot;5-star hospital.&quot;
                </li>
                <li>
                  The review section we checked did not link to a source Google
                  profile.
                </li>
                <li>
                  Before relying on a score, check the current listing on the
                  original platform and note the date.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Can You Check Hospital Reviews?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Map and Search Listings
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Search the full hospital name along with the branch
                      address.
                    </li>
                    <li>
                      Read the score together with the total number of ratings
                      and the dates of recent reviews.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Healthcare and Business Directories
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Check whether the listing is for a hospital, a clinic, a
                      pharmacy or an individual practice.
                    </li>
                    <li>
                      Look for sponsored labels and any explanation of how
                      results are ordered.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. The Hospital Website
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Website testimonials help you understand what the
                      provider chooses to share.
                    </li>
                    <li>
                      They are usually a selection, so do not treat them as the
                      complete picture.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. People You Know
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask about appointment handling, clarity of instructions
                      and follow-up.
                    </li>
                    <li>
                      Avoid assuming that a treatment that suited a relative
                      will suit you.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Read a Star Rating?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Check the Number of Ratings
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A high average based on very few ratings gives limited
                      information.
                    </li>
                    <li>
                      A larger number gives more feedback to read, but it still
                      does not prove medical quality.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Check How Recent the Reviews Are
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Services, staff, timings and processes can change.</li>
                    <li>
                      Give attention to recent comments, then see whether older
                      concerns keep appearing.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Look for Specific Details
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Useful comments describe the booking experience, waiting
                      time, cleanliness, communication or billing.
                    </li>
                    <li>
                      Very short praise or complaints may tell you little about
                      what happened.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Read Different Score Levels
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Do not read only the highest or lowest scores.</li>
                    <li>
                      Middle ratings may describe both strengths and areas for
                      improvement.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Notice Repeated Patterns
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Several similar concerns may be worth raising before you
                      visit.
                    </li>
                    <li>
                      A single comment is one account, not proof of a regular
                      problem.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Match the Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Confirm that the review refers to the branch you plan to
                      visit.
                    </li>
                    <li>
                      A comment about one location may not describe another.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Can Ratings Differ Between Platforms?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Each platform may have a different group of reviewers and its
                  own display or moderation rules.
                </li>
                <li>
                  One listing may be newer, incomplete or less frequently
                  updated than another.
                </li>
                <li>
                  Separate listings for different branches can show different
                  scores.
                </li>
                <li>
                  An old address or a duplicate profile may split feedback
                  across pages.
                </li>
                <li>
                  Check each score on its original page instead of relying on a
                  copied number or screenshot.
                </li>
                <li>
                  Do not simply average scores from different platforms,
                  because the number and type of ratings may differ.
                </li>
                <li>
                  If details conflict, confirm the address and phone number
                  through the official website.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Respond to a Negative Review?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Separate the facts described from strong language or general
                  opinions.
                </li>
                <li>
                  Check the date and whether the concern relates to your chosen
                  branch.
                </li>
                <li>
                  See whether a reply addresses the issue calmly without
                  revealing private patient information.
                </li>
                <li>
                  A reply gives only part of the picture, and no reply does not
                  prove the complaint is correct.
                </li>
                <li>
                  Turn the concern into a direct question. For a billing
                  complaint, ask how charges are explained before payment.
                </li>
                <li>
                  For a delay complaint, ask how appointment changes are
                  communicated.
                </li>
                <li>
                  Take serious safety concerns to the provider or relevant
                  authority for clarification before deciding.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Review Details Matter for Your Family?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Elderly patients:</span> Look
                  for comments about walking access, seating and help during
                  the visit, then confirm current arrangements.
                </li>
                <li>
                  <span className="font-semibold">Repeat visits:</span> Look
                  for feedback about follow-up communication and appointment
                  changes.
                </li>
                <li>
                  <span className="font-semibold">Travel from Rampur:</span>{" "}
                  Check comments about waiting time and whether timings were
                  clear.
                </li>
                <li>
                  <span className="font-semibold">Budget planning:</span>{" "}
                  Notice comments about billing clarity, but obtain current
                  charges directly.
                </li>
                <li>
                  <span className="font-semibold">Therapy visits:</span> Ask
                  about hygiene, suitability checks and instructions even if
                  reviews are positive.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Are the Warning Signs of Unreliable Reviews?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Many reviews use nearly identical wording.</li>
                <li>
                  A sudden group of similar ratings appears without useful
                  detail.
                </li>
                <li>
                  The text seems to describe a different business or city.
                </li>
                <li>A review promises that everyone will be cured.</li>
                <li>
                  It promotes a product, phone number or payment link instead
                  of describing an experience.
                </li>
                <li>A reward appears to be offered for positive feedback.</li>
                <li>
                  These signs justify more checking, but they do not by
                  themselves prove that a review is false.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Can Patient Reviews Show Treatment Results?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  A review is a personal account and may leave out diagnosis,
                  other treatment, reports or follow-up.
                </li>
                <li>
                  Two patients with similar symptoms may have different causes
                  and different outcomes.
                </li>
                <li>
                  Feeling better does not always show what caused the change.
                </li>
                <li>
                  Do not choose, stop or change medicine because of a review or
                  video story.
                </li>
                <li>
                  Balprada's terms state that outcomes vary and specific
                  results from Ayurvedic treatment are not guaranteed.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Verify Beyond the Rating?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Practitioner credentials:
                  </span>{" "}
                  Ask who will assess you, and verify qualification and
                  registration with the issuing authority.
                </li>
                <li>
                  <span className="font-semibold">
                    Registration and accreditation:
                  </span>{" "}
                  Ask which hospital registrations or accreditations apply.
                  Check any certificate for name, address and validity.
                </li>
                <li>
                  <span className="font-semibold">Assessment:</span> Ask
                  whether history, reports, allergies and current medicines
                  will be reviewed.
                </li>
                <li>
                  <span className="font-semibold">Medicine information:</span>{" "}
                  Ask about ingredients, dose, duration, side effects and
                  interactions.
                </li>
                <li>
                  <span className="font-semibold">Safety:</span> Find out how
                  referrals and urgent problems are handled.
                </li>
                <li>
                  <span className="font-semibold">Charges:</span> Ask about
                  consultation, medicines, tests and therapies separately.
                </li>
                <li>
                  <span className="font-semibold">Follow-up:</span> Confirm how
                  progress will be reviewed and whom to contact.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                A Simple Hospital Comparison Checklist
              </h2>


              <p className="mb-4 text-gray-700">
                Record these details for each provider on your shortlist:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Platform name, score, number of ratings and date checked</li>
                <li>Recurring positive comments and concerns</li>
                <li>Exact branch address and consultation timing</li>
                <li>Verified credentials and any confirmed accreditation</li>
                <li>Availability of the care you need</li>
                <li>Confirmed charges and follow-up arrangement</li>
                <li>
                  Do not directly compare scores from different platforms
                  without considering how many people rated each provider.
                </li>
                <li>
                  Write &quot;not confirmed&quot; where information is missing.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Does Balprada's Website Tell You?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center states that
                  it has operated since 1991.
                </li>
                <li>
                  Its approach includes consultation, Ayurvedic medicines, diet
                  and lifestyle guidance, and follow-up.
                </li>
                <li>
                  Listed care areas include kidney, liver, cancer supportive
                  care, heart and lifestyle, diabetes and thyroid, and
                  women's wellness.
                </li>
                <li>
                  Listed facilities include Panchakarma, yoga, naturopathy,
                  meditation, physiotherapy and pathology support.
                </li>
                <li>
                  The Balprada pages reviewed for this guide do not state any
                  hospital accreditation. Ask the team directly if this matters
                  to you.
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
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Questions Can You Ask Before Visiting?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Which branch is suitable for my concern?</li>
                <li>
                  Who will assess me, and how can I check their credentials?
                </li>
                <li>Which reports and medicines should I bring?</li>
                <li>What charges can you share in advance?</li>
                <li>Are there conditions that need referral elsewhere?</li>
                <li>
                  How is follow-up arranged for patients travelling from
                  Rampur?
                </li>
                <li>Where can I see your current public review listing?</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada Branch Details for Rampur Families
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
                      Call 9410447000 to confirm availability before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD Day
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Free OPD consultation is announced for the 15th of every
                      month, with consultation timing of 10:00 AM to 2:00 PM.
                    </li>
                    <li>
                      Do not assume medicines, tests or therapies are free.
                      Confirm arrangements before travelling.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should Rampur Families Confirm Before Travelling?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Confirm the branch address and whether consultation is
                  available on your chosen date.
                </li>
                <li>
                  A positive review does not confirm today's timings,
                  services or charges.
                </li>
                <li>Plan your route and return journey separately.</li>
                <li>
                  Carry previous prescriptions, recent reports and current
                  medicines.
                </li>
                <li>
                  Save the contact number and ask whom to inform if you are
                  delayed.
                </li>
                <li>
                  Ask whether the patient needs to attend in person and whether
                  an attendant should come along.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Share a Helpful and Responsible Review?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Write only about your own genuine experience, or clearly say
                  that you attended as a family member.
                </li>
                <li>Mention the branch and approximate time of the visit.</li>
                <li>
                  Describe communication, appointment handling, cleanliness,
                  billing and follow-up factually.
                </li>
                <li>
                  Do not post reports, phone numbers, addresses or another
                  patient's information.
                </li>
                <li>
                  Avoid advising readers to copy your medicines or stop their
                  treatment.
                </li>
                <li>
                  Update your review if your experience changes and the
                  platform allows it.
                </li>
                <li>
                  For a concern that needs action, contact the provider
                  directly and keep a record of your message.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Make an Informed Appointment Decision
              </h2>


              <p className="mb-6 text-black">
                Use ratings to prepare questions, then verify the important
                facts yourself. If Balprada meets your practical needs, request
                an appointment and confirm your visit before leaving Rampur.
              </p>


              <p className="mb-6 text-black">
                For chest pain, severe breathing difficulty, fainting, heavy
                bleeding or another emergency, go to the nearest hospital
                immediately.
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
                FAQs About Ayurvedic Hospital Ratings in Rampur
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