import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicConsultationRampur() {
  const faqs = [
    {
      q: "Q1. Is there an Ayurvedic consultation centre in Rampur city?",
      a: "Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q2. What are the consultation timings?",
      a: "Consultation runs from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week. At the Moradabad Branch, Sunday consultation is available, so call before visiting.",
    },
    {
      q: "Q3. Is there a free consultation?",
      a: "Yes, through the free OPD on the 15th of every month.",
    },
    {
      q: "Q4. What should I bring?",
      a: "Previous prescriptions, recent reports, current medicines, notes on your symptoms and a description of your diet.",
    },
    {
      q: "Q5. How long does a consultation take?",
      a: "The website does not state a duration. Please ask when you book.",
    },
    {
      q: "Q6. How much does a consultation cost?",
      a: "The website does not publish fees. Please call 8126364606 or 9410447000 to ask.",
    },
    {
      q: "Q7. Do I need an appointment?",
      a: "The website advises connecting by phone or WhatsApp before visiting. You can also send an appointment request online.",
    },
    {
      q: "Q8. Will I get medicines at the first visit?",
      a: "That depends on your assessment. Balprada offers in-house herbal medicines, and your plan will explain what is advised.",
    },
    {
      q: "Q9. Does a consultation guarantee results?",
      a: "No. Ayurvedic care is gradual, and no outcome can be promised.",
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
                Ayurvedic Consultation in Rampur: What to Expect, What to Bring
                and How to Book
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  An Ayurvedic consultation is the first step in almost every
                  kind of Ayurvedic care. It is where your concerns are heard,
                  your history is understood and a plan begins to take shape.
                  If you live in Rampur and are thinking about booking one, it
                  helps to know what actually happens, how to prepare, and
                  where you can go.
                </li>
                <li>
                  This page walks you through the whole experience at Balprada
                  Ayurvedic Hospital &amp; Research Center, whose centres are
                  in neighbouring Moradabad district and who welcome patients
                  from Rampur. By the end, you should know what to expect, what
                  to carry, and how to book.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Rampur Patients Can Have an Ayurvedic Consultation
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. The Main
                  Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and the Moradabad Branch is at F-19, Sector-13, New
                  Moradabad, on Delhi Road. Both are in the district that
                  borders Rampur.{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
                <li>
                  Because you will travel, it is worth planning your visit
                  carefully. A short call before you leave helps you confirm
                  timings and avoid a wasted trip. Full branch details appear
                  further down this page.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Is an Ayurvedic Consultation?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  An Ayurvedic consultation is a detailed conversation and
                  assessment, not a quick prescription. The aim is to
                  understand the whole person: your symptoms, your history,
                  your digestion, your sleep, your diet and the rhythm of your
                  daily life.
                </li>
                <li>
                  Ayurveda holds that health depends on balance, and that a
                  single complaint can have different roots in different
                  people. This is why the consultation matters so much. It
                  gives the team the picture they need before suggesting
                  anything, and it is the reason two people with the same
                  complaint may leave with very different advice.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens During a Consultation
              </h2>


              <p className="mb-4 text-gray-700">
                Every visit is individual, but you can generally expect these
                stages.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. You describe your concern
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      You explain what is troubling you, how long it has lasted
                      and how it affects your daily life.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Your history is explored
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Questions are asked about earlier illnesses, current
                      medicines, family history and past treatment.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Daily habits are discussed
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Food, digestion, sleep, stress and routine all matter in
                      Ayurvedic assessment, so expect questions on each.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Your reports are reviewed
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Previous prescriptions, test results and scans help build
                      a fuller picture.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. A plan is explained
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>You are told what is recommended and what the next step is.</li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Take your time during this process. Answering fully and
                      honestly is the most useful thing you can do.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What a Consultation Can Lead To
              </h2>


              <p className="mb-4 text-gray-700">
                The outcome depends on your situation. Balprada supports
                chronic concerns through consultation, Ayurvedic medicines,
                diet discipline, supportive facilities and follow-up.
                Depending on what you need, your plan may include:{" "}
                <Link
                  href="https://www.balpradaindia.com/faq"
                  className="text-blue-700 underline"
                >
                  www.balpradaindia.com
                </Link>
              </p>


              <div className="space-y-8 text-gray-7 00">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Ayurvedic medicines
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada offers in-house herbal medicines, and your plan
                      will explain what is advised and for how long.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Diet and routine guidance
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Food and daily habits often form a large part of the
                      advice.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Supportive therapies
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      These can include yoga, naturopathy, physiotherapy,
                      meditation and Panchakarma where suitable.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Diagnostic tests
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The Pathology Lab offers blood, urine and other
                      diagnostic tests to help review health details.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. A follow-up schedule
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Follow-up timing depends on your condition, and progress
                      is reviewed over time.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Sometimes a consultation leads to a short, simple plan,
                      and sometimes to a longer one. Either is a normal result.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who May Benefit From an Ayurvedic Consultation
              </h2>


              <p className="mb-4 text-gray-700">
                People come for many reasons. Balprada's care areas
                include kidney and urinary care, liver and digestive care,
                cancer supportive care, heart and lifestyle care, diabetes and
                thyroid care, and women's wellness.{" "}
                <Link
                  href="https://www.balpradaindia.com/"
                  className="text-blue-700 underline"
                >
                  www.balpradaindia.com
                </Link>
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Long-standing concerns
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Digestive trouble, lifestyle-related conditions, weakness
                      or recurring complaints.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. People seeking supportive care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      For example, strength, diet and stress support alongside
                      other treatment they are already receiving.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Those who want a whole-person approach
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Anyone who prefers a longer conversation about food,
                      routine and health over a very brief visit.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Families caring for older relatives
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A consultation can help plan diet and routine with the
                      whole family in mind.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ayurvedic care is supportive and gradual, and no outcome
                      can be promised.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Prepare for Your Consultation
              </h2>


              <p className="mb-4 text-gray-700">
                Balprada's FAQ advises bringing previous prescriptions,
                recent reports, current medicines, and notes on symptoms, how
                long they have lasted, and diet routine. In practice, that
                means:{" "}
                <Link
                  href="https://www.balpradaindia.com/faq"
                  className="text-blue-700 underline"
                >
                  www.balpradaindia.com
                </Link>
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Previous prescriptions
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Bring everything you have from earlier treatment.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Recent reports and scans
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Keep them in one folder, in date order.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. A list of current medicines
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Include supplements and home remedies.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Notes on your symptoms
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Write down what you feel, when it started and what makes
                      it better or worse.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. A short diet description
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>A typical day of meals is enough.</li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Bring a family member who knows your history, especially
                      if the patient is elderly or finds it hard to explain
                      details.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask During Your Consultation
              </h2>


              <p className="mb-4 text-gray-700">
                A consultation works best as a two-way conversation. Consider
                asking:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>What do you think is behind my concern?</li>
                <li>What does the plan include, and how long might it last?</li>
                <li>What should I change in my food and routine?</li>
                <li>How will my progress be reviewed?</li>
                <li>
                  Which of my current medicines should I continue as they are?
                </li>
                <li>
                  Are any tests needed, and can my existing reports be used?
                </li>
                <li>
                  Write down the answers, or ask for key points on WhatsApp, so
                  that you can follow the plan at home.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Consultation Timings and Days
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch (Ashram and Clinic)
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Consultation runs daily, from 10:00 AM to 2:00 PM. The
                      ashram and clinic are open seven days a week.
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
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Plan to arrive early in the 10:00 AM to 2:00 PM window
                      rather than near the end, and call a day ahead if you
                      can.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Free OPD on the 15th of Every Month
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada holds a free OPD on the 15th of every month. If you
                  are unsure whether to commit to a plan, this is a useful,
                  low-cost way to have a first consultation. The website does
                  not say which branch hosts it, so please call to confirm.
                  Expect it to be busier than a normal day.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Branch Addresses and Contact Details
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
                How to Book Your Ayurvedic Consultation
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
                        className="text-blue-7 00 underline"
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
                      rather than arriving without notice. The website also
                      says the team can guide you on consultation timing and
                      the next step.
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
                  Confirm availability before you set out.
                </li>
                <li>
                  <span className="font-semibold">Check your route:</span> Open
                  a map from your own address and note the travel time, since
                  the website does not state distances.
                </li>
                <li>
                  <span className="font-semibold">Carry your reports:</span>{" "}
                  One folder, in date order.
                </li>
                <li>
                  <span className="font-semibold">Bring someone along:</span>{" "}
                  Especially for older patients.
                </li>
                <li>
                  <span className="font-semibold">
                    Eat and rest well before the journey:
                  </span>{" "}
                  A long trip can be tiring, so plan comfortable travel.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Keeping Your Regular Treatment Safe
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurvedic consultation can sit alongside your existing care,
                  but it does not replace it. Tell the team about every
                  medicine you take. Do not stop any prescribed medicine on
                  your own, especially for kidney disease, diabetes, blood
                  pressure, a heart condition or cancer. Discuss any change
                  with your regular healthcare provider.
                </li>
                <li>
                  For emergencies such as severe pain, difficulty breathing,
                  chest pain, heavy bleeding or sudden weakness, go to the
                  nearest hospital immediately. A consultation can wait; an
                  emergency cannot.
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