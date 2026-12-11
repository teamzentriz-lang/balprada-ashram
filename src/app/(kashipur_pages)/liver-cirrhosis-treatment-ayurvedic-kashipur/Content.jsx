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
    title: "Why Families in Kashipur Search for Liver Cirrhosis Ayurvedic Treatment",
    points: [
      "Liver cirrhosis is a long-standing condition in which scarring affects the liver, and families in Kashipur who receive this diagnosis often look for supportive care that can help with diet, routine, digestion and strength alongside medical treatment.",
      "The liver supports digestion, metabolism and immunity, so patients may notice tiredness, poor appetite, bloating, swelling, yellow eyes or weight change, and many families want guidance they can follow at home every day.",
      "Balprada Ayurvedic Hospital and Research Center in the Moradabad region has served patients since 1991 and carries 35 years of experience in Ayurvedic care. This article explains honestly what the hospital lists, what it does not list and how a family from Kashipur can plan a visit.",
    ],
  },
  {
    title: "Please Read First: What This Page Can and Cannot Promise",
    points: [
      "Cirrhosis needs regular supervision by a qualified physician or gastroenterologist, with tests and treatment of the underlying cause. Ayurvedic care must never replace that supervision.",
      "The Balprada website does not list cirrhosis, hepatitis, liver failure or transplant care on its pages, and it makes no promise of cure or reversal. This article therefore makes no such claim.",
      "What the website describes is medicine, diet and routine-based care for liver health, fatty liver, jaundice and weak digestion, with regular review. Please call the hospital before travelling to ask whether your stage and reports can be assessed.",
    ],
  },
  {
    title: "What the Balprada Website Lists for Liver Care",
    points: [
      "The Liver and Digestive Care section covers fatty liver, jaundice, weak digestion and metabolic imbalance, with separate pages for Fatty Liver, Jaundice and Weak Digestion.",
      "The page describes personalised Ayurvedic care that combines consultation, food guidance, routine correction and monitored herbal care, with progress reviewed regularly.",
      "The Jaundice page says assessment, diet discipline and monitored care are important for recovery, and the Fatty Liver page says lifestyle correction and guided Ayurvedic care support liver metabolism.",
      "The website describes outpatient consultation and follow-up. It does not mention hospital admission or beds, so please ask by phone if a family member needs inpatient care.",
    ],
  },
  {
    title: "Understanding Cirrhosis in Simple Words",
    points: [
      "Cirrhosis means the liver has developed scar tissue over time, often after long-standing fatty liver, infection or alcohol use, and the scarring can make it harder for the liver to do its work.",
      "Early cirrhosis may show few signs, while later stages can bring tiredness, swelling of the legs or belly, yellow colour of eyes, itching, poor appetite and weakness.",
      "Doctors usually monitor cirrhosis with blood tests, scans and sometimes endoscopy, which is why regular medical follow-up is important.",
      "Protecting the liver from further damage through diet, routine and avoiding harmful substances is a major part of long-term care.",
    ],
  },
  {
    title: "Emergency Signs: Go to a Hospital First",
    points: [
      "Go to the nearest emergency hospital without delay for vomiting of blood, black stools, confusion, unusual drowsiness, severe belly pain, rapidly increasing swelling of the belly, breathlessness or persistent high fever.",
      "A person with known cirrhosis who suddenly becomes irritable, sleepy or disoriented needs urgent hospital care, not a long journey for an outpatient visit.",
      "Do not wait for an appointment or try home remedies when these signs appear. Ayurvedic care is supportive and is not designed for emergencies.",
      "Keep the number of your treating hospital and one family member ready at all times.",
    ],
  },
  {
    title: "How Supportive Ayurvedic Care May Fit Alongside Medical Treatment",
    points: [
      "Once your physician has advised the main treatment, supportive Ayurvedic guidance can help with food timing, routine, sleep, stress and gentle movement, which are the areas the Balprada plan focuses on.",
      "The consultation considers symptoms, history, current treatment, food habits, sleep, stress and routine, and reports may be reviewed before any guidance is suggested.",
      "The plan may include Ayurvedic medicines, diet guidance, lifestyle correction and supportive facilities, with regular review so that it can change as your condition changes.",
      "Tell both your physician and the Balprada team about every medicine you take. Never stop or change prescribed medicines on your own.",
    ],
  },
  {
    title: "Why Herbal Care Needs Extra Caution in Cirrhosis",
    points: [
      "A scarred liver may process medicines and herbs poorly, so any herbal product can be risky if it is not chosen carefully, even when it is natural.",
      "Do not start herbal powders, tonics, kadha or home remedies on your own, and do not buy products from unknown sellers who promise to reverse cirrhosis.",
      "The Balprada blog explains how to check herbal medicines for heavy metals, how to read labels and licences, and what kadha, churna, ras and bhasma mean. It also has an article on herbs such as Guduchi, Amla and Neem that explains who should avoid them.",
      "Balprada Herbal Wellness Private Limited prepares traditional and patent Ayurvedic medicines with organised pharmacy processes at the Main Branch, and the liver page speaks of monitored herbal care.",
    ],
  },
  {
    title: "In-House Pathology Lab",
    points: [
      "Balprada Pathology Lab provides blood, urine and diagnostic testing so that health details can be reviewed clearly and care can be coordinated with more confidence.",
      "The lab lists Liver Function Test covering enzymes, proteins and bilirubin, along with Complete Blood Count, Kidney Function Test, Lipid Profile, Diabetes Profile with HbA1c, Thyroid Profile, Urine Routine and Microscopy, and Vitamin B12 and Vitamin D.",
      "The page says other doctor-advised tests may be available. Call 8126364606 to confirm any specific test, preparation, price and reporting time.",
      "Ask your treating physician how often liver and kidney tests should be repeated, and bring each new report to your Ayurvedic review.",
    ],
  },
  {
    title: "Reports and Records to Carry",
    points: [
      "All liver function reports showing bilirubin, SGOT, SGPT, alkaline phosphatase, proteins and clotting tests, with older reports so that trends can be compared.",
      "Ultrasound, scan or endoscopy reports, hepatitis test reports if done, kidney function reports and blood sugar reports.",
      "The hospital discharge summary, physician prescription and a full list of current medicines with doses.",
      "A short diary of appetite, weight, swelling, sleep pattern, urine colour and stool colour, which helps at every follow-up visit.",
    ],
  },
  {
    title: "Diet and Lifestyle Guidance for Liver Patients",
    points: [
      "Diet in cirrhosis is set by the treating physician, and some patients are told to limit salt, protein or fluids. Follow that advice first and share it with the Balprada team so that Ayurvedic food guidance does not conflict with it.",
      "The Balprada blog carries an Ayurvedic Diet for Fatty Liver weekly meal plan, an article on Viruddha Ahara or food combinations to avoid, and an article on dos and donts during Ayurvedic treatment. Read them only after asking your doctor, as the blog itself advises consulting a doctor.",
      "Alcohol should be completely avoided in any serious liver condition, and painkillers or supplements should be taken only when the physician approves.",
      "Regular small meals, freshly cooked home food, less oily and packaged food and sufficient rest are general habits that families can discuss with the consultant.",
    ],
  },
  {
    title: "Weak Digestion and Daily Routine",
    points: [
      "Weak digestion, acidity, bloating and poor appetite are common in liver illness and are addressed through food timing, routine and suitable medicines as listed on the site.",
      "Eat at fixed times, avoid late heavy dinners and keep a simple routine for waking, meals, gentle movement and sleep.",
      "Report loose motions, constipation or a sudden change in appetite to your doctor early, because they can affect a patient with a weak liver quickly.",
    ],
  },
  {
    title: "Supportive Facilities at Balprada",
    points: [
      {
        label: "Yoga:",
        text: "gentle breath and posture practice may be suggested only after individual assessment, and only if the patient is strong enough. Share your condition and medicines before starting.",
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
        text: "traditional procedures are planned only after individual assessment, and patients with serious liver illness should discuss suitability openly with their physician before any procedure.",
      },
    ],
  },
  {
    title: "Questions to Ask Before Your Visit",
    points: [
      "Ask the Balprada team on the phone whether your current stage and reports can be assessed at the outpatient clinic, and whether the patient is fit to travel from Kashipur.",
      "Ask your treating physician whether any Ayurvedic medicine, diet change or therapy is acceptable alongside your present treatment, and request this advice in writing if possible.",
      "Ask how supportive care will be reviewed, how often repeat tests are needed and which warning signs mean you must go to a hospital at once.",
    ],
  },
  {
    title: "Follow-Up and Family Support",
    points: [
      "Cirrhosis needs regular review, so keep your appointments with your physician and the Ayurvedic team, and repeat tests at the interval advised.",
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
      "The calm ashram environment helps patients rest and follow routine during a long illness.",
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
      "Carry reports, discharge papers and current medicines, and bring a family member.",
      "Reach before OPD closes at 2:00 PM, and ask at the first visit how often you should return so that travel can be planned.",
    ],
  },
];

const faqs = [
  {
    q: "Does Balprada list cirrhosis treatment?",
    a: "No. The site lists fatty liver, jaundice, weak digestion and metabolic imbalance. Call to ask about your case.",
  },
  {
    q: "Can Ayurveda cure or reverse cirrhosis?",
    a: "No cure can be promised. Ayurvedic care is supportive and must not replace specialist treatment.",
  },
  {
    q: "Is herbal medicine safe in cirrhosis?",
    a: "Not always. Use herbs only after your physician and consultant approve them.",
  },
  {
    q: "Is liver testing available?",
    a: "Yes, the lab lists a Liver Function Test. Confirm other tests by phone.",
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

export default function BalpradaLiverCirrhosisAyurvedicTreatmentKashipur() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Liver Cirrhosis Treatment Ayurvedic Kashipur: Supportive
              Ayurvedic Care for Liver Patients at Balprada Ayurvedic Hospital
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