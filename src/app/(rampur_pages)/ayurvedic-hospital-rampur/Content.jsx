import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function BalpradaAyurvedicHospitalRampur() {
  const faqs = [
    {
      q: "Q1. Is there a Balprada Ayurvedic hospital in Rampur?",
      a: "No. Balprada's centres are in Moradabad district: the Main Branch in Tehsil Bilari and the Moradabad Branch in New Moradabad. Patients from Rampur are welcome at either centre.",
    },
    {
      q: "Q2. What are the consultation timings?",
      a: "Consultation runs from 10:00 AM to 2:00 PM, and the ashram and clinic are open seven days a week. At the Moradabad Branch, a vaidya is available on Sundays, so call before visiting.",
    },
    {
      q: "Q3. Is there a free consultation?",
      a: "Yes. Balprada holds a free OPD on the 15th of every month.",
    },
    {
      q: "Q4. What should I bring for my first visit?",
      a: "Bring previous prescriptions, recent reports, your current medicines, notes on your symptoms and how long they have lasted, and a description of your diet routine.",
    },
    {
      q: "Q5. Can Ayurveda help with chronic conditions?",
      a: "Balprada supports chronic concerns through consultation, Ayurvedic medicines, diet discipline, supportive facilities and follow-up. Results vary from person to person, and no outcome can be promised. For emergencies, seek urgent medical care first.",
    },
    {
      q: "Q6. Does Balprada have a pathology lab?",
      a: "Yes. The Pathology Lab offers blood, urine and other diagnostic tests that help doctors review your health.",
    },
    {
      q: "Q7. How often do I need follow-ups?",
      a: "It depends on your condition. Your reports, symptoms, diet and response to medicines are reviewed over time, and the vaidya will advise on timing.",
    },
    {
      q: "Q8. Can I buy herbal products from Balprada?",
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
                Ayurvedic Hospital for Rampur Patients: Balprada Ayurvedic
                Hospital &amp; Research Center
              </h1>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  If you live in Rampur and are searching for an Ayurvedic
                  hospital that offers a patient-first, long-term approach,
                  Balprada Ayurvedic Hospital &amp; Research Center in
                  neighbouring Moradabad district is worth knowing about.
                </li>
                <li>
                  For more than 35 years, Balprada has combined Ayurvedic
                  consultation, in-house herbal medicines, diet guidance, yoga,
                  panchakarma and follow-up care in a calm, ashram-based
                  setting.
                </li>
                <li>
                  This page explains what Balprada offers, which health
                  concerns it supports, how a first visit works, and how
                  families from Rampur can reach the centre.
                </li>
                <li>
                  Book an appointment or call 8126364606 before you plan your
                  visit.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Looking for an Ayurvedic Hospital Near Rampur? Here Is What to
                Know First
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada does not have a branch inside Rampur city. Its two
                  centres are in Moradabad district, which borders Rampur
                  district: the Main Branch (Ashram and Clinic) in Tehsil
                  Bilari, and the Moradabad Branch in Sector-13, New
                  Moradabad, on Delhi Road.
                </li>
                <li>
                  Patients from Rampur and nearby towns are welcome at either
                  centre.
                </li>
                <li>
                  We say this plainly because choosing where to take a family
                  member for long-term care is a serious decision.
                </li>
                <li>
                  Before you travel, it helps to know the exact address, the
                  consultation hours, and what to carry. All of that is covered
                  below.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Balprada: More Than 35 Years of Ayurvedic Care
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada was started in 1991 by Sw. Vaidya Vijay Pal Singh
                  Ji with a focus on seva, or selfless service, and Ayurvedic
                  healing.
                </li>
                <li>
                  Over the years it has grown into a combined clinic, research
                  centre, pathology lab, yoga and naturopathy space and
                  ashram-based social service institution.
                </li>
                <li>
                  The tone of the place reflects its roots. Care is meant to be
                  warm and unhurried.
                </li>
                <li>
                  Patients are treated as people, not case files, and the
                  approach brings together medicine, diet, yoga, panchakarma
                  and regular follow-up instead of relying on a single
                  prescription.
                </li>
                <li>
                  Balprada also runs a community service arm, Jansewa,
                  supported by the Balprada Jansewa Ashram Trust.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Health Concerns Balprada Supports
              </h2>


              <p className="mb-6 text-gray-700">
                Balprada organises its treatments into six care areas. Each one
                is handled through consultation, Ayurvedic medicines, diet
                discipline, supportive therapies and follow-up. Ayurvedic care
                at Balprada is offered as supportive, long-term care. It does
                not replace emergency treatment, and you should keep your
                regular doctor informed about any plan you follow.
              </p>


              <div className="space-y-8 text-gray-700">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    1. Kidney and Urinary Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      The kidney and urinary care section covers kidney
                      failure, kidney stones and swelling.
                    </li>
                    <li>
                      Kidney conditions need careful monitoring, so bring your
                      latest creatinine, urea and other reports to the first
                      consultation.
                    </li>
                    <li>
                      If you are on dialysis or prescribed medicines, do not
                      stop them on your own; discuss any change with your
                      treating doctor.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    2. Liver and Digestive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Liver and digestive care includes fatty liver, jaundice
                      and weak digestion.
                    </li>
                    <li>
                      In Ayurveda, digestion sits at the centre of health,
                      which is why diet routines and lifestyle changes form a
                      large part of the plan here, alongside herbal medicines.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    3. Diabetes and Thyroid Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Diabetes and thyroid care addresses diabetes,
                      hypothyroidism and hyperthyroidism.
                    </li>
                    <li>
                      These are long-term conditions where steady habits matter
                      most, so regular progress review is built into the care.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    4. Heart and Lifestyle Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Heart and lifestyle care covers blood pressure, diabetes
                      and obesity.
                    </li>
                    <li>
                      The focus is on diet, daily routine, yoga and medicines
                      that support metabolic balance over time.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    5. Cancer Supportive Care
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Cancer supportive care is offered as support alongside,
                      not instead of, oncology treatment.
                    </li>
                    <li>
                      It includes guidance on strength and recovery, diet and
                      stress support.
                    </li>
                    <li>
                      If a family member is under treatment with an oncologist,
                      please share their plan with the Balprada vaidya at the
                      first visit.
                    </li>
                  </ul>
                </div>


                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    6. Women's Wellness
                  </h3>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Women's wellness includes hormonal balance,
                      menstrual health and weakness, approached through diet,
                      herbal support and routine changes.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Makes Ayurvedic Care Different
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Ayurveda looks at the whole person rather than a single
                  symptom.
                </li>
                <li>
                  A vaidya considers digestion, sleep, stress, diet, daily
                  routine and the nature of the illness together.
                </li>
                <li>
                  That is why an Ayurvedic hospital visit usually involves more
                  conversation than you may expect, and why the advice you
                  receive often goes beyond medicines to include what to eat,
                  when to eat, and how to structure your day.
                </li>
                <li>
                  This also explains why results take patience. Chronic
                  conditions develop over years, and Ayurvedic care for them is
                  generally steady and gradual.
                </li>
                <li>
                  A realistic expectation is better than a dramatic promise:
                  you can expect careful assessment, a clear plan and regular
                  review, not an overnight change.
                </li>
                <li>
                  If you are comparing options in and around Rampur, it can
                  help to ask any centre the same practical questions. Who will
                  I consult? How are medicines prepared? How will my progress
                  be tracked? What happens if my condition needs urgent
                  attention?
                </li>
                <li>
                  At Balprada, medicines are made in-house, a pathology lab
                  supports review, and follow-up is part of the plan from the
                  start.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Therapies and Facilities
              </h2>


              <p className="mb-4 text-gray-700">
                Balprada's facilities are designed to support the
                consultation, not replace it. They include:
              </p>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  <span className="font-semibold">Panchakarma:</span> The
                  classical Ayurvedic cleansing and rejuvenation approach, used
                  where the vaidya considers it suitable.
                </li>
                <li>
                  <span className="font-semibold">Yoga and meditation:</span>{" "}
                  For flexibility, breath, stress and daily discipline.
                </li>
                <li>
                  <span className="font-semibold">Naturopathy:</span> Natural,
                  lifestyle-based support.
                </li>
                <li>
                  <span className="font-semibold">Physiotherapy:</span> For
                  movement, strength and recovery.
                </li>
                <li>
                  <span className="font-semibold">Pathology lab:</span> Blood,
                  urine and other diagnostic tests, so the doctor can review
                  your health with current data.
                </li>
                <li>
                  Having a pathology lab on site means you do not have to carry
                  reports between places. It also lets progress be checked
                  against real numbers over time.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How Your First Consultation Works
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  A good Ayurvedic consultation starts with listening. Expect
                  the vaidya to ask about your symptoms, how long you have had
                  them, your diet, your routine and the medicines you already
                  take.
                </li>
                <li>
                  To make the visit useful, bring previous prescriptions,
                  recent test reports and scans, a list of your current
                  medicines, notes on your symptoms and how long they have
                  lasted, and a short description of your daily diet.
                </li>
                <li>
                  From there, the plan can combine Ayurvedic medicines, diet
                  discipline, supportive therapies and a follow-up schedule.
                </li>
                <li>
                  Follow-up timing depends on your condition. Reports,
                  symptoms, diet and your response to medicines are reviewed
                  over time, which is why chronic concerns are approached as a
                  journey rather than a one-time fix.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Free OPD on the 15th of Every Month
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Balprada holds a free OPD on the 15th of every month.
                </li>
                <li>
                  If you are visiting for the first time and want to meet a
                  vaidya without worrying about consultation cost, this is a
                  good day to plan around.
                </li>
                <li>
                  Because crowds can be larger on that day, call ahead on
                  8126364606 to confirm timings. You can read more on the OPD
                  page.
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
                  herbal medicine production.
                </li>
                <li>
                  Its products include herbal tea, spices, oils and avaleh, and
                  you can enquire by phone or through the contact form.
                </li>
                <li>
                  The centre also offers organic food, which fits the
                  diet-first thinking behind its care.
                </li>
                <li>
                  As with any medicine, take herbal products only as advised by
                  your vaidya, especially if you are also on prescription
                  drugs.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Visiting Balprada from Rampur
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
                      A vaidya is available on Sundays. Please call before you
                      go.
                    </li>
                    <li>Email: balpradaindia@gmail.com</li>
                  </ul>
                </div>


                <div>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      Both branches show a map on the contact page. Since you
                      will be travelling from another district, it is sensible
                      to phone first, confirm that the vaidya is available, and
                      plan your visit within the 10:00 AM to 2:00 PM
                      consultation window.
                    </li>
                  </ul>
                </div>
              </div>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Tips for Rampur Families Planning a Visit
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  Call 8126364606 the day before to confirm the vaidya's
                  availability.
                </li>
                <li>
                  Aim to arrive well within the 10:00 AM to 2:00 PM window, not
                  at the end of it.
                </li>
                <li>
                  Bring a family member who knows the patient's history,
                  especially for older patients.
                </li>
                <li>
                  Carry all earlier reports in one folder, in date order.
                </li>
                <li>
                  If you prefer to meet a vaidya at no consultation cost, plan
                  around the free OPD on the 15th.
                </li>
              </ul>
            </section>


            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Families Choose Balprada
              </h2>


              <ul className="list-disc space-y-3 pl-5 text-gray-700">
                <li>
                  In-house herbal medicines, produced by the institution
                  itself.
                </li>
                <li>
                  An ashram-based, peaceful environment that supports a calmer
                  approach to healing.
                </li>
                <li>
                  A combined approach: medicine, diet, yoga, panchakarma and
                  follow-up.
                </li>
                <li>Long-term care with regular progress monitoring.</li>
                <li>A free monthly OPD on the 15th.</li>
                <li>
                  Over three decades of service since 1991, rooted in seva.
                </li>
                <li>
                  You can meet the people behind the work on the team page and
                  see the setting in the gallery.
                </li>
              </ul>
            </section>


            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation at Balprada Ayurvedic Hospital &amp;
                Research Center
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