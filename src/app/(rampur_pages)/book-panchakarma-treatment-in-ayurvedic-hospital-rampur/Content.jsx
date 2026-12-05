import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function BookPanchakarmaRampur() {
  const faqs = [
    {
      q: "Q1. Can I book Panchakarma at a hospital in Rampur city?",
      a: "Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q2. What is the fastest way to book?",
      a: "Calling 8126364606 or sending a WhatsApp message is usually quickest, though the website does not state a response time.",
    },
    {
      q: "Q3. Can I book Panchakarma without a consultation?",
      a: "Panchakarma at Balprada is planned alongside Ayurvedic consultation and is doctor-guided, so a consultation comes first.",
    },
    {
      q: "Q4. Do I need to pay to see the doctor?",
      a: "The free OPD is held on the 15th of every month. For other days, please ask about the fee when you book.",
    },
    {
      q: "Q5. Can I walk in without an appointment?",
      a: "The website advises connecting by phone or WhatsApp before visiting, so please call first.",
    },
    {
      q: "Q6. How many visits will I need?",
      a: "It depends on your assessment. The doctor decides the plan.",
    },
    {
      q: "Q7. Should I stop my medicines before booking?",
      a: "No, not on your own. Tell the vaidya about all your medicines and discuss changes with your treating doctor.",
    },
    {
      q: "Q8. What if I need to change my appointment?",
      a: "The website does not describe a rescheduling policy, so please call the branch as soon as possible if your plans change.",
    },
    {
      q: "Q9. Will I get a confirmation?",
      a: "The website does not describe a confirmation process. The team can guide you on timing and the next step, so follow up by phone if you have not heard back.",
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
                Book Panchakarma Treatment in an Ayurvedic Hospital for Rampur
                Patients
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are ready to book Panchakarma treatment and you live
                  in Rampur, this page is meant to get you from intention to
                  appointment with as little confusion as possible.
                </li>
                <li>
                  It explains what you are actually booking, the ways you can
                  reach Balprada Ayurvedic Hospital &amp; Research Center, which
                  branch to choose, and what to have ready so that your first
                  visit is useful.
                </li>
                <li>
                  Balprada's centres are in neighbouring Moradabad
                  district, and patients from Rampur are welcome.
                </li>
                <li>
                  Balprada plans its Panchakarma therapies to support
                  cleansing, balance and recovery according to individual
                  assessment.
                </li>
                <li>
                  You can call 8126364606, message on WhatsApp, or send an
                  appointment request today. More details are on the{" "}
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
                What You Are Actually Booking
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  When you book Panchakarma at an Ayurvedic hospital, you are
                  booking the beginning of a process, not a fixed treatment
                  slot.
                </li>
                <li>
                  The first step is a consultation with a vaidya, who listens
                  to your concerns, reviews your reports and decides whether
                  Panchakarma is suitable.
                </li>
                <li>
                  Panchakarma at Balprada works alongside Ayurvedic
                  consultation, and planning is doctor-guided.
                </li>
                <li>
                  So your appointment request is really a request to meet the
                  doctor and discuss Panchakarma. If it suits you, the plan
                  follows from there.
                </li>
                <li>
                  This is a good thing for you as a patient. It means the
                  treatment is chosen for your condition and not sold as a
                  package.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Is Panchakarma Right for You? A Quick Check Before You Book
              </h2>


              <p className="mb-4 text-gray-700">
                You do not have to be certain before you book, but a few honest
                questions can help you prepare:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Am I looking for a long-term plan rather than a one-time fix?
                  Panchakarma suits the first mindset better.
                </li>
                <li>
                  Can I commit to the preparation, diet and recovery the doctor
                  advises?
                </li>
                <li>
                  Am I willing to travel for more than one visit if the doctor
                  recommends it?
                </li>
                <li>
                  Have I told my regular doctor that I am considering Ayurvedic
                  care?
                </li>
                <li>
                  If you answered yes to most of these, you are likely ready
                  for a consultation. If not, the free OPD may be a lighter
                  first step.
                </li>
              </ul>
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
                  Moradabad, on Delhi Road.
                </li>
                <li>
                  Both are in the district that borders Rampur. Directions are
                  on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    contact page
                  </Link>
                  .
                </li>
                <li>
                  Please keep this in mind while planning, because you will
                  need to travel. A short phone call before you leave can save
                  you a wasted trip.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ways to Book Your Panchakarma Consultation
              </h2>


              <p className="mb-4 text-gray-700">
                Pick the option that suits you best.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Send an appointment request online:
                  </span>{" "}
                  The form asks for patient details, a preferred branch and a
                  health concern, and then you submit your request. This works
                  well if you prefer to write down your concern calmly. It is
                  available on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/appointment"
                    className="text-blue-700 underline"
                  >
                    appointment page
                  </Link>
                  .
                </li>
                <li>
                  <span className="font-semibold">Message on WhatsApp:</span>{" "}
                  Use the WhatsApp appointment link or write to 8126364606. It
                  is convenient if you want to share a few details or ask a
                  quick question first.
                </li>
                <li>
                  <span className="font-semibold">Call the Main Branch:</span>{" "}
                  Phone 8126364606 during consultation hours.
                </li>
                <li>
                  <span className="font-semibold">
                    Call the Moradabad Branch:
                  </span>{" "}
                  Phone 9410447000, especially if you plan to visit on a
                  Sunday.
                </li>
                <li>
                  <span className="font-semibold">Email:</span> Write to
                  balpradaindia@gmail.com.
                </li>
                <li>
                  The appointment page says patients can connect through phone
                  or WhatsApp before visiting. Please do so rather than
                  arriving without notice.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Choosing the Right Branch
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
                    <li>Open daily, 10:00 AM to 2:00 PM.</li>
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
                      calling before visiting to confirm availability.
                    </li>
                    <li>Phone: 9410447000</li>
                    <li>
                      Timings are listed on the{" "}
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
                      Panchakarma procedures, so this is the first thing to ask
                      when you book. Your choice may depend on where the vaidya
                      sits for your plan and which day suits you.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                A Simple Booking Checklist
              </h2>


              <p className="mb-4 text-gray-700">
                Have these ready before you contact the team:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The patient's name, age and a short description of the
                  health concern
                </li>
                <li>Your preferred branch and day</li>
                <li>Previous prescriptions and recent reports</li>
                <li>A list of current medicines</li>
                <li>A note on mobility concerns, if any</li>
                <li>A phone number where the team can reach you</li>
                <li>
                  Being prepared helps the team guide you quickly, and it helps
                  the doctor make better decisions at the consultation.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Say When You Book
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Be clear about Panchakarma at the very start. For example,
                  you might say that you live in Rampur, that you want to
                  consult a vaidya about Panchakarma for a specific concern,
                  and that you would like to know the available days and the
                  right branch.
                </li>
                <li>
                  If you use the online form, choose the health concern closest
                  to yours, or Other if none fits, and mention Panchakarma when
                  the team contacts you.
                </li>
                <li>
                  The page says the team can guide you with consultation timing
                  and the next step.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Information the Doctor Will Need
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Patients are asked to share existing conditions, current
                  medicines and mobility concerns before starting. Be thorough
                  and honest.
                </li>
                <li>
                  This protects you, because Panchakarma is not suitable for
                  everyone, and some people need other care first.
                </li>
                <li>
                  If you take medicines for kidney disease, diabetes, blood
                  pressure, a heart condition or cancer, do not stop them on
                  your own. Discuss any change with your treating doctor.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Booking for a Parent or Family Member
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Many Rampur patients book on behalf of an older parent or a
                  spouse. If you are doing this, please keep a few things in
                  mind.
                </li>
                <li>
                  Share the patient's full history, including every
                  medicine they take, because the doctor will rely on it.
                </li>
                <li>
                  Plan the journey around the patient's comfort, since
                  travel to Bilari or New Moradabad can be tiring for someone
                  who is weak or has limited mobility.
                </li>
                <li>
                  Mention mobility concerns when you book so that the team can
                  guide you.
                </li>
                <li>
                  Ideally, the patient should attend the consultation in
                  person, because the vaidya needs to assess them.
                </li>
                <li>
                  Bring a second family member so that one person can handle
                  paperwork while the other stays with the patient.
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
                    1. The Team Gets in Touch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      They guide you on consultation timing and the next step.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. You Confirm the Branch, Day and Time
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>A quick call is the safest way to confirm.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. You Attend the Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The vaidya assesses you and tells you whether
                      Panchakarma suits you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. A Plan Is Explained, if Suitable
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The programme is explained and coordinated with your
                      wider treatment plan.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Recovery and Follow-Up
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada includes recovery support, and your progress is
                      reviewed over time.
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
                  Balprada holds a free OPD on the 15th of every month.
                </li>
                <li>
                  If you are unsure whether to proceed with Panchakarma, this
                  is a useful way to meet a vaidya first.
                </li>
                <li>
                  The website does not state which branch hosts it, so call to
                  confirm, and expect more people than usual.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Supportive Care You May Be Offered
              </h2>


              <p className="mb-6 text-gray-700">
                Panchakarma is rarely the only part of a plan. Balprada's
                other facilities include:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Yoga and Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Breath and posture practice, with support for stress and
                      sleep.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Naturopathy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Natural, lifestyle-based methods, including detox support
                      and lifestyle correction.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Physiotherapy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mobility assessment, guided rehabilitation, and strength
                      and recovery support.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Pathology Lab
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Blood, urine and other diagnostic tests to help doctors
                      review your health.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Practical Tips for Rampur Patients
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Call a day ahead:</span>{" "}
                  Confirm that the vaidya is available.
                </li>
                <li>
                  <span className="font-semibold">
                    Arrive early in the window:
                  </span>{" "}
                  Consultation runs from 10:00 AM to 2:00 PM, so avoid leaving
                  it to the last hour.
                </li>
                <li>
                  <span className="font-semibold">
                    Bring a family member:
                  </span>{" "}
                  Especially for older patients, someone who knows the history
                  is helpful.
                </li>
                <li>
                  <span className="font-semibold">Keep reports in order:</span>{" "}
                  One folder, in date order.
                </li>
                <li>
                  <span className="font-semibold">
                    Ask about cost and duration:
                  </span>{" "}
                  The website does not publish prices or durations, so confirm
                  both on the phone.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Common Booking Mistakes to Avoid
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Arriving without calling first</li>
                <li>Forgetting your reports</li>
                <li>Not mentioning Panchakarma at the time of booking</li>
                <li>Hiding existing conditions or medicines</li>
                <li>
                  Expecting a fixed price or duration from the website, which
                  publishes neither
                </li>
                <li>Stopping regular medicines on your own</li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Families Choose Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Doctor-guided planning rather than a fixed package</li>
                <li>
                  Panchakarma coordinated with consultation, diet and follow-up
                </li>
                <li>In-house herbal medicines</li>
                <li>A calm, ashram-based setting</li>
                <li>A free monthly OPD</li>
                <li>Care that has continued since 1991, rooted in seva</li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Panchakarma Consultation at Balprada
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center
                today — call, message on WhatsApp or send an appointment
                request to plan your visit from Rampur.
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