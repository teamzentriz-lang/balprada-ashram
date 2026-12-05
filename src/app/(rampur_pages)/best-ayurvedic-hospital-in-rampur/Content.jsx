import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function BestAyurvedicHospitalRampur() {
  const faqs = [
    {
      q: "Q1. Which is the best Ayurvedic hospital in Rampur?",
      a: "There is no single answer that fits every patient. Use the eight checks above, ask direct questions, and judge for yourself.",
    },
    {
      q: "Q2. Is Balprada located in Rampur city?",
      a: "No. Its centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q3. What are the consultation timings?",
      a: "Consultation runs from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week. At the Moradabad Branch, a vaidya is available on Sundays, so call before visiting.",
    },
    {
      q: "Q4. Can I meet a doctor for free first?",
      a: "Yes, through the free OPD on the 15th of every month. Call ahead to confirm.",
    },
    {
      q: "Q5. Does Balprada promise a cure?",
      a: "No. Care is supportive and gradual, and no outcome can be guaranteed.",
    },
    {
      q: "Q6. Does Balprada have a pathology lab?",
      a: "Yes. The Pathology Lab offers blood, urine and other diagnostic tests.",
    },
    {
      q: "Q7. How do I book?",
      a: "Send an appointment request online, WhatsApp 8126364606, or call 8126364606 or 9410447000.",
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
                Best Ayurvedic Hospital in Rampur: How to Choose the Right One
                for Your Family
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Searching for the best Ayurvedic hospital in Rampur is
                  natural when someone you love needs long-term care. But
                  &quot;best&quot; means different things to different
                  families.
                </li>
                <li>
                  For one person it means a doctor who listens, for another it
                  means a short journey, and for another it means medicines
                  they can trust.
                </li>
                <li>
                  No honest page can crown a single centre as the best for
                  everyone, and we will not pretend otherwise.
                </li>
                <li>
                  What we can do is give you a practical way to judge. This
                  guide sets out eight checks that matter when choosing an
                  Ayurvedic hospital, and then explains plainly where Balprada
                  Ayurvedic Hospital &amp; Research Center, in neighbouring
                  Moradabad district, fits against them. You can then decide
                  for yourself.
                </li>
              </ul>
            </section>


            


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Eight Checks for Choosing an Ayurvedic Hospital
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Does the Doctor Listen Before Prescribing?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A good consultation begins with questions about your
                      symptoms, history, digestion, sleep, diet and routine.
                    </li>
                    <li>
                      If you are handed medicines within minutes and without a
                      proper history, be cautious.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Is the Plan Built for You?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ayurvedic care is individual. Two people with the same
                      complaint may need different plans.
                    </li>
                    <li>
                      Be wary of any centre that offers the same package to
                      everyone.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Are the Claims Honest?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ayurvedic care for long-standing concerns is generally
                      gradual, and no responsible centre can guarantee results.
                    </li>
                    <li>
                      Promises of a cure, especially for serious illness, are a
                      warning sign.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Is There Diagnostic Support?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Reports help doctors review health details and track
                      progress.
                    </li>
                    <li>
                      A centre with access to a pathology lab and a habit of
                      reading your reports is better placed to plan carefully.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Is Follow-Up Part of the Plan?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Chronic conditions need review over time. Ask how
                      progress will be checked and how often you will be seen.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Are the Medicines Sourced Responsibly?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ask where the medicines come from and who advises on
                      their use.
                    </li>
                    <li>
                      A centre that prepares its own medicines should be able
                      to tell you about them.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    7. Does It Work Safely Alongside Your Regular Care?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A good Ayurvedic doctor will ask about your current
                      medicines and will not tell you to stop prescribed
                      treatment on your own, especially for kidney disease,
                      diabetes, blood pressure, heart conditions or cancer.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    8. Is the Practical Information Clear?
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Look for open addresses, phone numbers, timings and a way
                      to book.
                    </li>
                    <li>
                      Clear information usually reflects a well-run centre.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Balprada Stands on These Checks
              </h2>


              <p className="mb-6 text-gray-700">
                Here is what is verifiable about Balprada, set against the
                checks above.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Consultation first:</span>{" "}
                  Balprada supports chronic concerns through consultation,
                  Ayurvedic medicines, diet discipline, supportive facilities
                  and follow-up. More details are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/faq"
                    className="text-blue-700 underline"
                  >
                    FAQ page
                  </Link>
                  .
                </li>
                <li>
                  <span className="font-semibold">Individual planning:</span>{" "}
                  Panchakarma therapies are planned according to individual
                  assessment, and frequency and suitability are decided after
                  that assessment. The same doctor-guided approach applies to
                  its wider care. See the{" "}
                  <Link
                    href="https://www.balpradaindia.com/facilities/panchakarma"
                    className="text-blue-700 underline"
                  >
                    Panchakarma facility page
                  </Link>
                  .
                </li>
                <li>
                  <span className="font-semibold">Honest framing:</span>{" "}
                  Balprada's care is described as supportive and
                  long-term. No outcome can be promised.
                </li>
                <li>
                  <span className="font-semibold">Diagnostic support:</span>{" "}
                  The Pathology Lab offers blood, urine and other diagnostic
                  tests to help doctors review health details.
                </li>
                <li>
                  <span className="font-semibold">Follow-up:</span> Follow-up
                  timing depends on the patient's condition, and reports,
                  symptoms, diet and medicine response may be reviewed over
                  time.
                </li>
                <li>
                  <span className="font-semibold">In-house medicines:</span>{" "}
                  Balprada offers in-house herbal medicines, plus organic food.
                  More details are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/"
                    className="text-blue-700 underline"
                  >
                    Balprada website
                  </Link>
                  .
                </li>
                <li>
                  <span className="font-semibold">
                    Clear practical details:
                  </span>{" "}
                  Addresses, phone numbers, timings, an appointment form and
                  WhatsApp booking are listed openly.
                </li>
                <li>
                  That is a fair picture. It does not make Balprada the best
                  for everyone, and we do not claim it does.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Verify Yourself
              </h2>


              <p className="mb-4 text-gray-700">
                Good decisions come from your own questions. Before you commit
                to any Ayurvedic hospital, including Balprada, we suggest you
                ask:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Which vaidya will I see, and what are their qualifications?
                </li>
                <li>
                  Does the centre hold any registrations or recognitions you
                  would like to see?
                </li>
                <li>
                  What does the proposed plan include, and what is charged
                  separately?
                </li>
                <li>How many visits might I need, and over what period?</li>
                <li>How will my progress be reviewed?</li>
                <li>
                  You are entitled to clear answers. Ask them on the phone
                  before you travel, and do not hesitate to meet the team
                  through the free OPD first.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions Families Often Ask When Comparing Centres
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Should I choose by distance or by trust?
                  </span>{" "}
                  Distance matters, especially for repeat visits, but trust
                  matters more for long-term care. Many families are willing to
                  travel when they find a centre where the doctor listens and
                  explains clearly.
                </li>
                <li>
                  <span className="font-semibold">
                    Should I rely on rankings and online reviews?
                  </span>{" "}
                  Use them as a starting point only. Ratings can be incomplete
                  or one-sided, so combine them with your own phone call and,
                  if possible, a visit.
                </li>
                <li>
                  <span className="font-semibold">
                    Should I consult more than one centre?
                  </span>{" "}
                  It is reasonable to meet two places before committing to a
                  long plan, as long as you keep your records in order and tell
                  each doctor what you are already taking.
                </li>
                <li>
                  Write down what you learn from each call, so you can compare
                  calmly, without pressure and without rushing into a decision.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada was started in 1991 by Sw. Vaidya Vijay Pal Singh Ji
                  with a focus on seva, or selfless service, and Ayurvedic
                  healing.
                </li>
                <li>
                  Over the years it has grown into a combined clinic, research
                  centre, pathology lab, yoga and naturopathy space and
                  ashram-based social service institution. It also runs a
                  community service arm, Jansewa.
                </li>
                <li>
                  The tone of the place is warm and unhurried, and the approach
                  brings together medicine, diet, yoga, panchakarma and regular
                  follow-up instead of relying on a single prescription.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Care Areas at Balprada
              </h2>


              <p className="mb-6 text-gray-700">
                Balprada organises its treatments into six care areas:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and Urinary Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Kidney failure, kidney stones and swelling.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and Digestive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Fatty liver, jaundice and weak digestion.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Cancer Supportive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Strength and recovery, diet guidance and stress support.
                    </li>
                    <li>
                      This is support alongside oncology treatment, not a
                      replacement for it.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Heart and Lifestyle Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Blood pressure, diabetes and obesity.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Diabetes and Thyroid Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Diabetes, hypothyroidism and hyperthyroidism.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Women's Wellness
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Hormonal balance, menstrual health and weakness.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Therapies and Facilities
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Doctor-guided and not suitable for everyone.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Yoga and Meditation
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
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Is Balprada in Rampur?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  No. Balprada does not have a branch inside Rampur city. The
                  Main Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and the Moradabad Branch is at F-19, Sector-13, New
                  Moradabad, on Delhi Road.
                </li>
                <li>
                  Both are in the district next to Rampur, and patients from
                  Rampur are welcome. Directions are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    contact page
                  </Link>
                  .
                </li>
                <li>
                  If you need a centre inside Rampur city itself, this will not
                  meet that need. If you are willing to travel, the details
                  below will help you plan.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Visiting Balprada From Rampur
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
                    <li>Phone and WhatsApp: 8126364606</li>
                    <li>Timings: Daily, 10:00 AM to 2:00 PM</li>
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
                    <li>Phone: 9410447000</li>
                    <li>
                      A vaidya is available on Sundays, so call before
                      visiting.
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
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada holds a free OPD on the 15th of every month,
                      which can be a low-cost way to meet a vaidya and judge
                      the centre for yourself.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Bring to Your First Visit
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
                When to Seek Emergency Care First
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurvedic care is supportive and long-term and does not
                  replace emergency treatment.
                </li>
                <li>
                  For severe pain, difficulty breathing, chest pain, heavy
                  bleeding or sudden weakness, go to the nearest hospital at
                  once.
                </li>
                <li>
                  Do not stop any prescribed medicine on your own. Discuss
                  every change with your treating doctor.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Judge Balprada for Yourself — Plan a Visit from Rampur
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                ask your questions, confirm vaidya availability and plan your
                visit from Rampur — start with the free OPD if you prefer.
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