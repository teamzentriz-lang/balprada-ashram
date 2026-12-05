import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import LandingEnquiryForm from "../../_components/LandingEnquiryForm";
import Banner from "./Banner";


export default function PanchakarmaTherapyInRampur() {
    const faqs = [
        {
            q: "Q1. Is Panchakarma available in Rampur through Balprada?",
            a: "No Rampur branch is listed. Balprada's listed branches are in Tehsil Bilari and Moradabad.",
        },
        {
            q: "Q2. Can I book a therapy without consultation?",
            a: "Suitability is decided after assessment, so begin with a consultation.",
        },
        {
            q: "Q3. How many sessions will I need?",
            a: "It depends on your assessment. There is no single number for everyone.",
        },
        {
            q: "Q4. Is Panchakarma the same as massage?",
            a: "No. Oil massage may be part of preparation, but Panchakarma is a wider therapeutic process.",
        },
        {
            q: "Q5. Is it safe for everyone?",
            a: "No. Your age, strength, medicines and health conditions must be considered.",
        },
        {
            q: "Q6. Should I stop my medicines during therapy?",
            a: "No. Only your treating doctor should change prescribed medicines.",
        },
        {
            q: "Q7. What does it cost?",
            a: "Ask the team for an estimate after assessment and before starting.",
        },
        {
            q: "Q8. Is therapy free on the 15th?",
            a: "The free offer stated is for OPD consultation. Ask separately about therapy charges.",
        },
        {
            q: "Q9. Can Panchakarma be done with yoga?",
            a: "Yoga may complement care, but ask when to practise and which postures to avoid during therapy days.",
        },
        {
            q: "Q10. Can a family member book for someone else?",
            a: "You can enquire on their behalf. The patient should attend for assessment with reports and a medicine list.",
        },
    ];


    return (
        <main className="bg-white">
            <Banner />


            <section className="px-6 py-16">
                <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
                    <div className="order-1 flex-1">
                        <section className="mb-12">
                            <h1 className="mb-4 font-serif text-3xl text-gray-900">
                                Panchakarma Therapy in Rampur: Planned Ayurvedic Care at
                                Balprada
                            </h1>


                            <ul className="list-disc space-y-3 pl-5 text-gray-700">
                                <li>
                                    People searching for Panchakarma therapy in Rampur usually
                                    want to know what it involves, whether it suits them and
                                    where to go.
                                </li>
                                <li>
                                    Balprada Ayurvedic Hospital &amp; Research Center offers
                                    Panchakarma therapies to support cleansing, balance and
                                    recovery according to individual assessment.
                                </li>
                                <li>
                                    Balprada does not list a branch in Rampur. Patients can
                                    consider its Main Branch in Tehsil Bilari or its Moradabad
                                    Branch.
                                </li>
                                <li>
                                    The right starting point is a consultation, not the direct
                                    booking of a therapy.
                                </li>
                            </ul>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                What Is Panchakarma?
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Meaning of the term
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Panchakarma is a Sanskrit term that means five actions or
                                            five procedures.
                                        </li>
                                        <li>
                                            It is a group of therapeutic procedures described in
                                            classical Ayurveda.
                                        </li>
                                        <li>
                                            It is planned around the person, not offered as one fixed
                                            package for everyone.
                                        </li>
                                        <li>
                                            It is different from a relaxation massage or a spa
                                            session.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. The five classical procedures
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            <span className="font-semibold">Vamana:</span> medically
                                            supervised therapeutic vomiting, traditionally linked
                                            with Kapha concerns.
                                        </li>
                                        <li>
                                            <span className="font-semibold">Virechana:</span>{" "}
                                            medically supervised purgation, traditionally linked with
                                            Pitta concerns.
                                        </li>
                                        <li>
                                            <span className="font-semibold">Basti:</span> medicated
                                            enema, traditionally linked with Vata concerns.
                                        </li>
                                        <li>
                                            <span className="font-semibold">Nasya:</span>{" "}
                                            administration of medicine through the nose.
                                        </li>
                                        <li>
                                            <span className="font-semibold">Raktamokshana:</span> a
                                            bloodletting procedure used only in selected situations.
                                        </li>
                                        <li>
                                            Some classical texts count two types of Basti in place of
                                            Raktamokshana.
                                        </li>
                                        <li>
                                            This list explains classical Ayurveda and does not mean
                                            every procedure is offered or advised at Balprada.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. The three stages usually described
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            <span className="font-semibold">Purvakarma:</span>{" "}
                                            preparation, which may include oil-based and sweating
                                            therapies.
                                        </li>
                                        <li>
                                            <span className="font-semibold">Pradhanakarma:</span> the
                                            main procedure selected after assessment.
                                        </li>
                                        <li>
                                            <span className="font-semibold">Paschatkarma:</span>{" "}
                                            aftercare, including a gradual return to normal food and
                                            routine.
                                        </li>
                                        <li>
                                            Preparation and aftercare matter as much as the main
                                            procedure.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Preparatory Therapies You May Hear About
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Snehana
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Snehana means oleation, using oil or ghee internally,
                                            externally or both.
                                        </li>
                                        <li>
                                            It is traditionally used to prepare the body before a
                                            main procedure.
                                        </li>
                                        <li>
                                            Internal ghee or oil may not suit people with some
                                            digestive, liver or cholesterol concerns.
                                        </li>
                                        <li>
                                            Mention these conditions before any preparation begins.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. Swedana
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Swedana refers to therapeutic sweating, often using steam
                                            or warmth.
                                        </li>
                                        <li>
                                            It usually follows oil application in the classical
                                            preparation sequence.
                                        </li>
                                        <li>
                                            Heat may be unsuitable for some people with heart, blood
                                            pressure or skin concerns.
                                        </li>
                                        <li>
                                            Reduced sensation in the feet or hands can raise the risk
                                            of burns.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Why these are not self-care shortcuts
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            The type of oil, duration and heat should be chosen for
                                            the individual.
                                        </li>
                                        <li>Copying a method seen online can cause harm.</li>
                                        <li>
                                            Ask whether preparation is needed in your case and what
                                            it involves.
                                        </li>
                                        <li>
                                            Confirm which of these therapies are available at the
                                            branch before you visit.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Panchakarma at Balprada
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Assessment comes first
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Panchakarma at Balprada works alongside Ayurvedic
                                            consultation.
                                        </li>
                                        <li>
                                            Suitability and frequency are decided after individual
                                            assessment.
                                        </li>
                                        <li>
                                            Your symptoms, history, reports and current medicines
                                            help the team understand your situation.
                                        </li>
                                        <li>
                                            The doctor may advise a therapy, delay it or suggest that
                                            it is not needed.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. What you should share beforehand
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Existing health conditions, even those that seem
                                            unrelated
                                        </li>
                                        <li>
                                            All medicines, including insulin, blood thinners and
                                            blood pressure tablets
                                        </li>
                                        <li>Mobility problems or difficulty lying down</li>
                                        <li>Recent surgery, hospital admission or serious illness</li>
                                        <li>Allergies or earlier reactions to oils and herbs</li>
                                        <li>Pregnancy, possible pregnancy or breastfeeding</li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Connected supportive care
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Ayurvedic consultation and in-house herbal medicines
                                        </li>
                                        <li>Diet guidance and lifestyle correction</li>
                                        <li>Yoga, meditation and naturopathy</li>
                                        <li>Physiotherapy for safe movement and strength</li>
                                        <li>
                                            Blood, urine and diagnostic testing through Balprada Labs
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Why People Consider Panchakarma
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Common reasons for enquiry
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>A wish to improve daily routine and food discipline</li>
                                        <li>Long-standing digestive discomfort</li>
                                        <li>Stiffness or heaviness that affects daily activity</li>
                                        <li>Stress and disturbed sleep</li>
                                        <li>
                                            Interest in Ayurvedic care for a long-term health concern
                                        </li>
                                        <li>
                                            Advice from a vaidya to consider a specific procedure
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. What a reason does not mean
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Having one of these concerns does not mean Panchakarma is
                                            right for you.
                                        </li>
                                        <li>
                                            Some symptoms need medical investigation before any
                                            therapy.
                                        </li>
                                        <li>
                                            Panchakarma should not be treated as a guaranteed cure
                                            for any disease.
                                        </li>
                                        <li>
                                            It does not replace surgery, dialysis, cancer treatment
                                            or prescribed medicines.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Realistic expectations
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Responses differ from person to person.</li>
                                        <li>
                                            Ask what the therapy is meant to support in your case.
                                        </li>
                                        <li>
                                            Ask how progress will be judged and when the plan will be
                                            reviewed.
                                        </li>
                                        <li>A responsible plan also says when to stop.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Who Needs Extra Caution
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Situations where therapy may be unsuitable or delayed
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Pregnancy and the period soon after delivery</li>
                                        <li>Very young children and frail older adults</li>
                                        <li>
                                            Severe weakness, dehydration or recent major weight loss
                                        </li>
                                        <li>Fever or active infection</li>
                                        <li>Heart disease or uncontrolled blood pressure</li>
                                        <li>Kidney or liver disease</li>
                                        <li>
                                            Bleeding disorders, anaemia or use of blood thinners
                                        </li>
                                        <li>Diabetes with unstable sugar readings</li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. Why caution matters
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Cleansing procedures can affect body fluids, salts and
                                            strength.
                                        </li>
                                        <li>
                                            Purgation or fasting may change how some medicines act.
                                        </li>
                                        <li>
                                            Diet changes during therapy can affect blood sugar.
                                        </li>
                                        <li>
                                            Tell your treating doctor before you begin if you have a
                                            chronic condition.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Warning signs that need urgent care
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Chest pain or difficulty breathing</li>
                                        <li>Fainting, confusion or fits</li>
                                        <li>Repeated vomiting or severe diarrhoea</li>
                                        <li>Bleeding that does not stop</li>
                                        <li>Severe abdominal pain</li>
                                        <li>
                                            Go to an emergency medical facility if any of these
                                            occur.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Your Panchakarma Journey From Rampur
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Step 1: Make an enquiry
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Call or send a WhatsApp message before travelling.</li>
                                        <li>Mention your main concern and the branch you prefer.</li>
                                        <li>
                                            Ask whether Panchakarma is available at that branch on
                                            your chosen day.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Step 2: Attend a consultation
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            The doctor reviews your concern, history, reports and
                                            current medication.
                                        </li>
                                        <li>
                                            Ask whether any further test is needed before a decision.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Step 3: Understand the plan
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Ask which procedure is suggested and why.</li>
                                        <li>
                                            Ask how many sittings are expected and how long each one
                                            takes.
                                        </li>
                                        <li>Ask about preparation, diet, rest and aftercare.</li>
                                        <li>
                                            Ask for an estimate of charges before you agree.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Step 4: Plan your visits
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Check whether you need someone to accompany you.</li>
                                        <li>
                                            Plan rest time and avoid rushing back to heavy work.
                                        </li>
                                        <li>
                                            Ask the team how daily travel from Rampur may affect your
                                            schedule.
                                        </li>
                                        <li>
                                            Confirm stay arrangements directly, if you need them,
                                            without assuming they are available.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Step 5: Follow up
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Report any discomfort or new symptom promptly.</li>
                                        <li>Return for review as advised.</li>
                                        <li>
                                            Continue prescribed medicines unless your treating doctor
                                            changes them.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        6. What to note during your course
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Appetite and digestion each day</li>
                                        <li>Sleep quality and energy levels</li>
                                        <li>Any pain, weakness, rash or dizziness</li>
                                        <li>
                                            Blood sugar or blood pressure readings, if your doctor
                                            has asked for them
                                        </li>
                                        <li>Missed medicines or changes in routine</li>
                                        <li>
                                            Share these notes with the team at each visit instead of
                                            waiting until the course ends.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                How to Prepare for Your Visit
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Documents to carry
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Previous prescriptions</li>
                                        <li>Recent blood, urine or imaging reports</li>
                                        <li>A list of current medicines and supplements</li>
                                        <li>
                                            A short note on your symptoms and how long you have had
                                            them
                                        </li>
                                        <li>Details of your usual diet and sleep</li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. On therapy days
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Follow the food and timing instructions given to you.
                                        </li>
                                        <li>
                                            Wear loose, comfortable clothing that you do not mind
                                            getting oil on.
                                        </li>
                                        <li>Remove jewellery and keep valuables to a minimum.</li>
                                        <li>
                                            Inform the therapist if you feel dizzy, cold, nauseous or
                                            unwell.
                                        </li>
                                        <li>Do not add home cleansing remedies on your own.</li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Questions worth asking
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Why is this therapy suitable for me?</li>
                                        <li>What are the possible side effects?</li>
                                        <li>Which activities should I avoid afterwards?</li>
                                        <li>What should make me contact you immediately?</li>
                                        <li>Is there a gentler option if I cannot tolerate it?</li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Aftercare and Daily Routine
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">1. Food</h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Return to your normal diet gradually, as advised.
                                        </li>
                                        <li>Prefer fresh, simple and warm home-cooked meals.</li>
                                        <li>
                                            Avoid fasting or strict restrictions without guidance.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. Rest and activity
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Give your body time to rest.</li>
                                        <li>Restart exercise gently.</li>
                                        <li>Keep regular sleep and meal timings.</li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Making benefits practical
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Choose a few habits you can continue at home.</li>
                                        <li>
                                            Keep a simple record of sleep, digestion, energy and
                                            discomfort.
                                        </li>
                                        <li>Take that record to your follow-up.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                How to Choose a Panchakarma Centre Near Rampur
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Check the assessment process
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Is there a consultation before any therapy is sold?</li>
                                        <li>Are your reports and medicines reviewed?</li>
                                        <li>Are you told when a therapy is not suitable?</li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. Check communication
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Is the purpose of each procedure explained in simple
                                            language?
                                        </li>
                                        <li>Are risks, preparation and aftercare discussed?</li>
                                        <li>Are charges explained before you begin?</li>
                                        <li>
                                            Do you know whom to contact if you feel unwell later?
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        3. Be careful with big promises
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Avoid any claim of a guaranteed or permanent cure.
                                        </li>
                                        <li>
                                            Avoid advice to stop prescribed medicines on your own.
                                        </li>
                                        <li>
                                            Do not choose a package only because it is longer or
                                            costlier.
                                        </li>
                                        <li>
                                            Be wary of one identical plan offered to every patient.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        4. Check comfort and privacy
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>
                                            Ask who will perform the therapy and who supervises it.
                                        </li>
                                        <li>Ask how privacy is maintained during treatment.</li>
                                        <li>
                                            Share any discomfort about positions, touch or oils
                                            before starting.
                                        </li>
                                        <li>You can ask questions or pause at any point.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        <section className="mb-12">
                            <h2 className="mb-4 font-serif text-3xl text-gray-900">
                                Why Rampur Patients May Consider Balprada
                            </h2>


                            <div className="space-y-8 text-gray-700">
                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        1. Established Ayurvedic identity
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Balprada has offered Ayurvedic care since 1991.</li>
                                        <li>
                                            It is built on the seva sankalp of Sw. Vaidya Vijay Pal
                                            Singh Ji.
                                        </li>
                                        <li>
                                            It brings together Ayurvedic wisdom, in-house herbal
                                            medicines, experienced doctors and a peaceful ashram
                                            environment.
                                        </li>
                                    </ul>
                                </div>


                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        2. A clear care process
                                    </h3>
                                    <ul className="list-disc space-y-3 pl-5">
                                        <li>Consultation</li>
                                        <li>Ayurvedic plan</li>
                                        <li>Supportive facilities</li>
                                        <li>Follow-up</li>
                                    </ul>
                                </div>
                            </div>
                        </section>


                        


                        <section className="mb-12 rounded-2xl bg-[#F8F4EA] p-8 text-black">
                            <h2 className="mb-4 font-serif text-3xl">
                                Plan Your Visit to Balprada
                            </h2>


                            <p className="mb-6 text-black">
                                Keep your reports ready, choose your branch and confirm the day
                                before you leave.
                            </p>


                            <div className="mb-6 space-y-5">
                                <div className="flex items-start gap-3">
                                    <MapPin
                                        size={20}
                                        className="mt-1 shrink-0 text-black"
                                    />


                                    <div>
                                        <p className="font-semibold">Main Branch</p>
                                        <p className="text-black">
                                            Mohalla Vijaynagar, Village Bhidwari, P.O. Guarau, Tehsil
                                            Bilari, District Moradabad, Uttar Pradesh 244415
                                        </p>
                                    </div>
                                </div>


                                <div className="flex items-start gap-3">
                                    <MapPin
                                        size={20}
                                        className="mt-1 shrink-0 text-black"
                                    />


                                    <div>
                                        <p className="font-semibold">Moradabad Branch</p>
                                        <p className="text-black">
                                            F-19, Sector-13, New Moradabad, Delhi Road, Moradabad,
                                            Uttar Pradesh 244001
                                        </p>
                                    </div>
                                </div>


                                <div className="flex items-start gap-3">
                                    <Phone
                                        size={20}
                                        className="mt-1 shrink-0 text-black"
                                    />


                                    <div>
                                        <p className="font-semibold">Contact Balprada</p>


                                        <div className="flex flex-wrap items-center gap-3 text-black">
                                            <a
                                                href="tel:8126364606"
                                                className="hover:underline"
                                            >
                                                8126364606
                                            </a>


                                            <span className="text-gray-400">|</span>


                                            <a
                                                href="tel:9410447000"
                                                className="hover:underline"
                                            >
                                                9410447000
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


                                <Link href="/appointment">
                                    <button className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                        Request an Appointment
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