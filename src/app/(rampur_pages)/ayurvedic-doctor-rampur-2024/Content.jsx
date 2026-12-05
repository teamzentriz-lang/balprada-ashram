import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicDoctorRampur2024() {
  const faqs = [
    {
      q: "Q1. Is there a Balprada clinic in Rampur?",
      a: "No. Balprada has a Main Branch near Bilari and a Moradabad Branch.",
    },
    {
      q: "Q2. Is this information current for 2024?",
      a: "It reflects the website as checked on 3 December 2026. Confirm by phone before visiting.",
    },
    {
      q: "Q3. What are the consultation hours?",
      a: "10:00 AM to 2:00 PM. Call before visiting.",
    },
    {
      q: "Q4. Is any consultation free?",
      a: "Free OPD consultation is available on the 15th of every month.",
    },
    {
      q: "Q5. How do I book?",
      a: "Use the online form, phone or WhatsApp on 8126364606.",
    },
    {
      q: "Q6. What should I bring?",
      a: "Reports, prescriptions, a medicine list and a note of your symptoms.",
    },
    {
      q: "Q7. Does Balprada guarantee results?",
      a: "No. The Terms state specific results are not guaranteed.",
    },
    {
      q: "Q8. Should I stop my regular medicines?",
      a: "No. Continue them unless your treating doctor advises a change.",
    },
  ];


  return (
    <main className="bg-white">
      <Banner />


      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Doctor Rampur: What This Guide Covers
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  People in Rampur who search for an Ayurvedic doctor often add
                  a year to the search, such as 2024, hoping for current
                  details.
                </li>
                <li>
                  This page reflects what Balprada's website states as of
                  3 December 2026, not details from an earlier year.
                </li>
                <li>Balprada has no branch in Rampur.</li>
                <li>
                  Patients from Rampur can consult at the Main Branch near
                  Bilari or at the Moradabad Branch.
                </li>
                <li>
                  The site publishes no fees, response times or ratings summary
                  beyond what is listed below.
                </li>
                <li>
                  This guide helps you check what is current before you travel.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Looking for 2024 Information?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Clinic details can change from one year to the next.</li>
                <li>
                  Timings, phone numbers, branch availability and offers should
                  be rechecked before every visit.
                </li>
                <li>The details below were checked on 3 December 2026.</li>
                <li>
                  If you saved older details from 2024, confirm them by phone
                  first.
                </li>
                <li>
                  Balprada's Terms and Privacy pages were most recently
                  shown as updated on 20 August 2026.
                </li>
                <li>
                  Treat any older listing or printed note as unconfirmed until
                  the team confirms it.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada at a Glance
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Founded in 1991, and described on the site as
                  &quot;35 years&quot; of experience.
                </li>
                <li>
                  Care areas listed: kidney and urinary, liver and digestive,
                  cancer supportive care, heart and lifestyle, diabetes and
                  thyroid, and women's wellness.
                </li>
                <li>
                  Facilities listed: Panchakarma, yoga, naturopathy,
                  meditation, physiotherapy and a pathology lab.
                </li>
                <li>
                  Other offerings: in-house herbal medicines, an ashram and
                  organic food.
                </li>
                <li>
                  The site shows no awards, certifications or accreditation, so
                  none are claimed here.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Rampur Patients Can Consult
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415.
                    </li>
                    <li>Open daily during consultation hours.</li>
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
                      Consultation availability is listed on Sundays, and the
                      site asks visitors to call before visiting.
                    </li>
                    <li>Phone: 9410447000.</li>
                  </ul>
                </div>





                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Distances
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>The site gives no distance or travel time from Rampur.</li>
                    <li>Check a map and plan your own route.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Consultation Timings
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Consultation hours are 10:00 AM to 2:00 PM.</li>
                <li>The ashram and clinic are open seven days a week.</li>
                <li>Call before visiting, as the site advises.</li>
                <li>Arrive 15 minutes early, as the Terms page suggests.</li>
                <li>
                  Free OPD consultation is available on the 15th of every
                  month.
                </li>
                <li>
                  The site does not say whether the free OPD applies to both
                  branches.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What an Ayurvedic Consultation Usually Involves
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The site describes care as consultation, Ayurvedic medicines,
                  food discipline, supportive facilities and follow-up.
                </li>
                <li>
                  The team may review reports, symptoms, diet and your response
                  to medicines over time.
                </li>
                <li>The exact process depends on your condition.</li>
                <li>
                  Treat the first visit as an assessment, not a promise of any
                  result.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Topics You May Discuss
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Your main health concern and how long you have had it.</li>
                <li>Your daily routine and food habits.</li>
                <li>Medicines and supplements you already take.</li>
                <li>Previous test reports.</li>
                <li>Your goals for the visit.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Bring From Rampur
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions.</li>
                <li>Recent reports.</li>
                <li>A list of your current medicines.</li>
                <li>
                  A written note of symptoms and how long you have had them.
                </li>
                <li>Notes on your daily diet routine.</li>
                <li>A valid photo ID.</li>
                <li>
                  A family member if you find it hard to recall your history.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Health Concerns Balprada Lists
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and Urinary Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Kidney failure, kidney stones and swelling are listed.
                    </li>
                    <li>
                      Dialysis and prescribed medicines should continue unless
                      your treating doctor says otherwise.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and Digestive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Fatty liver, jaundice and weak digestion are listed.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Cancer Supportive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Described as supportive care for strength, recovery, diet
                      guidance and stress support.
                    </li>
                    <li>It is not a substitute for oncology treatment.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Heart and Lifestyle Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Blood pressure, diabetes and obesity are listed.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Diabetes and Thyroid Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Diabetes, hypothyroidism and hyperthyroidism are listed.
                    </li>
                    <li>Keep taking prescribed medicines, including insulin.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Women's Wellness
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Hormonal balance, menstrual health and weakness are
                      listed.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    7. Other Concerns
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The appointment form has an Other option for concerns not
                      listed above.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pathology Lab Support
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The site says the pathology lab offers blood, urine and other
                  diagnostic tests.
                </li>
                <li>The tests help the team review your health details.</li>
                <li>Lab timings and prices are not published.</li>
                <li>
                  The Diabetes Profile page advises fasting for 8 to 12 hours.
                </li>
                <li>
                  Ask which tests are needed before you come, so you do not
                  travel twice.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Book From Rampur
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Online Request
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Open the{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        online appointment request form
                      </Link>
                      .
                    </li>
                    <li>Enter your patient details.</li>
                    <li>Choose a preferred branch.</li>
                    <li>Select a health concern from the list.</li>
                    <li>Submit the request.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Phone or WhatsApp
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Call or message 8126364606 for the Main Branch.
                    </li>
                    <li>Call 9410447000 for the Moradabad Branch.</li>
                    <li>Say you are travelling from Rampur.</li>
                    <li>Ask the team to advise on timing and next steps.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What the Site Does Not Say
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>No confirmation method is stated.</li>
                <li>No response time is stated.</li>
                <li>No fees are published.</li>
                <li>
                  If you hear nothing after submitting the form, call.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Changes, Cancellation and Rescheduling
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The Terms page asks for cancellation or rescheduling requests
                  at least 24 hours in advance.
                </li>
                <li>Appointments depend on availability.</li>
                <li>The hospital may reschedule where necessary.</li>
                <li>
                  Keep your own note of the date and time you were given.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Planning Your Visit Step by Step
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Decide which branch suits you better.</li>
                <li>
                  Call to confirm that the branch is open for consultation that
                  day.
                </li>
                <li>
                  Ask whether the free OPD applies if you plan to come on the
                  15th.
                </li>
                <li>Ask about fees, medicines and tests.</li>
                <li>Gather your reports and medicine list.</li>
                <li>Plan your return journey in advance.</li>
                <li>Arrive early.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Checking If Any Listing Is Current
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Check the website address is balpradaindia.com.</li>
                <li>Compare phone numbers with the ones on this page.</li>
                <li>
                  Be careful of listings that show a Rampur branch, as none
                  exists.
                </li>
                <li>
                  Be careful of any page that quotes prices or offers the site
                  does not show.
                </li>
                <li>
                  Be careful of &quot;guaranteed cure&quot; language anywhere.
                </li>
                <li>
                  Report outdated listings to the team so they can be
                  corrected.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Judge Any Ayurvedic Doctor Listing
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Look for clear contact details and a real address.</li>
                <li>
                  Look for honest wording about what Ayurveda can and cannot
                  do.
                </li>
                <li>
                  Prefer clinics that ask about your history and current
                  medicines.
                </li>
                <li>Prefer clinics that explain follow-up.</li>
                <li>
                  Avoid clinics that discourage you from continuing prescribed
                  treatment.
                </li>
                <li>Avoid any claim that sounds too good to be true.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Staying Safe While Using Ayurvedic Care
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Do not stop prescribed medicines because of a website.</li>
                <li>
                  This includes insulin, blood pressure tablets, dialysis and
                  cancer treatment.
                </li>
                <li>
                  Tell your treating doctors about any Ayurvedic medicine you
                  plan to take.
                </li>
                <li>
                  Changes to prescribed medicines should be made only by the
                  treating doctor.
                </li>
                <li>Results are not guaranteed, as the Terms state.</li>
                <li>
                  The site states that its content is general information and
                  not medical advice.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When to Seek Urgent Medical Care
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Chest pain or pressure.</li>
                <li>Severe breathlessness.</li>
                <li>
                  Sudden weakness, slurred speech or facial drooping.
                </li>
                <li>Confusion or fainting.</li>
                <li>Heavy bleeding or severe pain.</li>
                <li>High fever that does not settle.</li>
                <li>
                  The site does not describe emergency or 24-hour services.
                </li>
                <li>
                  In an emergency, go to the nearest hospital or call emergency
                  services.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Supportive Facilities Listed on the Site
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Listed as one of Balprada's facilities.</li>
                    <li>
                      Whether it suits you is a matter for assessment, not
                      self-selection.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Yoga and Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Listed as supportive practices.</li>
                    <li>
                      Ask what is advised for your age and health condition.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Naturopathy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Listed among the facilities.</li>
                    <li>Ask how it fits with your medicines and routine.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Physiotherapy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Listed among the facilities.</li>
                    <li>Ask whether it is advised for your concern.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. A Note on Expectations
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The site does not state specific outcomes for these
                      services.
                    </li>
                    <li>
                      Treat them as supportive care alongside medical advice.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Travelling With Elderly or Unwell Family Members
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Call first to check that the branch is open that day.</li>
                <li>Ask how long the visit usually takes.</li>
                <li>Carry water, snacks and any regular medicines.</li>
                <li>Bring all reports in one folder.</li>
                <li>Keep a family member with them throughout.</li>
                <li>Plan rest stops on the way.</li>
                <li>Do not delay urgent medical care to make a trip.</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Planning Follow-Up From Rampur
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>The site says follow-up depends on your condition.</li>
                <li>
                  Ask at the end of the first visit when the next review is
                  suggested.
                </li>
                <li>
                  Ask whether a phone review is possible; the site does not
                  state this.
                </li>
                <li>
                  Keep a simple diary of symptoms, food and medicines.
                </li>
                <li>
                  Bring the diary and any new reports to the next visit.
                </li>
                <li>Tell the team about any other treatment you start.</li>
                <li>
                  Keep copies of every report and prescription you receive.
                </li>
                <li>
                  Share updates with your family doctor so your care stays
                  coordinated.
                </li>
                <li>
                  Call the branch if your symptoms change or worsen before the
                  next review.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask at the First Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>What do you understand my main concern to be?</li>
                <li>Which tests, if any, are advised and why?</li>
                <li>
                  How long should I try the suggested plan before a review?
                </li>
                <li>Which signs mean I should see a hospital instead?</li>
                <li>
                  How do I take my existing medicines alongside this plan?
                </li>
                <li>What costs should I expect for medicines and tests?</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Related Rampur Guides
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  For fees and what is published, see the Ayurvedic doctor fees
                  page.
                </li>
                <li>For booking steps, see the doctor appointment page.</li>
                <li>For contact details, see the contact page.</li>
                <li>
                  This page is the year-aware overview and points to the pages
                  above for detail.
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