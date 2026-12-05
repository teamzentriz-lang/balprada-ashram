import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicTreatmentForDiabetesRampur() {
  const faqs = [
    {
      q: "Q1. Can Ayurveda cure diabetes permanently?",
      a: "No cure should be assumed or promised. The aim is supportive care, better routines and regular monitoring.",
    },
    {
      q: "Q2. Does Balprada have a branch in Rampur?",
      a: "No Rampur branch is listed. The listed branches are in Tehsil Bilari and Moradabad.",
    },
    {
      q: "Q3. Can I stop my diabetes medicine after starting Ayurvedic care?",
      a: "No. Only your treating doctor should change prescribed medicines or insulin.",
    },
    {
      q: "Q4. Is this care suitable for type 1 diabetes?",
      a: "People with type 1 diabetes must continue insulin. Any supportive care should be discussed with their diabetes doctor.",
    },
    {
      q: "Q5. Is panchakarma necessary for diabetes?",
      a: "Not for everyone. Suitability depends on individual assessment.",
    },
    {
      q: "Q6. Which report should I bring first?",
      a: "Bring your latest HbA1c and blood sugar reports, along with your prescription.",
    },
    {
      q: "Q7. When is the free OPD?",
      a: "On the 15th of every month, from 10:00 AM to 2:00 PM.",
    },
    {
      q: "Q8. How can I book from Rampur?",
      a: "Use the appointment page, call 8126364606 or send a WhatsApp message.",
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
                Ayurvedic Treatment for Diabetes Rampur: Supportive Care at
                Balprada
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you are searching for Ayurvedic treatment for diabetes in
                  Rampur, start with one fact: diabetes needs long-term
                  management, not a quick fix.
                </li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center offers
                  Ayurvedic and lifestyle support for people concerned about
                  blood sugar.
                </li>
                <li>
                  Balprada does not list a branch in Rampur. Patients can
                  consider its Main Branch in Tehsil Bilari or its Moradabad
                  Branch.
                </li>
                <li>
                  Care is meant to work responsibly alongside medical
                  monitoring. Never stop or change prescribed diabetes medicine
                  or insulin on your own.
                </li>
                <li>
                  <Link
                    href="/appointment"
                    className="text-blue-700 underline"
                  >
                    Book a Diabetes Consultation
                  </Link>{" "}
                  | Call 8126364606
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Understanding Diabetes Before You Choose Care
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. What is happening in the body
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Diabetes is a condition in which blood glucose stays
                      higher than it should.
                    </li>
                    <li>
                      In type 2 diabetes, the body does not use insulin
                      properly and gradually cannot produce enough of it.{" "}
                      <a
                        href="https://www.who.int/news-room/q-a-detail/diabetes"
                        className="text-blue-700 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        who
                      </a>
                    </li>
                    <li>
                      More than 95% of people with diabetes have type 2,
                      according to the World Health Organization.{" "}
                      <a
                        href="https://www.who.int/news-room/q-a-detail/diabetes"
                        className="text-blue-700 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        who
                      </a>
                    </li>
                    <li>
                      Type 1 diabetes is different. The body makes little or no
                      insulin, so insulin treatment is essential.
                    </li>
                    <li>
                      Gestational diabetes appears during pregnancy and needs
                      close obstetric and medical supervision.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Signs that deserve a blood test
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Feeling unusually thirsty or hungry</li>
                    <li>Passing urine more often than usual</li>
                    <li>Tiredness that does not settle with rest</li>
                    <li>Blurred vision</li>
                    <li>Unexplained weight loss</li>
                    <li>Wounds that heal slowly</li>
                    <li>Tingling or numbness in the hands or feet</li>
                    <li>
                      Type 2 diabetes can stay silent for years. A blood test
                      is the only reliable way to know.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. The Ayurvedic view
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Classical Ayurveda discusses urinary and metabolic
                      disorders under the term Prameha.
                    </li>
                    <li>
                      Madhumeha, a type of Prameha, is the term commonly
                      associated with diabetes.
                    </li>
                    <li>
                      Ayurveda looks at digestion, food habits, activity, sleep
                      and individual constitution together.
                    </li>
                    <li>
                      This view can guide daily routine, but it does not
                      replace blood sugar testing or medical diagnosis.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Balprada Approaches Diabetes Care
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. A review of your complete health picture
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Your current symptoms and how long you have had them
                    </li>
                    <li>Medical history and family history</li>
                    <li>Medicines and insulin you use now</li>
                    <li>Food habits and meal timings</li>
                    <li>Sleep, stress and daily routine</li>
                    <li>Diagnostic reports, where relevant</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. A plan suited to the individual
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>The care plan may include Ayurvedic medicines.</li>
                    <li>
                      Diet guidance is discussed according to your routine and
                      health status.
                    </li>
                    <li>
                      Lifestyle correction focuses on habits you can
                      realistically maintain.
                    </li>
                    <li>
                      Supportive facilities may be suggested where suitable.
                    </li>
                    <li>
                      No two patients should assume they will receive the same
                      plan.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Regular review and follow-up
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Progress is reviewed so that guidance stays practical and
                      responsible.
                    </li>
                    <li>
                      Blood sugar readings and reports help show what is
                      actually changing.
                    </li>
                    <li>
                      Feeling better is useful information, but it does not
                      prove that sugar levels are controlled.
                    </li>
                    <li>
                      Prescribed medicines should only be changed under the
                      guidance of your treating doctor.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Care Journey From Rampur
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 1: Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The doctor reviews your concern, history, reports and
                      current medication.
                    </li>
                    <li>
                      Mention every other condition, including blood pressure,
                      kidney, heart or thyroid concerns.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 2: Ayurvedic plan
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Care is planned with Balprada's Ayurvedic medicines,
                      diet discipline and lifestyle correction where suitable.
                    </li>
                    <li>
                      Ask what each medicine is for, how to take it and how
                      long before the next review.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 3: Supportive facilities
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga, naturopathy, panchakarma and pathology support may
                      complement the journey.
                    </li>
                    <li>
                      Not every facility is appropriate for every person with
                      diabetes.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Step 4: Follow-up
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Follow-up helps the team observe progress and adjust
                      guidance.
                    </li>
                    <li>
                      Before leaving, ask when to return and which tests to
                      repeat.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Supportive Facilities and How They May Help
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Yoga and meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga at Balprada supports balance across body, mind and
                      breath.
                    </li>
                    <li>
                      Guided meditation and breath awareness support emotional
                      steadiness and restful routines.
                    </li>
                    <li>
                      Tell the instructor about eye problems, foot numbness,
                      heart disease or dizziness before starting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Naturopathy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Naturopathy uses simple, nature-led practices and
                      supportive routines.
                    </li>
                    <li>
                      Discuss any fasting or major diet restriction with your
                      doctor first, as it can affect blood sugar.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Panchakarma therapies are planned according to individual
                      assessment.
                    </li>
                    <li>
                      They are not a routine requirement for every person with
                      diabetes.
                    </li>
                    <li>
                      Age, strength, medicines and complications should be
                      considered before any cleansing therapy.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Pathology support
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada Labs provides blood, urine and diagnostic testing
                      support.
                    </li>
                    <li>
                      Ask the doctor which tests are relevant for you and how
                      often to repeat them.
                    </li>
                    <li>Call ahead to confirm test availability and timing.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Food and Daily Habits for Better Sugar Management
              </h2>


              <p className="mb-4 text-gray-700">
                These are general points, not a personal diet chart.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Food discipline
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Eat meals at regular times.</li>
                    <li>
                      Include vegetables, pulses and other fibre-rich foods.
                    </li>
                    <li>Watch portions of rice, roti and potatoes.</li>
                    <li>
                      Limit sweets, sugary tea, soft drinks and packaged juices.
                    </li>
                    <li>Remember that jaggery and honey also raise blood sugar.</li>
                    <li>
                      If you have kidney disease, ask for individual diet advice
                      before increasing any food group.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Physical activity
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Aim for regular movement, such as walking, as your doctor
                      permits.
                    </li>
                    <li>Break up long periods of sitting.</li>
                    <li>
                      If you use insulin or sugar-lowering medicines, ask how to
                      avoid low sugar during activity.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Sleep, stress and tobacco
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Keep a steady sleep schedule.</li>
                    <li>
                      Notice whether stress changes your eating or medicine
                      routine.
                    </li>
                    <li>Avoid tobacco in every form.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Caution with home remedies
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Karela, jamun, methi and gudmar are often discussed for
                      blood sugar.
                    </li>
                    <li>
                      Concentrated juices, powders or extracts may add to the
                      effect of your medicines.
                    </li>
                    <li>
                      Tell your doctor about every herb or supplement you take.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Protecting Yourself From Diabetes Complications
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Areas that need regular checks
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Eyes: ask when you need a retina examination.</li>
                    <li>
                      Kidneys: ask about urine and blood tests for kidney
                      function.
                    </li>
                    <li>
                      Feet: look daily for cuts, blisters, swelling or colour
                      change.
                    </li>
                    <li>
                      Heart: monitor blood pressure and cholesterol as advised.
                    </li>
                    <li>Nerves: report burning, tingling or loss of sensation.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. When to seek urgent medical care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Confusion, fainting, fits or unusual drowsiness</li>
                    <li>
                      Sweating, shaking or sudden weakness that suggests low
                      sugar
                    </li>
                    <li>
                      Very high sugar readings with vomiting or deep, fast
                      breathing
                    </li>
                    <li>
                      Chest pain, breathlessness or sudden weakness on one side
                    </li>
                    <li>A foot wound that is black, foul-smelling or spreading</li>
                    <li>
                      Go to the nearest emergency facility. Do not wait for an
                      Ayurvedic appointment.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Rampur Patients May Consider Balprada
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. An established, ashram-based identity
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Balprada has offered Ayurvedic care since 1991.</li>
                    <li>
                      It is built on the seva sankalp of Sw. Vaidya Vijay Pal
                      Singh Ji.
                    </li>
                    <li>
                      The approach brings together Ayurvedic wisdom, in-house
                      herbal medicines, experienced doctors and a peaceful
                      ashram environment.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Connected support in one place
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Consultation and follow-up</li>
                    <li>Ayurvedic medicines and diet guidance</li>
                    <li>Yoga, meditation and naturopathy</li>
                    <li>Panchakarma and physiotherapy</li>
                    <li>Pathology lab support</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Branches, Timings and Appointments
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Main Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </li>
                    <li>Daily, 10:00 AM to 2:00 PM</li>
                    <li>Phone: 8126364606</li>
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
                    <li>Vaidya ji is available on Sundays</li>
                    <li>Phone: 9410447000. Please call before visiting.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD day
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Free OPD consultation is available on the 15th of every
                      month, 10:00 AM to 2:00 PM.
                    </li>
                    <li>Confirm the branch before you travel from Rampur.</li>
                    <li>
                      Ask separately about charges for medicines, tests or
                      therapies.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    How to book
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Use the{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        online appointment form
                      </Link>
                      .
                    </li>
                    <li>Send a WhatsApp message to 8126364606.</li>
                    <li>Email balpradaindia@gmail.com.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Carry to Your First Visit
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Reports and records
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Fasting and after-meal blood sugar results</li>
                    <li>Recent HbA1c report</li>
                    <li>Home glucose readings with dates and times</li>
                    <li>
                      Kidney, cholesterol, eye and blood pressure reports, if
                      available
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Medicines and questions
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      All current prescriptions, medicines and supplements
                    </li>
                    <li>A note of any low sugar episodes</li>
                    <li>Your usual meal and sleep timings</li>
                    <li>Questions such as:</li>
                    <li>What should I monitor at home?</li>
                    <li>Which symptoms should I report quickly?</li>
                    <li>How will this plan fit with my current treatment?</li>
                    <li>When is my next review?</li>
                  </ul>
                </div>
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