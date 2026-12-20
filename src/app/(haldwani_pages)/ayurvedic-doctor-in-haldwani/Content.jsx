import Link from "next/link";
import { Phone } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const intro = {
  title: "Ayurvedic Doctor in Haldwani: Plan Your Consultation With Balprada",
  points: [
    "If you are searching for an Ayurvedic doctor in Haldwani, a good consultation should give you clear answers about your concern, the next step and the follow up needed, instead of a quick list of medicines.",
    "Balprada Ayurvedic Hospital and Research Center is based in Moradabad district, Uttar Pradesh. It does not run a branch in Haldwani, but patients from the city and nearby areas can plan a visit for Ayurvedic consultation.",
    "This guide explains when to seek advice, what happens during a consultation, which records to carry and how to follow the plan safely after you return home. It is meant to help families prepare with confidence.",
  ],
};

const sections = [
  {
    title: "When to Consult an Ayurvedic Doctor",
    subs: [
      {
        title: "Long Standing Health Concerns",
        points: [
          "Many people seek Ayurvedic advice for concerns that have continued for months, such as weak digestion, joint stiffness, tiredness, disturbed sleep or repeated acidity. A detailed review can connect these complaints with food habits, work routine and stress.",
          "Chronic conditions such as diabetes, high blood pressure, thyroid imbalance, fatty liver or kidney concerns need steady monitoring. Ayurvedic guidance may support the wider care plan while you continue the tests and medicines advised by your treating specialist.",
          "A consultation is also useful when you are unsure whether a popular home remedy suits your body. Herbs that help one person may be unsuitable for another because of age, pregnancy, organ function or medicines already being taken.",
        ],
      },
      {
        title: "When Not to Wait",
        points: [
          "Chest pain, severe breathlessness, fainting, sudden weakness of the face or limbs, heavy bleeding or loss of consciousness are emergencies. Go to the nearest equipped hospital in Haldwani at once and do not travel to another district.",
          "Very low urine output, vomiting blood, black stool, sudden severe abdominal pain or high fever with confusion also need urgent medical attention. Planned Ayurvedic advice can be considered later, once the patient is stable and cleared to travel.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns You Can Discuss",
    subs: [
      {
        title: "Kidney and Urinary Concerns",
        points: [
          "You can seek consultation for reduced kidney function, kidney failure, kidney stones, swelling and diabetes linked kidney problems. Carry creatinine, urea, potassium, urine and ultrasound reports so that advice is based on measured findings.",
          "Do not change your fluid intake, salt substitute or herbal products without guidance. Some salt substitutes and herbs contain minerals that weak kidneys cannot remove well, which may create problems that are not obvious in the beginning.",
        ],
      },
      {
        title: "Liver and Digestion",
        points: [
          "Fatty liver, jaundice, weak digestion, bloating and irregular appetite can be discussed. Meal timing, oily food, alcohol use, activity level and sleep are usually as important as the report values when planning supportive care.",
          "Mention all painkillers, supplements and herbal powders taken in recent months. This helps identify products that may be adding strain to the liver and avoids giving a plan that clashes with your present prescription.",
        ],
      },
      {
        title: "Diabetes, Thyroid and Weight",
        points: [
          "Support is available for blood sugar, hypothyroidism, hyperthyroidism and weight related concerns. Bring HbA1c, fasting sugar and thyroid test results, along with the dose and timing of every medicine you currently use.",
          "Sustainable changes work better than strict plans that last only a week. Discuss your meal timings, shift duties, festival foods and physical ability, so that the advice can fit ordinary life in Haldwani.",
        ],
      },
      {
        title: "Heart and Blood Pressure",
        points: [
          "Ayurvedic lifestyle care may support people managing blood pressure, cholesterol, obesity and stress. It works alongside regular medical checks, and heart or pressure medicines should never be stopped because symptoms appear to have settled.",
          "A short home record of blood pressure and pulse is helpful. Note the time of each reading and any missed medicine, headache or dizziness, so that patterns can be discussed clearly during the visit.",
          "Share your usual salt intake, tobacco use, activity and sleeping hours as well. These habits strongly affect pressure and heart health, and small steady changes are often easier to maintain than a long list of strict rules.",
        ],
      },
      {
        title: "Women Wellness",
        points: [
          "Menstrual health, hormonal balance and weakness are discussed with privacy and sensitivity. Note your cycle dates, flow, pain and recent changes in weight or sleep before the appointment, as these details are easy to forget.",
          "Inform the team if you are pregnant, may be pregnant, are breastfeeding or are planning a baby. Several herbs and therapies are not suitable during these stages and must be avoided.",
        ],
      },
      {
        title: "Cancer Supportive Care",
        points: [
          "Supportive Ayurvedic advice may focus on diet, strength, energy and emotional balance during serious illness. It is not a substitute for surgery, chemotherapy, radiation or any other treatment recommended by an oncologist.",
          "Carry biopsy findings, scan reports and treatment summaries. Tell your cancer specialist about every Ayurvedic preparation before using it, since certain ingredients may interact with ongoing drugs or affect blood test results.",
        ],
      },
    ],
  },
  {
    title: "What Happens During the Consultation",
    subs: [
      {
        title: "Understanding Your History",
        points: [
          "The visit begins with your main complaint, how long it has been present, what makes it better or worse and what treatment you have already tried. Speaking openly about habits and missed medicines leads to safer advice.",
          "Previous illness, surgery, allergies and family health history may also be considered. A family member can help recall dates and details, especially when the patient is elderly, tired or anxious about the condition.",
        ],
      },
      {
        title: "Reviewing Routine and Reports",
        points: [
          "Ayurveda gives importance to appetite, digestion, bowel habit, sleep, thirst, energy and mental stress. These everyday signals help build an understanding of the person, not only of the disease name written on a report.",
          "Recent test results are reviewed along with symptoms. Where more information is needed, the Balprada Pathology Lab provides blood, urine and diagnostic testing support, so that the care plan is guided by facts.",
        ],
      },
      {
        title: "Receiving a Personalised Plan",
        points: [
          "The plan may include Ayurvedic medicines, food advice, daily routine changes and follow up. Supportive services such as Panchakarma, yoga, meditation, naturopathy or physiotherapy are considered only where they suit the individual.",
          "Before leaving, ask how and when to take each medicine, how long to continue, which foods to limit and when to repeat tests. Written instructions reduce mistakes after you return to Haldwani.",
        ],
      },
    ],
  },
  {
    title: "Documents and Details to Carry",
    subs: [
      {
        title: "Medical Records",
        points: [
          "Bring previous prescriptions, recent blood and urine reports, scan findings and hospital discharge summaries. Arranging them by date makes it easier to see whether a value is improving, stable or becoming worse over time.",
          "Carry your current medicines or clear photographs of their labels. Include insulin, pain relief tablets, vitamins, protein powders and home remedies, because small items are often missed when a patient lists medicines from memory.",
        ],
      },
      {
        title: "Personal Notes",
        points: [
          "Write down your symptoms, when they started and how often they occur. A simple note of what you eat and when you sleep over three or four days gives a realistic picture of your routine.",
          "List your questions in order of importance. You may ask about expected goals, possible side effects, safety with existing medicines, approximate charges and the signs that should make you contact a hospital immediately.",
        ],
      },
    ],
  },
  {
    title: "Why Patients Choose Balprada for Consultation",
    subs: [
      {
        title: "Experience and Setting",
        points: [
          "Balprada has offered Ayurvedic care since 1991 and brings 35 years of experience to its hospital and research center. The calm ashram environment encourages unhurried healing habits and a more disciplined daily routine.",
          "Ayurvedic medicines are prepared by the Balprada pharmacy under organised conditions. Take only what has been advised for you, in the stated quantity, and do not pass your medicines to anyone with similar symptoms.",
        ],
      },
      {
        title: "Supportive Facilities",
        points: [
          "Panchakarma, yoga, meditation, naturopathy and physiotherapy are available to complement consultation. Each has a different purpose, and none should be started without checking your strength, diagnosis and current medical treatment.",
          "Having consultation and testing support within one care system can make a planned visit easier for families travelling from Uttarakhand. Confirm in advance which services are available on your chosen day and what they cost.",
        ],
      },
    ],
  },
  {
    title: "OPD Timings and Branch Details",
    subs: [
      {
        title: "Main Branch",
        points: [
          "Address: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415.",
          "Consultation runs daily from 10:00 AM to 2:00 PM. Call or WhatsApp 8126364606 before travelling, or write to balpradaindia@gmail.com with your enquiry.",
        ],
      },
      {
        title: "Moradabad Branch",
        points: [
          "Address: F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001.",
          "Consultation is available on Sundays. Please call 9410447000 first to confirm availability before you leave Haldwani.",
        ],
      },
      {
        title: "Free OPD",
        points: [
          "Free OPD consultation is offered on the 15th of every month. Ask whether medicines, tests or therapies are charged separately, and plan to arrive early because travel time from Uttarakhand can vary.",
        ],
      },
    ],
  },
  {
    title: "Travelling From Haldwani",
    points: [
      "Moradabad is around 105 to 120 kilometres from Haldwani by road. The journey often takes about two and a half to three hours, and more time is needed to reach the main branch in Bilari tehsil.",
      "Trains and buses also connect the two cities. Check current timings before booking, keep a margin for delays and avoid planning a return journey so tightly that the consultation feels rushed.",
      "Elderly or weak patients should travel with a companion. Carry regular medicines, suitable food and any item needed for sugar or blood pressure checks, and confirm travel fitness with your local doctor if the condition is serious.",
    ],
  },
  {
    title: "Following Your Plan After the Visit",
    subs: [
      {
        title: "Daily Discipline",
        points: [
          "Take medicines at the advised time and follow food instructions consistently. Keep a small diary of symptoms, readings and missed doses, which gives a more accurate account at follow up than memory alone.",
          "Regular meals, enough sleep and activity suited to your health support any treatment plan. Avoid extreme fasting, sudden cleansing drinks or new supplements suggested online without first discussing them.",
          "Involve your family in meal planning and medicine reminders. Shared support makes new habits easier to keep, particularly for older patients, and helps someone notice early if symptoms change or instructions are being misunderstood at home.",
        ],
      },
      {
        title: "Follow Up and Safety",
        points: [
          "Follow up may include a review of symptoms, diet, reports and response to medicines. Ask whether your next discussion needs a personal visit and repeat tests on the dates advised.",
          "Stop and seek medical help if you develop rash, swelling, persistent vomiting, yellow eyes, reduced urine or any unusual reaction. Take the medicine packets with you so that the treating team knows what was used.",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Is Balprada located in Haldwani?",
    a: "No. It is in Moradabad district, Uttar Pradesh, and welcomes patients from Haldwani.",
  },
  {
    q: "How do I book a consultation?",
    a: "Call or WhatsApp 8126364606, or use the appointment page on balpradaindia.com.",
  },
  {
    q: "What are the OPD timings?",
    a: "Main branch consultation is from 10:00 AM to 2:00 PM daily.",
  },
  {
    q: "What should I bring?",
    a: "Prescriptions, recent reports, current medicines and notes on symptoms and diet.",
  },
  {
    q: "Can I visit for a chronic condition?",
    a: "Yes. For emergencies, seek urgent medical care first.",
  },
  {
    q: "Should I stop my present medicines?",
    a: "No. Do not stop them without advice from your treating specialist.",
  },
  {
    q: "Is pathology testing available?",
    a: "Yes. Blood, urine and diagnostic testing support is available.",
  },
  {
    q: "Is a cure guaranteed?",
    a: "No. Results vary with the condition, its stage and your response.",
  },
];

const bookingPoints = [
  "Gather your reports, note your main concerns and confirm your visit by phone. A prepared patient can use consultation time well and leave with a clearer understanding of the next steps.",
  "Call or WhatsApp 8126364606 to plan your visit from Haldwani. This content is for general information and does not replace personal medical advice, diagnosis or emergency care.",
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

export default function AyurvedicDoctorInHaldwani() {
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

                {section.points && <BulletList points={section.points} />}

                {section.subs && (
                  <div className="space-y-8 text-gray-700">
                    {section.subs.map((sub) => (
                      <div key={sub.title}>
                        <h3 className="mb-3 font-semibold text-gray-900">
                          {sub.title}
                        </h3>
                        <BulletList points={sub.points} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
              <h2 className="mb-4 font-serif text-3xl">
                Book Your Consultation
              </h2>

              <div className="mb-6 space-y-5">
                <div className="flex items-start gap-3">
                  

                  <div>
                    <p className="font-semibold">
                      Main Branch (Ashram and Clinic)
                    </p>

                    <ul className="list-disc space-y-2 pl-5 text-black">
                      <li>
                        Address: Mohalla Vijaynagar, Village Bhidwari, P.O.
                        Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh
                        244415.
                      </li>
                      <li>
                        Open daily, with consultation from 10:00 AM to 2:00 PM.
                        Phone and WhatsApp:{" "}
                        <a href="tel:8126364606" className="hover:underline">
                          8126364606
                        </a>
                        .
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                 

                  <div>
                    <p className="font-semibold">Moradabad Branch</p>

                    <ul className="list-disc space-y-2 pl-5 text-black">
                      <li>
                        Address: F-19, Sector-13, New Moradabad, Delhi Road,
                        Moradabad, Uttar Pradesh 244001.
                      </li>
                      <li>
                        Vaidya ji is available on Sundays, so please call{" "}
                        <a href="tel:9410447000" className="hover:underline">
                          9410447000
                        </a>{" "}
                        before visiting.
                      </li>
                    </ul>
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