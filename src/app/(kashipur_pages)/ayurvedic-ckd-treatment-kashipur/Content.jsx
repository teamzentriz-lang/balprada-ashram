import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

/*
  Point formats:
  - "plain text"
  - { label: "Bold label:", text: "rest of the sentence" }
  - { text: "text before link ", email: "balpradaindia@gmail.com", after: " text after link" }
*/

const sections = [
  {
    title: "Why Kashipur Families Look for Ayurvedic CKD Treatment",
    points: [
      "Chronic kidney disease, often called CKD, changes the whole routine of a family. Reports, medicines, diet limits and regular check-ups become part of daily life, and many patients in Kashipur look for a gentler, lifestyle-based Ayurvedic option to use alongside their nephrologist.",
      "The search for Ayurvedic CKD treatment in Kashipur is usually driven by worry about rising creatinine, swelling, weakness, poor appetite and fear of dialysis. Families want clear guidance, not exaggerated promises.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers Ayurvedic consultation and lifestyle care for kidney concerns. It has served patients since 1991 and carries 35 years of experience in natural Ayurvedic care.",
    ],
  },
  {
    title: "Understanding CKD in Simple Words",
    points: [
      "CKD means the kidneys slowly lose some of their ability to filter waste and balance fluids over months or years. It is usually found through blood and urine tests, and it is often linked with long-standing diabetes or high blood pressure.",
      "Common signs can include swelling in the feet or face, tiredness, reduced appetite, changes in urine, itching and breathlessness, but early CKD may show no signs at all, which is why regular testing matters.",
      "The stage and the right treatment plan are decided by your nephrologist using test reports. Ayurvedic care should be understood as supportive guidance and not as a replacement for kidney specialist advice.",
    ],
  },
  {
    title: "What the Balprada Website Says About Kidney Care",
    points: [
      "The Treatments section lists Kidney and Urinary Care, covering kidney function, swelling, stones and diabetes-linked kidney concerns, with separate pages for Kidney Failure, Kidney Stones and Swelling.",
      "The Kidney Failure page describes a whole-person assessment. Symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before Ayurvedic guidance is suggested, and diagnostic reports may be reviewed where relevant.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, and progress is reviewed regularly so that guidance stays practical.",
      "The site does not publish a separate CKD stage-wise protocol, so exact advice for your case is decided only after consultation with the doctor.",
    ],
  },
  {
    title: "What Ayurvedic Care Can and Cannot Do",
    points: [
      "It can support the daily routine around kidney health through diet guidance, lifestyle correction, stress support, better sleep habits and regular review, which are the areas the Balprada plan focuses on.",
      "It cannot replace dialysis, a transplant or emergency treatment when a nephrologist advises them. No responsible centre should ask you to stop prescribed medicines or skip dialysis sessions.",
      "Results differ from person to person and depend on the stage of CKD, the cause, other illnesses and how steadily the diet and routine are followed, so the doctor explains expectations honestly after reviewing your reports.",
    ],
  },
  {
    title: "Your First Consultation for CKD",
    points: [
      "The doctor listens to your main concerns and asks how the problem started, how it has changed and what treatment you are already taking.",
      "Past illnesses such as diabetes or high blood pressure, family history, current prescriptions and recent reports are reviewed before the next step is suggested.",
      "Food habits, fluid intake, sleep, stress and daily routine are discussed, because they are treated as part of the plan and not as side notes.",
      "You receive a clear next step that may include Ayurvedic medicines, diet guidance, lifestyle correction, supportive facilities and a follow-up schedule.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "Recent kidney function reports, including creatinine, urea and any eGFR value, along with older reports so that the doctor can compare changes over time.",
      "Urine reports, ultrasound or imaging reports, blood sugar and HbA1c reports, blood pressure readings and haemoglobin values if you have them.",
      "Your nephrologist prescription, the list of all current medicines with doses, and a note about dialysis schedule if it has already started.",
      "A short diary of swelling, urine pattern, appetite, sleep and energy, which makes every follow-up visit faster and more useful.",
    ],
  },
  {
    title: "Diet and Lifestyle Guidance for Kidney Patients",
    points: [
      "Diet in CKD depends on the stage, the reports and other illnesses. Limits on salt, protein, potassium, phosphorus and fluids are set individually, so please follow your nephrologist advice and use Ayurvedic guidance only in agreement with it.",
      "The Balprada blog carries an Ayurvedic Diet for Kidney Patients weekly meal plan and an article on Foods That Strain the Kidneys in Ayurveda. Both advise checking with your doctor first, and they are a useful starting point for a family discussion.",
      "Food discipline, physical activity, regular blood sugar and blood pressure monitoring, good sleep and stress control are the daily habits that support long-term management.",
      "Avoid painkillers, herbal powders and home remedies on your own, because some can strain the kidneys. Tell the doctor about everything you take, including supplements.",
    ],
  },
  {
    title: "Care for Diabetes and Blood Pressure Linked to CKD",
    points: [
      "Diabetes and high blood pressure are two of the common reasons behind kidney damage, so Balprada also offers Diabetes and Thyroid care and Heart and Lifestyle care under the same roof.",
      "Personalised support covers blood sugar, blood pressure, weight, energy and metabolic balance, with lifestyle correction and regular tests to see how the body responds.",
      "Controlling these conditions steadily is an important part of protecting kidney function over the years.",
    ],
  },
  {
    title: "Supportive Facilities at Balprada",
    points: [
      {
        label: "Yoga:",
        text: "breath and posture practice, routine building and stress support are coordinated with the wider plan. Share your conditions, medicines and mobility concerns before starting so that participation stays safe.",
      },
      {
        label: "Naturopathy and meditation:",
        text: "simple nature-led practices, guided meditation and breath awareness support calm, rest and better sleep.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation help patients who feel weak or have lost strength during a long illness.",
      },
      {
        label: "Panchakarma:",
        text: "traditional procedures are planned only after individual assessment. Patients with kidney disease should discuss suitability openly with the doctor before any procedure.",
      },
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that the doctor can review health details clearly and coordinate care with more confidence.",
      "Listed tests include Kidney Function Test, Complete Blood Count, Urine Routine and Microscopy, Diabetes Profile with HbA1c, Lipid Profile, Liver Function Test, Thyroid Profile, and Vitamin B12 and Vitamin D.",
      "Please call the lab to confirm the exact test, preparation, price and reporting time before you travel from Kashipur.",
    ],
  },
  {
    title: "Herbal Medicine Safety for Kidney Patients",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean, which is important reading for any kidney patient.",
      "Never buy herbal kidney remedies from unknown sellers, and always ask the doctor about the exact medicine, the dose and how long it should be taken.",
    ],
  },
  {
    title: "Doctors and Team",
    points: [
      "Dr. U. S. Sharma, CMS, has more than 20 years of experience in Ayurvedic practice according to the team page and consults for kidney, liver and other chronic health concerns.",
      "Dr. Chetan Anand of Balprada Herbal Wellness Private Limited has more than 7 years of experience in herbal product research and development and advises in free health camps.",
      "A research team and service-minded staff support patients, and reviewers often describe the team as humble, kind and welcoming.",
    ],
  },
  {
    title: "Location and OPD Timings for Kashipur Patients",
    points: [
      "Balprada does not list a branch in Kashipur or Uttarakhand at present. Patients travel to the Moradabad region of Uttar Pradesh, where two branches are open.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily, 10:00 AM to 2:00 PM.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. Vaidya ji is available on Sundays, and visitors should call first.",
      },
      {
        text: "Free OPD consultation is available on the 15th of every month. Main Branch phone and WhatsApp: 8126364606. Moradabad Branch phone: 9410447000. Email: ",
        email: "balpradaindia@gmail.com",
        after: ".",
      },
    ],
  },
  {
    title: "When to Seek Emergency Help First",
    points: [
      "Go to the nearest emergency hospital for breathlessness, chest pain, confusion, repeated vomiting, very little or no urine, severe swelling or sudden weakness.",
      "Do not wait for an appointment or a long journey from Kashipur when these signs appear.",
      "Keep your nephrologist and dialysis centre contact numbers with you at all times, and inform your Ayurvedic doctor about any hospital admission.",
    ],
  },
  {
    title: "Daily Habits That Support Long-Term Kidney Care",
    points: [
      "Take every prescribed medicine on time, and keep a written list that includes the name, the dose and the time, so that nothing is missed and the doctor can review it quickly.",
      "Weigh yourself and check swelling at the same time each day, and note any sudden change, because quick weight gain can be an early sign of fluid build-up.",
      "Walk or move gently as your nephrologist allows, and use yoga or breathing practice for calm, rather than heavy exercise that your body is not ready for.",
      "Keep regular sleep timings and reduce stress, because poor sleep and constant worry can disturb blood pressure and blood sugar.",
      "Attend every follow-up and share new reports as soon as you receive them, so that Ayurvedic guidance and specialist care always stay in agreement.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      "Thirty-five years of service since 1991 give families confidence that the hospital has guided many people through long-standing and complicated conditions with patience and discipline.",
      "The doctor, the in-house lab, Balprada medicines and supportive therapies are available together, so families do not have to move between several places during a stressful time.",
      "The calm ashram environment helps patients rest, follow routine and stay positive during long treatment.",
      "Clear OPD timings, a free consultation day and booking by phone, WhatsApp or the online form make the first visit easy.",
      "The hospital respects your existing medical care and asks you to continue specialist treatment while Ayurvedic guidance supports diet, digestion and lifestyle.",
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "Google reviewers on the Balprada website give 5.0 star ratings and praise the guidance of Vaidya ji and the hospital team.",
      "Patients mention the natural ashram surroundings, Ayurvedic discipline and genuine herbal preparations as reasons they felt supported.",
      "Visitors describe the staff as humble and kind and say they felt welcomed and cared for.",
    ],
  },
  {
    title: "Plan Your Visit from Kashipur",
    points: [
      "Book through the Book Appointment page by choosing Kidney as your concern, or message 8126364606 on WhatsApp.",
      "Call before leaving to confirm the branch, the doctor and the day, and reach before OPD closes at 2:00 PM.",
      "Bring a family member who can follow the diet and routine advice with you and support it at home.",
      "Ask at the first visit how often you should return, so that travel and dialysis or check-up schedules can be planned together.",
    ],
  },
];

const faqs = [
  {
    q: "Is Ayurvedic CKD treatment available in Kashipur?",
    a: "Balprada has no Kashipur branch listed. Patients consult at the Main Branch in Bilari or the Moradabad Branch.",
  },
  {
    q: "Can Ayurveda cure CKD?",
    a: "No guarantee can be given. Balprada offers supportive consultation, diet guidance and lifestyle care, and results depend on your case.",
  },
  {
    q: "Should I stop dialysis or my medicines?",
    a: "No. Never stop dialysis or prescribed medicines without your nephrologist advice.",
  },
  {
    q: "What are the OPD timings?",
    a: "OPD is from 10:00 AM to 2:00 PM, and free OPD is held on the 15th of every month.",
  },
  {
    q: "Which reports should I bring?",
    a: "Bring kidney function, urine, ultrasound, sugar and blood pressure records, and all current prescriptions.",
  },
];

function Point({ point }) {
  if (typeof point === "string") {
    return <li>{point}</li>;
  }

  if (point.email) {
    return (
      <li>
        {point.text}
        <a
          href={`mailto:${point.email}`}
          className="text-blue-900 hover:underline"
        >
          {point.email}
        </a>
        {point.after}
      </li>
    );
  }

  return (
    <li>
      <span className="font-semibold">{point.label}</span> {point.text}
    </li>
  );
}

function Section({ title, points }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 font-serif text-3xl text-gray-900">{title}</h2>

      <ul className="list-disc space-y-3 pl-5 text-gray-700">
        {points.map((point, index) => (
          <Point key={index} point={point} />
        ))}
      </ul>
    </section>
  );
}

export default function BalpradaAyurvedicCkdTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic CKD Treatment Kashipur: Supportive Kidney Care at
              Balprada Ayurvedic Hospital and Research Center
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                points={section.points}
              />
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book a Consultation at Balprada
              </h2>

              <p className="mb-6 text-black">
                Contact Balprada Ayurvedic Hospital &amp; Research Center to
                plan your consultation, confirm OPD timings and choose the
                branch that suits you.
              </p>

              <div className="mb-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />

                  <div>
                    <p className="font-semibold">Main Branch</p>
                    <p className="text-black">
                      Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                      Bilari, District Moradabad, Uttar Pradesh 244415
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-black" />

                  <div>
                    <p className="font-semibold">Moradabad Branch</p>
                    <p className="text-black">
                      F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                      Uttar Pradesh 244001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={20} className="mt-1 shrink-0 text-black" />

                  <div>
                    <p className="font-semibold">Contact Balprada</p>

                    <div className="flex flex-wrap items-center gap-3 text-black">
                      <a href="tel:9410447000" className="hover:underline">
                        9410447000
                      </a>

                      <span className="text-gray-400">|</span>

                      <a href="tel:8126364606" className="hover:underline">
                        8126364606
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
                  <button className="rounded-lg border-2 border-white px-6 py-3 font-semibold transition hover:bg-blue-800">
                    Explore Treatments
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