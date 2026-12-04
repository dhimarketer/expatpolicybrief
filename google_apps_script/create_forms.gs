const SURVEY_VERSION = "1.2";
const SCRIPT_BUILD = "2026-12-04-1127";

function createAllForms() {
  const forms = {
    public: createPublicSurvey(),
    worker: createWorkerSurvey(),
    employer: createEmployerSurvey()
  };

  Object.keys(forms).forEach(function (key) {
    const form = forms[key];
    Logger.log(
      "\n%s\nEdit:    %s\nRespond: %s\n",
      form.getTitle(),
      form.getEditUrl(),
      form.getPublishedUrl()
    );
  });

  return forms;
}

function createPublicSurvey() {
  const form = newSurvey_(
    "Maldives Expatriate Workforce Survey",
    "A short public questionnaire — 5 to 7 minutes.\n\n" +
      "This survey supports an independent policy brief on expatriate labour and housing in the Maldives. " +
      "It is not a government survey. Your answers are anonymous and will be reported only in aggregate. " +
      "You may skip any question. By continuing, you agree to take part.\n\n" +
      "Do not include your name, ID number, phone number or address."
  );

  radio_(form, "Where do you live?", [
    "Male'",
    "Hulhumale'",
    "Villimale'",
    "Another inhabited island",
    "A non-administrative / resort / industrial island",
    "Prefer not to say"
  ]);

  radio_(form, "What is your main connection to the labour market?", [
    "Employed Maldivian worker",
    "Unemployed / seeking work",
    "Employer / business owner",
    "Accommodation provider / landlord",
    "Public servant / enforcement officer",
    "Expatriate worker (if safe to answer)"
  ], { other: true });

  radio_(form, "How many expatriate workers do you estimate live on your island or in your neighbourhood?", [
    "None",
    "A few",
    "Many (a visible presence)",
    "A majority",
    "I don't know"
  ]);

  checkboxes_(form, "What do you see as the biggest problems linked to expatriate labour?", [
    "Overcrowded or unsafe worker housing",
    "Unlicensed businesses undercutting local shops",
    "Unlicensed money exchange (dollar black market)",
    "Front companies (foreign operators behind Maldivian names)",
    "Overstaying tourists working illegally",
    "Displacement of Maldivian workers or SMEs",
    "Wage undercutting of Maldivians",
    "Crime and public disorder",
    "Pressure on housing and utilities",
    "None of these"
  ], { help: "Select up to three.", other: true });

  radio_(form, "Have you or someone you know lost work, housing, or business opportunity because of expatriate competition you consider unfair or unlawful?", [
    "Yes",
    "No",
    "Not sure"
  ]);

  longText_(form, "If yes, briefly what happened (optional):", {
    help: "Do not include names, ID numbers, phone numbers or addresses."
  });

  section_(form, "Enforcement and housing");

  scale_(form, "How would you rate current enforcement of expatriate-related rules?", "Very poor", "Very good");

  scale_(form, "How safe do you feel about the buildings where expatriate workers live near you?", "Very unsafe", "Very safe");

  section_(form, "Measures");

  grid_(form,
    "How much do you support the following measures?",
    [
      "Annual national cap on expatriate worker numbers, by sector",
      "Fixed-term work permits (2–3 years, maximum 6 cumulative years, then a 12-month cooling-off)",
      "Charging employers an escalating fee to retain a foreign worker beyond the standard term (public doctors/teachers exempt)",
      "A standing regularisation channel (pay fee + pass checks, with a lower-penalty window to 2027)",
      "Employer verification of every hire within 72 hours",
      "Purpose-built Worker Cities with proper rooms or apartments, not bunk beds, plus clinics, schools and transport (voluntary)",
      "A statutory safety standard for expatriate worker dormitories (two exits, windows, fire safety)",
      "Using levy rebates and fast licensing to encourage employers to house workers in certified Worker Cities",
      "Mandatory worker housing zones for low-wage workers",
      "Banning unlicensed expatriate-run shops and cafés",
      "Prosecuting Maldivians who front for foreign-run businesses",
      "Giving the MMA Financial Intelligence Unit powers to investigate and refer fronting cases",
      "Crackdown on unlicensed dollar dealing and black market",
      "Mandatory wage payment through banks for all workers",
      "A legal duty to hire locally first or fund a Maldivian trainee",
      "Setting foreign-worker permit fees to reflect the national cost (foreign exchange, housing, services)",
      "Requiring councils to employ 100% Maldivian staff immediately, and other public bodies at least 90%, with narrow high-talent exceptions",
      "Reserving jobs on Maldivian fishing vessels for Maldivian crew",
      "Reserving guest-facing tourism jobs (guides, reception, guest relations) for Maldivians",
      "Requiring resorts to present Maldivian culture, not staff's home cultures, to guests",
      "Reserving small food shops and canteens (including those serving expatriates) for Maldivians",
      "Reserving certain jobs for Maldivians (e.g. driving — taxi, delivery, company vehicles)",
      "Stopping expatriates from pooling money to run unlicensed transport businesses",
      "Reserving certain small businesses for Maldivians",
      "Requiring pharmacies to employ Maldivian counter staff alongside foreign pharmacists",
      "Requiring resorts to employ Maldivian security staff, prioritising ex-MNDF/Police",
      "Requiring foreign engineers, electricians and technicians to pass a Maldivian trade exam",
      "Requiring foreign accountants and finance professionals to pass a Maldivian accounts and tax exam",
      "Requiring large employers to have a Maldivian HR head and majority-Maldivian HR department",
      "Publishing a quarterly dashboard on permits, removals, inspections and local hiring"
    ],
    ["1", "2", "3", "4", "5"],
    { help: "1 = Strongly oppose · 2 = Oppose · 3 = Neutral · 4 = Support · 5 = Strongly support" }
  );

  radio_(form, "Would you support paying a small levy on expatriate worker permits to fund enforcement and worker housing?", [
    "Yes, definitely",
    "Yes, if spent transparently",
    "No",
    "Not sure"
  ]);

  radio_(form, "Should expatriate workers live in purpose-built Worker Cities, separate from residential neighbourhoods?", [
    "Yes — government-built, safe, subsidised and voluntary, open to every worker on a permit",
    "Yes — built through PSIP/PPP with private or foreign investment, with affordable rent",
    "No — workers should live wherever housing is legal and safe",
    "Yes — but residence should be compulsory for low-wage workers",
    "Don't know"
  ]);

  checkboxes_(form, "In your view, what matters most for Maldivians whose jobs are affected?", [
    "Stronger enforcement of hiring Maldivians first",
    "Reserving easy-to-fill jobs (e.g. driving) for Maldivians",
    "Ending \"labourer on paper, driver in practice\" occupation laundering",
    "Skills training and apprenticeships",
    "Requiring employers to train a Maldivian understudy before importing a foreign manager or specialist",
    "Stricter checks on foreign spouses marrying into the country to open businesses",
    "Better wages and working conditions",
    "Lower costs for local businesses so they can compete",
    "Fewer expatriate workers overall",
    "Better enforcement of housing/safety law"
  ], { help: "Select up to two.", other: true });

  longText_(form, "What one action should the government take in the next 6 months?", {
    help: "Maximum 500 characters. Do not include names, ID numbers, phone numbers or addresses.",
    maxLength: 500
  });

  section_(form, "About you (optional)");

  radio_(form, "Age group", ["Under 25", "25–34", "35–44", "45–54", "55+", "Prefer not to say"]);
  radio_(form, "Sex", ["Male", "Female", "Prefer not to say"]);
  text_(form, "Which atoll/island?");

  return form;
}

function createWorkerSurvey() {
  const form = newSurvey_(
    "Maldives Expatriate Worker Survey",
    "Anonymous · 6 to 8 minutes.\n\n" +
      "This survey supports an independent policy brief on expatriate labour and housing in the Maldives. " +
      "It is not a government or immigration survey. Your answers are anonymous, reported only in aggregate, " +
      "and will not be shared with employers or immigration authorities. You may skip any question and stop at any time.\n\n" +
      "If you feel unsafe answering, do not continue. In an emergency, contact local emergency services.\n\n" +
      "Do not write your name, ID number, passport number, phone number or address on this form."
  );

  radio_(form, "What kind of work do you do?", [
    "Construction",
    "Tourism / resort",
    "Domestic work",
    "Restaurant, café or shop",
    "Manufacturing / workshop",
    "Transport / driving",
    "Office, finance or IT",
    "Health or education",
    "Fishing or agriculture",
    "Security"
  ], { other: true });

  radio_(form, "How long have you worked in the Maldives?", [
    "Less than 1 year",
    "1–3 years",
    "4–6 years",
    "More than 6 years",
    "Prefer not to say"
  ]);

  radio_(form, "Is your current work permit valid and in your own name?", [
    "Yes",
    "No",
    "I don't know",
    "Prefer not to say"
  ]);

  longText_(form, "If no, what has made it difficult? (optional)");

  radio_(form, "Does your employer hold your passport or identity documents?", [
    "Yes, all of them",
    "Yes, some of them",
    "No",
    "Prefer not to say"
  ]);

  checkboxes_(form, "How are you paid?", [
    "Cash",
    "Bank transfer",
    "Mobile money",
    "Paid by someone other than my employer",
    "Wages delayed or withheld at times",
    "I am not paid for all hours worked",
    "Prefer not to say"
  ], { help: "Select all that apply." });

  radio_(form, "Roughly how many hours do you work in a normal week?", [
    "Under 40",
    "40–48",
    "49–60",
    "More than 60",
    "I don't know",
    "Prefer not to say"
  ]);

  radio_(form, "Do you have a written contract you can read and keep?", [
    "Yes, in a language I understand",
    "Yes, but not in a language I understand",
    "No",
    "I don't know",
    "Prefer not to say"
  ]);

  section_(form, "Housing");

  radio_(form, "Where do you live?", [
    "A room or bed-space provided by my employer",
    "Housing I rent myself",
    "Housing shared with other workers",
    "With family or friends",
    "Worker accommodation / dormitory"
  ], { other: true });

  checkboxes_(form, "Which of these are true about your housing?", [
    "Running water",
    "Working toilet and shower",
    "Electricity most of the time",
    "Air conditioning or fans",
    "A window or ventilation in my room",
    "Two separate ways out of the building",
    "Smoke alarm or fire alarm",
    "Enough space for the number of people",
    "Safe cooking area",
    "None of these",
    "Prefer not to say"
  ], { help: "Select all that apply." });

  radio_(form, "How many people share your sleeping room?", [
    "1 (just me)",
    "2–3",
    "4–6",
    "More than 6",
    "Prefer not to say"
  ]);

  grid_(form, "How safe do you feel in your housing and at work?", [
    "In my housing",
    "At my workplace",
    "Travelling to work"
  ], ["Very unsafe", "Unsafe", "Neutral", "Safe", "Very safe"]);

  checkboxes_(form, "If you had a problem at work, do you know where to get help?", [
    "My embassy or consulate",
    "A labour office or government hotline",
    "A trade union or worker group",
    "An NGO or NGO hotline",
    "A lawyer",
    "My employer or agent",
    "I do not know where to get help",
    "I would not seek help",
    "Prefer not to say"
  ], { help: "Select all that apply." });

  checkboxes_(form, "Have you experienced any of the following in the last 12 months?", [
    "Unpaid wages",
    "Confiscation of my passport",
    "Being made to work in a different job than my permit",
    "Threats, abuse or violence",
    "Being unable to leave my job",
    "Being charged illegal recruitment fees",
    "Unsafe or overcrowded housing",
    "Denial of medical care",
    "None of these",
    "Prefer not to say"
  ], { help: "Select all that apply. You may skip this question." });

  section_(form, "Your priorities");

  checkboxes_(form, "Which changes would most improve your situation?", [
    "Stronger enforcement of wage and contract rules",
    "A safe, anonymous way to report abuse without losing my job",
    "Better and safer housing",
    "Access to affordable healthcare",
    "Clear information about my rights in my language",
    "The ability to change employer without losing my permit",
    "Regular inspections of workplaces and housing",
    "Legal aid and interpretation",
    "Fairer recruitment fees and agents"
  ], { help: "Select up to three.", other: true });

  longText_(form, "Is there anything else you want decision-makers to know?", {
    help: "Maximum 500 characters. Do not include names, ID numbers, phone numbers or addresses.",
    maxLength: 500
  });

  section_(form, "About you (optional)");

  radio_(form, "Age group", ["Under 25", "25–34", "35–44", "45–54", "55+", "Prefer not to say"]);
  radio_(form, "Sex", ["Male", "Female", "Prefer not to say"]);
  text_(form, "Nationality");
  text_(form, "Island/atoll where you work");

  return form;
}

function createEmployerSurvey() {
  const form = newSurvey_(
    "Maldives Employer and Business Survey",
    "Anonymous · 6 to 8 minutes.\n\n" +
      "This survey supports an independent policy brief on expatriate labour and housing in the Maldives. " +
      "It is not a government survey. Answers are anonymous, reported only in aggregate, and will not be shared " +
      "with any regulator. You may skip any question."
  );

  radio_(form, "What is the main activity of your business?", [
    "Tourism / resort",
    "Construction",
    "Retail or wholesale trade",
    "Restaurant, café or food service",
    "Transport or logistics",
    "Manufacturing or workshop",
    "Professional services (finance, law, IT, engineering)",
    "Health or education",
    "Fishing or agriculture",
    "Domestic or household services"
  ], { other: true });

  radio_(form, "How many people does your business employ?", [
    "1–5",
    "6–20",
    "21–50",
    "51–100",
    "More than 100",
    "Prefer not to say"
  ]);

  radio_(form, "Roughly what share of your workforce are expatriate workers?", [
    "None",
    "Under 25%",
    "25–50%",
    "51–75%",
    "More than 75%",
    "Prefer not to say"
  ]);

  checkboxes_(form, "In which roles do you mainly employ expatriate workers?", [
    "Construction labour",
    "Skilled trades (electricians, plumbers, welders)",
    "Hospitality and guest-facing roles",
    "Kitchen and housekeeping",
    "Drivers and transport",
    "Security",
    "Shop, café or counter staff",
    "Clerical, finance or IT",
    "Managers and supervisors",
    "Engineers and technicians",
    "Health or education professionals",
    "Domestic work"
  ], { help: "Select all that apply.", other: true });

  checkboxes_(form, "Why do you employ expatriate workers in these roles?", [
    "Maldivian workers are not available",
    "Maldivian workers lack the required skills",
    "Maldivian workers do not accept the wages",
    "Maldivian workers do not accept the hours or conditions",
    "Expatriate workers are more reliable or easier to retain",
    "Language or international-client requirements",
    "Permit and recruitment processes are easier than local hiring"
  ], { help: "Select up to three.", other: true });

  radio_(form, "How hard is it to recruit Maldivian workers for these roles?", [
    "Very hard",
    "Hard",
    "Neither easy nor hard",
    "Easy",
    "Very easy",
    "Not applicable"
  ]);

  checkboxes_(form, "What are the biggest costs or difficulties in employing expatriate workers?", [
    "Permit, visa and government fees",
    "Recruitment agents and placement fees",
    "Worker housing and utilities",
    "Medical insurance and healthcare",
    "Travel and repatriation",
    "Training and language barriers",
    "Compliance and paperwork",
    "Retention and turnover"
  ], { help: "Select up to three.", other: true });

  section_(form, "Housing and measures");

  checkboxes_(form, "How do you currently house your expatriate workers?", [
    "Employer-provided dormitory or shared rooms",
    "Employer rents apartments or houses",
    "Workers arrange their own housing",
    "Housing allowance paid to workers",
    "Mixed arrangements",
    "Not applicable",
    "Prefer not to say"
  ], { help: "Select all that apply." });

  grid_(form, "How much do you support the following measures?", [
    "Annual national cap on expatriate worker numbers, by sector",
    "Fixed-term work permits (2–3 years, maximum 6 cumulative years, then a 12-month cooling-off)",
    "An escalating retention fee for keeping a foreign worker beyond the standard term",
    "A statutory safety standard for worker housing (two exits, ventilation, fire safety)",
    "Purpose-built Worker Cities with proper rooms or apartments and shared services (voluntary)",
    "Levy rebates or fast licensing for employers that house workers in certified accommodation",
    "A legal duty to advertise locally and fund training before importing a worker",
    "Requiring large employers to have a Maldivian HR head and majority-Maldivian HR department",
    "Mandatory verified qualifications and trade exams for safety-critical jobs",
    "A public quarterly dashboard on permits, inspections and local hiring",
    "Stronger enforcement against unlicensed businesses and unlicensed foreign labour"
  ], ["1", "2", "3", "4", "5"], {
    help: "1 = Strongly oppose · 2 = Oppose · 3 = Neutral · 4 = Support · 5 = Strongly support"
  });

  checkboxes_(form, "What support would help you hire and retain more Maldivian workers?", [
    "Wage subsidies or levy offsets",
    "Training and apprenticeship funding",
    "Faster and simpler local recruitment",
    "Help with transport, childcare or housing for local staff",
    "Clearer guidance on local-first hiring rules",
    "Nothing — local workers are not suitable for our roles"
  ], { help: "Select up to three.", other: true });

  radio_(form, "Has a worker-housing inspection or enforcement action affected your business in the last two years?", [
    "Yes — we were inspected",
    "Yes — we received a notice or penalty",
    "No",
    "Not sure",
    "Prefer not to say"
  ]);

  longText_(form, "What one change should the government make in the next 6 months?", {
    help: "Maximum 500 characters.",
    maxLength: 500
  });

  section_(form, "About you (optional)");

  radio_(form, "Role", ["Owner", "Manager", "HR", "Finance"], { other: true });
  text_(form, "Island/atoll");
  radio_(form, "Business age", ["Under 2 years", "2–5 years", "6–10 years", "More than 10 years"]);

  return form;
}

function newSurvey_(title, description) {
  const form = FormApp.create(title);
  form.setDescription(description);
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage("Thank you. Your response has been recorded.");
  return form;
}

function section_(form, title) {
  return form.addPageBreakItem().setTitle(title);
}

function radio_(form, title, choices, opts) {
  opts = opts || {};
  const item = form.addMultipleChoiceItem()
    .setTitle(title)
    .setChoiceValues(choices)
    .setRequired(!!opts.required);
  if (opts.help) item.setHelpText(opts.help);
  if (opts.other) item.showOtherOption(true);
  return item;
}

function checkboxes_(form, title, choices, opts) {
  opts = opts || {};
  const item = form.addCheckboxItem()
    .setTitle(title)
    .setChoiceValues(choices)
    .setRequired(!!opts.required);
  if (opts.help) item.setHelpText(opts.help);
  if (opts.other) item.showOtherOption(true);
  return item;
}

function scale_(form, title, lowLabel, highLabel, opts) {
  opts = opts || {};
  const item = form.addScaleItem()
    .setTitle(title)
    .setBounds(1, 5)
    .setLabels(lowLabel, highLabel)
    .setRequired(!!opts.required);
  if (opts.help) item.setHelpText(opts.help);
  return item;
}

function grid_(form, title, rows, columns, opts) {
  opts = opts || {};
  const item = form.addGridItem()
    .setTitle(title)
    .setRows(rows)
    .setColumns(columns)
    .setRequired(!!opts.required);
  if (opts.help) item.setHelpText(opts.help);
  return item;
}

function text_(form, title, opts) {
  opts = opts || {};
  const item = form.addTextItem()
    .setTitle(title)
    .setRequired(!!opts.required);
  if (opts.help) item.setHelpText(opts.help);
  return item;
}

function longText_(form, title, opts) {
  opts = opts || {};
  const item = form.addParagraphTextItem()
    .setTitle(title)
    .setRequired(!!opts.required);
  if (opts.help) item.setHelpText(opts.help);
  return item;
}
