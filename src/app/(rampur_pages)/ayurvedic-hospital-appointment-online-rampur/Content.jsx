import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicHospitalAppointmentOnlineRampur() {
  const faqs = [
    {
      q: "Q1. Is there a Balprada hospital in Rampur?",
      a: "No Rampur branch is listed. The listed branches are in Moradabad district.",
    },
    {
      q: "Q2. Is my appointment confirmed after submission?",
      a: "Do not assume so. Check your date and time with the team.",
    },
    {
      q: "Q3. Can a family member book for the patient?",
      a: "Ask the team about booking on another person's behalf. Provide accurate patient details with permission.",
    },
    {
      q: "Q4. Is video consultation available?",
      a: "The pages reviewed do not describe it. Ask the team directly.",
    },
    {
      q: "Q5. Can I choose my preferred branch?",
      a: "Yes. The form offers Main Branch and Moradabad Branch as preferences.",
    },
    {
      q: "Q6. Is online booking available at night?",
      a: "The form is on the website, but night-time processing or response is not stated.",
    },
    {
      q: "Q7. Can I reschedule my visit?",
      a: "Send your request at least 24 hours in advance and confirm the new time.",
    },
    {
      q: "Q8. Is every appointment free?",
      a: "No such claim is made. Free OPD consultation is announced for the 15th of each month.",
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
                Ayurvedic Hospital Appointment Online for Rampur Patients
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you need an Ayurvedic hospital appointment online from
                  Rampur, you can send a request through Balprada's
                  website.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has no
                  Rampur branch listed. Its two listed branches are in
                  Moradabad district.
                </li>
                <li>
                  The online form helps you share your preferred branch and
                  health concern before planning your journey.
                </li>
                <li>
                  Treat your submission as an appointment request. Check your
                  date, time and availability with the team before travelling.
                </li>
                <li>
                  Booking a visit online is not the same as having an online or
                  video consultation. The pages reviewed for this guide do not
                  describe video consultation.
                </li>
              </ul>
            </section>



            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Keep Ready Before Booking?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Patient Information
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Keep the patient's basic details and a working phone
                      number nearby.
                    </li>
                    <li>
                      Decide who will receive calls or messages if a family
                      member is arranging the visit.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Health Information
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Write down the main concern and how long it has been
                      present.
                    </li>
                    <li>
                      List current medicines, allergies and previous major
                      illnesses or surgeries.
                    </li>
                    <li>Note your usual diet routine.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Medical Records
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Gather previous prescriptions and recent test reports.
                    </li>
                    <li>
                      Keep discharge summaries or scan reports ready, if
                      relevant.
                    </li>
                    <li>
                      Arrange papers by date so the latest results are easy to
                      find.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Visit Preferences
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Shortlist a few suitable dates and note when the patient
                      can travel.
                    </li>
                    <li>
                      Mention mobility needs or whether an attendant will come
                      along.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Book Online: Step by Step
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 1: Open the Appointment Page
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Visit the official{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        Balprada appointment page
                      </Link>
                      .
                    </li>
                    <li>
                      Check that the web address is balpradaindia.com before
                      entering personal details.
                    </li>
                    <li>
                      Use a stable internet connection and your own device
                      where possible.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 2: Enter Patient Details
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Fill in the details requested on the page.</li>
                    <li>
                      Check spellings and your phone number carefully, so the
                      team has correct information.
                    </li>
                    <li>
                      Enter information about the patient, not just the person
                      helping with the booking.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 3: Choose Your Preferred Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Select Main Branch or Moradabad Branch.</li>
                    <li>
                      Compare the addresses and listed availability before
                      choosing.
                    </li>
                    <li>
                      Do not select a branch only because its name sounds
                      familiar. Check the route your family will actually use.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 4: Select a Health Concern
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Choose the closest option from the list:</li>
                    <li>Kidney Care</li>
                    <li>Liver Care</li>
                    <li>Cancer Support</li>
                    <li>Heart Care</li>
                    <li>Diabetes &amp; Thyroid Care</li>
                    <li>Women's Health</li>
                    <li>Other</li>
                    <li>
                      Choosing Other does not confirm that care for every
                      condition is available. Ask the team before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 5: Submit the Request
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Review your information, then select Submit Request.</li>
                    <li>
                      Note the date, time, chosen branch and health concern for
                      your own record.
                    </li>
                    <li>
                      Avoid sending the same request repeatedly. If you are
                      unsure it went through, call the team.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 6: Confirm Your Visit
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The pages reviewed do not state a confirmation method or
                      response time.
                    </li>
                    <li>Call or WhatsApp to check that your request was received.</li>
                    <li>
                      Confirm the date, expected arrival time, branch and
                      consultation availability.
                    </li>
                    <li>Start your journey only after these details are clear.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What If You Are Unsure Which Health Concern to Select?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Do not try to diagnose the problem yourself just to fill in
                  the form.
                </li>
                <li>
                  If no option clearly fits, call or WhatsApp the team before
                  submitting, or select Other and then follow up.
                </li>
                <li>
                  Describe the main symptom, how long it has lasted and any
                  diagnosis already confirmed.
                </li>
                <li>
                  For more than one concern, ask which option to select and
                  mention the others when you confirm.
                </li>
                <li>
                  Review the listed{" "}
                  <Link
                    href="https://www.balpradaindia.com/treatments"
                    className="text-blue-700 underline"
                  >
                    treatment areas
                  </Link>{" "}
                  for context, but do not treat a category as proof that a
                  particular plan suits you.
                </li>
              </ul>
            </section>





            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Can You Write in a WhatsApp Booking Message?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Copy and complete this message: &quot;Namaste, I want to
                  request an appointment. Patient name: ___. We will travel
                  from Rampur.&quot;
                </li>
                <li>
                  &quot;Preferred branch: ___. Preferred date: ___. Main health
                  concern: ___.&quot;
                </li>
                <li>
                  &quot;Please confirm availability, arrival time and the
                  records we should bring.&quot;
                </li>
                <li>
                  Add only the information needed to arrange the visit at
                  first.
                </li>
                <li>Check the number before sending the message.</li>
                <li>
                  Ask how medical reports should be shared before sending
                  sensitive files.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Branch Should Rampur Patients Choose?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Address: Mohalla Vijaynagar, Village Bhidwari, P.O.
                      Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh
                      244415.
                    </li>
                    <li>Listed timing: Daily, 10:00 AM to 2:00 PM.</li>
                    <li>Phone: 8126364606.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Moradabad Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Address: F-19, Sector-13, New Moradabad, Delhi Road,
                      Moradabad, Uttar Pradesh 244001.
                    </li>
                    <li>
                      Availability: Sunday consultation availability is listed.
                      Call before visiting.
                    </li>
                    <li>Phone: 9410447000.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Before You Decide
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Confirm that the care or facility you need is available
                      at that branch.
                    </li>
                    <li>
                      Check your route, transport and return plan separately.
                    </li>
                    <li>
                      If you want to change branches, inform the team and
                      confirm the new arrangement.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Are the OPD Timings and Free OPD Details?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>The published OPD consultation timing is 10:00 AM to 2:00 PM.</li>
                <li>
                  The website says the ashram and clinic are open seven days a
                  week. Check branch-specific availability before visiting.
                </li>
                <li>
                  Free OPD consultation is announced for the 15th of every
                  month.
                </li>
                <li>
                  Ask which branch and arrangements apply on your chosen date.
                </li>
                <li>
                  Do not assume that medicines, pathology tests or therapies
                  are free.
                </li>
                <li>
                  The pages reviewed do not describe 24-hour or emergency
                  appointment booking.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Know About Appointment Terms?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Under Balprada's{" "}
                  <Link
                    href="https://www.balpradaindia.com/terms-conditions"
                    className="text-blue-700 underline"
                  >
                    Terms &amp; Conditions
                  </Link>
                  , website, phone and WhatsApp appointments depend on
                  consultation availability and may be rescheduled where
                  necessary.
                </li>
                <li>
                  The terms recommend arriving at least 15 minutes before your
                  scheduled OPD time.
                </li>
                <li>
                  Make cancellation or rescheduling requests at least 24 hours
                  in advance.
                </li>
                <li>
                  Ask the team how to send the request and retain a record of
                  your message.
                </li>
                <li>
                  Refunds, where applicable, are processed to the original
                  payment method within a reasonable timeframe.
                </li>
                <li>
                  Website users must be at least 18 or use the site under a
                  parent or guardian's supervision.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Is Online Payment Required to Book?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The appointment page reviewed does not state an advance
                  booking fee.
                </li>
                <li>
                  This does not mean that your consultation or other services
                  are free.
                </li>
                <li>
                  Ask about charges and accepted payment methods before your
                  visit.
                </li>
                <li>
                  The terms say payments must use methods made available on the
                  website or at hospital premises.
                </li>
                <li>
                  Verify any payment request through the listed phone numbers
                  before sending money.
                </li>
                <li>
                  Never share an OTP, card PIN, UPI PIN or banking password
                  with anyone to arrange a visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Is Your Personal Information Handled?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada's{" "}
                  <Link
                    href="https://www.balpradaindia.com/privacy-policy"
                    className="text-blue-700 underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  says information provided while booking may be collected.
                </li>
                <li>
                  It says health information is used to schedule and manage
                  consultations and provide treatment.
                </li>
                <li>
                  The policy says personal and health information is not sold
                  or rented.
                </li>
                <li>
                  It also describes certain sharing, including with people
                  involved in care and service providers.
                </li>
                <li>
                  You may ask to access or correct your information, subject to
                  applicable law. Deletion requests may be limited by legal and
                  medical record duties.
                </li>
                <li>
                  Read the full policy before submitting details, and contact
                  the team if you have questions.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What If Your Booking Does Not Go Through?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Check your internet connection and review the form for
                  missing or incorrect details.
                </li>
                <li>Refresh the page only after noting what you entered.</li>
                <li>
                  Try the phone or WhatsApp option if the form does not
                  respond.
                </li>
                <li>
                  Tell the team that you tried booking online, so they can
                  check before another request is created.
                </li>
                <li>
                  If your plans change, contact the team instead of simply
                  missing the visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Book for an Elderly Parent or Family Member
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Take the patient's permission and involve them in
                  choosing the date.
                </li>
                <li>
                  Enter the patient's details accurately and say who the
                  family contact is.
                </li>
                <li>
                  Tell the team about hearing, walking or communication
                  difficulties.
                </li>
                <li>
                  Ask whether the patient needs to attend in person and who may
                  accompany them.
                </li>
                <li>
                  For a child, a parent or guardian should supervise the
                  booking, and you should first ask whether the needed
                  consultation is available.
                </li>
                <li>
                  Share the confirmed visit details with everyone arranging
                  transport.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Common Online Booking Mistakes to Avoid
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Entering an incorrect or unreachable phone number.</li>
                <li>
                  Choosing a branch without checking its address and
                  availability.
                </li>
                <li>Booking transport before the visit is confirmed.</li>
                <li>
                  Assuming the form request includes tests or therapy bookings.
                </li>
                <li>
                  Treating a preferred date discussed by message as final
                  before receiving confirmation.
                </li>
                <li>
                  Sending passwords, payment PINs or unrelated personal
                  documents.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Should You Check After Receiving Confirmation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Save the visit date, arrival time and branch.</li>
                <li>
                  Ask which reports and identification, if any, you should
                  bring.
                </li>
                <li>
                  Confirm whether any test needs fasting or other preparation.
                  Do not change your routine without proper instructions.
                </li>
                <li>
                  If you need pathology support, contact the lab about the
                  specific test, price and reporting time.
                </li>
                <li>
                  Ask whom to contact if you are delayed or need to change the
                  visit.
                </li>
                <li>
                  For a follow-up, mention that you have visited before and
                  keep your earlier prescription ready.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Prepare for Your Visit From Rampur
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Carry your prescriptions, reports, current medicines and
                  symptom notes.
                </li>
                <li>
                  Keep the branch address and contact number saved on your
                  phone.
                </li>
                <li>Reconfirm availability close to your travel date.</li>
                <li>
                  Allow enough time to reach the branch before your scheduled
                  time.
                </li>
                <li>
                  Take an attendant if the patient needs help moving, travelling
                  or explaining the history.
                </li>
                <li>
                  Write down questions about the care plan, charges and
                  follow-up.
                </li>
                <li>
                  Ask when to return and how to request your next appointment.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Not Wait for an Appointment?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Seek immediate hospital care for chest pain, severe breathing
                  difficulty, fainting, heavy bleeding, seizures or sudden
                  weakness.
                </li>
                <li>
                  Do not wait for an online reply or a free OPD day during an
                  emergency.
                </li>
                <li>
                  Continue prescribed medicines, dialysis or cancer treatment
                  unless your treating medical team advises a change.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Request Your Balprada Appointment
              </h2>


              <p className="mb-6 text-black">
                Keep your details ready and choose the branch that suits your
                visit. Confirm your visit before leaving Rampur.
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
                    Book Your Appointment Online
                  </button>
                </Link>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                FAQs About Online Appointment Booking in Rampur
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