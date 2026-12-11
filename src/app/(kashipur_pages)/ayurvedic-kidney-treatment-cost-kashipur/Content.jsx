import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

/*
  Point formats:
  - "plain text"
  - { label: "Bold label:", text: "rest of the sentence" }
*/

const sections = [
  {
    title: "Why Kashipur Families Ask About Kidney Treatment Cost First",
    points: [
      "Kidney problems are rarely a one-time expense. Families in Kashipur usually think about consultation, tests, medicines, follow-up visits, food changes and travel, so one of the first questions is what Ayurvedic kidney treatment will cost over the coming months.",
      "A clear answer matters because kidney care is long-term. People want to plan their budget calmly, compare options honestly and avoid centres that promise quick results for a large advance payment.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers Ayurvedic consultation and lifestyle care for kidney concerns. It has served patients since 1991, and this guide explains what is published on its website and how to get a clear estimate for your own case.",
    ],
  },
  {
    title: "What the Balprada Website Says About Cost",
    points: [
      "The Balprada website does not publish treatment prices, consultation fees, medicine rates or package charges on its Treatments, Appointment, FAQ, Pathology Lab or Contact pages, so this article does not quote any amount.",
      "The one cost-related statement on the site is that free OPD consultation is available on the 15th of every month. The pages do not list extra conditions for it, so please confirm the details by phone.",
      "For any other charge, the site asks visitors to contact the hospital directly. This is the reliable way to get the current figure for your situation, because online numbers can become outdated.",
    ],
  },
  {
    title: "Why One Fixed Price Cannot Be Given Online",
    points: [
      "Every kidney case is different. The cause, the duration, other illnesses such as diabetes or high blood pressure, the reports and the current medicines all change the plan, and so they change the total effort and expense.",
      "The Balprada approach begins with a whole-person assessment of symptoms, medical history, current treatment, food habits, sleep, stress and daily routine, so the plan is built only after the first consultation.",
      "Care is reviewed regularly, which means the plan can be adjusted as your reports and symptoms change. A price quoted before examination would not reflect this reality.",
    ],
  },
  {
    title: "The Parts That Make Up Your Total Kidney Care Journey",
    points: [
      {
        label: "Consultation:",
        text: "the first visit and every follow-up consultation. Free OPD on the 15th of each month can help families take a first opinion before deciding on longer care.",
      },
      {
        label: "Tests:",
        text: "kidney function and related reports. The in-house lab lists Kidney Function Test, Complete Blood Count, Urine Routine and Microscopy, Diabetes Profile with HbA1c, Lipid Profile, Liver Function Test, Thyroid Profile, and Vitamin B12 and Vitamin D.",
      },
      {
        label: "Medicines:",
        text: "Ayurvedic medicines prepared by Balprada Herbal Wellness Private Limited, which the hospital describes as traditional and patent Ayurvedic medicines.",
      },
      {
        label: "Supportive facilities:",
        text: "yoga, naturopathy, meditation, physiotherapy and panchakarma are added only when they are advised after assessment.",
      },
      {
        label: "Follow-up:",
        text: "the number of visits depends on your condition and may include report review, symptoms, food routine and medicine response.",
      },
      {
        label: "Travel and time:",
        text: "Kashipur patients travel to Uttar Pradesh, so travel, food on the way and the time of an accompanying family member also belong in the family budget.",
      },
    ],
  },
  {
    title: "Free OPD on the 15th: How to Use It Wisely",
    points: [
      "Free OPD consultation is held on the 15th of every month, and the hospital is open seven days a week with consultation from 10:00 AM to 2:00 PM at the Main Branch.",
      "Call 8126364606 a few days before the 15th to confirm the branch and arrangement, because the website does not explain how crowded the day may be.",
      "Carry all reports, prescriptions and a symptom diary, so that the short consultation is used well and you leave with a clear understanding of the next step.",
      "Use the visit to ask about the plan, the expected follow-up schedule and how the charges are explained, before you decide to continue.",
    ],
  },
  {
    title: "Questions to Ask Before You Begin Treatment",
    points: [
      "What does the first plan include, and which parts are medicines, tests, therapies and follow-up visits?",
      "How often will I need to return, and what happens if my reports change?",
      "Which tests are needed now, and can I use my recent reports from my nephrologist instead of repeating them?",
      "Will I receive a written note or bill that shows what each charge is for?",
      "Which medicines should I take, for how long, and what should I avoid while taking them?",
      "When should I go to an emergency hospital instead of waiting for an appointment?",
    ],
  },
  {
    title: "Warning Signs to Watch for in Any Treatment Centre",
    points: [
      "Be careful if any centre guarantees a cure for kidney failure, asks you to stop dialysis, or asks you to stop prescribed medicines. No responsible provider should ask for this.",
      "Be careful if a large advance payment is demanded before a proper consultation and review of your reports.",
      "Be careful if medicines are sold without a name, a label or a clear explanation of how and when to take them.",
      "Balprada states that care is reviewed regularly and kept practical and responsible, and its blog advises checking with your nephrologist before following kidney diet plans.",
    ],
  },
  {
    title: "Kidney and Urinary Care Offered at Balprada",
    points: [
      "The Kidney and Urinary Care section covers kidney function, swelling, kidney stones and diabetes-linked kidney concerns, with separate pages for Kidney Failure, Kidney Stones and Swelling.",
      "Reports are reviewed where relevant, and the plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities.",
      "The site does not describe a stage-wise protocol for chronic kidney disease, so the exact plan and expectations are discussed only after consultation.",
    ],
  },
  {
    title: "Diet Guidance and Its Cost Impact",
    points: [
      "Diet is a major part of kidney care. Limits on salt, protein, potassium, phosphorus and fluids are set individually, so please follow your nephrologist advice and use Ayurvedic diet guidance only in agreement with it.",
      "The Balprada blog carries an Ayurvedic Diet for Kidney Patients weekly meal plan and an article on Foods That Strain the Kidneys in Ayurveda, and both advise checking with your doctor first.",
      "Simple home food, planned in advance, helps families manage daily expenses and avoids unnecessary packaged items.",
    ],
  },
  {
    title: "Supportive Facilities and Their Role",
    points: [
      {
        label: "Yoga:",
        text: "breath and posture practice, routine building and stress support, coordinated with the wider plan after individual assessment.",
      },
      {
        label: "Naturopathy and meditation:",
        text: "simple nature-led practices and guided meditation that support calm, rest and better sleep.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation for patients who feel weak during a long illness.",
      },
      {
        label: "Panchakarma:",
        text: "planned only after assessment, and kidney patients should discuss suitability and charges openly before starting any procedure.",
      },
    ],
  },
  {
    title: "Herbal Medicine Quality and Safety",
    points: [
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean.",
      "Medicines from unknown sellers can be risky for kidney patients, and cheap products without clear labels may cost more in the end through harm or wasted time.",
      "Always ask the hospital for the exact medicine, the dose and the duration, and tell your nephrologist about everything you take.",
    ],
  },
  {
    title: "Reports You Can Carry to Avoid Repeating Tests",
    points: [
      "Bring your latest kidney function reports, including creatinine, urea and any eGFR value, along with older reports so that the hospital can compare changes over time.",
      "Carry urine reports, ultrasound or imaging reports, blood sugar and HbA1c reports, blood pressure readings and haemoglobin values if you have them.",
      "Ask the hospital which tests are needed now and which recent reports can be used, and confirm the price of any new test with the lab before sampling.",
      "Keep every report in one folder with dates, because organised records save time at each visit and help the doctor decide what is truly needed.",
    ],
  },
  {
    title: "Planning Your Family Budget in a Practical Way",
    points: [
      "Start with one consultation, and decide about longer care only after you understand the plan, the follow-up schedule and the way charges are explained.",
      "Keep your nephrologist visits, dialysis sessions if already advised, and routine tests separate in your own budget, so that Ayurvedic care is never taken as a reason to skip specialist treatment.",
      "Combine visits wherever possible, for example by carrying reports and questions together and asking whether a follow-up can be planned on a convenient day.",
      "Avoid borrowing money or selling assets for any treatment that promises a guaranteed cure. Steady, honest care is better than a costly promise.",
    ],
  },
  {
    title: "Follow-Up Planning and Long-Term Care",
    points: [
      "Follow-up depends on your condition and may include review of reports, symptoms, food routine and medicine response over time.",
      "Ask at the first visit how often you should return, and whether some follow-up can be handled by phone or WhatsApp before you travel again from Kashipur.",
    ],
  },
  {
    title: "Location and Timings for Kashipur Patients",
    points: [
      "Balprada does not list a branch in Kashipur or Uttarakhand at present. Patients travel to the Moradabad region of Uttar Pradesh.",
      {
        label: "Main Branch:",
        text: "Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415. Open daily, 10:00 AM to 2:00 PM.",
      },
      {
        label: "Moradabad Branch:",
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. A vaidya is available on Sundays, and visitors should call first.",
      },
      "Check your route and travel time on a map, and call before leaving so that the branch and the day are confirmed.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      "Thirty-five years of service since 1991 give families confidence that the hospital has guided many people through long-standing conditions with patience and discipline.",
      "Consultation, in-house lab testing, Balprada medicines and supportive therapies are available together, which reduces running between places.",
      "The calm ashram environment helps patients rest, follow routine and stay positive during long treatment.",
      "A free OPD day, clear timings and booking by form, phone or WhatsApp make the first step simple.",
      "The hospital respects your existing medical care and asks you to continue specialist treatment while Ayurvedic guidance supports diet, digestion and lifestyle.",
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "The homepage shows Google reviews with 5.0 star ratings, and reviewers describe good guidance and a welcoming team.",
      "Patients mention the natural ashram surroundings, Ayurvedic discipline and genuine herbal preparations as reasons they felt supported.",
      "Reviews are personal experiences, so please speak with the hospital about your own case before deciding.",
    ],
  },
  {
    title: "How to Book and Get a Clear Estimate",
    points: [
      "Open the Appointment page, choose your preferred branch, select Kidney Care as your concern and submit the request, or message 8126364606 on WhatsApp.",
      "Ask for the charges after your consultation, when the plan is clear, and request a written bill for each payment.",
      "Keep your reports, prescriptions and current medicines with you, and bring a family member who can follow the advice at home.",
      "For emergencies such as breathlessness, chest pain, confusion, very little urine or severe swelling, go to the nearest emergency hospital first.",
    ],
  },
];

const faqs = [
  {
    q: "Does the website list kidney treatment prices?",
    a: "No. Prices are not published, so please call the hospital for current charges.",
  },
  {
    q: "Is there a free consultation?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
  },
  {
    q: "Is there a branch in Kashipur?",
    a: "No Kashipur branch is listed. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
  },
  {
    q: "Should I stop my current medicines or dialysis?",
    a: "No. Never stop dialysis or prescribed medicines without your nephrologist advice.",
  },
  {
    q: "Which tests are available at the hospital lab?",
    a: "Kidney Function Test, Complete Blood Count, Urine Routine and Microscopy, sugar and lipid tests and more. Confirm test prices by phone.",
  },
];

function Point({ point }) {
  if (typeof point === "string") {
    return <li>{point}</li>;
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

export default function BalpradaAyurvedicKidneyTreatmentCostKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Kidney Treatment Cost Kashipur: What to Know Before You
              Visit Balprada Ayurvedic Hospital and Research Center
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