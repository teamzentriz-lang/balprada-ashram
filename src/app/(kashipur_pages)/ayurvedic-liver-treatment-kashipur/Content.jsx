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
    title: "Why Liver Health Worries Families in Kashipur",
    points: [
      "The liver supports digestion, metabolism and immunity, so when it is under stress the whole body can feel it. Families in Kashipur often notice tiredness, heaviness after meals, poor appetite, bloating, yellow eyes or an abnormal liver report and then start looking for Ayurvedic liver treatment.",
      "Fatty liver, jaundice and weak digestion are common reasons for the search, especially when sugar, weight, cholesterol or food habits have been out of balance for a long time and routine advice has not been enough.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region offers Ayurvedic consultation and lifestyle care for liver and digestive concerns. It has served patients since 1991 and carries 35 years of experience in natural Ayurvedic care.",
    ],
  },
  {
    title: "What the Balprada Website Lists for Liver Care",
    points: [
      "The Liver and Digestive Care section covers fatty liver, jaundice, weak digestion and metabolic imbalance, with separate pages for Fatty Liver, Jaundice and Weak Digestion.",
      "The page describes personalised Ayurvedic care that combines consultation, food guidance, routine correction and monitored herbal care, with progress reviewed regularly.",
      "The Fatty Liver page says lifestyle correction and guided Ayurvedic care support liver metabolism. The Jaundice page says assessment, diet discipline and monitored care are important for recovery. The Weak Digestion page speaks about food timing, routine and suitable medicines.",
      "The website does not list cirrhosis, hepatitis or liver failure on its liver pages, and it makes no promise of outcomes, so this article does not claim any. Please ask the hospital directly if your diagnosis is different.",
    ],
  },
  {
    title: "Understanding Common Liver Concerns in Simple Words",
    points: [
      "Fatty liver means extra fat has collected in the liver. It is often linked with weight gain, high blood sugar, high cholesterol, inactivity or regular alcohol use, and it may show no signs for years.",
      "Jaundice means yellow colour of the eyes and skin because bilirubin has built up. It can have several causes, such as infection or blockage, so it must always be properly examined.",
      "Weak digestion can show as acidity, gas, constipation, loose motions, heaviness or low appetite, and it can be linked with irregular meals, stress and poor sleep.",
      "Every one of these needs a proper assessment of reports, and a plan that depends on the cause and the stage.",
    ],
  },
  {
    title: "What Ayurvedic Care Can and Cannot Do",
    points: [
      "It can support the routine around liver health through diet guidance, lifestyle correction, food timing, sleep, stress support and regular review, which are the areas the Balprada plan focuses on.",
      "It does not replace the investigation or treatment your physician or gastroenterologist advises, especially for jaundice, long-standing liver disease or abnormal scans.",
      "Results differ from person to person and depend on the cause, the stage, other illnesses and how steadily the diet and routine are followed, so no guarantee or cure can be promised.",
    ],
  },
  {
    title: "Your First Consultation for a Liver Concern",
    points: [
      "Symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered before any Ayurvedic guidance is suggested, and diagnostic reports may be reviewed where relevant.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, and progress is reviewed regularly so that guidance stays practical and responsible.",
      "Share your complete medicine list, including painkillers, supplements and herbal products, along with any alcohol use, because these affect the liver and change the plan.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "Liver function reports showing bilirubin, SGOT, SGPT, alkaline phosphatase and protein levels, along with older reports so that changes can be compared over time.",
      "Ultrasound or other scan reports, hepatitis test reports if you have done them, blood sugar and HbA1c reports, lipid profile and complete blood count.",
      "Your physician prescription and all current medicines with doses, and a note of your weight and any recent change.",
      "A short diary of appetite, bowel habits, energy, sleep and the colour of urine or stool, which helps at every follow-up visit.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that the doctor can review health details clearly and coordinate care with more confidence.",
      "The lab lists Liver Function Test, Lipid Profile, Diabetes Profile with HbA1c, Complete Blood Count, Kidney Function Test, Thyroid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "The page says other doctor-advised tests may also be available. Please call 8126364606 to confirm whether a specific test such as a hepatitis marker can be done, along with the preparation, price and reporting time.",
    ],
  },
  {
    title: "Diet and Lifestyle Guidance for Liver Care",
    points: [
      "The Balprada blog carries an Ayurvedic Diet for Fatty Liver weekly meal plan, an article on Viruddha Ahara or food combinations to avoid, and an article on Ayurvedic drinks for daily health, which are useful starting points for a family discussion.",
      "Regular meal timings, freshly cooked home food, less fried, sugary and packaged food, enough sleep and daily gentle movement are the habits that support liver metabolism and digestion.",
      "Alcohol should be avoided or stopped as advised by your physician, because it can worsen liver problems.",
      "Do not start herbal powders, tonics or home remedies on your own. Ask the consultant about the exact medicine, the dose and the duration.",
    ],
  },
  {
    title: "Weak Digestion and Daily Routine",
    points: [
      "Weak digestion is treated as an important part of liver and digestive care, with food timing, routine and suitable medicines.",
      "Eat at fixed times, avoid late heavy dinners, chew food well and do not combine foods that you find heavy or that the blog lists under food combinations to avoid.",
      "Keep a simple routine for waking, meals, movement and sleep, because irregular habits are a common cause of digestive trouble.",
    ],
  },
  {
    title: "Follow-Up and Monitoring",
    points: [
      "Liver care is a steady process, so the plan is reviewed regularly and changed as your symptoms, appetite, energy and reports change.",
      "Repeat the Liver Function Test and other tests at the interval your physician or consultant advises, and bring every new report to the next visit.",
      "Note any new symptom, such as itching, pale stools, dark urine or unexplained weight loss, and report it at once instead of waiting for the next review.",
      "Family support matters, because home food, meal timing and sleep are managed by the household and not only by the patient.",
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
        text: "traditional procedures planned only after individual assessment. Patients with liver problems should discuss suitability openly before any procedure.",
      },
    ],
  },
  {
    title: "Herbal Medicine Quality and Safety",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch, and the liver page speaks of monitored herbal care.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean, which is important reading for anyone with a liver concern.",
      "Never buy herbal remedies for the liver from unknown sellers, and always tell your physician about everything you take, because some products can harm the liver.",
    ],
  },
  {
    title: "When to Go to an Emergency Hospital First",
    points: [
      "Go to the nearest emergency hospital for vomiting of blood, black stools, confusion or unusual drowsiness, severe belly pain, rapidly increasing yellow colour, swelling of the belly or legs with breathlessness, or a persistent high fever.",
      "Jaundice with fever, pain or dark urine must be examined by a physician without delay, because the cause decides the treatment.",
      "Do not wait for an appointment or a long journey from Kashipur when these signs appear. Ayurvedic care is supportive and is not meant for emergencies.",
    ],
  },
  {
    title: "Keeping Specialist and Ayurvedic Care in Agreement",
    points: [
      "Tell your physician that you are consulting an Ayurvedic hospital, and tell the consultation team about every medicine your physician has prescribed, so that both sides know the full picture.",
      "Never stop prescribed medicines on your own, and share new reports with both as soon as you receive them.",
      "Keep one folder for prescriptions and reports, with dates, so that nothing is repeated unnecessarily.",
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
      "Open the Appointment page or the Contact page, choose your preferred branch, select Liver as your concern and submit the request, or message 8126364606 on WhatsApp.",
      "Carry reports, prescriptions and current medicines, and bring a family member who can follow the diet and routine at home.",
      "Reach before OPD closes at 2:00 PM, and ask at the first visit how often you should return so that travel can be planned.",
    ],
  },
];

const faqs = [
  {
    q: "Which liver conditions does the website list?",
    a: "Fatty liver, jaundice, weak digestion and metabolic imbalance. Cirrhosis and hepatitis are not listed.",
  },
  {
    q: "Can Ayurveda cure liver disease?",
    a: "No cure can be promised. Balprada offers supportive consultation, diet guidance and lifestyle care.",
  },
  {
    q: "Is liver testing available at the hospital?",
    a: "Yes, the lab lists a Liver Function Test. Confirm other tests by phone.",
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

export default function BalpradaAyurvedicLiverTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Liver Treatment Kashipur: Supportive Liver and
              Digestive Care at Balprada Ayurvedic Hospital and Research Center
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