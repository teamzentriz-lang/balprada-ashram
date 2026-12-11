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
    title: "Why Families in Kashipur Search for Ayurvedic Jaundice Treatment",
    points: [
      "Jaundice shows as yellow colour of the eyes, skin and urine, and families in Kashipur often feel worried when they see it, especially when it comes with weakness, nausea, loss of appetite or fever. Many then look for supportive Ayurvedic care along with medical advice.",
      "Jaundice is a sign and not a disease by itself. It means bilirubin has built up in the body, and the cause can be an infection, a liver problem or a blockage, so a proper medical assessment always comes first.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region has served patients since 1991 and carries 35 years of experience in Ayurvedic care. This article explains what the hospital lists for jaundice and how a family from Kashipur can plan a visit.",
    ],
  },
  {
    title: "What the Balprada Website Says About Jaundice",
    points: [
      "Jaundice has its own page under the Liver and Digestive Care section, along with Fatty Liver and Weak Digestion. The section is described as medicine, diet and routine-based care for liver health, fatty liver, jaundice and weak digestion.",
      "The page states that assessment, diet discipline and monitored care are important for jaundice recovery.",
      "It explains that symptoms, medical history, current treatment, food habits, sleep, stress and daily routine are considered, and that reports may be reviewed.",
      "The care plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, with progress reviewed regularly.",
      "The page gives no recovery rates, no specific foods and no cure claims, so this article makes none. Please call the hospital for details about your own case.",
    ],
  },
  {
    title: "Please Read First: Get the Cause Checked",
    points: [
      "Anyone with new yellow colour of the eyes or skin should see a physician and get a Liver Function Test, because the right treatment depends on the cause.",
      "Jaundice with fever, severe belly pain, dark urine with pale stools, vomiting or extreme weakness needs prompt medical attention and should not be treated at home.",
      "Ayurvedic care is supportive. It does not replace the tests, medicines or hospital care your physician advises.",
    ],
  },
  {
    title: "Emergency Signs: Go to a Hospital First",
    points: [
      "Go to the nearest emergency hospital without delay for vomiting of blood, black stools, confusion, unusual drowsiness, difficulty waking, severe belly pain, rapidly deepening yellow colour or persistent high fever.",
      "Newborn babies and pregnant women with jaundice need immediate medical supervision, and home remedies should not be tried for them.",
      "Do not wait for an appointment or a long journey from Kashipur when these signs appear. Ayurvedic care is not meant for emergencies.",
      "Keep the phone number of your treating hospital and one family member ready during the illness.",
    ],
  },
  {
    title: "Understanding Common Causes in Simple Words",
    points: [
      "Infections that affect the liver, such as viral hepatitis or other infections, can cause jaundice, and some need specific medical treatment and rest.",
      "Fatty liver, alcohol use, certain medicines and long-standing liver illness can also raise bilirubin and show as yellow colour.",
      "A blocked bile passage, such as from a stone, can cause jaundice and may need a procedure that only a hospital can provide.",
      "Because the causes differ so much, scans and blood tests are important before any supportive plan is made.",
    ],
  },
  {
    title: "Your First Consultation for Jaundice Concerns",
    points: [
      "The consultation looks at symptoms, medical history, current treatment, food habits, sleep, stress and daily routine, and diagnostic reports may be reviewed where relevant.",
      "Share every medicine you take, including painkillers, supplements and herbal products, along with any alcohol use, because these affect the liver and change the plan.",
      "The plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, and progress is reviewed regularly.",
      "Tell your physician that you are consulting an Ayurvedic hospital, and never stop prescribed medicines on your own.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "Liver function reports showing bilirubin, SGOT, SGPT, alkaline phosphatase and protein levels, with older reports for comparison.",
      "Ultrasound or other scan reports, hepatitis test reports if done, complete blood count and blood sugar reports.",
      "Your physician prescription, discharge papers if you were admitted, and a full list of current medicines with doses.",
      "A short diary of appetite, fever, urine colour, stool colour and energy, which helps at every follow-up visit.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that health details can be reviewed clearly and care can be coordinated with more confidence.",
      "The lab lists Liver Function Test covering enzymes, proteins and bilirubin, along with Complete Blood Count, Kidney Function Test, Lipid Profile, Diabetes Profile with HbA1c, Thyroid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "The page says other doctor-advised tests may be available. Call 8126364606 to confirm whether a specific test such as a hepatitis marker can be done, along with preparation, price and reporting time.",
      "Ask your physician when to repeat the Liver Function Test, and bring each new report to your Ayurvedic review.",
    ],
  },
  {
    title: "Diet Discipline During Jaundice Recovery",
    points: [
      "The Balprada page stresses diet discipline, but it does not list specific foods, so please take the exact diet from your consultant and your physician and do not follow random lists from the internet.",
      "The Balprada blog carries an Ayurvedic Diet for Fatty Liver weekly meal plan, an article on Viruddha Ahara or food combinations to avoid, and an article on dos and donts during Ayurvedic treatment. The blog advises consulting a doctor before starting any meal plan.",
      "Freshly cooked simple home food, regular meal times, less oily, spicy and packaged food, and enough rest are general habits that families commonly discuss with the consultant.",
      "Alcohol should be avoided during jaundice, and painkillers or supplements should be taken only when the physician approves.",
      "Drink water as your physician advises and report vomiting that prevents you from keeping food or water down.",
    ],
  },
  {
    title: "Herbal Medicine Quality and Safety",
    points: [
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch, and the liver page speaks of monitored herbal care.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences and what kadha, churna, ras and bhasma mean, which is important reading for anyone with a liver concern.",
      "Do not start herbal powders, tonics or home remedies for jaundice on your own, and avoid sellers who promise a quick cure in a few days. Some products can harm the liver.",
      "The blog article on Guduchi, Amla and Neem explains who should avoid certain herbs, so read it with your consultant.",
    ],
  },
  {
    title: "Weak Digestion and Daily Routine",
    points: [
      "Weak digestion, acidity, bloating and poor appetite often come with jaundice and are addressed through food timing, routine and suitable medicines as listed on the site.",
      "Eat at fixed times, avoid late heavy dinners and keep a simple routine for waking, meals, gentle movement and sleep.",
      "The blog also has an article on Ayurvedic tips for better sleep and night routine, which supports recovery when the body feels weak.",
    ],
  },
  {
    title: "Supportive Facilities at Balprada",
    points: [
      {
        label: "Yoga:",
        text: "gentle breath and posture practice may be suggested only after individual assessment, and only when the patient is strong enough.",
      },
      {
        label: "Naturopathy and meditation:",
        text: "simple nature-led practices and guided meditation that support calm, rest and better sleep.",
      },
      {
        label: "Physiotherapy:",
        text: "mobility assessment and guided rehabilitation for patients who feel weak after a long illness.",
      },
      {
        label: "Panchakarma:",
        text: "traditional procedures are planned only after individual assessment, and patients with jaundice should discuss suitability openly with their physician before any procedure.",
      },
    ],
  },
  {
    title: "Questions to Ask Before Your Visit",
    points: [
      "Ask the Balprada team on the phone whether your reports can be reviewed at the outpatient clinic and whether the patient is fit to travel from Kashipur.",
      "Ask your physician whether any Ayurvedic medicine or diet change is acceptable alongside your present treatment, and request this advice in writing if possible.",
      "Ask which warning signs mean you must go to a hospital at once and how often tests should be repeated.",
    ],
  },
  {
    title: "Follow-Up and Family Support",
    points: [
      "Recovery is reviewed regularly, so keep your appointments with your physician and the Ayurvedic team and repeat tests at the interval advised.",
      "Report any new symptom such as itching, pale stools, dark urine, swelling or sudden weight change at once rather than waiting for the next review.",
      "A family member who understands the diet, medicine times and warning signs makes a real difference, so bring one person to every visit.",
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
      "Free OPD consultation is available on the 15th of every month. Check your route on a map and confirm that travel is suitable for the patient before leaving.",
    ],
  },
  {
    title: "Why Kashipur Families Consider Balprada",
    points: [
      "Thirty-five years of service since 1991 give families confidence in a hospital that has guided many people through long-standing conditions with patience and discipline.",
      "Consultation, in-house lab testing, Balprada medicines and supportive therapies are available together, which reduces running between places.",
      "The calm ashram environment helps patients rest and follow routine during recovery.",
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
    q: "Does Balprada have a jaundice treatment page?",
    a: "Yes. Jaundice is listed under Liver and Digestive Care with assessment, diet discipline and monitored care.",
  },
  {
    q: "Can Ayurveda cure jaundice?",
    a: "No cure can be promised. Ayurvedic care is supportive and the cause must be checked by a physician.",
  },
  {
    q: "Is a liver test available?",
    a: "Yes, the lab lists a Liver Function Test. Confirm other tests by phone.",
  },
  {
    q: "Which foods should I eat?",
    a: "The site gives no food list. Follow your consultant and physician.",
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

export default function BalpradaAyurvedicJaundiceTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Ayurvedic Jaundice Treatment Kashipur: Supportive Diet and
              Routine Care at Balprada Ayurvedic Hospital and Research Center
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