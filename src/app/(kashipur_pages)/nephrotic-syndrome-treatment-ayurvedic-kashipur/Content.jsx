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
    title: "Why Nephrotic Syndrome Worries Families in Kashipur",
    points: [
      "Nephrotic syndrome is a kidney condition in which the kidneys leak large amounts of protein into the urine. Families usually notice swelling, foamy urine and tiredness, and then face repeated tests, long medicine courses and constant worry about relapses.",
      "Many people in Kashipur search for Ayurvedic treatment for nephrotic syndrome because they want gentler, lifestyle-based support alongside the plan prescribed by their kidney specialist, and they want clear guidance on food, routine and follow-up.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers Ayurvedic consultation and lifestyle care for kidney concerns. It has served patients since 1991 and carries 35 years of experience in natural Ayurvedic care.",
    ],
  },
  {
    title: "An Honest Note About What the Website Lists",
    points: [
      "The Balprada website does not have a separate page for nephrotic syndrome, and it does not use the terms proteinuria or protein in urine on its kidney pages, so this article does not claim a special nephrotic syndrome programme.",
      "The Kidney and Urinary Care section lists four areas: Kidney Failure, Kidney Stones, Swelling and Diabetes-Related Kidney Concern. A person with nephrotic syndrome can book a Kidney Care consultation and discuss whether supportive guidance is suitable after the reports are reviewed.",
      "The same section states that care is personalised and built from consultation, medical history, diet guidance, Ayurvedic medicines and regular follow-up. Please ask the hospital directly about your exact diagnosis before travelling from Kashipur.",
    ],
  },
  {
    title: "Nephrotic Syndrome in Simple Words",
    points: [
      "The kidneys contain tiny filters. In nephrotic syndrome these filters let too much protein pass into the urine, so the blood protein level can fall and fluid can collect in the body.",
      "Common signs include swelling around the eyes, feet, ankles or belly, foamy urine, weight gain from fluid, tiredness and reduced appetite. Cholesterol levels may also rise.",
      "It can have different causes, including diabetes, other kidney diseases and some medicines or infections. The exact cause and the right plan are decided by a kidney specialist using blood tests, urine tests and sometimes a kidney biopsy.",
      "It can occur in adults and children. Children need care under a paediatric kidney specialist, and the Balprada site does not describe child-specific care, so please call and ask before booking.",
    ],
  },
  {
    title: "What Ayurvedic Care Can and Cannot Do",
    points: [
      "It can support the daily routine around kidney health through diet guidance, lifestyle correction, stress support, sleep habits and regular review, which are the areas the Balprada plan focuses on.",
      "It does not replace the medicines or monitoring prescribed by your nephrologist. Never stop steroids, immunosuppressant medicines or any other prescribed medicine on your own, because stopping suddenly can cause a relapse or other harm.",
      "Results differ from person to person and depend on the cause, the type of nephrotic syndrome, other illnesses and how steadily the routine is followed. The hospital explains expectations only after reviewing your reports, and no cure can be promised.",
    ],
  },
  {
    title: "What Happens in the Consultation",
    points: [
      "Symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before any Ayurvedic guidance is suggested, and diagnostic reports may be reviewed where relevant.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, and progress is reviewed regularly so that guidance stays practical and responsible.",
      "You should share the full diagnosis, the names and doses of all medicines, the date of your last relapse if any, and the treatment your nephrologist has advised.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "Urine protein reports, such as a 24-hour urine protein or spot protein to creatinine ratio, together with urine routine reports showing the protein level.",
      "Blood reports showing albumin, creatinine, urea, eGFR, cholesterol and blood sugar, along with older reports so that changes can be compared over time.",
      "Kidney biopsy report if one was done, ultrasound reports, blood pressure readings and your nephrologist prescription with all current medicines.",
      "A short diary of swelling, morning weight, urine foaminess, appetite and sleep, which makes each follow-up visit faster and more useful.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that the doctor can review health details clearly and coordinate care with more confidence.",
      "Listed tests include Kidney Function Test, Urine Routine and Microscopy, Lipid Profile, Complete Blood Count, Diabetes Profile with HbA1c, Liver Function Test, Thyroid Profile, and Vitamin B12 and Vitamin D.",
      "The page also says other doctor-advised tests may be available. Please call the lab to confirm whether a specific urine protein or albumin test can be done, along with the preparation, price and reporting time.",
    ],
  },
  {
    title: "Diet and Lifestyle Guidance",
    points: [
      "Diet in nephrotic syndrome depends on the cause, the reports and your treatment. Limits on salt, fluids and protein are set individually by your nephrologist, so please follow that advice and use Ayurvedic guidance only in agreement with it.",
      "The Balprada blog carries an Ayurvedic Diet for Kidney Patients weekly meal plan and an article on Foods That Strain the Kidneys in Ayurveda, and both advise checking with your doctor first.",
      "Simple, freshly cooked home food, regular meal timings, less packaged and salty food, steady sleep and stress control support long-term management.",
      "Avoid painkillers, herbal powders and home remedies on your own, because some can strain the kidneys, and tell your consultant about everything you take, including supplements.",
    ],
  },
  {
    title: "Swelling and Daily Monitoring",
    points: [
      "The Swelling page on the Balprada website says persistent swelling may need kidney, liver and metabolic assessment with guided care.",
      "Weigh yourself at the same time each morning and note the number, because a quick rise over a few days can show fluid build-up and should be reported to your nephrologist and your consultant.",
      "Check your eyes, feet and ankles at the same time daily, and watch for foamy urine or a change in the amount of urine.",
      "Keep a written list of medicines, doses and times so that nothing is missed and every review is quick and accurate.",
    ],
  },
  {
    title: "Infection Care and Common Sense Precautions",
    points: [
      "People with nephrotic syndrome can be more prone to infections, so keep hands clean, avoid close contact with people who are sick and report fever or a sudden illness to your nephrologist quickly.",
      "Follow your nephrologist advice about vaccines and routine check-ups, and do not start any new medicine or herbal product without telling both your specialist and your Ayurvedic consultant.",
      "Rest well, drink fluids only as advised and avoid long periods of standing or sitting without movement, as far as your health permits.",
    ],
  },
  {
    title: "When to Go to an Emergency Hospital First",
    points: [
      "Go to the nearest emergency hospital for sudden or severe swelling, breathlessness, chest pain, high fever, confusion, repeated vomiting, severe belly pain, very little or no urine or blood in the urine.",
      "Seek urgent help if one leg becomes painful, red and swollen, because this can signal a blood clot, which can be a risk in nephrotic syndrome.",
      "Do not wait for an appointment or a long journey from Kashipur when these signs appear. Ayurvedic care is supportive and is not meant for emergencies.",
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
        text: "mobility assessment and guided rehabilitation for patients who feel weak during a long illness.",
      },
      {
        label: "Panchakarma:",
        text: "planned only after assessment. Patients with kidney disease or swelling should discuss suitability openly with the hospital before any procedure.",
      },
    ],
  },
  {
    title: "Herbal Medicine Quality and Safety",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean, which is useful reading for every kidney patient.",
      "Never buy herbal remedies for kidney problems from unknown sellers, and always ask for the exact medicine, the dose and the duration.",
    ],
  },
  {
    title: "Keeping Specialist and Ayurvedic Care in Agreement",
    points: [
      "Tell your nephrologist that you are consulting an Ayurvedic hospital, and tell the Ayurvedic consultation team about every medicine your nephrologist has prescribed, so that both sides know the full picture.",
      "Share new reports with both as soon as you receive them, and ask each of them what changes in swelling, weight or urine should make you call sooner.",
      "Keep one folder for all prescriptions and reports, with dates, so that nothing is repeated unnecessarily at the next visit.",
      "Be careful with any centre that promises a guaranteed cure, asks you to stop prescribed medicines or demands a large advance payment before reviewing your reports.",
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
      "The hospital respects your existing medical care and asks you to continue specialist treatment while Ayurvedic guidance supports diet and lifestyle.",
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
      "Reach before OPD closes at 2:00 PM, and ask at the first visit how often you should return so that travel and specialist check-ups can be planned together.",
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada have a nephrotic syndrome page?",
    a: "No. The kidney section lists kidney failure, stones, swelling and diabetes-related kidney concern. Call to discuss your case.",
  },
  {
    q: "Can Ayurveda cure nephrotic syndrome?",
    a: "No cure can be promised. Balprada offers supportive consultation, diet guidance and lifestyle care.",
  },
  {
    q: "Should I stop steroids or other medicines?",
    a: "No. Never stop prescribed medicines without your nephrologist advice.",
  },
  {
    q: "Is there a branch in Kashipur?",
    a: "No Kashipur branch is listed. Patients visit the Main Branch in Bilari or the Moradabad Branch.",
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

export default function BalpradaNephroticSyndromeAyurvedicTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Nephrotic Syndrome Treatment Ayurvedic Kashipur: Supportive Kidney
              Care at Balprada Ayurvedic Hospital and Research Center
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