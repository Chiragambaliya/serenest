/**
 * Public specialty catalog.
 * Mental-health roles already used by booking stay open.
 * Medical and surgical specialties are listed, but booking stays closed
 * until those clinics are staffed.
 */

export const BOOKABLE_SPECIALTY_IDS = Object.freeze([
  'psychiatrist',
  'psychologist',
  'therapist',
  'counsellor',
]);

export const SPECIALTY_GROUPS = Object.freeze([
  {
    id: 'mental-health',
    label: 'Mental health',
    summary: 'Psychiatry, psychology, therapy, and counselling you can request today.',
  },
  {
    id: 'medicine',
    label: 'Medicine',
    summary: 'Physician and physician-subspecialty clinics. Pages are open; appointment requests are not.',
  },
  {
    id: 'surgery',
    label: 'Surgery and procedures',
    summary: 'Surgical and procedural specialties for advice and follow-up planning. Booking is not open yet.',
  },
  {
    id: 'dental',
    label: 'Dental',
    summary: 'Dental consultation for symptoms, records, and next-step planning. Booking is not open yet.',
  },
]);

function entry(partial) {
  return Object.freeze({
    status: BOOKABLE_SPECIALTY_IDS.includes(partial.id) ? 'live' : 'coming_soon',
    ...partial,
  });
}

export const SPECIALTIES = Object.freeze([
  entry({
    id: 'psychiatrist',
    label: 'Psychiatrist',
    plural: 'Psychiatrists',
    group: 'mental-health',
    short: 'Assessment, diagnosis, and medication review.',
    about:
      'A psychiatrist visit is for mood, anxiety, psychosis, sleep, adult ADHD, and other conditions that may need a medical assessment or medication. Online sessions use video, audio, or chat. Prescriptions follow India telemedicine rules and the clinician’s judgement.',
    visitFor: ['New psychiatric assessment', 'Medication review and follow-up', 'When therapy alone is not enough'],
    onlineLimit:
      'Sudden severe agitation, active suicidal intent, or a medical emergency needs local emergency care, not an online slot.',
    credentialHint: 'MCI or State Medical Council number.',
  }),
  entry({
    id: 'psychologist',
    label: 'Psychologist',
    plural: 'Psychologists',
    group: 'mental-health',
    short: 'Psychological assessment and structured therapy.',
    about:
      'A psychologist works with assessment, formulation, and therapy. This is a good fit when you want structured talk-based care, or when a clinician has suggested psychological evaluation.',
    visitFor: ['Therapy for mood, anxiety, or stress', 'Psychological assessment', 'Follow-up after a screening check'],
    onlineLimit:
      'Psychologists do not replace emergency care, and they do not prescribe medicines.',
    credentialHint: 'RCI registration or equivalent.',
  }),
  entry({
    id: 'therapist',
    label: 'Therapist',
    plural: 'Therapists',
    group: 'mental-health',
    short: 'Talk therapy for individuals, couples, and families.',
    about:
      'Therapy sessions are confidential conversations with a verified clinician. They can stand alone or sit alongside psychiatric care.',
    visitFor: ['Ongoing talk therapy', 'Couples or family sessions', 'Support during a life change'],
    onlineLimit: 'Therapy is not crisis care. If someone is in immediate danger, use local emergency services.',
    credentialHint: 'RCI or recognised counselling body registration.',
  }),
  entry({
    id: 'counsellor',
    label: 'Counsellor',
    plural: 'Counsellors',
    group: 'mental-health',
    short: 'Guided support for stress, relationships, and life concerns.',
    about:
      'Counselling is a shorter, practical conversation for stress, relationships, work pressure, and adjustment. A counsellor can suggest psychiatry or therapy if the concern needs a different kind of care.',
    visitFor: ['Stress and burnout', 'Relationship or family concerns', 'A first conversation before longer care'],
    onlineLimit: 'Counselling is not a diagnosis and is not for emergencies.',
    credentialHint: 'RCI or recognised counselling body registration.',
  }),
  entry({
    id: 'general-physician',
    label: 'General physician',
    plural: 'General physicians',
    group: 'medicine',
    short: 'Everyday medical concerns, reports, and when to seek in-person care.',
    about:
      'A general physician visit is the usual first medical consult: fever that is settling, blood-pressure follow-up, lab reports, medicines already prescribed, and whether a specialist or clinic visit is needed.',
    visitFor: ['Follow-up after a clinic visit', 'Review of reports and medicines', 'Advice on the next level of care'],
    onlineLimit:
      'Chest pain, severe breathlessness, fainting, sudden weakness, or uncontrolled bleeding needs in-person or emergency care.',
    credentialHint: 'National Medical Commission or State Medical Council registration.',
  }),
  entry({
    id: 'cardiologist',
    label: 'Cardiologist',
    plural: 'Cardiologists',
    group: 'medicine',
    short: 'Heart-related symptoms, reports, and follow-up planning.',
    about:
      'Cardiology consults are for blood pressure, palpitations that are not an emergency, cholesterol, prior cardiac reports, and questions after a hospital discharge. The clinician decides what can be discussed online and what needs an ECG, echo, or clinic review.',
    visitFor: ['Report and medicine review', 'Blood-pressure follow-up', 'Questions after a cardiac procedure'],
    onlineLimit:
      'Crushing chest pain, sudden severe breathlessness, collapse, or stroke symptoms are emergencies.',
    credentialHint: 'Medical council registration and cardiology qualification.',
  }),
  entry({
    id: 'dermatologist',
    label: 'Dermatologist',
    plural: 'Dermatologists',
    group: 'medicine',
    short: 'Skin, hair, and nail concerns that can be reviewed with a clear photo and history.',
    about:
      'Dermatology visits cover rashes, acne, hair loss, itching, and follow-up of a treatment already started. A clear history and photographs help. Some conditions still need an in-person exam or biopsy.',
    visitFor: ['Rash, acne, or hair-loss review', 'Follow-up of a prescribed cream or tablet', 'Whether an in-person exam is needed'],
    onlineLimit:
      'A rapidly spreading rash with fever, facial swelling, or trouble breathing needs urgent in-person care.',
    credentialHint: 'Medical council registration and dermatology qualification.',
  }),
  entry({
    id: 'endocrinologist',
    label: 'Endocrinologist',
    plural: 'Endocrinologists',
    group: 'medicine',
    short: 'Diabetes, thyroid, and hormone reports.',
    about:
      'Endocrinology consults review diabetes control, thyroid reports, PCOS-related hormone questions, and medicines already prescribed. Dose changes depend on recent labs and the clinician’s assessment.',
    visitFor: ['Diabetes or thyroid report review', 'Follow-up of hormone treatment', 'Questions about the next test'],
    onlineLimit:
      'Very high or very low sugars with confusion, vomiting, or collapse need emergency care.',
    credentialHint: 'Medical council registration and endocrinology qualification.',
  }),
  entry({
    id: 'gastroenterologist',
    label: 'Gastroenterologist',
    plural: 'Gastroenterologists',
    group: 'medicine',
    short: 'Digestive symptoms, reports, and follow-up.',
    about:
      'Gastroenterology visits cover acidity, bowel habit changes, liver reports, and questions after endoscopy. The clinician will say when examination or a procedure is needed instead of an online consult.',
    visitFor: ['Ongoing acidity or bowel symptoms', 'Liver or endoscopy report review', 'Follow-up after treatment'],
    onlineLimit:
      'Vomiting blood, black stools, severe abdominal pain, or jaundice with confusion needs urgent care.',
    credentialHint: 'Medical council registration and gastroenterology qualification.',
  }),
  entry({
    id: 'neurologist',
    label: 'Neurologist',
    plural: 'Neurologists',
    group: 'medicine',
    short: 'Headache, seizure follow-up, and nerve symptoms.',
    about:
      'Neurology consults are for recurring headache, known epilepsy follow-up, numbness, and review of brain or nerve reports. A new sudden deficit cannot be assessed safely online.',
    visitFor: ['Headache or migraine follow-up', 'Review of MRI or EEG reports', 'Medicine review for a known neurological condition'],
    onlineLimit:
      'Sudden weakness, speech difficulty, a first seizure, or the worst headache of a lifetime needs emergency care.',
    credentialHint: 'Medical council registration and neurology qualification.',
  }),
  entry({
    id: 'pulmonologist',
    label: 'Pulmonologist',
    plural: 'Pulmonologists',
    group: 'medicine',
    short: 'Asthma, cough follow-up, and lung reports.',
    about:
      'Pulmonology visits review asthma or COPD plans, persistent cough that is being investigated, and chest X-ray or spirometry reports. Breathing difficulty that is getting worse needs in-person care.',
    visitFor: ['Inhaler and medicine review', 'Follow-up after a chest infection', 'Lung report explanation'],
    onlineLimit:
      'Severe breathlessness, blue lips, or chest pain with breathing difficulty is an emergency.',
    credentialHint: 'Medical council registration and pulmonology qualification.',
  }),
  entry({
    id: 'nephrologist',
    label: 'Nephrologist',
    plural: 'Nephrologists',
    group: 'medicine',
    short: 'Kidney reports, blood pressure, and follow-up.',
    about:
      'Nephrology consults review creatinine, urine reports, kidney-related medicines, and blood pressure that affects the kidneys. Dialysis decisions stay with the treating hospital team.',
    visitFor: ['Kidney function report review', 'Medicine safety in reduced kidney function', 'Follow-up after a hospital stay'],
    onlineLimit:
      'Very little urine, swelling with breathlessness, or severe weakness needs urgent in-person care.',
    credentialHint: 'Medical council registration and nephrology qualification.',
  }),
  entry({
    id: 'rheumatologist',
    label: 'Rheumatologist',
    plural: 'Rheumatologists',
    group: 'medicine',
    short: 'Joint pain, autoimmune reports, and medicine follow-up.',
    about:
      'Rheumatology visits cover persistent joint pain, stiffness, and review of autoimmune blood tests or immunosuppressant medicines. A hot, swollen joint with fever needs in-person assessment.',
    visitFor: ['Joint pain that has been investigated', 'Report review for autoimmune conditions', 'Follow-up of prescribed treatment'],
    onlineLimit: 'A hot swollen joint with fever, or sudden severe weakness, needs urgent care.',
    credentialHint: 'Medical council registration and rheumatology qualification.',
  }),
  entry({
    id: 'oncologist',
    label: 'Oncologist',
    plural: 'Oncologists',
    group: 'medicine',
    short: 'Cancer report explanation and treatment questions.',
    about:
      'Oncology consults help explain a report, what questions to take to the treating team, and how follow-up is usually organised. Treatment decisions remain with the clinician who has examined the patient and the records.',
    visitFor: ['Understanding a pathology or scan report', 'Questions before the next hospital visit', 'Support navigating follow-up'],
    onlineLimit:
      'Uncontrolled pain, bleeding, fever during chemotherapy, or sudden deterioration needs the treating hospital or emergency care.',
    credentialHint: 'Medical council registration and oncology qualification.',
  }),
  entry({
    id: 'paediatrician',
    label: 'Paediatrician',
    plural: 'Paediatricians',
    group: 'medicine',
    short: 'Child health questions, growth, and follow-up for parents.',
    about:
      'Paediatric consults are for parents: fever that is improving, feeding, growth, vaccines already advised, and whether a child needs to be seen in person. A parent or guardian must be present.',
    visitFor: ['Follow-up after a clinic visit', 'Growth or feeding questions', 'Whether the child needs an in-person exam'],
    onlineLimit:
      'A child who is difficult to wake, struggling to breathe, seizing, or not drinking needs emergency care.',
    credentialHint: 'Medical council registration and paediatrics qualification.',
  }),
  entry({
    id: 'gynaecologist',
    label: 'Gynaecologist',
    plural: 'Gynaecologists',
    group: 'medicine',
    short: 'Period, pregnancy, and women’s health questions.',
    about:
      'Gynaecology consults cover cycle concerns, PCOS follow-up, pregnancy questions that are not emergencies, and review of reports. Examination and procedures stay in clinic.',
    visitFor: ['Cycle or PCOS follow-up', 'Report review', 'Questions before a clinic visit'],
    onlineLimit:
      'Heavy bleeding, severe one-sided pain, fainting, or reduced fetal movement needs urgent in-person care.',
    credentialHint: 'Medical council registration and obstetrics and gynaecology qualification.',
  }),
  entry({
    id: 'ent',
    label: 'ENT specialist',
    plural: 'ENT specialists',
    group: 'medicine',
    short: 'Ear, nose, and throat symptoms and follow-up.',
    about:
      'ENT consults review ear pain that is settling, sinus symptoms, hoarseness, and whether an examination is needed. Sudden hearing loss or breathing difficulty needs in-person care.',
    visitFor: ['Persistent sinus or throat symptoms', 'Follow-up after treatment', 'Whether an ENT exam is needed'],
    onlineLimit: 'Sudden hearing loss, a foreign body, or trouble breathing needs urgent care.',
    credentialHint: 'Medical council registration and ENT qualification.',
  }),
  entry({
    id: 'ophthalmologist',
    label: 'Ophthalmologist',
    plural: 'Ophthalmologists',
    group: 'medicine',
    short: 'Eye symptoms, glasses questions, and when an exam is needed.',
    about:
      'Eye consults can review symptoms, previous prescriptions, and whether a slit-lamp exam is required. Vision that changes suddenly cannot wait for an online slot.',
    visitFor: ['Follow-up after an eye clinic visit', 'Questions about drops already prescribed', 'Whether an in-person exam is needed'],
    onlineLimit: 'Sudden vision loss, a painful red eye, or eye injury needs urgent care.',
    credentialHint: 'Medical council registration and ophthalmology qualification.',
  }),
  entry({
    id: 'orthopaedic',
    label: 'Orthopaedic surgeon',
    plural: 'Orthopaedic surgeons',
    group: 'surgery',
    short: 'Bone, joint, and injury follow-up.',
    about:
      'Orthopaedic consults review X-rays, physiotherapy plans, and recovery after a sprain, fracture, or joint problem. A deformity, open injury, or inability to bear weight needs in-person care.',
    visitFor: ['X-ray or MRI review', 'Recovery after a treated injury', 'Whether clinic review is needed'],
    onlineLimit: 'An open fracture, a deformed limb, or loss of movement after injury needs emergency care.',
    credentialHint: 'Medical council registration and orthopaedic qualification.',
  }),
  entry({
    id: 'urologist',
    label: 'Urologist',
    plural: 'Urologists',
    group: 'surgery',
    short: 'Urinary symptoms, stones, and report review.',
    about:
      'Urology consults cover burning urine that is being treated, kidney-stone reports, prostate questions, and follow-up plans. Severe pain, fever with urinary symptoms, or inability to pass urine needs urgent care.',
    visitFor: ['Stone or scan report review', 'Follow-up after treatment', 'Questions before a procedure'],
    onlineLimit: 'Inability to pass urine, severe flank pain with fever, or heavy bleeding needs urgent care.',
    credentialHint: 'Medical council registration and urology qualification.',
  }),
  entry({
    id: 'general-surgeon',
    label: 'General surgeon',
    plural: 'General surgeons',
    group: 'surgery',
    short: 'Surgical report review and what a procedure usually involves.',
    about:
      'A general surgery consult is for questions about a diagnosis, wound follow-up after a treated procedure, and whether an in-person surgical review is needed. Operations themselves are not done online.',
    visitFor: ['Questions before a planned procedure', 'Wound or recovery follow-up', 'Second review of a surgical opinion'],
    onlineLimit: 'Severe abdominal pain, vomiting, or a wound with spreading redness and fever needs in-person care.',
    credentialHint: 'Medical council registration and surgical qualification.',
  }),
  entry({
    id: 'dentist',
    label: 'Dentist',
    plural: 'Dentists',
    group: 'dental',
    short: 'Tooth pain, gum concerns, and whether a dental visit is needed.',
    about:
      'Dental consults help decide if pain, swelling, or a chipped tooth needs a clinic visit, and what records to carry. Fillings, extractions, and cleaning happen in clinic.',
    visitFor: ['Tooth or gum symptoms', 'Questions after a dental procedure', 'Whether same-day dental care is needed'],
    onlineLimit: 'Facial swelling with fever, difficulty swallowing, or bleeding that will not stop needs urgent care.',
    credentialHint: 'Dental council registration.',
  }),
]);

const BY_ID = new Map(SPECIALTIES.map((item) => [item.id, item]));

export function isSpecialty(id) {
  return BY_ID.has(id);
}

export function isBookableSpecialty(id) {
  return BOOKABLE_SPECIALTY_IDS.includes(id);
}

export function specialtyById(id) {
  return BY_ID.get(id) || null;
}

export function specialtyLabel(id) {
  return specialtyById(id)?.label || id;
}

export function specialtyPath(id) {
  return `/specialties/${id}`;
}

export function bookableSpecialties() {
  return SPECIALTIES.filter((item) => item.status === 'live');
}

export function specialtiesInGroup(groupId) {
  return SPECIALTIES.filter((item) => item.group === groupId);
}
