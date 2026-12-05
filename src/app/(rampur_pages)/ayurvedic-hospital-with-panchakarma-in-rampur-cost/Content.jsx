import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function PanchakarmaCostRampur() {
  const faqs = [
    {
      q: "Q1. What is the cost of Panchakarma at Balprada?",
      a: "Balprada's website does not publish a price list, and the plan depends on your assessment. Please call 8126364606 or 9410447000 for an estimate.",
    },
    {
      q: "Q2. Is there an Ayurvedic hospital with Panchakarma in Rampur city?",
      a: "Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q3. Is the first consultation free?",
      a: "Balprada holds a free OPD on the 15th of every month. On other days, please ask about the consultation fee when you call.",
    },
    {
      q: "Q4. Why can't you tell me the exact price online?",
      a: "Because Panchakarma is planned after individual assessment, a single price would not fit everyone.",
    },
    {
      q: "Q5. Will medicines and tests cost extra?",
      a: "Please ask when you book. The Pathology Lab offers blood, urine and other diagnostic tests, and medicines may be part of your plan.",
    },
    {
      q: "Q6. Can I get an estimate before travelling?",
      a: "You can call or WhatsApp the team beforehand. A firm estimate usually follows the doctor's assessment.",
    },
    {
      q: "Q7. Do I need to stay at the centre?",
      a: "The website does not mention stay arrangements, so please ask when you call.",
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
                Ayurvedic Hospital with Panchakarma in Rampur: Cost, What
                Affects It and How to Get a Clear Estimate
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are searching for an Ayurvedic hospital with
                  Panchakarma in Rampur, cost is probably one of your first
                  questions. It is a fair one.
                </li>
                <li>
                  Panchakarma is rarely a single visit, and families want to
                  know what they are committing to before they travel, take
                  time off work or begin a plan for a parent or a spouse.
                </li>
                <li>
                  This page is written to help you understand how Panchakarma
                  cost works in Ayurvedic care, what shapes the final figure,
                  and how to get an accurate estimate from Balprada Ayurvedic
                  Hospital &amp; Research Center in neighbouring Moradabad
                  district, where patients from Rampur are welcome.
                </li>
                <li>
                  We have not listed fixed prices here, and the reason is
                  explained below, because an honest answer is more useful than
                  a number that may not fit your case.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Short Answer on Panchakarma Cost
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not publish a fixed price list for Panchakarma,
                  and Panchakarma is not sold as a standard package.
                </li>
                <li>
                  Panchakarma therapies are planned according to individual
                  assessment, and how often they are done and whether they suit
                  you are decided after that assessment.
                </li>
                <li>
                  Because the plan differs from person to person, the cost does
                  too. More details are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/facilities/panchakarma"
                    className="text-blue-700 underline"
                  >
                    Panchakarma facility page
                  </Link>
                  .
                </li>
                <li>
                  The most reliable way to get a figure is to speak to the
                  team. Call 8126364606 for the Main Branch or 9410447000 for
                  the Moradabad Branch, or send an appointment request.
                </li>
                <li>
                  If you simply want to meet a vaidya first without paying a
                  consultation fee, there is a free OPD on the 15th of every
                  month.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Where Balprada Is Located for Rampur Patients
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
                  available on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    contact page
                  </Link>
                  .
                </li>
                <li>
                  Location matters for cost because your total expense is more
                  than the treatment itself. Travel, time away from work and
                  the number of visits all add up, so it helps to think about
                  the whole journey rather than only the therapy.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Panchakarma Is Not a Fixed-Price Package
              </h2>


              <p className="mb-6 text-gray-700">
                Many people expect a rate card, as they would for a massage or
                a health check. Panchakarma works differently, for four
                reasons.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. It Depends on Assessment
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The vaidya first listens to your symptoms, history,
                      digestion and routine, and reviews your reports and
                      medicines. Only then can the doctor say whether
                      Panchakarma suits you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. The Plan Is Built for You
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Planning is doctor-guided, and the team coordinates it
                      with your wider treatment plan. That means two patients
                      with similar complaints may need quite different
                      programmes.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Frequency Varies
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Some people may need a short programme, others a longer
                      or repeated one. The doctor decides this after
                      assessment.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. It Is Part of a Larger Plan
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Panchakarma sits beside consultation, medicines, diet and
                      follow-up, so its cost is only one part of your overall
                      care.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Can Affect the Total Cost
              </h2>


              <p className="mb-6 text-gray-700">
                Without quoting figures, these are the factors that commonly
                shape what a patient spends on Ayurvedic care involving
                Panchakarma.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. The Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Consultation is the first step. Balprada offers a free
                      OPD on the 15th of every month, which can reduce the cost
                      of your first meeting with a vaidya.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. The Therapies Recommended
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The doctor chooses procedures based on your condition and
                      strength. The number and type of therapies will influence
                      the overall plan.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. The Length of the Programme
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      A longer programme or repeat visits will naturally add to
                      the total.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Ayurvedic Medicines
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Medicines prescribed alongside Panchakarma form part of
                      the plan. Balprada produces herbal medicines in-house,
                      and you can ask your vaidya what is recommended for you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Tests and Reports
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The Pathology Lab offers blood, urine and other
                      diagnostic tests. If the doctor asks for tests, they
                      should be factored into your estimate.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Supportive Therapies
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga, naturopathy, physiotherapy and meditation may be
                      suggested to work with the plan.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    7. Travel and Time
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      For Rampur patients, the cost of reaching Bilari or New
                      Moradabad, and the number of trips, are real parts of the
                      total.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Does Balprada Publish Prices Online?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  At the time of writing, Balprada's website does not list
                  prices for consultation, Panchakarma or medicines. The only
                  cost-related reference is the free OPD on the 15th of every
                  month.
                </li>
                <li>
                  We would rather tell you this plainly than give an
                  approximate figure that may mislead you. For an accurate
                  estimate, please contact the team directly. More about the
                  organisation is on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/services"
                    className="text-blue-700 underline"
                  >
                    services page
                  </Link>
                  .
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Do If Cost Is a Concern
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Say so openly when you call. Ask which parts of the plan are
                  essential and which can wait until after your first review,
                  and whether the plan can be taken in stages.
                </li>
                <li>
                  A good vaidya will explain what matters most for your
                  condition.
                </li>
                <li>
                  Also ask whether recent reports you already hold can be used,
                  so that you do not pay for the same test twice.
                </li>
                <li>
                  Keeping your earlier prescriptions and reports in order is
                  one of the simplest ways to avoid unnecessary expense, and it
                  helps the doctor make decisions faster.
                </li>
                <li>
                  Clear records mean fewer repeat tests and a shorter, more
                  focused consultation.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Get a Clear Cost Estimate
              </h2>


              <p className="mb-6 text-gray-700">
                Follow these steps to avoid surprises.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 1: Call or Message First
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Reach out on 8126364606 (calls and WhatsApp) or
                      9410447000 before you travel.
                    </li>
                    <li>
                      You can also send an appointment request through the{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        online form
                      </Link>
                      , or connect by phone or WhatsApp before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 2: Say What You Want to Discuss
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Tell the team that you want to ask about Panchakarma, and
                      describe your health concern briefly.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 3: Ask Your Cost Questions
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Use the list in the next section so that nothing is
                      missed.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 4: Attend the Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The vaidya will assess you and tell you whether
                      Panchakarma is suitable. A realistic estimate usually
                      becomes possible only after this step.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 5: Ask for the Plan in Plain Terms
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Before you begin, ask what the plan includes, how long it
                      may take and what you should budget for, including
                      medicines and tests.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask About Cost
              </h2>


              <p className="mb-4 text-gray-700">
                Consider asking the following when you call or at the
                consultation.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  What is the consultation fee, and does the free OPD on the
                  15th apply to me?
                </li>
                <li>
                  Is Panchakarma suitable for my condition, and if so, roughly
                  how many visits?
                </li>
                <li>
                  What does the proposed plan include, and what is charged
                  separately?
                </li>
                <li>What would medicines and tests add to the total?</li>
                <li>
                  Will I need to stay near the centre, or can I travel for each
                  visit?
                </li>
                <li>Is the cost payable per visit or for the whole programme?</li>
                <li>What happens if the doctor advises a change in the plan?</li>
                <li>
                  Write the answers down or ask for them on WhatsApp, so that
                  you have a reference.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Planning Your Visit From Rampur
              </h2>


              <p className="mb-4 text-gray-700">
                A well-planned visit saves both money and effort.
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Bring complete records:
                  </span>{" "}
                  Previous prescriptions, recent reports and scans, a list of
                  your current medicines, notes on your symptoms, and a short
                  description of your diet. Complete records can prevent repeat
                  tests.
                </li>
                <li>
                  <span className="font-semibold">
                    Share your health history honestly:
                  </span>{" "}
                  Patients are asked to share existing conditions, current
                  medicines and mobility concerns before starting. This helps
                  the doctor plan safely.
                </li>
                <li>
                  <span className="font-semibold">
                    Call before you set out:
                  </span>{" "}
                  Confirm that the vaidya is available on your chosen day.
                </li>
                <li>
                  <span className="font-semibold">
                    Aim for the early part of the day:
                  </span>{" "}
                  Consultation runs from 10:00 AM to 2:00 PM.
                </li>
                <li>
                  <span className="font-semibold">
                    Consider the free OPD:
                  </span>{" "}
                  If you are unsure about Panchakarma, the 15th is a low-cost
                  way to start. Expect more people that day.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Balprada Branch Details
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
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Please ask which branch will carry out your planned
                      therapy, since the website does not state this.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                A Note on Value and Safety
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Choosing a place for Panchakarma should not rest on price
                  alone. Look for doctor-guided planning, clear explanations,
                  honest answers about suitability, and a plan for recovery and
                  follow-up.
                </li>
                <li>
                  Be cautious of any centre that promises guaranteed results or
                  offers the same package to everyone.
                </li>
                <li>
                  Panchakarma is not suitable for every person, and some people
                  need other care first.
                </li>
                <li>
                  If you take medicines for kidney disease, diabetes, blood
                  pressure, a heart condition or cancer, do not stop them on
                  your own. Discuss any change with your treating doctor. For
                  emergencies, seek urgent medical care first.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Get a Clear Panchakarma Cost Estimate at Balprada
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                discuss your Panchakarma questions, confirm vaidya
                availability and request an estimate before you travel from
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