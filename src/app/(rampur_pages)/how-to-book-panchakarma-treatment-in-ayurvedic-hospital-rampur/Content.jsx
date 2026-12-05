import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function HowToBookPanchakarmaRampur() {
  const faqs = [
    {
      q: "Q1. Can I book Panchakarma treatment in Rampur city?",
      a: "No. Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q2. Can I book Panchakarma online directly?",
      a: "You can send an appointment request online, by WhatsApp or by phone. Panchakarma itself is planned after consultation, so tell the team you want to discuss it.",
    },
    {
      q: "Q3. Do I need a consultation before Panchakarma?",
      a: "Yes. Panchakarma at Balprada is planned alongside Ayurvedic consultation and is doctor-guided.",
    },
    {
      q: "Q4. Can I just walk in?",
      a: "The website advises connecting by phone or WhatsApp before visiting, so please call first.",
    },
    {
      q: "Q5. How soon will I get a reply?",
      a: "The website does not state a response time. If you do not hear back, call the branch directly.",
    },
    {
      q: "Q6. How much does it cost?",
      a: "Costs are not published on the website. Please call 8126364606 or 9410447000 to ask.",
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
                How to Book Panchakarma Treatment for Rampur Patients: A
                Step-by-Step Guide
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Booking Panchakarma is not like booking a spa session. It
                  begins with a doctor's assessment, and you may need to
                  plan travel, timing and follow-up.
                </li>
                <li>
                  If you are in Rampur and want to book Panchakarma treatment
                  at an Ayurvedic hospital, this guide explains each step so
                  that your first contact is smooth.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has its
                  centres in neighbouring Moradabad district, and patients from
                  Rampur are welcome.
                </li>
                <li>
                  Balprada plans its Panchakarma therapies to support
                  cleansing, balance and recovery according to individual
                  assessment.
                </li>
                <li>
                  To start, call 8126364606 or send an appointment request. You
                  can also read about the programme on the{" "}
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
                First, Know Where Care Is Available
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. The Main
                  Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and the Moradabad Branch is at F-19, Sector-13, New
                  Moradabad, on Delhi Road.
                </li>
                <li>
                  Both are in the district next to Rampur, so you will need to
                  travel for your visit. Planning for that now will save you
                  time later.
                </li>
                <li>
                  Branch details are also listed on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/appointment"
                    className="text-blue-700 underline"
                  >
                    appointment page
                  </Link>
                  .
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Before You Book: Panchakarma Starts With a Consultation
              </h2>


              <p className="mb-4 text-gray-700">
                You cannot simply choose Panchakarma from a menu. Three points
                explain why:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    A doctor decides if it suits you:
                  </span>{" "}
                  How often Panchakarma is done and whether it is suitable are
                  decided after individual assessment. Two people with similar
                  complaints may receive very different advice.
                </li>
                <li>
                  <span className="font-semibold">
                    Planning is doctor-guided:
                  </span>{" "}
                  Panchakarma works alongside Ayurvedic consultation, and the
                  team explains the programme and coordinates it with the wider
                  treatment plan.
                </li>
                <li>
                  <span className="font-semibold">
                    Your information matters:
                  </span>{" "}
                  Patients are asked to share existing conditions, current
                  medicines and mobility concerns before starting. Keep this
                  information ready when you book.
                </li>
                <li>
                  So your booking is really a request for a consultation where
                  Panchakarma can be discussed. If the doctor considers it
                  suitable, the plan follows from there.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Four Ways to Book
              </h2>


              <p className="mb-4 text-gray-700">
                Choose whichever is easiest for you:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Online appointment form:
                  </span>{" "}
                  The form asks for patient details, a preferred branch (Main
                  Branch or Moradabad Branch) and a health concern, and then
                  you submit your request. It is available on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/appointment"
                    className="text-blue-700 underline"
                  >
                    appointment page
                  </Link>
                  .
                </li>
                <li>
                  <span className="font-semibold">WhatsApp:</span> Use the
                  WhatsApp appointment link, or message 8126364606. This is
                  convenient if you want to attach your reports or explain your
                  concern in your own words.
                </li>
                <li>
                  <span className="font-semibold">Phone:</span> Call 8126364606
                  for the Main Branch or 9410447000 for the Moradabad Branch.
                </li>
                <li>
                  <span className="font-semibold">Email:</span> Write to
                  balpradaindia@gmail.com.
                </li>
                <li>
                  The appointment page says patients can connect through phone
                  or WhatsApp before visiting. Please do the same rather than
                  arriving unannounced.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step-by-Step: How to Book Panchakarma Treatment
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 1: Decide Which Branch Suits You
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>See the branch section below. If you are unsure, call and ask.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 2: Gather Your Information
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Keep your previous prescriptions, recent reports, current
                      medicines and a short note on your symptoms ready.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 3: Send Your Request or Call
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Use the online form, WhatsApp or phone.
                    </li>
                    <li>
                      When you reach out, say clearly that you want to ask
                      about Panchakarma.
                    </li>
                    <li>
                      On the form, choose the health concern closest to yours,
                      or Other if none fits, and mention Panchakarma when the
                      team contacts you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 4: Wait for Guidance From the Team
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The page says the team can guide you with consultation
                      timing and the next step. If you have not heard back,
                      follow up by phone.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 5: Confirm the Branch, Day and Time
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Call to confirm where and when the vaidya is available,
                      especially if you plan a Sunday visit.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 6: Attend the Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The vaidya assesses you and decides whether Panchakarma
                      suits you and, if so, how to plan it.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Branch Should You Choose?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </li>
                    <li>It is open daily, 10:00 AM to 2:00 PM.</li>
                    <li>Phone and WhatsApp: 8126364606</li>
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
                    <li>
                      A vaidya is available on Sundays, and the page advises
                      you to call before visiting to confirm availability.
                    </li>
                    <li>Phone: 9410447000</li>
                    <li>
                      More timings are listed on the{" "}
                      <Link
                        href="https://www.balpradaindia.com/opd"
                        className="text-blue-700 underline"
                      >
                        OPD page
                      </Link>
                      .
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The website does not say which branch carries out
                      Panchakarma procedures, so please ask when you call. This
                      is the single most useful question to ask before
                      travelling from Rampur.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Free OPD on the 15th
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada offers a free OPD on the 15th of every month.
                </li>
                <li>
                  If you are unsure whether Panchakarma is right for you, this
                  can be a no-cost way to meet a vaidya first.
                </li>
                <li>
                  The website does not say which branch hosts it, so call ahead
                  to confirm, and expect it to be busier than other days. More
                  details are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/opd"
                    className="text-blue-700 underline"
                  >
                    OPD page
                  </Link>
                  .
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Bring to Your Appointment
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent test reports and scans</li>
                <li>A list of every medicine you take</li>
                <li>Notes on your symptoms and how long you have had them</li>
                <li>A short description of your diet and routine</li>
                <li>Details of any mobility problems</li>
                <li>
                  Bring a family member who knows your history, especially if
                  the patient is elderly, and keep reports in one folder in
                  date order.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens After You Book
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The vaidya listens, reviews your reports and decides
                      whether Panchakarma is suitable.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. A Plan, if Suitable
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      If the doctor recommends Panchakarma, it is planned as
                      part of your wider treatment and explained to you before
                      it begins.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Recovery and Follow-Up
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Recovery support and review follow, and the plan may be
                      adjusted as your progress is reviewed.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      If Panchakarma is not suitable for you right now, the
                      doctor may suggest other care first. That is a normal
                      result of a good consultation, not a failed booking.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask When You Call
              </h2>


              <p className="mb-4 text-gray-700">
                Practical questions make your trip worthwhile. Consider asking:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Which branch will carry out my planned therapy?</li>
                <li>
                  Is Panchakarma likely to suit my condition, or should I
                  consult first?
                </li>
                <li>How many visits might I need, and over what period?</li>
                <li>
                  Will I need to stay near the centre, or can I travel for each
                  visit?
                </li>
                <li>What is the approximate cost?</li>
                <li>What should I do about my current medicines?</li>
                <li>
                  The website does not publish costs, durations or stay
                  arrangements, so these are best confirmed directly with the
                  team.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Tips for Rampur Patients
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Call a day ahead:</span>{" "}
                  Confirm availability before you set out.
                </li>
                <li>
                  <span className="font-semibold">
                    Arrive early in the window:
                  </span>{" "}
                  Consultation runs 10:00 AM to 2:00 PM, so do not leave your
                  visit for the last hour.
                </li>
                <li>
                  <span className="font-semibold">Plan for the 15th:</span>{" "}
                  Expect a larger crowd on the free OPD day.
                </li>
                <li>
                  <span className="font-semibold">
                    Do not stop prescribed medicines:
                  </span>{" "}
                  Discuss any change with your treating doctor. This matters
                  especially for kidney disease, diabetes, blood pressure,
                  heart conditions and cancer.
                </li>
              </ul>
            </section>


           

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Panchakarma Consultation at Balprada
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                request an appointment, confirm the branch and vaidya
                availability, and discuss Panchakarma before you travel from
                Rampur.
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