import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

const faqs = [
  {
    q: "Does Balprada offer video consultation?",
    a: "The website does not mention video consultation. Call or WhatsApp the hospital to ask about current options.",
  },
  {
    q: "How can I request an appointment online?",
    a: "Use the appointment form on balpradaindia.com, or send a WhatsApp message to 8126364606.",
  },
  {
    q: "Is my appointment confirmed after submitting the form?",
    a: "Do not assume so. Confirm the date and time with the branch before travelling.",
  },
  {
    q: "Can I send my reports on WhatsApp?",
    a: "Ask the team first which reports are needed and how they should be shared.",
  },
  {
    q: "Which branch should Bilari patients contact?",
    a: "The Main Branch at Village Bhidwari is in Tehsil Bilari. You may also enquire about Moradabad.",
  },
  {
    q: "What are the consultation timings?",
    a: "The Main Branch timing is 10:00 AM to 2:00 PM daily.",
  },
  {
    q: "Is free consultation available online?",
    a: "The free OPD is listed for the 15th of every month. No free online consultation is mentioned.",
  },
  {
    q: "Can a family member enquire for a patient?",
    a: "A relative can make the first enquiry. Ask whether the patient must attend for assessment.",
  },
];

const sections = [
  {
    title: "What Online Consultation Means at Balprada",
    items: [
      "Many patients search for online consultation because they want to explain their concern, understand the next step and plan a visit without making an unnecessary journey to the hospital.",
      "Balprada Ayurvedic Hospital & Research Center offers online ways to make first contact, including a website appointment form, WhatsApp and email, along with direct telephone support for enquiries.",
      "The website does not currently describe a video consultation or remote treatment service, so patients should not assume that a full medical assessment can be completed from home.",
      "Your first online message is best used to request an appointment, share your main concern and ask what you should prepare before visiting the selected branch.",
      "If distance, age or limited mobility makes travel difficult, explain this when you contact the team and ask directly what options are currently available for you.",
    ],
  },
  {
    title: "Ways to Contact the Hospital",
    blocks: [
      {
        h: "Website Appointment Form",
        items: [
          "The appointment page lets you choose a preferred branch and health concern before submitting a request, giving the team an initial idea of where and how you need support.",
          "Enter your contact details carefully and describe your concern in simple words, mentioning how long it has been present and whether you have recent medical reports.",
          "Submitting a request should not be treated as a confirmed appointment, so wait for confirmation or call the branch before you begin your journey.",
        ],
      },
      {
        h: "WhatsApp and Phone",
        items: [
          "Patients can send a WhatsApp message to 8126364606 with their name, village or town, main health concern, preferred branch and convenient day for visiting.",
          "A phone call to 8126364606 may be easier for elderly patients or families who want to ask about timings, documents and visit arrangements directly.",
          "For the Moradabad Branch, call 9410447000 before travelling, particularly because Sunday availability at this location should always be checked in advance.",
        ],
      },
      {
        h: "Email Enquiry",
        items: [
          <>
            You can write to{" "}
            <a
              href="mailto:balpradaindia@gmail.com"
              className="text-blue-900 underline"
            >
              balpradaindia@gmail.com
            </a>{" "}
            when your enquiry is not urgent and you prefer to explain your
            history, questions or preferred visiting schedule in detail.
          </>,
          "Use a clear subject line that mentions your health concern and branch, and include a working phone number so the team has another way to reach you.",
        ],
      },
    ],
  },
  {
    title: "Health Concerns You Can Enquire About",
    blocks: [
      {
        h: "Kidney and Liver Care",
        items: [
          "Kidney and urinary enquiries may relate to reduced kidney function, stones, swelling or diabetes-linked kidney concerns that need proper assessment, reports and regular follow-up.",
          "Liver and digestive enquiries may include fatty liver, jaundice or weak digestion, where medicine, diet and routine-based guidance can be considered after evaluation.",
        ],
      },
      {
        h: "Heart, Diabetes and Thyroid Care",
        items: [
          "Patients may enquire about blood pressure, diabetes, weight and stress concerns under integrated Ayurvedic and lifestyle care, while continuing any treatment already prescribed to them.",
          "Diabetes and thyroid support focuses on areas such as blood sugar, thyroid function, energy, weight and metabolic balance, based on individual history and available reports.",
        ],
      },
      {
        h: "Women's Wellness and Cancer Support",
        items: [
          "Women can seek private and sensitive guidance for hormonal balance, menstrual health or weakness, and may ask about privacy arrangements when making the first contact.",
          "Cancer supportive care addresses strength, diet, energy and emotional balance, and should be planned alongside the patient's primary oncology treatment rather than in place of it.",
        ],
      },
    ],
  },
  {
    title: "Information to Share Before Your Visit",
    items: [
      "State your age, main symptoms and when they began, along with any changes you have noticed recently, so your concern can be understood more clearly at the start.",
      "Mention known conditions such as diabetes, high blood pressure, kidney disease, liver disease or thyroid problems, even if your current enquiry is about something else.",
      "Keep a complete list of current medicines, including supplements and home remedies, because this information is important when any new Ayurvedic guidance is being considered.",
      "Arrange recent blood tests, urine reports, scans and earlier prescriptions by date, which helps you present your medical history without missing important changes.",
      "Note any allergies, pregnancy, recent surgery or mobility difficulties, as these details may affect which medicines, diet advice or supportive services are suitable.",
      "Share sensitive documents only through confirmed hospital contacts, and ask the team which reports are actually needed before sending a large number of files.",
    ],
  },
  {
    title: "What Happens at the Consultation",
    items: [
      "The consultation reviews your concern, medical history, reports and current medication before a next care step is suggested, so bring the information you gathered earlier.",
      "Food habits, sleep, stress and daily routine may also be discussed, helping any guidance fit more realistically into your work, family responsibilities and home life.",
      "An Ayurvedic plan may include medicines, diet discipline and lifestyle correction where suitable, with recommendations shaped around individual needs instead of a single package.",
      "Ask how long to follow the plan, when to return for review and which symptoms or report changes should lead you to seek help sooner.",
      "Regular follow-up allows the team to observe progress and adjust guidance, so confirm whether your next review requires a visit or can begin with a phone enquiry.",
    ],
  },
  {
    title: "Branches, Timings and Free OPD",
    items: [
      "The Main Branch is at Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad, Uttar Pradesh 244415, convenient for many local families.",
      "Consultation hours at the Main Branch are 10:00 AM to 2:00 PM daily, and it is sensible to call before visiting from a distant village.",
      "The Moradabad Branch is at F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar Pradesh 244001, with Sunday availability that should be confirmed beforehand.",
      "Free OPD consultation is available on the 15th of every month, though you should ask separately about charges for medicines, laboratory tests or supportive therapies.",
      "Include your intended date in your message, especially when planning for the free OPD day, and ask whether there is anything particular you should carry.",
    ],
  },
  {
    title: "Supportive Facilities and Testing",
    items: [
      "Balprada's facilities include Panchakarma, Yoga, Naturopathy, Meditation and Physiotherapy, which may support the wider care plan when they suit the patient's assessed condition.",
      "Do not choose a therapy only from an online description, since age, weakness, existing illness and current medicines can influence whether it is appropriate for you.",
      "Balprada Pathology Lab provides blood and urine testing support, including kidney, liver, thyroid, diabetes and lipid-related investigations that may assist assessment and monitoring.",
      "Call the laboratory to confirm the required test, preparation, price and reporting time, rather than fasting or changing medicines without clear instructions.",
      "Existing reports may also be useful, so ask whether they can be reviewed before you pay to repeat an investigation that was completed recently.",
    ],
  },
  {
    title: "Why Plan Your Visit Online First",
    items: [
      "Contacting the hospital before travelling gives you a chance to confirm the branch, timing and availability, reducing the possibility of arriving at an unsuitable time.",
      "A written message helps families record the patient's symptoms and questions clearly, which is useful when several relatives are involved in arranging care.",
      "Early preparation makes it easier to collect reports, medicine names and previous prescriptions, leaving less to remember during the actual consultation.",
      "You can ask about expected charges, review visits and supportive services in advance, then discuss the information with your family before making a decision.",
      "Balprada brings 35 years of Ayurvedic care experience, with roots dating back to 1991 and a service tradition associated with Sw. Vaidya Vijay Pal Singh Ji.",
    ],
  },
  {
    title: "Safety Guidance for Patients",
    items: [
      "Online forms and messages are not emergency services, so do not wait for a reply when a patient has severe or rapidly worsening symptoms.",
      "Seek immediate medical care for chest pain, breathing difficulty, fainting, seizures, confusion, heavy bleeding, sudden weakness on one side or very low urine output.",
      "Do not stop insulin, dialysis, heart medicines, thyroid medicines or other prescribed treatment without advice from the medical specialist managing your condition.",
      "Avoid taking herbal preparations suggested by relatives, social media or old prescriptions, because an unsuitable remedy may cause harm or interact with medicines.",
      "Ayurvedic care should be approached responsibly, with realistic expectations and follow-up, and no online enquiry or treatment plan can guarantee a particular result.",
    ],
  },
];

function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Section({ title, items, blocks }) {
  return (
    <section className="mb-12 text-gray-700">
      <h2 className="mb-4 font-serif text-3xl text-gray-900">{title}</h2>
      {items ? <Bullets items={items} /> : null}
      {blocks ? (
        <div className="space-y-8">
          {blocks.map((block) => (
            <div key={block.h}>
              <h3 className="mb-3 font-semibold text-gray-900">{block.h}</h3>
              <Bullets items={block.items} />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default function BalpradaOnlineConsultationBilari() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Online Consultation With an Ayurvedic Hospital in Bilari: How to
              Get Started
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                blocks={section.blocks}
              />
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