import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicTreatmentRampur() {
  const faqs = [
    {
      q: "Q1. Is there a Balprada centre in Rampur city?",
      a: "No. Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q2. What conditions does Balprada support?",
      a: "Kidney and urinary care, liver and digestive care, cancer supportive care, heart and lifestyle care, diabetes and thyroid care, and women's wellness.",
    },
    {
      q: "Q3. What should I bring for the first consultation?",
      a: "Previous prescriptions, recent reports, your current medicines, notes on your symptoms, and a description of your diet.",
    },
    {
      q: "Q4. How long does treatment take?",
      a: "It depends on your condition. Follow-up timing is set by the doctor and reviewed over time.",
    },
    {
      q: "Q5. Can I take Ayurvedic medicines with my regular medicines?",
      a: "Tell the vaidya about every medicine you take, and discuss any change with your treating doctor. Do not stop prescribed medicines on your own.",
    },
    {
      q: "Q6. Can I buy Balprada's herbal products?",
      a: "You can enquire about herbal tea, spices, oils and avaleh by phone or through the contact form.",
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
                Ayurvedic Treatment in Rampur: How Balprada Builds a Care Plan
                Around You
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  When people search for Ayurvedic treatment in Rampur, they
                  are usually not looking for a single medicine. They want to
                  know who will examine them, what the plan will involve, how
                  long it may take, and whether it is safe alongside their
                  current care.
                </li>
                <li>This page answers those questions plainly.</li>
                <li>
                  Balprada Ayurvedic Hospital &amp; Research Center has its
                  centres in neighbouring Moradabad district, and patients from
                  Rampur are welcome.
                </li>
                <li>
                  Balprada supports chronic concerns through consultation,
                  Ayurvedic medicines, diet discipline, supportive facilities
                  and follow-up.
                </li>
                <li>
                  Call 8126364606 or book an appointment when you are ready.
                  More answers are available on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/faq"
                    className="text-blue-700 underline"
                  >
                    FAQ page
                  </Link>
                  .
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ayurvedic Treatment for Rampur Patients: Where Care Is
                Available
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. Its Main
                  Branch is in Village Bhidwari, Tehsil Bilari, Moradabad
                  district, and its Moradabad Branch is at F-19, Sector-13, New
                  Moradabad.
                </li>
                <li>
                  Both are in the district next to Rampur. Directions are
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
                  Ayurvedic treatment for long-standing concerns usually means
                  more than one visit, so it helps to know the travel involved
                  before you begin. Timings and contact details are given
                  further down.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Ayurvedic Treatment Looks Like at Balprada
              </h2>


              <p className="mb-6 text-gray-700">
                Treatment here is not a single prescription. It is a plan with
                five working parts:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The vaidya listens to your symptoms, history, digestion,
                      sleep, diet and daily routine, and reviews your reports
                      and current medicines.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Ayurvedic Medicines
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
                    3. Diet Discipline
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Food is treated as part of the plan, not an afterthought.
                    </li>
                    <li>
                      Advice on what to eat, when to eat and what to avoid
                      often matters as much as the medicine.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Supportive Facilities
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga, naturopathy, physiotherapy, meditation and
                      doctor-guided Panchakarma can be coordinated with the
                      plan where suitable.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Follow-Up
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Follow-up timing depends on the patient's condition,
                      and reports, symptoms, diet and medicine response may be
                      reviewed over time. More details are on the{" "}
                      <Link
                        href="https://www.balpradaindia.com/faq"
                        className="text-blue-700 underline"
                      >
                        FAQ page
                      </Link>
                      .
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Six Care Areas at Balprada
              </h2>


              <p className="mb-6 text-gray-700">
                Balprada organises its treatments into six care areas. The
                summaries below show what each covers. For condition-specific
                detail, use the links in the list at the end of this page.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and Urinary Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers kidney failure, kidney stones and swelling.
                    </li>
                    <li>
                      Kidney conditions need careful monitoring, so bring
                      recent creatinine and urea reports, and never stop
                      dialysis or prescribed medicines on your own.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and Digestive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers fatty liver, jaundice and weak digestion.
                    </li>
                    <li>
                      Digestion is central in Ayurveda, so diet and routine
                      carry a lot of weight in these plans.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Cancer Supportive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers strength and recovery, diet guidance and stress
                      support.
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
                    <li>
                      Covers blood pressure, diabetes and obesity, with
                      attention to diet, routine and yoga.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Diabetes and Thyroid Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Covers diabetes, hypothyroidism and hyperthyroidism.
                    </li>
                    <li>
                      These are long-term conditions where steady habits matter
                      most.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Women's Wellness
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Covers hormonal balance, menstrual health and weakness.</li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Role of Herbal Medicines
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  One of Balprada's distinguishing features is in-house
                  herbal medicine production. The centre offers in-house herbal
                  medicines and organic food.
                </li>
                <li>
                  Enquiries about herbal tea, spices, oils and avaleh can be
                  made through the{" "}
                  <Link
                    href="https://www.balpradaindia.com/"
                    className="text-blue-700 underline"
                  >
                    Balprada website
                  </Link>{" "}
                  or by phone. More details are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/faq"
                    className="text-blue-700 underline"
                  >
                    FAQ page
                  </Link>
                  .
                </li>
                <li>A few sensible rules apply to any herbal product:</li>
                <li>
                  <span className="font-semibold">
                    Take it only as advised:
                  </span>{" "}
                  Your vaidya chooses what suits you, so avoid copying what
                  worked for a relative or neighbour.
                </li>
                <li>
                  <span className="font-semibold">
                    Tell the doctor about everything else you take:
                  </span>{" "}
                  This includes prescription drugs, supplements and home
                  remedies.
                </li>
                <li>
                  <span className="font-semibold">Be patient:</span> Herbal
                  treatment for chronic concerns is generally steady and
                  gradual, not instant.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Diet and Lifestyle: The Part Many People Skip
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Many patients arrive hoping a medicine will do all the work.
                  In Ayurvedic care, food and routine are central, and a good
                  plan will ask you to change some habits.
                </li>
                <li>Typical areas the vaidya may discuss include:</li>
                <li>Meal timing and regularity</li>
                <li>Foods that suit or aggravate your condition</li>
                <li>Sleep and daily routine</li>
                <li>Movement and stress</li>
                <li>
                  Following these instructions consistently is often what
                  separates a plan that works from one that stalls.
                </li>
                <li>
                  Balprada also offers organic food, which fits this
                  diet-first thinking.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Supportive Therapies Beside Medicines
              </h2>


              <p className="mb-6 text-gray-700">
                Balprada's facilities are meant to work together with the
                consultation:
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
                    </li>
                    <li>
                      They are doctor-guided and not suitable for everyone.
                      Read more on the{" "}
                      <Link
                        href="https://www.balpradaindia.com/facilities/panchakarma"
                        className="text-blue-700 underline"
                      >
                        Panchakarma facility page
                      </Link>
                      .
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Yoga and Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Yoga offers breath and posture practice, routine building
                      and stress support, and meditation offers breath
                      awareness for stress, sleep and emotional steadiness. See
                      the{" "}
                      <Link
                        href="https://www.balpradaindia.com/facilities"
                        className="text-blue-700 underline"
                      >
                        facilities page
                      </Link>
                      .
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
                Tests and Monitoring
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  The Pathology Lab offers blood, urine and other diagnostic
                  tests to help doctors review health details.
                </li>
                <li>
                  Reports give the doctor a starting point and a way to track
                  progress over time.
                </li>
                <li>
                  Bring your latest reports even if you expect to repeat some
                  tests.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Expect: A Realistic View
              </h2>


              <p className="mb-4 text-gray-700">
                Honest expectations make for better outcomes, so please keep
                these points in mind:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">No promised results:</span>{" "}
                  Ayurvedic treatment is supportive and long-term. Responses
                  vary from person to person, and no outcome can be guaranteed.
                </li>
                <li>
                  <span className="font-semibold">
                    Progress is reviewed, not assumed:
                  </span>{" "}
                  Your symptoms, reports, diet and medicine response are looked
                  at over time, and the plan can change.
                </li>
                <li>
                  <span className="font-semibold">
                    Some conditions need urgent care first:
                  </span>{" "}
                  For emergencies, seek urgent medical care before anything
                  else.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Working Alongside Your Own Doctor
              </h2>


              <p className="mb-4 text-gray-700">
                Ayurvedic treatment is best used in step with your regular
                care. Please:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">
                    Never stop prescribed medicines on your own:
                  </span>{" "}
                  This matters especially for kidney disease, diabetes, blood
                  pressure, heart conditions and cancer.
                </li>
                <li>
                  <span className="font-semibold">
                    Share your full history:
                  </span>{" "}
                  Tell the vaidya about existing conditions, current medicines
                  and past reports.
                </li>
                <li>
                  <span className="font-semibold">
                    Keep your treating doctor informed:
                  </span>{" "}
                  Let them know what you are taking so that nothing conflicts.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Preparing for Your First Visit From Rampur
              </h2>


              <p className="mb-4 text-gray-700">
                Bring the following to make the consultation useful:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>Previous prescriptions</li>
                <li>Recent test reports and scans</li>
                <li>A list of your current medicines</li>
                <li>Notes on your symptoms and how long you have had them</li>
                <li>A short description of your diet routine</li>
                <li>
                  Bring a family member who knows your history, especially for
                  older patients, and keep reports in one folder in date order.
                </li>
              </ul>
            </section>


            


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation at Balprada
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                plan your visit from Rampur, confirm vaidya availability and
                discuss your health concerns before you travel.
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