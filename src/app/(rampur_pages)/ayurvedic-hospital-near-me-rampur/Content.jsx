import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function AyurvedicHospitalNearMeRampur() {
  const faqs = [
    {
      q: "Q1. Is there an Ayurvedic hospital inside Rampur city run by Balprada?",
      a: "No. Balprada's centres are at Bilari and in New Moradabad, both in Moradabad district. Patients from Rampur are welcome at either.",
    },
    {
      q: "Q2. What are the timings?",
      a: "Consultation runs from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week. At the Moradabad Branch, a vaidya is available on Sundays, so call before visiting.",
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
      q: "Q6. Does Balprada have a pathology lab?",
      a: "Yes. The Pathology Lab offers blood, urine and other diagnostic tests.",
    },
    {
      q: "Q7. Can I buy herbal products?",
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
                Ayurvedic Hospital Near Me in Rampur: What to Know Before You
                Choose and Travel
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  When you type &quot;Ayurvedic hospital near me&quot; while
                  sitting in Rampur, you want a quick, honest answer: where is
                  it, is it open, what does it treat, and is the trip worth
                  making?
                </li>
                <li>
                  This page gives you those answers for Balprada Ayurvedic
                  Hospital &amp; Research Center, whose centres are in
                  neighbouring Moradabad district and who welcome patients from
                  Rampur.
                </li>
                <li>
                  We want to be upfront about one thing. Balprada does not have
                  a branch inside Rampur city. If you need a centre within
                  Rampur itself, this page will not change that.
                </li>
                <li>
                  If you are willing to travel a little for a patient-first
                  Ayurvedic centre with a long record of service, read on,
                  because the details below will help you decide and plan.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Is Balprada Really &quot;Near&quot; Rampur?
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada has two centres. The Main Branch is in Village
                  Bhidwari, Tehsil Bilari, Moradabad district, and the
                  Moradabad Branch is at F-19, Sector-13, New Moradabad, on
                  Delhi Road.
                </li>
                <li>
                  Both are in the district that borders Rampur, which is why
                  Rampur families often consider them. Directions are on the{" "}
                  <Link
                    href="https://www.balpradaindia.com/contact"
                    className="text-blue-700 underline"
                  >
                    contact page
                  </Link>
                  .
                </li>
                <li>
                  The website does not give distances or travel times from
                  Rampur, and we would rather not guess.
                </li>
                <li>
                  The best way to judge the journey is to look up the route on
                  your phone's map from your own address, and then call
                  the branch to confirm timings. A short call before you leave
                  is worth more than any estimate.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What an Ayurvedic Hospital Offers
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Many people are not sure what to expect, so here is a simple
                  picture. An Ayurvedic hospital looks at your whole health
                  instead of a single symptom.
                </li>
                <li>
                  It combines a consultation with a vaidya, Ayurvedic
                  medicines, advice on food and routine, supportive therapies
                  and regular follow-up.
                </li>
                <li>
                  Balprada supports chronic concerns through consultation,
                  Ayurvedic medicines, diet discipline, supportive facilities
                  and follow-up.
                </li>
                <li>
                  Its approach is gradual and long-term, not a quick fix, and
                  no outcome can be promised. More details are on the{" "}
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
                Services You Can Find at Balprada
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Ayurvedic Consultation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The starting point for everything. The vaidya listens,
                      reviews your reports and plans your care.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Six Care Areas
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Kidney and urinary care, liver and digestive care, cancer
                      supportive care, heart and lifestyle care, diabetes and
                      thyroid care, and women's wellness. The full list is
                      on the{" "}
                      <Link
                        href="https://www.balpradaindia.com/"
                        className="text-blue-700 underline"
                      >
                        Balprada website
                      </Link>
                      .
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Panchakarma
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Panchakarma therapies are planned to support cleansing,
                      balance and recovery according to individual assessment.
                    </li>
                    <li>
                      They are doctor-guided and not suitable for everyone.
                      More details are on the{" "}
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
                    4. Yoga and Meditation
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Breath and posture practice, routine building, and
                      support for stress and sleep.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Naturopathy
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
                    6. Physiotherapy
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
                    7. Pathology Lab
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Blood, urine and other diagnostic tests that help doctors
                      review your health.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    8. Herbal Medicines and Organic Food
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      In-house herbal medicines, plus organic food.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Opening Hours and Days
              </h2>


              <p className="mb-6 text-gray-700">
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
                      A vaidya is available on Sundays, and the page advises
                      calling before visiting to confirm availability.
                    </li>
                    <li>
                      Hours at this branch are not listed on the website. More
                      details are on the{" "}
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
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Free OPD
                  </h3>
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
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </li>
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
                    <li>Phone: 9410447000</li>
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
                How to Decide Which Branch to Visit
              </h2>


              <p className="mb-4 text-gray-700">
                If you are choosing between the two, think about these points:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Your preferred day:</span>{" "}
                  For weekdays and most days of the week, the Main Branch lists
                  daily timings. For Sundays, the Moradabad Branch has a vaidya
                  available.
                </li>
                <li>
                  <span className="font-semibold">Your route:</span> Check the
                  journey from your address on a map, and choose the branch
                  that is easier to reach.
                </li>
                <li>
                  <span className="font-semibold">
                    The service you need:
                  </span>{" "}
                  The website does not say which branch offers which therapy,
                  so ask when you call, especially if you want to discuss
                  Panchakarma.
                </li>
                <li>
                  <span className="font-semibold">
                    The kind of setting you want:
                  </span>{" "}
                  The Main Branch is an ashram and clinic, a calm setting that
                  reflects Balprada's seva-based roots, while the
                  Moradabad Branch is in the city.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Patients Look Beyond Their Own City
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Choosing a centre outside your own city is a practical
                  decision, and there are sensible reasons for it.
                </li>
                <li>
                  Families often want a place where the doctor spends time
                  listening, where medicines are prepared by the institution
                  itself, and where follow-up is built into the plan.
                </li>
                <li>
                  Balprada has practised since 1991 with a focus on seva, or
                  selfless service, and it combines consultation, in-house
                  herbal medicines, diet guidance, yoga, panchakarma and
                  follow-up in one setting.
                </li>
                <li>
                  A centre like this is worth a journey when the condition is
                  long-standing and the plan needs patient attention.
                </li>
                <li>
                  For a minor or urgent problem, a nearby clinic is the better
                  first stop.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Judge Any Ayurvedic Centre Before You Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Whichever centre you choose, a few questions tell you a lot.
                  Does the doctor listen before prescribing? Is the plan
                  explained in plain language? Are your reports and existing
                  medicines taken seriously? Is follow-up part of the plan?
                  Does the centre avoid promising guaranteed results?
                </li>
                <li>
                  A good Ayurvedic centre is honest about what it can and
                  cannot do, and it is comfortable with you consulting your
                  regular doctor as well.
                </li>
                <li>
                  Look also for transparency on practical matters such as
                  timings, branch addresses and contact numbers.
                </li>
                <li>
                  Balprada lists its branches, phone numbers, timings and email
                  openly, and it asks you to call before visiting so that
                  nobody travels in vain.
                </li>
                <li>
                  Before you commit, it is also reasonable to ask about the
                  qualifications of the vaidya you will see, since a team page
                  is available on the website for the people behind the work.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Not to Wait for an Ayurvedic Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Please be clear about this. Ayurvedic care at Balprada is
                  supportive and long-term. It does not replace emergency
                  treatment.
                </li>
                <li>
                  If you or a family member has severe pain, difficulty
                  breathing, chest pain, heavy bleeding, sudden weakness or any
                  other emergency, go to the nearest hospital immediately.
                </li>
                <li>
                  Ayurvedic consultation can wait; an emergency cannot.
                </li>
              </ul>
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
                  Balprada asks patients to bring previous prescriptions,
                  recent reports, current medicines, and notes on symptoms, how
                  long they have lasted, and diet routine.
                </li>
                <li>
                  Also bring a family member, especially for older patients,
                  and keep reports in one folder in date order. More details
                  are on the{" "}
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
                Before You Set Out: A Short Checklist
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Call the branch:</span>{" "}
                  Confirm that the vaidya is available on your chosen day.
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
                  change with your treating doctor.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens at Your First Consultation
              </h2>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. The Vaidya Listens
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
                    2. Your Reports Are Reviewed
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Previous prescriptions and test results help the doctor
                      see the full picture.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. A Plan Is Explained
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
                    4. Follow-Up Is Set
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Follow-up timing depends on your condition, and progress
                      is reviewed over time.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Care Areas in More Detail
              </h2>


              <p className="mb-6 text-gray-700">
                If you are searching with a specific problem in mind, these are
                the care areas Balprada lists:
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and Urinary Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Covers kidney failure, kidney stones and swelling.</li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and Digestive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>Covers fatty liver, jaundice and weak digestion.</li>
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
                    <li>Covers blood pressure, diabetes and obesity.</li>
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


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Plan Your Visit to Balprada from Rampur
              </h2>


              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                confirm timings, choose the right branch and plan your journey
                from Rampur before you set out.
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