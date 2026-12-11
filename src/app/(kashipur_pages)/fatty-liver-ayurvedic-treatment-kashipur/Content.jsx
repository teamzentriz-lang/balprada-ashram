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
    title: "Why Families in Kashipur Search for Fatty Liver Ayurvedic Treatment",
    points: [
      "Fatty liver is one of the most common reasons people look for liver care. It is often found by chance in an ultrasound or a liver function report, and many people in Kashipur feel confused because they have no pain or clear symptoms.",
      "Fatty liver means extra fat has collected in the liver. It is commonly linked with weight gain, high blood sugar, high cholesterol, inactivity, irregular meals and regular alcohol use, so daily habits matter a great deal.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region has served patients since 1991 and carries 35 years of experience in Ayurvedic care. This article explains what the hospital lists for fatty liver and how a family from Kashipur can plan a visit.",
    ],
  },
  {
    title: "What the Balprada Website Says About Fatty Liver",
    points: [
      "Fatty Liver has its own page under Liver and Digestive Care, a section described as medicine, diet and routine-based care for liver health, fatty liver, jaundice and weak digestion.",
      "The page says lifestyle correction and guided Ayurvedic care support liver metabolism.",
      "It explains that care begins with the complete health picture. Symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered, and diagnostic reports may be reviewed where relevant.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, with progress reviewed regularly.",
      "The page does not list specific foods, warnings or results, and it makes no cure claims, so this article makes none either.",
    ],
  },
  {
    title: "Please Read First: Ayurvedic Care Is Supportive",
    points: [
      "Fatty liver should first be confirmed by a physician through an ultrasound and liver function tests, and the cause, such as sugar, cholesterol, weight or alcohol, should be identified.",
      "Ayurvedic guidance can support routine, diet and lifestyle, but it does not replace the tests, medicines or follow-up your physician advises.",
      "Results differ from person to person and depend on the cause, the stage and how steadily the diet and routine are followed, so no guarantee can be given.",
    ],
  },
  {
    title: "Common Causes and Risk Factors in Simple Words",
    points: [
      "Excess weight, especially around the belly, and a sitting lifestyle are common companions of fatty liver.",
      "High blood sugar, diabetes, high cholesterol and high triglycerides often occur together with fatty liver, which is why the lab reports for these tests are useful.",
      "Irregular meals, late heavy dinners, frequent fried, sugary and packaged food and poor sleep can strain digestion and metabolism.",
      "Alcohol, certain medicines and long-standing stress can also affect the liver, and your consultant needs to know about all of them.",
    ],
  },
  {
    title: "Signs That Should Not Be Ignored",
    points: [
      "Many people have no symptoms, but some notice tiredness, heaviness in the upper right belly, bloating, poor appetite or weakness.",
      "Yellow colour of the eyes, very dark urine, repeated vomiting, black stools or swelling of the belly need prompt medical attention.",
      "A fatty liver that is ignored for years may progress, so an abnormal report should lead to a plan and not only to worry.",
    ],
  },
  {
    title: "Emergency Signs: Go to a Hospital First",
    points: [
      "Go to the nearest emergency hospital without delay for vomiting of blood, black stools, confusion, unusual drowsiness, severe belly pain, rapidly deepening yellow colour or persistent high fever.",
      "Do not wait for an appointment or a long journey from Kashipur when these signs appear. Ayurvedic care is not meant for emergencies.",
      "Keep the phone number of your treating hospital and one family member ready.",
    ],
  },
  {
    title: "Your First Consultation for Fatty Liver",
    points: [
      "The consultation considers symptoms, medical history, current treatment, food habits, sleep, stress and daily routine before any Ayurvedic guidance is suggested.",
      "Share your complete medicine list, including painkillers, supplements and herbal products, along with any alcohol use, because these affect the liver and change the plan.",
      "The plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, and progress is reviewed regularly.",
      "Tell your physician that you are consulting an Ayurvedic hospital, and never stop prescribed medicines on your own.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "Ultrasound or other scan reports that show fatty liver, along with any earlier scans for comparison.",
      "Liver function reports showing bilirubin, SGOT, SGPT, alkaline phosphatase and protein levels.",
      "Lipid profile, blood sugar and HbA1c reports, and thyroid reports if you have done them.",
      "Your physician prescription and a full list of current medicines with doses, plus a note of your weight and any recent change.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that health details can be reviewed clearly and care can be coordinated with more confidence.",
      "The lab lists Liver Function Test, Lipid Profile and Diabetes Profile with HbA1c, which are the tests most useful for fatty liver follow-up, along with Complete Blood Count, Kidney Function Test, Thyroid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "The page says other doctor-advised tests may be available. Call 8126364606 to confirm any specific test, preparation, price and reporting time.",
      "Ask your physician when to repeat the tests, and bring each new report to your Ayurvedic review.",
    ],
  },
  {
    title: "Diet Guidance for Fatty Liver",
    points: [
      "The Balprada fatty liver page mentions diet guidance but does not list specific foods, so take the exact diet from your consultant and physician and do not copy random lists from the internet.",
      "The Balprada blog has an article called Ayurvedic Diet for Fatty Liver: Weekly Meal Plan, and the blog advises consulting a doctor before starting any meal plan. It also has articles on Viruddha Ahara or food combinations to avoid and on Ayurvedic drinks for daily health.",
      "Regular meal times, freshly cooked home food, less fried, sugary and packaged food, and a lighter dinner are general habits that families commonly discuss with the consultant.",
      "Alcohol should be avoided or stopped as advised by your physician, because it can worsen fatty liver.",
      "If you have diabetes, kidney problems or any other illness, share it so that the diet does not conflict with your other conditions.",
    ],
  },
  {
    title: "Lifestyle Correction: The Heart of Fatty Liver Care",
    points: [
      "The website says lifestyle correction supports liver metabolism, so daily routine is as important as medicine.",
      "Keep fixed times for waking, meals and sleep, and avoid eating late at night or skipping meals and then overeating.",
      "Gentle daily movement, such as a regular walk suited to your age and health, helps weight and sugar control. Ask your physician before starting any strong exercise.",
      "The blog article on Ayurvedic tips for better sleep and night routine explains how rest and routine support the body, and it is a good read for the whole family.",
    ],
  },
  {
    title: "Weak Digestion and Metabolic Balance",
    points: [
      "Weak digestion, acidity, gas and heaviness often come with fatty liver and are addressed through food timing, routine and suitable medicines as listed under Weak Digestion on the site.",
      "The Liver and Digestive Care section also has a Metabolic Imbalance card, and the Heart and Lifestyle section and the Diabetes and Thyroid section speak about weight, blood sugar and metabolic balance. Many families with fatty liver find these related concerns are present together.",
      "Mention all such concerns at the first visit so that the plan looks at the complete picture.",
    ],
  },
  {
    title: "Herbal Medicine Quality and Safety",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch, and the liver page speaks of monitored herbal care.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean, which is useful for anyone with a liver concern.",
      "Do not start herbal powders, tonics or home remedies on your own, and avoid sellers who promise to remove fatty liver in a few days. Some products can harm the liver.",
      "The blog article on Guduchi, Amla and Neem explains who should avoid certain herbs, so read it with your consultant.",
    ],
  },
  {
    title: "Supportive Facilities at Balprada",
    points: [
      {
        label: "Yoga:",
        text: "gentle breath and posture practice may be suggested after individual assessment. Share your conditions, medicines and mobility concerns before starting.",
      },
      {
        label: "Naturopathy and meditation:",
        text: "simple nature-led practices and guided meditation that support calm, rest and better sleep.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation for patients who need help with movement.",
      },
      {
        label: "Panchakarma:",
        text: "traditional procedures are planned only after individual assessment, and patients should discuss suitability openly with their physician before any procedure.",
      },
    ],
  },
  {
    title: "Follow-Up and Family Support",
    points: [
      "Fatty liver care is a steady process, so the plan is reviewed regularly and changed as your weight, reports and symptoms change.",
      "Repeat the Liver Function Test, lipid profile and sugar tests at the interval advised, and bring every new report to the next visit.",
      "Home food is managed by the household, so bring a family member who can follow the diet and routine with you.",
      "Keep one dated folder for prescriptions and reports so that nothing is repeated unnecessarily.",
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
      "Free OPD consultation is available on the 15th of every month. Check your route on a map and call before leaving.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      "Thirty-five years of service since 1991 give families confidence in a hospital that has guided many people through long-standing conditions with patience and discipline.",
      "Consultation, in-house lab testing, Balprada medicines and supportive therapies are available together, which reduces running between places.",
      "The calm ashram environment helps patients rest and follow routine during long treatment.",
      "The hospital respects your existing medical care and asks you to continue specialist treatment while Ayurvedic guidance supports diet and lifestyle.",
    ],
  },
  {
    title: "What Patients Say",
    points: [
      "The homepage shows Google reviews with 5.0 star ratings, and reviewers describe good guidance and a welcoming team.",
      "Reviews are personal experiences and not a promise of results, so please speak with the hospital about your own case before deciding.",
    ],
  },
  {
    title: "Plan Your Visit from Kashipur",
    points: [
      "Open the Appointment page or the Contact page, choose your preferred branch, select Liver as your concern, or message 8126364606 on WhatsApp.",
      "Carry reports, prescriptions and current medicines, and bring a family member.",
      "Reach before OPD closes at 2:00 PM, and ask at the first visit how often you should return so that travel can be planned.",
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada list fatty liver treatment?",
    a: "Yes. Fatty Liver has its own page under Liver and Digestive Care.",
  },
  {
    q: "Can Ayurveda cure fatty liver?",
    a: "No cure can be promised. Care is supportive, with diet guidance and lifestyle correction.",
  },
  {
    q: "Is there a fatty liver diet plan?",
    a: "The blog has a weekly meal plan. Ask your doctor before starting it.",
  },
  {
    q: "Is liver testing available?",
    a: "Yes. The lab lists Liver Function Test, Lipid Profile and HbA1c.",
  },
  {
    q: "Is there a branch in Kashipur?",
    a: "No Kashipur branch is listed. Patients visit Bilari or Moradabad.",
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

export default function BalpradaFattyLiverAyurvedicTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Fatty Liver Ayurvedic Treatment Kashipur: Lifestyle Correction
              and Guided Ayurvedic Care at Balprada Ayurvedic Hospital and
              Research Center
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