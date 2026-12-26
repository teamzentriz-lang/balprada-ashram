import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Blood Test Lab in Bilari at Balprada Ayurvedic Hospital",
  points: [
    "Balprada Pathology Lab offers blood testing at the Balprada Ayurvedic Hospital and Research Center Main Branch in Tehsil Bilari, District Moradabad, so patients from Bilari and nearby villages can get tested and consult for Ayurvedic care in the same campus.",
    "The lab provides reliable blood, urine and diagnostic testing support for a more complete care journey, and blood reports help the team understand the patient condition and coordinate Ayurvedic care.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up, with blood reports used wherever they make the plan clearer.",
    "Patients can come for a single routine test, a set of tests or follow-up reports in the calm ashram setting without moving between different places.",
  ],
};

const sections = [
  {
    title: "Why Choose a Blood Test Lab Inside an Ayurvedic Hospital",
    points: [
      "Symptoms such as tiredness, swelling, weight change, weak digestion or body pain often have a deeper cause that a blood report can help to explain.",
      "When the lab and the Ayurvedic team work together, reports are reviewed along with history, food habits, sleep, stress and daily routine instead of being read alone.",
      "Patients do not need to carry reports between separate places, which saves time and avoids confusion about which report belongs to which visit.",
      "Repeat reports during follow-up help the team see whether the diet, medicines and lifestyle guidance are working or need a change.",
      "Blood tests do not replace urgent medical care, and patients who are seriously unwell should seek emergency help first.",
    ],
  },
  {
    title: "Blood Tests Available at Balprada",
    points: [
      "Complete Blood Count (CBC): a core blood profile covering haemoglobin, red cells, white cells and platelets, with RBC and WBC count, platelet count, PCV and indices.",
      "Thyroid Profile: a blood test covering TSH, T3 and T4, useful for patients with weight change, tiredness, hair fall or irregular cycles.",
      "Liver Function Test (LFT): a blood test covering enzymes, proteins and bilirubin, useful for fatty liver, jaundice and long-standing digestive trouble.",
      "Kidney Function Test (KFT): a blood test covering renal markers, useful for patients with swelling, kidney stones, high creatinine or kidney concerns.",
      "Diabetes Profile: blood sugar and HbA1c testing for screening and longer-term glucose monitoring, including fasting sugar, post-meal sugar, HbA1c and estimated average glucose.",
      "Lipid Profile: a blood test covering cholesterol and triglycerides, useful for heart and lifestyle care.",
      "Vitamin B12 and Vitamin D: common vitamin-level testing for fatigue, bone health and nutritional assessment, including B12 and 25-OH Vitamin D.",
      "Other routine and advised tests may also be available, so patients can call the lab and confirm before visiting.",
    ],
  },
  {
    title: "Complete Blood Count in Simple Words",
    points: [
      "CBC is a core blood test that gives a broad picture of general health and is often the first test patients are asked to do.",
      "Haemoglobin shows how much oxygen carrying protein is in the blood, and low levels are linked with weakness and tiredness.",
      "Red cell count, PCV and indices help the team understand the size and number of red cells.",
      "White cell count helps in understanding the body response to infection and inflammation.",
      "Platelet count shows the cells that help the blood to clot.",
      "Fasting is usually not required for CBC unless it is combined with another test, so patients should confirm with the lab when booking.",
    ],
  },
  {
    title: "Diabetes Profile in Simple Words",
    points: [
      "Fasting blood sugar shows the sugar level after a long gap without food, and post-meal sugar shows how the body handles a meal.",
      "HbA1c gives a longer-term picture of blood sugar control, which is useful for patients who are tracking progress over time.",
      "Estimated average glucose helps patients understand their HbA1c number in a more familiar way.",
      "Eight to twelve hours of fasting is needed for fasting glucose profiles, so patients should plan the visit accordingly.",
      "Patients on regular diabetes medicines should not stop them on their own before the test and should ask the lab how to plan the morning.",
      "Regular follow-up testing helps the team review diet, routine and weight along with the Ayurvedic care plan.",
    ],
  },
  {
    title: "Thyroid, Liver and Kidney Blood Tests",
    points: [
      "Thyroid Profile helps in understanding thyroid function when patients notice weight gain, hair fall, tiredness, irregular periods or feeling too hot or cold.",
      "Liver Function Test looks at enzymes, proteins and bilirubin, which helps in reviewing liver health, yellow eyes and weak digestion.",
      "Kidney Function Test looks at renal markers and helps in following kidney function, swelling and kidney related concerns over time.",
      "These three tests are often reviewed together with a blood count when a patient has long-standing or unclear symptoms.",
      "Preparation can differ from test to test, so patients should call 8126364606 to confirm whether fasting or any other preparation is needed.",
      "Reports are reviewed along with the Ayurvedic plan, and the team explains what the results mean in simple words.",
    ],
  },
  {
    title: "Lipid Profile and Vitamin Tests",
    points: [
      "Lipid Profile covers cholesterol and triglycerides and supports care for heart health, blood pressure, diabetes and weight concerns.",
      "Vitamin B12 and Vitamin D tests are commonly done for fatigue, bone health and nutritional assessment.",
      "Patients should tell the team about any supplements they are currently taking before the vitamin test.",
      "Deficiency screening and report support help the team plan diet and routine guidance in a more practical way.",
      "Low vitamin levels may be one reason behind body pain, weakness and low energy, and the team reviews them along with the full picture.",
      "Patients should not start high dose supplements on their own, and should discuss reports during consultation first.",
    ],
  },
  {
    title: "Blood Tests Linked With Balprada Treatment Areas",
    points: [
      "Kidney and urinary care: KFT supports follow up of kidney function, swelling, stones and diabetes linked kidney concerns.",
      "Liver and digestive care: LFT and CBC support care for fatty liver, jaundice and weak digestion.",
      "Diabetes and thyroid care: the diabetes profile and thyroid profile help track blood sugar, thyroid function, energy and weight.",
      "Heart and lifestyle care: the lipid profile and diabetes profile support care for blood pressure, diabetes and obesity.",
      "Cancer supportive care: blood tests help the team understand strength, recovery and general condition while supporting diet and energy.",
      "Women wellness: the thyroid profile, CBC and vitamin tests help in understanding hormonal balance, menstrual health and weakness.",
    ],
  },
  {
    title: "When to Consider a Blood Test",
    points: [
      "Constant tiredness, weakness or pale skin that does not improve with rest.",
      "Swelling of the face or feet, or a change in urine pattern.",
      "Yellow eyes, loss of appetite or long-standing digestive trouble.",
      "Increased thirst, frequent urination or a family history of diabetes.",
      "Unexplained weight gain or loss, hair fall or irregular periods.",
      "Body pain, low mood or bone discomfort that continues for weeks.",
      "As a regular check during long-term treatment, so progress can be seen in numbers.",
    ],
  },
  {
    title: "How Testing Works at Balprada",
    points: [
      "Call or WhatsApp 8126364606 before visiting to confirm the test, preparation, price and reporting time, since requirements and reporting time can vary.",
      "Visit the Main Branch in Bilari, where a blood sample is collected at the lab.",
      "Share your current medicines, supplements and earlier reports with the team before the sample is taken.",
      "Wait for the report as per the timing confirmed by the lab, and follow the lab instructions for collection.",
      "Bring the report to the consultation, where it is reviewed along with symptoms, history and routine.",
      "Continue follow-up testing as advised, so that changes can be tracked over time.",
    ],
  },
  {
    title: "Simple Preparation Tips Before Blood Tests",
    points: [
      "Follow the instructions given by the lab for each test, and confirm fasting needs before the visit.",
      "Drink plain water as advised, and avoid heavy, oily or sweet meals the night before tests that may be affected by food.",
      "Carry earlier reports and a list of current medicines and supplements.",
      "Do not stop any regular medicine on your own before a test unless advised.",
      "Get a normal night of sleep and avoid tobacco, alcohol and late night eating before testing.",
      "Arrive calm and unhurried, since stress and rushing may affect how you feel during sample collection.",
    ],
  },
  {
    title: "Ayurvedic Care After Blood Reports",
    points: [
      "Consultation: the team reviews reports along with symptoms, medical history, current treatment, food habits, sleep, stress and routine.",
      "Personalized plan: Ayurvedic medicines, diet guidance and lifestyle correction are planned according to the individual, not as a fixed package.",
      "Herbal medicines: Balprada prepares and supplies its own herbal medicines, and their use is decided only after assessment.",
      "Supportive facilities: panchakarma, yoga, naturopathy, meditation and physiotherapy may be added where suitable.",
      "Follow-up: regular review helps the team observe progress, repeat tests where needed and adjust guidance over time.",
      "Honest expectations: improvement depends on the condition, its duration, the patient routine and response to care, and no fixed result is promised.",
    ],
  },
  {
    title: "Why Choose Balprada for Blood Tests in Bilari",
    points: [
      "Located within the Balprada hospital campus in Tehsil Bilari, so patients do not need to travel far for testing and consultation.",
      "A clear list of common blood tests covering blood count, thyroid, liver, kidney, diabetes, lipid, vitamin B12 and vitamin D.",
      "Testing that supports Ayurvedic care, with reports reviewed together with the full care plan.",
      "Trusted Ayurvedic care for 35 years with a service-first spirit and respect for each patient privacy and comfort.",
      "Free OPD consultation available on the 15th of every month, with the ashram and clinic open 7 days a week.",
      "Clear guidance on preparation, price and reporting time when you call before your visit.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is there a blood test lab at Balprada in Bilari?",
    a: "Yes, Balprada Pathology Lab offers blood testing at its Main Branch in Tehsil Bilari.",
  },
  {
    q: "Q2. Which blood tests can I get done?",
    a: "Common tests include CBC, thyroid profile, LFT, KFT, diabetes profile, lipid profile and vitamin B12 and D.",
  },
  {
    q: "Q3. Do I need to fast before a blood test?",
    a: "Fasting is usually not needed for CBC alone, while fasting glucose profiles need eight to twelve hours of fasting.",
  },
  {
    q: "Q4. How soon will I get my report?",
    a: "Reporting time can vary by test, so please call the lab to confirm before visiting.",
  },
  {
    q: "Q5. What is the price of each test?",
    a: "Please call 8126364606 to know the price of the test you need.",
  },
  {
    q: "Q6. Should I tell the lab about my supplements?",
    a: "Yes, please share all current medicines and supplements before the sample is taken.",
  },
  {
    q: "Q7. What are the timings?",
    a: "The Main Branch runs daily from 10:00 AM to 2:00 PM, and free OPD is available on the 15th of every month.",
  },
  {
    q: "Q8. How can I book an appointment?",
    a: "Call or WhatsApp 8126364606 or use the Book Appointment option on the website.",
  },
];

const closingPoints = [
  "If you need a blood test or want your reports reviewed along with Ayurvedic care, visit Balprada Ayurvedic Hospital and Pathology Lab in Bilari.",
  "Call or WhatsApp 8126364606 today to confirm the test, preparation, price and reporting time before your visit.",
  "Severe pain, breathing difficulty, fainting or other emergencies need urgent medical care first.",
];

function BulletList({ points }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-gray-700">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default function BloodTestLabBilari() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                {intro.title}
              </h1>
              <BulletList points={intro.points} />
            </section>

            {sections.map((section) => (
              <section key={section.title} className="mb-12">
                <h2 className="mb-4 font-serif text-3xl text-gray-900">
                  {section.title}
                </h2>
                <BulletList points={section.points} />
              </section>
            ))}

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

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Take the First Step Towards Clear Blood Reports
              </h2>

              <ul className="mb-6 list-disc space-y-3 pl-5 text-black">
                {closingPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="mb-6 flex flex-wrap items-center gap-3 text-black">
                <Phone size={20} className="shrink-0" />
                <a href="tel:8126364606" className="hover:underline">
                  8126364606
                </a>
                <span className="text-gray-400">|</span>
                <a href="tel:9410447000" className="hover:underline">
                  9410447000
                </a>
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