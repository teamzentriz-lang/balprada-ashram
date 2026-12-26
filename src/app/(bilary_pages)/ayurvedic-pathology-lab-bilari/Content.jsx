import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Pathology Lab in Bilari at Balprada",
  points: [
    "Balprada Pathology Lab works alongside Balprada Ayurvedic Hospital and Research Center at its Main Branch in Tehsil Bilari, District Moradabad, so patients from Bilari and nearby villages can get blood, urine and diagnostic testing close to their Ayurvedic consultation.",
    "The lab is part of a complete care journey, where test reports help the team understand the patient condition, review progress and coordinate Ayurvedic care with more clarity.",
    "Care is built on 35 years of Ayurvedic experience, in-house herbal medicines, diet guidance, lifestyle correction, supportive therapies and regular follow-up, with pathology support added where it helps the plan.",
    "Patients can visit for routine tests, follow-up reports or a fresh set of tests in the peaceful ashram setting, without moving between several places.",
  ],
};

const sections = [
  {
    title: "What an Ayurvedic Pathology Lab Means at Balprada",
    points: [
      "Ayurveda relies on careful examination of the patient, and modern pathology adds clear numbers that show how organs such as the kidney, liver and thyroid are working.",
      "At Balprada, testing is not a separate service but supports the Ayurvedic plan, so reports are reviewed together with symptoms, history, food habits, sleep, stress and routine.",
      "Reports help the team compare progress during follow-up visits and adjust diet, medicines and lifestyle guidance in a clear and responsible way.",
      "Balprada Labs provides reliable blood, urine and diagnostic testing support for a more complete care journey, and it does not replace urgent medical care when a patient is seriously unwell.",
      "Patients who already have recent reports can bring them, so that repeated testing is not done without need.",
    ],
  },
  {
    title: "Tests Available at Balprada Pathology Lab",
    points: [
      "Complete Blood Count (CBC): a blood test that looks at haemoglobin, red cells, white cells and platelets to give a general picture of health, weakness and infection.",
      "Thyroid Profile: a blood test covering TSH, T3 and T4, useful for patients with weight change, tiredness, hair fall or irregular cycles.",
      "Liver Function Test (LFT): a blood test covering liver enzymes, proteins and bilirubin, useful for fatty liver, jaundice and long-standing digestive trouble.",
      "Kidney Function Test (KFT): a blood test covering kidney markers, useful for patients with swelling, high creatinine, kidney stones or kidney concerns.",
      "Diabetes Profile: a blood test covering blood sugar and HbA1c, useful for tracking sugar control over time.",
      "Lipid Profile: a blood test covering cholesterol and triglycerides, useful for heart and lifestyle care.",
      "Urine Routine and Microscopy: a fresh urine sample is checked through physical, chemical and microscopic analysis, useful for kidney and urinary concerns.",
      "Vitamin B12 and Vitamin D: blood tests that help understand weakness, tiredness, body pain and low energy.",
      "Other routine and advised tests may also be available, so patients can call the lab to confirm before visiting.",
    ],
  },
  {
    title: "Tests Linked With Balprada Treatment Areas",
    points: [
      "Kidney and urinary care: KFT and urine routine help the team follow kidney function, swelling, stones and diabetes linked kidney concerns.",
      "Liver and digestive care: LFT and CBC help in understanding fatty liver, jaundice and weak digestion.",
      "Diabetes and thyroid care: the diabetes profile and thyroid profile help track blood sugar, thyroid function, energy and weight.",
      "Heart and lifestyle care: the lipid profile and diabetes profile support care for blood pressure, diabetes and obesity.",
      "Cancer supportive care: blood tests help the team understand strength, recovery and general condition while supporting diet and energy.",
      "Women wellness: the thyroid profile, CBC and vitamin tests help in understanding hormonal balance, menstrual health and weakness.",
      "General wellness: CBC, vitamin tests and routine urine examination help patients who feel tired or run down without a clear reason.",
    ],
  },
  {
    title: "Why Testing Matters Before and During Ayurvedic Care",
    points: [
      "Reports give a clear starting point, so the team can plan medicines, diet and lifestyle more safely for each patient.",
      "Many long-term conditions such as kidney trouble, fatty liver, diabetes and thyroid imbalance may not show clear signs in the early stage, and tests can reveal them.",
      "Follow-up reports show whether the plan is moving in the right direction or needs a change in guidance.",
      "Reports help the team understand whether symptoms such as swelling, tiredness, weight change or weakness are linked with a deeper cause.",
      "Having a record of reports in one place makes later visits smoother, especially for patients who return after several weeks.",
      "Testing also helps patients stay disciplined, since they can see their own progress in a clear way.",
    ],
  },
  {
    title: "How Sample Collection Works",
    points: [
      "Blood tests use a blood sample, and the urine test uses a fresh urine sample, collected at the lab during the visit.",
      "Patients are advised to call before visiting to confirm the test, any preparation needed, the price and the reporting time.",
      "Please carry a valid contact number and any earlier reports, so that results can be compared in a clear way.",
      "Tell the team about current medicines, supplements and existing conditions before the sample is taken.",
      "Patients who are unsure whether a test is needed can first speak with the team during the OPD consultation.",
      "Reports are reviewed along with the Ayurvedic care plan, and the team explains what the results mean in simple words.",
    ],
  },
  {
    title: "Common Reasons Patients Visit the Lab",
    points: [
      "Swelling of the face or feet, burning urine or reduced urine output, where kidney and urine tests may be reviewed.",
      "Weakness, tiredness, yellow eyes or poor digestion, where liver tests and blood count may be reviewed.",
      "Increased thirst, frequent urination or high sugar readings, where the diabetes profile may be reviewed.",
      "Weight gain, hair fall, irregular periods or low energy, where thyroid and vitamin tests may be reviewed.",
      "Chest heaviness concerns, high cholesterol or family history of heart trouble, where the lipid profile may be reviewed.",
      "Body pain, low mood or constant tiredness, where vitamin tests may be reviewed.",
      "Follow-up checks during treatment, where patients want to see how reports are changing.",
    ],
  },
  {
    title: "Who Can Benefit From Pathology Support",
    points: [
      "Patients with long-standing kidney, liver, diabetes, thyroid or blood pressure concerns who need regular monitoring.",
      "Elderly family members who need routine checks and prefer a single, familiar place.",
      "Women who want private, comfortable testing along with Ayurvedic women wellness care.",
      "Patients under cancer supportive care who need regular review of strength and general condition.",
      "People who feel tired or unwell without a clear reason and want a basic health check.",
      "Families from Bilari and nearby villages who want testing and Ayurvedic consultation in one visit.",
    ],
  },
  {
    title: "How Reports Fit Into the Care Journey",
    points: [
      "Consultation: the team listens to the full history, symptoms, current treatment and routine before deciding which reports are useful.",
      "Testing: the required samples are collected at the lab, and patients can ask about reporting time when they call.",
      "Review: reports are reviewed along with symptoms and routine, so that the plan is made with clear information.",
      "Ayurvedic plan: medicines, diet guidance, lifestyle correction and supportive facilities are planned according to the individual.",
      "Supportive facilities: yoga, naturopathy, panchakarma and physiotherapy may be added where suitable.",
      "Follow-up: regular review helps the team observe progress, repeat tests where needed and adjust guidance over time.",
    ],
  },
  {
    title: "Diet and Lifestyle Tips Before Tests",
    points: [
      "Follow the instructions given by the lab for each test, and call to confirm whether fasting or any other preparation is needed.",
      "Drink plain water as advised and avoid heavy, oily or sweet meals the night before blood tests that may be affected by food.",
      "Carry your earlier reports and a list of medicines, so that nothing important is missed.",
      "Do not stop any regular medicine on your own before a test unless advised.",
      "Keep a light, simple and regular meal routine, with warm food and enough sleep, since steady habits give more reliable pictures of health.",
      "Avoid tobacco, alcohol and late night eating before testing, as they may affect some results.",
    ],
  },
  {
    title: "Balprada Facilities That Work With Pathology Support",
    points: [
      "Ayurvedic consultation, where the team reviews the full health picture and suggests the next care step.",
      "In-house herbal medicines prepared and supplied by Balprada, giving patients access to authentic formulations from a trusted source.",
      "Panchakarma, planned to support cleansing, balance and recovery according to individual assessment.",
      "Yoga, meditation and naturopathy, which support routine, calmness and the general healing capacity of the body.",
      "Physiotherapy, which supports safe movement, mobility and strength alongside the wider care plan.",
      "Ashram environment, which gives a peaceful and disciplined setting for long-term healing.",
    ],
  },
  {
    title: "Why Choose Balprada Pathology Lab in Bilari",
    points: [
      "Located within the Balprada hospital campus in Tehsil Bilari, so patients do not need to travel far for testing and consultation.",
      "Testing that supports Ayurvedic care, with reports reviewed together with the full care plan.",
      "A clear list of common tests covering blood count, thyroid, liver, kidney, diabetes, lipid, urine, vitamin B12 and vitamin D.",
      "Trusted Ayurvedic care for 35 years with a service-first spirit and respect for each patient privacy and comfort.",
      "Free OPD consultation available on the 15th of every month, with the ashram and clinic open 7 days a week.",
      "Clear guidance on preparation, price and reporting time when you call before your visit.",
    ],
  },
  
];

const faqs = [
  {
    q: "Q1. Is there a pathology lab at Balprada in Bilari?",
    a: "Yes, Balprada Pathology Lab offers blood, urine and diagnostic testing support at its Main Branch in Tehsil Bilari.",
  },
  {
    q: "Q2. Which tests can I get done?",
    a: "Common tests include CBC, thyroid profile, LFT, KFT, diabetes profile, lipid profile, urine routine and vitamin B12 and D.",
  },
  {
    q: "Q3. Do I need to fast before the test?",
    a: "Preparation depends on the test, so please call the lab before your visit to confirm.",
  },
  {
    q: "Q4. How soon will I get my report?",
    a: "Reporting time depends on the test, so please call the lab to confirm before visiting.",
  },
  {
    q: "Q5. What is the price of each test?",
    a: "Please call 8126364606 to know the price of the test you need.",
  },
  {
    q: "Q6. Do I need a consultation to get tested?",
    a: "You can call to ask about routine tests, and the team can guide you if you are unsure which test is useful.",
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
  "If you need a routine test or want your reports reviewed along with Ayurvedic care, visit Balprada Pathology Lab and Ayurvedic Hospital in Bilari.",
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

export default function AyurvedicPathologyLabBilari() {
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
                Take the First Step Towards Clear Health Reports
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