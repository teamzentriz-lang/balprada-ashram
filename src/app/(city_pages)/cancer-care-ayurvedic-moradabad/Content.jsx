import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";

function ConsultationCta() {
  return (
    <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
      <h2 className="mb-4 font-serif text-3xl">
        Book a Consultation at Balprada
      </h2>

      <div className="mb-6 space-y-5">
        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-1 shrink-0 text-black" />
          <div>
            <p className="font-semibold">Main Branch</p>
            <p className="text-black">
              Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari,
              District Moradabad, Uttar Pradesh 244415
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-1 shrink-0 text-black" />
          <div>
            <p className="font-semibold">Moradabad Branch</p>
            <p className="text-black">
              F-19, Sector-13, New Moradabad, Delhi Road, Moradabad, Uttar
              Pradesh 244001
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
  );
}

const faqs = [
  {
    q: "Can Ayurveda cure cancer?",
    a: "No proven cure is available through Ayurveda. Continue oncology treatment.",
  },
  {
    q: "Can herbs be taken during chemotherapy?",
    a: "Only after your oncologist approves each product.",
  },
  {
    q: "Should the patient avoid sugar completely?",
    a: "Do not make severe restrictions without dietary advice.",
  },
  {
    q: "Is yoga safe?",
    a: "Gentle practice may suit some patients. Ask about your precautions first.",
  },
  {
    q: "Can weak patients have Panchakarma?",
    a: "Purification is generally unsuitable during significant weakness or active treatment.",
  },
  {
    q: "Which reports should we bring?",
    a: "Bring biopsy, scans, treatment summaries, blood tests and medicine lists.",
  },
  {
    q: "Can a family member enquire first?",
    a: "Yes, but patient consent and assessment remain important.",
  },
  {
    q: "How can we book a visit?",
    a: "Call 8126364606 or 9410447000, or use the appointment page.",
  },
];

const sections = [
  {
    items: [
      "A cancer diagnosis affects the whole family, bringing worries about treatment, food, weakness, money and daily routine, often all at the same time.",
      "People searching for cancer care ayurvedic in Moradabad may want help with strength, appetite, sleep and emotional balance while treatment continues at a cancer centre.",
      <>
        Balprada Ayurvedic Hospital and Research Center offers supportive
        consultation focused on strength, nutrition, routine, and quality of
        life, with periodic review as needs change.{" "}
        <a
          href="https://www.balpradaindia.com/treatments/cancer-support"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-900 underline"
        >
          www.balpradaindia.com
        </a>
      </>,
      "This care does not cure or control cancer, and it must never replace or delay surgery, chemotherapy, radiotherapy, immunotherapy or other treatment advised by the oncology team.",
    ],
  },
  {
    title: "What Supportive Care Can and Cannot Do",
    blocks: [
      {
        h: "Areas Where Support May Help",
        items: [
          "Supportive care can help a patient organise meals, rest, gentle activity and questions, which may make a demanding treatment period easier to manage.",
          "Calm discussion and relaxation practices may ease stress and help family members understand how to offer practical help without adding pressure.",
          "Progress should be judged by comfort, eating, sleep and daily function, while the cancer itself is monitored through oncology examinations and tests.",
        ],
      },
      {
        h: "Important Limits",
        items: [
          <>
            According to a United States health research agency, no
            complementary health approach has been shown to prevent or cure
            cancer.{" "}
            <a
              href="https://www.nccih.nih.gov/health/cancer/camcancer.htm?nav=upd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-900 underline"
            >
              nccih.nih.gov
            </a>
          </>,
          "Claims that herbs can remove tumours, replace chemotherapy or guarantee remission should be treated with great caution, however convincing a story may sound.",
          "Delaying effective treatment can allow cancer to grow or spread, sometimes closing options that were available when the diagnosis was first made.",
        ],
      },
    ],
  },
  {
    title: "Ayurvedic View of Strength and Balance",
    blocks: [
      {
        h: "Digestion and Nourishment",
        items: [
          "Ayurveda gives importance to Agni, or digestive strength, and considers how food, sleep and routine affect the person during a long illness.",
          "It describes Ojas as a sense of vitality and resilience, a traditional idea that should not be confused with a laboratory measure of immunity.",
          "Advice must be gentle, because strict cleansing or long fasting can quickly worsen weight loss and weakness in a person receiving cancer treatment.",
        ],
      },
      {
        h: "Personalised Guidance",
        items: [
          "Each plan should consider the cancer type, current treatment, blood reports, appetite, swallowing, bowel habits, other illnesses and the patient own wishes.",
          "Advice that suits one person may be unsafe for another, even when both have the same diagnosis or are receiving similar medicines.",
        ],
      },
    ],
  },
  {
    title: "Coordinating With Your Oncology Team",
    blocks: [
      {
        h: "Before Taking Any Herb",
        items: [
          <>
            Some herbs may make chemotherapy drugs less effective, so show
            every herbal medicine, powder and supplement to your oncologist
            before taking it.{" "}
            <a
              href="https://www.nccih.nih.gov/health/cancer/camcancer.htm?nav=upd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-900 underline"
            >
              nccih.nih.gov
            </a>
          </>,
          "Products may also affect bleeding, liver or kidney function, blood sugar, anaesthesia or targeted medicines, even when they are described as natural.",
          "Ask the oncology team whether anything should be stopped before surgery, a scan, radiotherapy or the next chemotherapy cycle.",
        ],
      },
      {
        h: "Records to Share",
        items: [
          "Carry biopsy and scan reports, discharge summaries, treatment dates, recent blood counts and a complete list of medicines to every supportive consultation.",
          "Inform both teams about new fever, rash, jaundice, vomiting or bleeding, and do not assume a symptom is only part of healing.",
        ],
      },
    ],
  },
  {
    title: "Support During Cancer Treatment",
    blocks: [
      {
        h: "Weakness and Fatigue",
        items: [
          "Tiredness may come from treatment, anaemia, infection, pain, poor sleep or low food intake, so new or severe fatigue needs medical review.",
          "Short rests, planned activity, help with household work and small frequent meals can protect energy for the things that matter most.",
        ],
      },
      {
        h: "Nausea and Poor Appetite",
        items: [
          "Small portions, simple foods and eating at times when nausea is lower may be easier than forcing three large meals each day.",
          "Persistent vomiting or inability to drink requires urgent contact with the oncology team, as dehydration can affect kidneys and delay treatment.",
        ],
      },
      {
        h: "Mouth, Bowel and Sleep Problems",
        items: [
          "Mouth sores may need soft, mild foods and prescribed care, while difficulty swallowing should be assessed before weight falls further.",
          "Constipation or diarrhoea during treatment can have several causes, and laxatives, enemas or herbs should not be used without checking safety.",
          "A quiet bedtime routine and limited late screen use may support sleep, although pain, anxiety or night sweats should be discussed.",
        ],
      },
    ],
  },
  {
    title: "Diet Guidance for Cancer Patients",
    blocks: [
      {
        h: "Nourishing Meals",
        items: [
          "Offer freshly cooked foods with enough energy and protein, such as dal, curd if safe, paneer, eggs if accepted, soft grains and vegetables.",
          "Khichdi, daliya, soups and porridges can be useful when chewing is difficult, but thin foods alone may not provide enough nourishment.",
          "Kidney disease, diabetes, bowel surgery or a feeding tube changes the diet plan, so an oncology dietitian can be especially helpful.",
        ],
      },
      {
        h: "Food Safety",
        items: [
          "Wash hands and utensils, cook food thoroughly and avoid stale items, because some treatments reduce the body ability to fight infection.",
          "Ask before taking raw juices, sprouts, unpasteurised milk or fermented preparations, particularly when white blood cell counts are low.",
        ],
      },
      {
        h: "Diet Myths",
        items: [
          "Stopping all sugar, protein or solid food does not starve cancer safely and may leave the patient too weak to tolerate treatment.",
          "Concentrated juices, mega doses of antioxidants and expensive powders are not necessary by default and may interfere with planned care.",
        ],
      },
    ],
  },
  {
    title: "Stress Support, Yoga and Routine",
    blocks: [
      {
        h: "Emotional Wellbeing",
        items: [
          "Fear, anger, sadness and uncertainty are common, and a patient should be free to speak without being told to stay positive all the time.",
          "Counselling, quiet breathing, meditation, prayer or time with trusted people may offer support, according to personal comfort and belief.",
          "Severe distress or thoughts of self harm need immediate help from a mental health professional or emergency service.",
        ],
      },
      {
        h: "Gentle Movement",
        items: [
          "Comfortable walking and mild stretching may help maintain function, but bone spread, recent surgery, low platelets or dizziness require special precautions.",
          "Avoid forceful poses, strong breathing exercises and heavy massage unless the treating team confirms that they are safe.",
          "Panchakarma purification is generally unsuitable during active cancer treatment or significant weakness, and should not be started as a detox.",
        ],
      },
    ],
  },
  {
    title: "Family and Caregiver Support",
    blocks: [
      {
        h: "Practical Help",
        items: [
          "Families can keep reports together, note symptoms, arrange transport and prepare small meals while still allowing the patient to make choices.",
          "One shared record of medicines, appointments and temperature readings reduces confusion when several relatives are helping at different times.",
        ],
      },
      {
        h: "Care for Caregivers",
        items: [
          "Caregivers need sleep, food and breaks too, and asking others to share duties is sensible rather than a sign of weak commitment.",
          "Questions about treatment goals, pain relief and palliative care can be raised early, because comfort support can accompany active treatment.",
        ],
      },
    ],
  },
  {
    title: "Managing Treatment Expenses",
    blocks: [
      {
        h: "Government and Insurance Support",
        items: [
          "Ask the cancer hospital about Ayushman Bharat, state assistance funds and insurance eligibility, and confirm which services and medicines are covered.",
          "Do not assume that a scheme covering oncology also covers Ayurvedic supportive care, and obtain clear estimates before making payments.",
        ],
      },
    ],
  },
  {
    title: "When to Seek Emergency Care",
    blocks: [
      {
        h: "Urgent Signs",
        items: [
          "Fever during chemotherapy can signal a dangerous infection, so contact the oncology emergency team at once instead of trying home remedies.",
          "Breathlessness, chest pain, confusion, heavy bleeding, black stools, sudden weakness or new loss of bladder control requires immediate hospital care.",
          "Severe uncontrolled pain, repeated vomiting or very little urine should not wait for a routine OPD appointment.",
        ],
      },
    ],
  },
  {
    title: "Visit Balprada Ayurvedic Hospital",
    blocks: [
      {
        h: "Branch Details",
        items: [
          "Main branch: Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil Bilari, District Moradabad 244415, phone 8126364606, daily 10:00 AM to 2:00 PM.",
          "Moradabad branch: F-19, Sector-13, New Moradabad, Delhi Road, phone 9410447000, with Sunday vaidya availability after confirmation by phone.",
          "A free OPD consultation is offered on the 15th of every month, though medicines and tests should not be assumed free.",
        ],
      },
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

export default function BalpradaCancerCareMoradabad() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <h1 className="mb-8 font-serif text-3xl text-gray-900">
              Cancer Care Ayurvedic in Moradabad
            </h1>

            {sections.map((section) => (
              <Section
                key={section.title}
                title={section.title}
                items={section.items}
                blocks={section.blocks}
              />
            ))}

            <ConsultationCta />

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