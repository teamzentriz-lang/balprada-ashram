import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicMedicineForDiabetesRampur() {
  const faqs = [
    {
      q: "Q1. Can Ayurvedic medicine cure diabetes?",
      a: "No outcome can be promised. Balprada's care is supportive and gradual, and it works alongside your existing treatment rather than replacing it.",
    },
    {
      q: "Q2. Can I stop my diabetes medicines if I start Ayurvedic medicine?",
      a: "No. Prescribed medicines should only be changed under the guidance of your treating provider. Tell the Ayurvedic team about everything you take.",
    },
    {
      q: "Q3. Which Ayurvedic medicine is used for diabetes at Balprada?",
      a: "It depends on your assessment. The website does not list specific formulations, so please ask what is advised for you and why.",
    },
    {
      q: "Q4. Is there an Ayurvedic centre for diabetes in Rampur city?",
      a: "Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q5. What should I bring?",
      a: "Previous prescriptions, recent blood-sugar readings and reports, a list of medicines, and notes on your routine.",
    },
    {
      q: "Q6. Is there a free consultation?",
      a: "Yes, through the free OPD on the 15th of every month.",
    },
    {
      q: "Q7. How often will I need follow-up?",
      a: "It depends on your condition. Follow-up timing is set after assessment, so please ask when you book.",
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
                Ayurvedic Medicine for Diabetes in Rampur: What to Know Before
                You Start
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you or someone in your family lives with diabetes, it is
                  natural to wonder about Ayurvedic medicine. People in Rampur
                  often ask whether Ayurveda can help, what such care involves,
                  and how to try it without putting their health at risk. Those
                  are the right questions, and this page answers them plainly.
                </li>
                <li>
                  We will be direct about two things at the start. First,
                  Balprada Ayurvedic Hospital &amp; Research Center, whose
                  centres are in neighbouring Moradabad district, offers
                  diabetes care as part of a wider plan, not as a single magic
                  medicine. Second, Ayurvedic care is supportive and gradual,
                  and no outcome can be promised. If you are already taking
                  prescribed medicines for diabetes, please read the safety
                  section below before changing anything.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What &quot;Ayurvedic Medicine for Diabetes&quot; Really Means
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Many people picture a bottle or a powder that deals with
                  diabetes by itself. Ayurvedic care for a long-term condition
                  rarely works that way. Medicines are usually one part of a
                  plan that also includes food, daily routine, physical
                  activity and regular review.
                </li>
                <li>
                  This matters because diabetes is a condition that responds to
                  daily habits. A medicine taken without attention to meals,
                  movement, sleep and stress is unlikely to give the steady
                  support a person is hoping for. A good Ayurvedic plan treats
                  the medicine as one piece, and it keeps your existing
                  treatment and monitoring in place.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Balprada Approaches Diabetes Care
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Care starts with the full health picture. Symptoms, medical
                  history, current treatment, food habits, sleep, stress and
                  daily routine are considered first, and diagnostic reports
                  may be reviewed where relevant. This is the opposite of
                  handing out a standard pack. It means the plan is shaped
                  around you.{" "}
                  <Link
                    href="https://www.balpradaindia.com"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
                <li>
                  The approach reviews medical history and current reports,
                  then gives food and activity guidance, Ayurvedic care and
                  regular follow-up. In simple terms, you can expect a plan
                  built from these parts:{" "}
                  <Link
                    href="https://www.balpradaindia.com"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
              </ul>


              <div className="mt-6 space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. A full health review
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Your history, current treatment, reports, habits and
                      routine are looked at together.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Ayurvedic medicines, where suitable
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The care plan may include Ayurvedic medicines. Whether
                      they are advised for you is decided after assessment.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Food discipline
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Diet guidance and food discipline are part of the care.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Lifestyle and physical activity
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Lifestyle correction and physical activity are mentioned
                      as part of the plan.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Blood-sugar monitoring
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Regular blood-sugar monitoring is part of the care.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Regular review
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Progress is reviewed regularly through consultation,
                      routine and regular review.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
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
                Which Medicines Will You Be Given?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  This is a fair question, and the honest answer is that it
                  depends on your assessment. Balprada's website does not
                  list specific herbs, formulations or products for diabetes,
                  and we do not want to name any here, because the right choice
                  differs from person to person.
                </li>
                <li>
                  What you can do is ask. When a medicine is advised, you are
                  entitled to know what it is, how and when to take it, how
                  long it is meant to continue, and how it fits with anything
                  you already take. A responsible Ayurvedic centre will explain
                  this in plain language. Balprada also produces herbal
                  medicines in-house, so you can ask how a particular medicine
                  is prepared.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Safety First: Please Read This
              </h2>


              <p className="mb-4 text-gray-700">
                Diabetes is a serious condition, and some mistakes are
                dangerous. These points matter more than anything else on this
                page.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Do not stop or change prescribed medicines on your own
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Prescribed medicines should only be changed under the
                      guidance of the treating provider. This includes tablets
                      and insulin. Starting Ayurvedic medicine is not a reason
                      to stop what you have been prescribed.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Tell the team about everything you take
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Mention every tablet, insulin, supplement and home remedy.
                      Different medicines can affect one another, so complete
                      information protects you.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Keep monitoring your blood sugar
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Continue checking as you have been advised, and keep a
                      record to bring to your visit.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Keep your regular healthcare provider informed
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Let them know what you are taking, so that your care
                      stays coordinated.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Be cautious about big claims
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Be wary of any product or centre that promises to cure
                      diabetes, or that asks you to stop your current treatment.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Food and Routine: The Everyday Part of Care
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  For diabetes, what happens at home counts for a great deal.
                  Ayurvedic care places weight on food discipline, which means
                  regular meals, thoughtful choices and steady habits rather
                  than occasional extremes. Balprada's approach also looks
                  at sleep, stress and movement, because all of them can
                  influence how you feel and how steady your routine is.
                </li>
                <li>
                  The website does not give specific meal plans or foods to
                  avoid, so any dietary advice you receive will be tailored to
                  you at your consultation. Come with questions, and be honest
                  about what you eat now. Advice that fits your real life is
                  far easier to follow than advice that assumes a perfect
                  routine.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Tests and Reports
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Reports help the team review your health and see how you are
                  progressing. The Pathology Lab offers blood, urine and other
                  diagnostic tests. Bring your recent blood-sugar readings and
                  test reports, as well as any earlier prescriptions, so that
                  nothing has to be guessed.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Related Care Areas
              </h2>


              <p className="mb-4 text-gray-700">
                Diabetes often sits alongside other concerns, and
                Balprada's care areas reflect that.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Diabetes and thyroid care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers hypothyroidism, hyperthyroidism and metabolic and
                      weight balance, alongside diabetes.{" "}
                      <Link
                        href="https://www.balpradaindia.com"
                        className="text-blue-700 underline"
                      >
                        www.balpradaindia.com
                      </Link>
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Heart and lifestyle care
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
                    3. Kidney and urinary care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Diabetes can affect other parts of the body, so kidney
                      reports matter for many patients.
                    </li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      If you have more than one concern, mention all of them at
                      your first consultation.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who May Ask About Ayurvedic Care for Diabetes
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. People who want a whole-person approach
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Those who prefer to look at food, routine and stress
                      along with medicines.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Families managing a long-term condition
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Care for diabetes is a long road, and regular review can
                      help keep it on track.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. People who want support alongside existing treatment
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Ayurvedic care here is meant to work with your current
                      care, not replace it.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask at Your Consultation
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>What does my plan include, and for how long?</li>
                <li>
                  Which medicines are you advising, and what are they for?
                </li>
                <li>How do they fit with the medicines I already take?</li>
                <li>What should I change in my meals and routine?</li>
                <li>
                  How often should I check my blood sugar, and what should I
                  report?
                </li>
                <li>
                  How will my progress be reviewed, and how often will I come
                  back?
                </li>
                <li>
                  Write the answers down, or ask for key points on WhatsApp, so
                  that you can follow the plan at home.
                </li>
              </ul>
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
                  Moradabad, on Delhi Road. Both are in the district next to
                  Rampur, and patients from Rampur are welcome.{" "}
                  <Link
                    href="https://www.balpradaindia.com"
                    className="text-blue-700 underline"
                  >
                    www.balpradaindia.com
                  </Link>
                </li>
                <li>
                  Because diabetes care involves follow-up, think about how
                  often you can travel before you start, and ask about the
                  likely number of visits when you call.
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
                    Moradabad Branch
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001. Phone: 9410447000. Consultation is
                      available on Sundays, so call before visiting.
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
                  <h3 className="mb-3 font-semibold text-gray-900">Free OPD</h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Balprada holds a free OPD on the 15th of every month,
                      which can be a low-cost way to have a first consultation.
                      Call ahead to confirm timings.
                    </li>
                  </ul>
                </div>
              </div>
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
                      Enter patient details, choose a preferred branch and
                      select Diabetes and Thyroid Care as the health concern,
                      then submit your request.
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
                What to Bring to Your First Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent blood-sugar readings and test reports</li>
                <li>
                  A list of every medicine you take, including insulin if used
                </li>
                <li>Notes on your symptoms and how long you have had them</li>
                <li>A short description of your meals and daily routine</li>
                <li>
                  Bring a family member who knows your history, especially for
                  older patients, and keep reports in one folder in date order.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When to Seek Urgent Medical Care
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurvedic care is supportive and long-term and does not
                  replace emergency treatment. If you or a family member with
                  diabetes has very high or very low blood sugar symptoms, such
                  as extreme thirst, repeated vomiting, confusion, fainting,
                  heavy sweating with shakiness, or difficulty breathing, go to
                  the nearest hospital immediately. Do not wait for an
                  Ayurvedic appointment.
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