import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicTreatmentNearMeRampur() {
  const faqs = [
    {
      q: "Q1. Is there a Balprada centre inside Rampur city?",
      a: "No. Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q2. What are the timings?",
      a: "Consultation runs from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week. At the Moradabad Branch, Sunday consultation is available, so call before visiting.",
    },
    {
      q: "Q3. Do I need an appointment?",
      a: "The website advises connecting by phone or WhatsApp before visiting. You can also send an appointment request online.",
    },
    {
      q: "Q4. Is there a free consultation?",
      a: "Yes, through the free OPD on the 15th of every month.",
    },
    {
      q: "Q5. How far is Balprada from Rampur?",
      a: "The website does not state distances. Check the route on a map from your own address and call to confirm.",
    },
    {
      q: "Q6. What conditions does Balprada support?",
      a: "Kidney and urinary care, liver and digestive care, cancer supportive care, heart and lifestyle care, diabetes and thyroid care, and women's wellness.",
    },
    {
      q: "Q7. Does Balprada have a pathology lab?",
      a: "Yes. The Pathology Lab offers blood, urine and other diagnostic tests.",
    },
    {
      q: "Q8. Can I buy herbal products?",
      a: "Enquiries about herbal tea, spices, oils and avaleh can be made by phone or through the contact form.",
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
                Ayurvedic Treatment Near Me in Rampur: Care Areas, Timings and
                How to Plan Your Visit
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  When you search for Ayurvedic treatment near me from Rampur,
                  you want practical answers, not general talk. Where is the
                  centre? What does it treat? When is it open? Is the journey
                  worth it? This page answers those questions for Balprada
                  Ayurvedic Hospital &amp; Research Center, whose centres are
                  in neighbouring Moradabad district and who welcome patients
                  from Rampur.
                </li>
                <li>
                  We should be clear about one thing at the start. Balprada
                  does not have a branch inside Rampur city. If you need a
                  centre within Rampur itself, this page will not change that.
                  If you are willing to travel for patient-first Ayurvedic care
                  with a long record of service, the details below will help
                  you decide and plan.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Near Is Balprada to Rampur?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada has two centres. The Main Branch is in Village
                  Bhidwari, Tehsil Bilari, Moradabad district, and the
                  Moradabad Branch is at F-19, Sector-13, New Moradabad, on
                  Delhi Road. Both are in the district that borders Rampur,
                  which is why many Rampur families look at them.{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
                <li>
                  The website does not give distances or travel times, and we
                  would rather not guess. To judge the journey, open a map on
                  your phone and check the route from your own address. Then
                  call the branch to confirm timings. A short call before you
                  leave is more useful than any estimate.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Ayurvedic Treatment Looks Like at Balprada
              </h2>


              <p className="mb-4 text-gray-700">
                Ayurvedic treatment here is not a single prescription. It is a
                plan with several working parts, and each one supports the
                others.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The first step. The team listens to your symptoms,
                      history, digestion, sleep, diet and routine, and reviews
                      your reports and current medicines.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Ayurvedic medicines
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Prescribed after assessment, and chosen for you rather
                      than handed out as a standard pack.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Diet discipline
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Food is treated as part of the plan. Advice on what to
                      eat, when to eat and what to avoid often matters as much
                      as the medicines.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Supportive facilities
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga, naturopathy, physiotherapy, meditation and
                      Panchakarma can be coordinated with the plan where
                      suitable.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Follow-up
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Follow-up timing depends on the patient's condition,
                      and reports, symptoms, diet and medicine response may be
                      reviewed over time.{" "}
                      <Link
                        href="https://www.balpradaindia.com/faq"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada supports chronic concerns through consultation,
                      Ayurvedic medicines, diet discipline, supportive
                      facilities and follow-up. The approach is gradual and
                      long-term, and no outcome can be promised.{" "}
                      <Link
                        href="https://www.balpradaindia.com/faq"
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
                Care Areas You Can Find at Balprada
              </h2>


              <p className="mb-4 text-gray-700">
                Balprada organises its treatments into six care areas. Each one
                is handled through consultation, Ayurvedic medicines, diet
                guidance, supportive therapies and follow-up.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and urinary care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers kidney failure, kidney stones and swelling. Kidney
                      conditions need careful monitoring, so bring recent
                      reports and never stop dialysis or prescribed medicines
                      on your own.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and digestive care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers fatty liver, jaundice and weak digestion. Digestion
                      sits at the centre of Ayurvedic thinking, so food and
                      routine carry a lot of weight here.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Cancer supportive care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers strength and recovery, diet guidance and stress
                      support. This is support alongside other treatment, not a
                      replacement for it.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Heart and lifestyle care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers blood pressure, diabetes and obesity, with
                      attention to diet, routine and yoga.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Diabetes and thyroid care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers diabetes, hypothyroidism and hyperthyroidism. These
                      are long-term conditions where steady habits matter most.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Women's wellness
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Covers hormonal balance, menstrual health and weakness.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Therapies and Facilities
              </h2>


              <p className="mb-4 text-gray-700">
                Balprada's facilities are meant to work with the
                consultation, not replace it.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Panchakarma therapies are planned to support cleansing,
                      balance and recovery according to individual assessment.
                      They are not suitable for everyone.{" "}
                      <Link
                        href="https://www.balpradaindia.com/facilities/panchakarma"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">2. Yoga</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Breath and posture practice, routine building and stress
                      support.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Naturopathy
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
                    4. Physiotherapy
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
                    5. Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Guided meditation and breath awareness for stress, sleep
                      and emotional steadiness.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Tests and Monitoring
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The Pathology Lab offers blood, urine and other diagnostic
                  tests to help review health details. Reports give the team a
                  starting point and a way to track progress over time. Bring
                  your latest reports even if you expect to repeat some tests,
                  because they can save time and avoid unnecessary repetition.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Herbal Medicines and Organic Food
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  One of Balprada's distinguishing features is in-house
                  herbal medicine production. Enquiries about herbal tea,
                  spices, oils and avaleh can be made through the contact form
                  or by phone. The centre also offers organic food, which fits
                  the diet-first thinking behind its care.{" "}
                  <Link
                    href="https://www.balpradaindia.com/faq"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
                <li>
                  As with any medicine, take herbal products only as advised,
                  especially if you are also on prescription medicines.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Timings: When Is Balprada Open?
              </h2>


              <p className="mb-4 text-gray-700">
                This is often the deciding question for anyone searching near
                me, so here it is clearly.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Open daily, 10:00 AM to 2:00 PM. The ashram and clinic
                      run seven days a week.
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
                      this branch are not listed on the website.{" "}
                      <Link
                        href="https://www.balpradaindia.com/opd"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">Free OPD</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada holds a free OPD on the 15th of every month. The
                      website does not say which branch hosts it, so call to
                      confirm.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Because consultation runs only from 10:00 AM to 2:00 PM,
                      plan to arrive early in that window, not at the end.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Addresses and Contact Details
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


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Both branches show a map on the contact page, which you
                      can open on your phone for directions.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Branch Should You Choose?
              </h2>


              <p className="mb-4 text-gray-700">
                If you are deciding between the two, think about these points:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Your preferred day:</span>{" "}
                  The Main Branch lists daily timings, while the Moradabad
                  Branch offers Sunday consultation.
                </li>
                <li>
                  <span className="font-semibold">Your route:</span> Check the
                  journey from your address and choose the branch that is
                  easier to reach.
                </li>
                <li>
                  <span className="font-semibold">The service you need:</span>{" "}
                  The website does not say which branch offers which therapy,
                  so ask when you call, especially if you want to discuss
                  Panchakarma.
                </li>
                <li>
                  <span className="font-semibold">
                    The setting you prefer:
                  </span>{" "}
                  The Main Branch is an ashram and clinic, a calm setting that
                  reflects Balprada's seva-based roots, while the
                  Moradabad Branch is in the city.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada began in 1991 with a focus on seva, or selfless
                  service, and Ayurvedic healing. Over the years it has grown
                  into a combined clinic, research centre, pathology lab, yoga
                  and naturopathy space and ashram-based social service
                  institution. It also runs a community service arm, Jansewa.
                </li>
                <li>
                  The tone of the place is warm and unhurried, and the approach
                  brings together medicine, diet, yoga, Panchakarma and regular
                  follow-up.
                </li>
              </ul>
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
                      a health concern, and then you submit your request.{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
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
                  <h3 className="mb-3 font-semibold text-gray-900">4. Email</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Write to balpradaindia@gmail.com.</li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The appointment page says patients can connect through
                      phone or WhatsApp before visiting, so please do that
                      rather than arriving without notice.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Bring for Your First Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent reports and scans</li>
                <li>A list of every medicine you take</li>
                <li>Notes on your symptoms and how long you have had them</li>
                <li>A short description of your diet and routine</li>
                <li>
                  Bring a family member who knows the history, especially for
                  older patients, and keep reports in one folder in date order.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens at Your First Visit
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. You are heard
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      You describe your symptoms, history, digestion, sleep and
                      routine.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Your reports are reviewed
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Previous prescriptions and test results help build the
                      full picture.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. A plan is explained
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      This may combine medicines, diet discipline, supportive
                      therapies and a follow-up schedule.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Follow-up is set
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Timing depends on your condition, and progress is
                      reviewed over time.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Before You Set Out: A Short Checklist
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Call the branch:</span>{" "}
                  Confirm availability on your chosen day.
                </li>
                <li>
                  <span className="font-semibold">Check the route:</span> Open
                  the map from your own address and note the travel time.
                </li>
                <li>
                  <span className="font-semibold">Pack your reports:</span>{" "}
                  Keep everything in one folder.
                </li>
                <li>
                  <span className="font-semibold">Plan your arrival:</span> Aim
                  for the early part of the 10:00 AM to 2:00 PM window.
                </li>
                <li>
                  <span className="font-semibold">
                    Keep your regular medicines going:
                  </span>{" "}
                  Do not stop prescribed medicines on your own. Discuss any
                  change with your regular healthcare provider.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When a Nearby Clinic Is the Better First Stop
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurvedic treatment at Balprada is supportive and long-term.
                  It suits long-standing concerns where a plan needs patient
                  attention. For a minor, sudden or urgent problem, a clinic
                  close to home is often the better first stop.
                </li>
                <li>
                  For emergencies such as severe pain, difficulty breathing,
                  chest pain, heavy bleeding or sudden weakness, go to the
                  nearest hospital immediately. Ayurvedic care does not replace
                  emergency treatment.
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