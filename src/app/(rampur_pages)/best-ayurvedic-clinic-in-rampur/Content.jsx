import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function BestAyurvedicTreatmentsRampur() {
  const faqs = [
    {
      q: "Q1. Which Ayurvedic treatment is best?",
      a: "No option is best for everyone. Suitability depends on individual assessment.",
    },
    {
      q: "Q2. Does Balprada have a Rampur branch?",
      a: "Its website lists no Rampur branch. The listed branches are in Moradabad district.",
    },
    {
      q: "Q3. Is Panchakarma suitable for everyone?",
      a: "It should not be assumed suitable. Assessment decides suitability and frequency.",
    },
    {
      q: "Q4. Can Ayurveda cure every chronic condition?",
      a: "No such promise should be assumed. Outcomes vary, and some conditions need ongoing medical care.",
    },
    {
      q: "Q5. Can I stop my current medicines?",
      a: "Do not stop or change prescribed medicines without your treating medical team's advice.",
    },
    {
      q: "Q6. Is Ayurvedic cancer care a replacement for oncology?",
      a: "No. Supportive care should not replace or delay cancer treatment.",
    },
    {
      q: "Q7. Are all treatments free on the 15th?",
      a: "The announcement refers to free OPD consultation only. Confirm other charges separately.",
    },
    {
      q: "Q8. What should I carry?",
      a: "Carry prescriptions, recent reports, current medicines and symptom notes.",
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
                What Are the Best Ayurvedic Treatments in Rampur?
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  People asking &quot;What are the best Ayurvedic treatments in
                  Rampur?&quot; should know that no single treatment is best
                  for everyone.
                </li>
                <li>
                  A suitable plan depends on your health concern, medical
                  history, reports, current medicines and individual assessment.
                </li>
                <li>
                  This guide explains the care areas and supportive options
                  listed by Balprada Ayurvedic Hospital &amp; Research Center.
                  It does not rank treatments or providers.
                </li>
                <li>
                  Balprada's website lists no Rampur branch. Its two
                  listed branches are in Moradabad district.
                </li>
                <li>
                  Rampur families can use this information to understand their
                  options and ask better questions before travelling.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Is an Ayurvedic Plan Usually Built at Balprada?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Consultation:</span> Your
                  concern, history, reports and current medicines are reviewed
                  before the next step is suggested.
                </li>
                <li>
                  <span className="font-semibold">Ayurvedic plan:</span> Care
                  is planned with Balprada's Ayurvedic medicines, diet
                  discipline and lifestyle correction where suitable.
                </li>
                <li>
                  <span className="font-semibold">
                    Supportive facilities:
                  </span>{" "}
                  Yoga, naturopathy, Panchakarma and pathology support may help
                  complete the care journey.
                </li>
                <li>
                  <span className="font-semibold">Follow-up:</span> Regular
                  reviews help the team observe progress and adjust guidance.
                </li>
                <li>
                  Not every patient needs every part of this process.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Health Concerns Have Listed Care Options?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and Urinary Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada lists consultation and lifestyle care for kidney
                      function, swelling, stones and diabetes-linked kidney
                      concerns.
                    </li>
                    <li>
                      Share kidney reports, current medicines, diet restrictions
                      and dialysis details, if applicable.
                    </li>
                    <li>
                      Do not change fluid limits, diet restrictions, dialysis or
                      prescribed medicines without your treating medical
                      team's advice.
                    </li>
                    <li>
                      Severe pain, fever with urinary symptoms, very low urine
                      output or breathlessness need urgent medical care.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and Digestive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      This area covers liver health, fatty liver, jaundice and
                      weak digestion through medicine, diet and routine-based
                      care.
                    </li>
                    <li>
                      Carry liver test results, scan reports and a list of
                      everything you take, including herbal products.
                    </li>
                    <li>
                      Jaundice can have different causes, so it needs timely
                      medical diagnosis.
                    </li>
                    <li>
                      Vomiting blood, black stools, confusion or severe
                      abdominal pain should be treated as an emergency.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Heart and Lifestyle Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada lists integrated Ayurvedic and lifestyle care for
                      heart, blood pressure, diabetes, weight and stress
                      concerns.
                    </li>
                    <li>
                      Bring recent readings, reports and your current
                      prescription.
                    </li>
                    <li>
                      Continue prescribed heart, blood pressure and diabetes
                      medicines unless your treating medical team changes them.
                    </li>
                    <li>
                      Chest pain or sudden weakness needs immediate hospital
                      care.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Diabetes and Thyroid Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      This area offers personalised Ayurvedic and lifestyle
                      support for blood sugar, thyroid function, energy, weight
                      and metabolic balance.
                    </li>
                    <li>
                      Concerns listed include diabetes, hypothyroidism and
                      hyperthyroidism.
                    </li>
                    <li>
                      Take recent sugar or thyroid reports and note how your
                      symptoms have changed.
                    </li>
                    <li>
                      Ask how your readings will be monitored if a new medicine
                      or diet change is advised.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Women's Wellness
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada describes private, sensitive and personalised
                      care for women's health, hormonal balance,
                      menstrual health and weakness.
                    </li>
                    <li>
                      Share your menstrual history, relevant reports and any
                      ongoing treatment.
                    </li>
                    <li>
                      Mention pregnancy, pregnancy plans or breastfeeding before
                      starting any medicine or therapy.
                    </li>
                    <li>
                      Very heavy bleeding, severe pain or pregnancy-related
                      bleeding needs urgent medical attention.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Cancer Supportive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      This is supportive care for strength, diet, energy and
                      emotional balance during serious illness.
                    </li>
                    <li>
                      It should not be understood as a cure or a replacement
                      for oncology treatment.
                    </li>
                    <li>
                      Tell your cancer treatment team about any herbal medicine,
                      diet change or therapy before using it.
                    </li>
                    <li>
                      Do not delay or stop surgery, chemotherapy, radiotherapy
                      or other advised treatment.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What If Your Health Concern Is Not Listed?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Do not assume that a concern is covered just because Ayurveda
                  is mentioned online.
                </li>
                <li>
                  Contact the team before travelling and describe the problem,
                  its duration and any confirmed diagnosis.
                </li>
                <li>Ask whether suitable care is available at either branch.</li>
                <li>
                  The appointment form includes an Other option, but selecting
                  it does not confirm that a particular treatment is offered.
                </li>
                <li>
                  Ask where else to seek care if your need falls outside the
                  available services.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Supportive Ayurvedic and Wellness Options Are Available?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada says Panchakarma therapies are planned to
                      support cleansing, balance and recovery according to
                      individual assessment.
                    </li>
                    <li>
                      Suitability and frequency are decided after assessment, so
                      avoid choosing a procedure only from an online list.
                    </li>
                    <li>
                      Share existing illnesses, current medicines and mobility
                      concerns before beginning.
                    </li>
                    <li>
                      Ask what the procedure involves, how to prepare, what
                      risks apply and when it should be avoided.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">2. Yoga</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga is described as supporting balance across body, mind
                      and breath, and helping patients build discipline,
                      strength and calm.
                    </li>
                    <li>
                      Mention joint pain, heart disease, recent surgery,
                      pregnancy or dizziness before practising.
                    </li>
                    <li>
                      Ask which movements or breathing practices you should
                      avoid.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Naturopathy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada describes naturopathy as working with the
                      body's natural healing capacity through simple,
                      nature-led practices and supportive routines.
                    </li>
                    <li>
                      Ask what daily routine is advised and how it fits with
                      your current treatment.
                    </li>
                    <li>
                      Do not begin fasting or a restrictive diet without
                      suitable medical advice.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Guided meditation and breath awareness are listed to
                      support emotional steadiness, restful recovery and a
                      calmer healing journey.
                    </li>
                    <li>
                      It can be discussed as one part of a wider routine.
                    </li>
                    <li>
                      It does not replace mental health care when that is
                      needed.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Physiotherapy
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Professional physiotherapy is listed to support safe
                      movement, mobility, strength and recovery alongside the
                      wider care plan.
                    </li>
                    <li>
                      Physiotherapy is a supportive facility and should not be
                      assumed to be an Ayurvedic therapy.
                    </li>
                    <li>
                      Bring injury, surgery or imaging reports that relate to
                      your movement problem.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can Pathology Reports Support Your Care?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <Link
                    href="https://www.balpradaindia.com/pathology-lab"
                    className="text-blue-700 underline"
                  >
                    Balprada Pathology Lab
                  </Link>{" "}
                  supports blood, urine and diagnostic testing.
                </li>
                <li>
                  Frequently requested tests include kidney, liver, thyroid,
                  diabetes and lipid profiles, along with blood count and urine
                  tests.
                </li>
                <li>
                  Reports can support assessment and progress review, but
                  testing is not a treatment.
                </li>
                <li>
                  Ask whether your earlier reports are sufficient before
                  repeating a test.
                </li>
                <li>
                  Contact the laboratory to confirm preparation, price and
                  reporting time.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Role Do Diet and Daily Routine Play?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Diet discipline and lifestyle correction form part of
                  Balprada's described approach, where suitable.
                </li>
                <li>
                  Describe your usual meals, meal timings, sleep, physical
                  activity and tobacco or alcohol use honestly.
                </li>
                <li>
                  Ask which changes matter most for your condition, so the plan
                  stays practical for your household and work routine.
                </li>
                <li>
                  Mention food allergies, fasting practices and any diet already
                  advised for diabetes, kidney disease or another condition.
                </li>
                <li>
                  Avoid copying a relative's diet or home remedy. Advice
                  that suits one person may be unsafe for another.
                </li>
                <li>
                  Ask for written instructions if the routine includes several
                  steps.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can You Follow Your Plan and Track Changes?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Keep one folder for prescriptions, reports and diet
                  instructions.
                </li>
                <li>
                  Keep a simple diary of medicine timing, symptoms, food routine
                  and any unwanted effects.
                </li>
                <li>
                  Record readings such as blood sugar or blood pressure if you
                  have been asked to monitor them.
                </li>
                <li>
                  Bring this record to follow-up, where reports, symptoms, food
                  routine and medicine response may be reviewed.
                </li>
                <li>
                  Feeling better is not by itself a reason to stop an ongoing
                  prescribed medicine.
                </li>
                <li>
                  If symptoms worsen, seek medical advice without waiting for
                  your planned review.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Should You Choose the Right Option?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Start with your diagnosis and health goal rather than the
                  name of a therapy.
                </li>
                <li>
                  Ask why a particular medicine or facility is suitable for
                  you.
                </li>
                <li>
                  Understand the expected role of the plan, its limits and
                  possible side effects.
                </li>
                <li>Ask how long you should follow it before a review.</li>
                <li>
                  Check whether it is safe with your other medicines and health
                  conditions.
                </li>
                <li>Find out what you should do if symptoms worsen.</li>
                <li>
                  Ask which parts of the plan are essential and which are
                  optional.
                </li>
                <li>
                  Be cautious about guaranteed cures, fixed recovery times or
                  advice to abandon necessary treatment.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Safe Use of Ayurvedic Medicines
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Use medicines only as advised for you, and do not share them
                  with family members.
                </li>
                <li>
                  Ask for the medicine name, ingredients, dose, timing,
                  duration and storage instructions.
                </li>
                <li>Check labels and expiry details where applicable.</li>
                <li>
                  Herbal does not automatically mean safe. Some products may
                  cause side effects or interact with other medicines.
                </li>
                <li>
                  Report a rash, vomiting, unusual weakness or any worrying
                  change promptly.
                </li>
                <li>
                  Seek emergency care for facial swelling, breathing difficulty
                  or fainting.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Can Rampur Patients Plan a Visit?
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Prepare Your Information
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Collect previous prescriptions, recent reports and
                      current medicines.
                    </li>
                    <li>
                      Note your symptoms, how long you have had them, your diet
                      routine and allergies.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Request an Appointment
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Use the{" "}
                      <Link
                        href="https://www.balpradaindia.com/appointment"
                        className="text-blue-700 underline"
                      >
                        Balprada appointment page
                      </Link>{" "}
                      and choose the Main Branch or Moradabad Branch.
                    </li>
                    <li>
                      Select the relevant health concern, or choose Other if
                      your concern is not listed.
                    </li>
                    <li>
                      Confirm your visit time and the availability of any
                      required facility before leaving Rampur.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Branches and Contacts
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Main Branch: Mohalla Vijaynagar, Village Bhidwari, P.O.
                      Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh
                      244415. Listed daily from 10:00 AM to 2:00 PM. Phone:
                      8126364606.
                    </li>
                    <li>
                      Moradabad Branch: F-19, Sector-13, New Moradabad, Delhi
                      Road, Moradabad, Uttar Pradesh 244001. Call 9410447000 to
                      check availability before visiting.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD and Charges
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Free OPD consultation is announced for the 15th of every
                      month, with consultation timing of 10:00 AM to 2:00 PM.
                    </li>
                    <li>
                      Do not assume medicines, tests or therapies are free.
                    </li>
                    <li>
                      Ask about charges separately, and confirm the branch
                      before travelling.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask About Any Advised Treatment
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>What is this treatment intended to support?</li>
                <li>Are there conditions in which I should avoid it?</li>
                <li>Do I need any diet or routine changes?</li>
                <li>How will progress be checked?</li>
                <li>How many visits or sessions may be needed?</li>
                <li>What charges should my family plan for?</li>
                <li>Should my current treating medical team be informed?</li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Discuss Your Health Concern With Balprada
              </h2>


              <p className="mb-6 text-black">
                Choose care based on assessment and safety, not simply on a
                treatment being called &quot;best.&quot; Keep your reports
                ready and share your main concern clearly. Call 8126364606 or
                WhatsApp the team to plan your visit from Rampur.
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
                    Book an Appointment
                  </button>
                </Link>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                FAQs About Ayurvedic Treatments in Rampur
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