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
    title: "Why Swelling Worries Kashipur Families",
    points: [
      "Swelling in the feet, ankles, legs, hands or face is one of the signs that makes families anxious, especially when it keeps returning or does not settle after rest. Many people in Kashipur then start searching for kidney swelling Ayurvedic treatment after routine medicines have not given the steadiness they hoped for.",
      "Swelling is a sign and not a disease by itself. It can be linked with the kidneys, the liver, the heart, thyroid or metabolic problems, medicines, long standing or even long sitting, so a proper assessment matters before any plan is made.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers Ayurvedic consultation and lifestyle care for kidney concerns, including a dedicated page for swelling. It has served patients since 1991 and carries 35 years of experience in natural Ayurvedic care.",
    ],
  },
  {
    title: "What the Balprada Swelling Page Says",
    points: [
      "The Swelling page states that persistent swelling may need kidney, liver and metabolic assessment with guided care. This wording is careful and tells readers that swelling should not be treated as a single-cause problem.",
      "Symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before any guidance is suggested, and diagnostic reports may be reviewed where relevant.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, and progress is reviewed regularly so that guidance stays practical and responsible.",
      "The page does not claim specific results for swelling, and it does not publish a fixed protocol, so the exact plan is discussed only after consultation.",
    ],
  },
  {
    title: "Understanding Swelling in Simple Words",
    points: [
      "Swelling happens when extra fluid collects in the body tissues. It may be mild and temporary, or it may be a sign that an organ needs attention.",
      "When the kidneys are not removing enough salt and water, fluid can build up, often showing first in the feet, ankles or around the eyes. Liver problems, heart problems, thyroid imbalance and low protein levels can also cause swelling.",
      "This is why the website talks about kidney, liver and metabolic assessment. The cause must be understood through your reports and examination, and not guessed from the swelling alone.",
    ],
  },
  {
    title: "Signs That Should Be Checked Properly",
    points: [
      "Swelling that stays for many days, keeps coming back, or appears together with tiredness, weakness, reduced appetite, changes in urine or breathlessness.",
      "Puffiness around the eyes in the morning, swollen feet by evening, or tight rings and shoes that suggest fluid build-up.",
      "Swelling in a person who already has diabetes, high blood pressure, a liver problem or known kidney weakness, because these conditions can affect the kidneys over time.",
      "Sudden weight gain over a few days, which can point to fluid retention and should be mentioned to the doctor.",
    ],
  },
  {
    title: "When to Go to an Emergency Hospital First",
    points: [
      "Go to the nearest emergency hospital if swelling comes suddenly or is severe, or if you have breathlessness, chest pain, confusion, repeated vomiting, very little or no urine, or swelling of one leg with pain.",
      "Do not wait for an appointment or travel a long distance from Kashipur when these signs appear. Ayurvedic care is supportive and is not meant for emergencies.",
      "Inform your Ayurvedic consultant about any hospital admission or new medicine so that the plan stays safe.",
    ],
  },
  {
    title: "Your First Consultation for Swelling",
    points: [
      "The doctor listens to your main concern and asks when the swelling began, where it appears, whether it changes through the day and what treatment you have already taken.",
      "Past illnesses, family history, current prescriptions and recent reports are reviewed before the next step is suggested.",
      "Food habits, salt intake, fluid intake, sleep, stress and daily routine are discussed, because they are treated as part of the plan.",
      "You receive a clear next step that may include Ayurvedic medicines, diet guidance, lifestyle correction, supportive facilities and a follow-up schedule.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "Kidney function reports, including creatinine, urea and any eGFR value, along with older reports so that changes can be compared over time.",
      "Liver function, thyroid, blood sugar and HbA1c reports, a urine report, and any ultrasound or imaging reports you have.",
      "Your blood pressure readings, haemoglobin value, the list of all medicines with doses and your nephrologist prescription if you already see one.",
      "A short diary of swelling, morning weight, urine pattern, appetite and sleep, which makes each follow-up visit faster and more useful.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that the doctor can review health details clearly and plan care with more confidence.",
      "Listed tests include Kidney Function Test, Liver Function Test, Thyroid Profile, Complete Blood Count, Urine Routine and Microscopy, Diabetes Profile with HbA1c, Lipid Profile, and Vitamin B12 and Vitamin D.",
      "These tests match the kidney, liver and metabolic assessment mentioned on the Swelling page. Please call the lab to confirm the exact test, preparation, price and reporting time before you travel from Kashipur.",
    ],
  },
  {
    title: "Wider Kidney and Urinary Care at Balprada",
    points: [
      "The Kidney and Urinary Care section covers kidney function, swelling, kidney stones and diabetes-linked kidney concerns, with separate pages for Kidney Failure, Kidney Stones, Swelling and Diabetic Nephropathy.",
      "Patients who have swelling together with long-standing diabetes can discuss diabetes-related kidney concerns in the same consultation.",
      "Liver and Digestive Care, Diabetes and Thyroid Care and Heart and Lifestyle Care are available under the same roof, which helps when swelling has more than one possible reason.",
    ],
  },
  {
    title: "Diet and Lifestyle Guidance for Swelling",
    points: [
      "Diet depends on the cause and the reports. Limits on salt, protein, potassium, phosphorus and fluids are set individually, so please follow your nephrologist advice and use Ayurvedic diet guidance only in agreement with it.",
      "The Balprada blog carries an Ayurvedic Diet for Kidney Patients weekly meal plan and an article on Foods That Strain the Kidneys in Ayurveda, and both advise checking with your doctor first.",
      "Daily habits such as regular sleep, gentle movement as allowed, stress control and monitoring of blood sugar and blood pressure support long-term management.",
      "Avoid painkillers, herbal powders and home remedies on your own, because some can strain the kidneys, and tell your consultant about everything you take, including supplements.",
    ],
  },
  {
    title: "Supportive Facilities at Balprada",
    points: [
      {
        label: "Yoga:",
        text: "breath and posture practice, routine building and stress support, coordinated with the wider plan after individual assessment. Share your conditions, medicines and mobility concerns before starting.",
      },
      {
        label: "Naturopathy and meditation:",
        text: "simple nature-led practices and guided meditation that support calm, rest and better sleep.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation for patients who feel weak or stiff during a long illness.",
      },
      {
        label: "Panchakarma:",
        text: "planned only after assessment. Patients with swelling or kidney weakness should discuss suitability openly before any procedure.",
      },
    ],
  },
  {
    title: "Herbal Medicine Quality and Safety",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean.",
      "Never buy herbal remedies for swelling from unknown sellers, and always ask for the exact medicine, the dose and the duration.",
    ],
  },
  {
    title: "Simple Daily Habits for Patients with Swelling",
    points: [
      "Weigh yourself at the same time each morning and note the number in a diary, because a quick rise over a few days can show fluid build-up and should be told to the consultant.",
      "Check your feet, ankles and face at the same time daily, and press gently to see whether a mark stays, so that you can describe the change clearly at the next visit.",
      "Raise the legs when resting if your doctor allows it, avoid standing or sitting for very long hours, and take short walks as your health permits.",
      "Keep regular sleep timings and manage stress, because poor sleep and constant worry can disturb blood pressure and blood sugar, which affect the kidneys.",
      "Take every prescribed medicine on time and keep a written list, so that nothing is missed and the review at each visit is quick and accurate.",
    ],
  },
  {
    title: "How Ayurvedic Care Fits Beside Specialist Treatment",
    points: [
      "Ayurvedic care at Balprada is described as consultation, diet guidance, lifestyle correction, Ayurvedic medicines and follow-up. It is supportive guidance and is not a replacement for dialysis, emergency care or a nephrologist plan.",
      "If you already take diuretics or other prescribed medicines for swelling, do not stop or change them on your own. Share the full list with the consultant so that the plan remains safe and consistent.",
      "Share new reports as soon as you receive them, so that Ayurvedic guidance and specialist care always stay in agreement.",
      "Results differ from person to person and depend on the cause, other illnesses and how steadily the routine is followed, so the consultant explains expectations honestly after reviewing your reports.",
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
        text: "F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001. A vaidya is available on Sundays, and visitors should call first.",
      },
      "Free OPD consultation is available on the 15th of every month. Check your route and travel time on a map, and call before leaving.",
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
    title: "Plan Your Visit from Kashipur",
    points: [
      "Open the Appointment page, choose your preferred branch, select Kidney Care as your concern and submit the request, or message 8126364606 on WhatsApp.",
      "Carry reports, prescriptions and current medicines, and bring a family member who can follow the advice at home.",
      "Reach before OPD closes at 2:00 PM, and ask at the first visit how often you should return so that travel can be planned.",
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada have a page for kidney swelling?",
    a: "Yes. The Swelling page sits under Kidney and Urinary Care and mentions kidney, liver and metabolic assessment.",
  },
  {
    q: "Can swelling be treated without finding the cause?",
    a: "No. Swelling needs assessment of reports first, so please carry your tests to the consultation.",
  },
  {
    q: "Is there a branch in Kashipur?",
    a: "No Kashipur branch is listed. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
  },
  {
    q: "Should I stop my current medicines?",
    a: "No. Never stop prescribed medicines or dialysis without your nephrologist advice.",
  },
  {
    q: "Is free consultation available?",
    a: "Yes, free OPD consultation is available on the 15th of every month.",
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

export default function BalpradaKidneySwellingAyurvedicTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Kidney Swelling Ayurvedic Treatment Kashipur: Supportive Care at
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