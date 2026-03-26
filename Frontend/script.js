/* ═══════════════════════════════════════════════════════
   SSBT CampusBot — JavaScript Logic
   College of Engineering & Technology, Bambhori, Jalgaon
   ═══════════════════════════════════════════════════════ */

// ── API KEY ──────────────────────────────────────────────────────────────────
// Replace this with your actual Anthropic API key
const API_KEY = 'sk-ant-YOUR_KEY_HERE';

// ── KNOWLEDGE BASE ───────────────────────────────────────────────────────────
const KB = {
  admissions: {
    kw: ['admission','apply','eligib','cutoff','merit','enroll','register','join',
         'intake','seat','dte','cap','round','document','certificate','form','last date','deadline'],
    ans: `🎓 <b>SSBT Admissions 2025-26</b><br>
• <b>BE (UG):</b> Via DTE Maharashtra CAP rounds (JEE/MH-CET score)<br>
• <b>MBA/MCA:</b> Via MAH-MBA-CET / MAH-MCA-CET<br>
• <b>Ph.D:</b> Contact research cell at college directly<br>
• Institute-Level Admission also available for vacant seats<br>
• Documents: 10th & 12th marksheets, TC, Aadhaar, caste certificate (if applicable), passport photos<br>
• 🌐 <a href="https://www.sscoetjalgaon.ac.in/admission-committee/" target="_blank">Admission details →</a>`
  },
  fees: {
    kw: ['fee','fees','tuition','cost','payment','scholarship','financial','installment','fra','structure','charge'],
    ans: `💰 <b>Fee & Scholarship Info</b><br>
• Fee structure is regulated by FRA (Fee Regulation Authority), Maharashtra<br>
• View exact fees: <a href="https://www.sscoetjalgaon.ac.in/fra-fee-structure/" target="_blank">FRA Fee Structure →</a><br>
• <b>Scholarships available:</b> Government merit, EBC, SC/ST/OBC, Minority, Freeship card<br>
• AICTE Fellowship Schemes also available<br>
• 📋 <a href="https://www.sscoetjalgaon.ac.in/scholarships/" target="_blank">Scholarship details →</a>`
  },
  library: {
    kw: ['library','book','journal','borrow','return','reading','resource','catalogue','renew','magazine','reference','e-lib'],
    ans: `📚 <b>SSBT Central Library</b><br>
• Large collection of books, journals & e-resources<br>
• Separate reading rooms for students & staff<br>
• Digital catalogue & OPAC access<br>
• E-library & online database subscriptions<br>
• Located centrally between the main academic blocks<br>
• 🌐 <a href="https://www.sscoetjalgaon.ac.in/central-library/" target="_blank">Library details →</a>`
  },
  hostel: {
    kw: ['hostel','room','mess','warden','accommodation','stay','dormitory','laundry','boys hostel','girls hostel','pg','residential'],
    ans: `🏠 <b>Hostel Facilities at SSBT</b><br>
• <b>Boys Hostel:</b> Hostel No. 1 & 2 (on campus, east side)<br>
• <b>Girls Hostel:</b> Separate block (south-west area of campus)<br>
• Facilities: Mess, Wi-Fi, 24hr security, common room<br>
• Canteen & Dining Hall near Boys Hostel<br>
• <a href="https://www.sscoetjalgaon.ac.in/boys-hostel/" target="_blank">Boys Hostel →</a> | <a href="https://www.sscoetjalgaon.ac.in/girls-hostel/" target="_blank">Girls Hostel →</a>`
  },
  placement: {
    kw: ['placement','job','company','salary','campus','recruit','internship','offer','package','career','interview','tpo','hire'],
    ans: `💼 <b>Training & Placements</b><br>
• Active T&P Cell with dedicated placement officer<br>
• Top recruiters: TCS, Infosys, Wipro, L&T, and more<br>
• Pre-placement training: aptitude, GD, technical interviews<br>
• Internship Cell for 3rd year students<br>
• Industry–Institute Interface Cell (IIC) active<br>
• Contact TPO for company-specific queries`
  },
  exams: {
    kw: ['exam','result','grade','marks','timetable','schedule','revaluation','supplementary','backlog','hall ticket','seating','sppu','pune university'],
    ans: `📝 <b>Examination Info</b><br>
• Affiliated to <b>NMU (North Maharstra University Jalgaon)</b><br>
• Odd sem exams: Nov–Dec | Even sem: Apr–May<br>
• Hall tickets available via SPPU/college portal 7 days prior<br>
• Results declared on SPPU website<br>
• Revaluation/photocopy: apply within 15 days of result<br>
• For exam issues contact: Exam Cell, Admin Block`
  },
  sports: {
    kw: ['sport','gym','gymnas','yoga','football','basketball','volleyball','badminton','cricket','handball','athletic','track','ground','fitness'],
    ans: `⚽ <b>Sports & Fitness Facilities</b><br>
• 300m Athletics Track<br>
• Football Ground (full size)<br>
• Basketball, Volleyball, Handball, Kabaddi courts<br>
• <b>Gymnasium & Yoga Center</b> (separate facility)<br>
• Badminton & indoor games<br>
• Sports quota available in admissions<br>
• <a href="https://www.sscoetjalgaon.ac.in/sports-facilities/" target="_blank">Sports details →</a>`
  },
  transport: {
    kw: ['bus','transport','route','shuttle','travel','pickup','drop','vehicle','commute'],
    ans: `🚌 <b>Transport Facility</b><br>
• SSBT runs college buses on multiple routes covering Jalgaon city and nearby areas<br>
• Monthly bus pass available at Transport Office<br>
• Pickup/drop at major stops within Jalgaon district<br>
• For routes & timings: <a href="https://www.sscoetjalgaon.ac.in/transport-facility/" target="_blank">Transport details →</a>`
  },
  contact: {
    kw: ['contact','phone','number','address','email','reach','location','office','call','helpline'],
    ans: `📞 <b>SSBT Contact Information</b><br>
• <b>Phone:</b> 0257-225 8393 / 8394 / 8395<br>
• <b>Address:</b> PO Box 94, Bambhori, Jalgaon, Maharashtra<br>
• <b>Website:</b> <a href="https://www.sscoetjalgaon.ac.in" target="_blank">sscoetjalgaon.ac.in</a><br>
• <b>Admission Enquiry:</b> <a href="https://www.sscoetjalgaon.ac.in/admission-enquiry/" target="_blank">Enquiry Form →</a><br>
• National Highway No. 6 (towards Jalgaon City)`
  },
  navigation: {
    kw: ['where','how to reach','location','find','navigate','go to','direction','route','map','building','department','block'],
    ans: `🗺️ Switch to the <b>Navigation tab</b> to explore the SSBT campus map with step-by-step directions between any two locations!`
  },
  wifi: {
    kw: ['wifi','wi-fi','internet','network','connectivity','online','ict'],
    ans: `📶 <b>Internet & Wi-Fi</b><br>
• Campus-wide Wi-Fi (ICT infrastructure)<br>
• Available in classrooms, labs, library & hostels<br>
• Login using your student credentials<br>
• <a href="https://www.sscoetjalgaon.ac.in/internet-and-wifi-facility/" target="_blank">ICT facility details →</a>`
  },
  medical: {
    kw: ['medical','health','doctor','nurse','sick','hospital','clinic','first aid','medicine'],
    ans: `🏥 <b>Medical Facility</b><br>
• On-campus medical facility with doctor & nurse<br>
• First aid and basic healthcare available<br>
• Emergency contact available through Admin Office<br>
• <a href="https://www.sscoetjalgaon.ac.in/medical-facility/" target="_blank">Medical facility →</a>`
  }
};

// ── LOCATIONS (map pins) ──────────────────────────────────────────────────────
// photo: path to your real image file, e.g. 'photos/entrance.jpg'
//        OR a full URL. Set to null to show placeholder with upload prompt.
const LOCATIONS = {
  entrance: {
    name: 'Entrance Gate', emoji: '🚪', hint: 'Main entry from NH-6', color: '#E24B4A', x: 0.04, y: 0.28,
    info: 'Main entrance gate off National Highway No. 6 (towards Jalgaon city). Bank & ATM near entrance. Cafeteria visible to the left.',
    hours: 'Open 24 hours', floor: 'Ground level',
    tags: ['Entry Point', 'Security', 'Bank ATM'],
    photo: null,  // Replace with: 'photos/entrance.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+of+Engineering+Bambhori+Jalgaon'
  },
  cafeteria: {
    name: 'Cafeteria', emoji: '☕', hint: 'Near bank & ATM', color: '#BA7517', x: 0.10, y: 0.08,
    info: 'Located near the entrance, next to the Bank & ATM. Serves snacks, tea, coffee and meals. Open during college hours.',
    hours: '8:00 AM – 6:00 PM', floor: 'Ground level',
    tags: ['Food', 'Snacks', 'Tea & Coffee'],
    photo: null,  // Replace with: 'photos/cafeteria.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Cafeteria+Bambhori+Jalgaon'
  },
  parking: {
    name: 'Car Parking', emoji: '🅿️', hint: '2 parking areas', color: '#888780', x: 0.28, y: 0.30,
    info: 'Car parking available in two zones: near entrance and inside campus near south lawn. Two-wheeler parking also near Class-IV quarters.',
    hours: 'During college hours', floor: 'Open area',
    tags: ['Parking', 'Two-Wheeler', 'Car'],
    photo: null,
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  civil: {
    name: 'Civil / Computer / E&TC Block', emoji: '🏗️', hint: 'Main academic block', color: '#1D6FE8', x: 0.38, y: 0.48,
    info: 'Primary academic block housing Civil, Computer, and E&TC departments. Has a central stage area. Located in the heart of campus.',
    hours: '8:00 AM – 6:00 PM', floor: 'Ground + 2 floors',
    tags: ['Civil Dept', 'Computer Dept', 'E&TC Dept', 'Stage'],
    photo: null,  // Replace with: 'photos/civil_block.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  appsci: {
    name: 'Applied Science / Chemical / Bio-Tech', emoji: '🔬', hint: 'Science departments', color: '#534AB7', x: 0.51, y: 0.50,
    info: 'Applied Science, Chemical Engineering, and Bio-Technology departments with fully equipped labs.',
    hours: '8:00 AM – 6:00 PM', floor: 'Ground + 1 floor',
    tags: ['Chemical Dept', 'Bio-Tech', 'Science Labs'],
    photo: null,
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  mech: {
    name: 'Mechanical Department', emoji: '⚙️', hint: 'East academic area', color: '#1D6FE8', x: 0.64, y: 0.46,
    info: 'Mechanical Department with workshops and fully equipped labs. Workshop area and open courtyard are adjacent.',
    hours: '8:00 AM – 6:00 PM', floor: 'Ground + 1 floor',
    tags: ['Mechanical Dept', 'Workshop', 'Labs'],
    photo: null,  // Replace with: 'photos/mech_dept.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  admin: {
    name: 'Admin Block & MBA Dept', emoji: '🏢', hint: 'Administrative center', color: '#1D9E75', x: 0.60, y: 0.57,
    info: "Administrative offices, MBA Department, and Principal's office. Open courtyard in front. Central location for official work.",
    hours: '9:00 AM – 5:30 PM', floor: 'Ground + 1 floor',
    tags: ["Principal's Office", 'MBA Dept', 'Exam Cell', 'Admin'],
    photo: null,  // Replace with: 'photos/admin_block.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  pharmacy: {
    name: 'Institute of Pharmacy', emoji: '💊', hint: 'East & West wings', color: '#D85A30', x: 0.72, y: 0.50,
    info: 'Institute of Pharmacy with East Wing (north) and West Wing (south). Located on the eastern side of campus.',
    hours: '8:00 AM – 5:30 PM', floor: 'Ground + 1 floor',
    tags: ['B.Pharm', 'Pharmacy Labs', 'East Wing', 'West Wing'],
    photo: null,  // Replace with: 'photos/pharmacy.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+Institute+of+Pharmacy+Bambhori+Jalgaon'
  },
  electrical: {
    name: 'Electrical & MCA Department', emoji: '⚡', hint: 'South-east block', color: '#1D6FE8', x: 0.62, y: 0.68,
    info: 'Electrical Engineering and MCA departments with computer labs and electrical labs.',
    hours: '8:00 AM – 6:00 PM', floor: 'Ground + 1 floor',
    tags: ['Electrical Dept', 'MCA Dept', 'Computer Labs'],
    photo: null,
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  girlshostel: {
    name: "Girls Hostel", emoji: '🏠', hint: 'South-west campus', color: '#D4537E', x: 0.22, y: 0.76,
    info: "Girls' Hostel in the south-west corner of campus. 24hr security, mess facility, Wi-Fi, common room.",
    hours: 'Residents 24/7', floor: 'Multi-storey',
    tags: ['Girls Only', 'Mess', 'Wi-Fi', '24hr Security'],
    photo: null,  // Replace with: 'photos/girls_hostel.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Girls+Hostel+Bambhori+Jalgaon'
  },
  boyshostel: {
    name: "Boys Hostel 1 & 2", emoji: '🏠', hint: 'East campus', color: '#534AB7', x: 0.82, y: 0.65,
    info: "Boys' Hostel No. 1 and 2 on the east side of campus. Canteen & Dining Hall nearby. 24hr security, mess, Wi-Fi.",
    hours: 'Residents 24/7', floor: 'Multi-storey',
    tags: ['Boys Only', 'Hostel 1', 'Hostel 2', 'Mess', 'Wi-Fi'],
    photo: null,  // Replace with: 'photos/boys_hostel.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Boys+Hostel+Bambhori+Jalgaon'
  },
  canteen: {
    name: 'Canteen & Dining Hall', emoji: '🍽️', hint: 'Near Boys Hostel', color: '#BA7517', x: 0.80, y: 0.75,
    info: 'Canteen and Dining Hall near Boys Hostel area. Serves breakfast, lunch, dinner and snacks.',
    hours: '7:00 AM – 10:00 PM', floor: 'Ground level',
    tags: ['Meals', 'Snacks', 'Dining Hall', 'Near Hostel'],
    photo: null,  // Replace with: 'photos/canteen.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  ground: {
    name: 'Football Ground & Athletics Track', emoji: '⚽', hint: '300m athletics track', color: '#1D9E75', x: 0.44, y: 0.78,
    info: 'Full-size football ground with 300-meter athletics track. Handball and Badminton courts adjacent. KHO-KHO ground nearby.',
    hours: '6:00 AM – 7:00 PM', floor: 'Open ground',
    tags: ['Football', '300m Track', 'Athletics', 'Handball', 'Badminton'],
    photo: null,  // Replace with: 'photos/football_ground.jpg'
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  },
  basketball: {
    name: 'Basketball Court', emoji: '🏀', hint: 'Karate area nearby', color: '#BA7517', x: 0.52, y: 0.61,
    info: 'Basketball court with adjacent Karate practice area. Located between the academic blocks and the athletic ground.',
    hours: '6:00 AM – 7:00 PM', floor: 'Open court',
    tags: ['Basketball', 'Karate', 'Sports'],
    photo: null,
    mapLink: 'https://maps.google.com/?q=SSBT+College+Bambhori+Jalgaon'
  }
};

// ── ROUTES ────────────────────────────────────────────────────────────────────
const ROUTES = {
  'entrance-civil':       ['Enter from main gate', 'Walk straight on the central campus road (~200m)', 'Pass the car parking on your right', 'Main academic block (Civil/Computer/E&TC) ahead'],
  'entrance-cafeteria':   ['Enter from main gate', 'Cafeteria is immediately on your left, next to ATM'],
  'entrance-admin':       ['Enter main gate, follow central road', 'Pass parking area', 'Turn right at the main block junction', 'Admin Block is in the center of campus (~300m total)'],
  'entrance-girlshostel': ['Enter main gate, take the inner road south', 'Follow the perimeter road along the south lawn', "Girls' Hostel is in the south-west corner (~400m)"],
  'entrance-boyshostel':  ['Enter main gate, follow central road east', 'Pass main academic blocks on both sides', 'Continue east past Pharmacy and Electrical depts', "Boys' Hostels are on the far east side (~500m)"],
  'civil-admin':          ['Exit Civil/Computer block from east', 'Walk towards open courtyard', 'Admin Block & MBA Dept is 80m ahead on the right'],
  'civil-mech':           ['Exit main block east side', 'Cross the central courtyard', 'Mechanical Dept is the next building (~100m)'],
  'civil-library':        ['Library is located within or adjacent to the main academic complex', 'Ask at the Civil block office for exact current location'],
  'girlshostel-ground':   ["Exit Girls' Hostel north gate", 'Walk east towards the athletics complex', 'Football ground and 300m track are straight ahead (~150m)'],
  'girlshostel-entrance': ["Exit Girls' Hostel through north gate", 'Follow the campus perimeter road north-west', 'Reach main entrance gate (~400m)'],
  'boyshostel-canteen':   ["Exit Boys' Hostel main entrance", 'Canteen & Dining Hall is within 50m to the south'],
  'boyshostel-electrical':["Exit Boys' Hostel west gate", 'Walk west along the campus road', 'Electrical & MCA Dept is the first academic block (~200m)'],
  'admin-pharmacy':       ['Exit Admin Block east side', 'Pharmacy Institute is the next building east (~80m)'],
  'admin-electrical':     ['Exit Admin Block south side', 'Walk south-east on the internal road', 'Electrical & MCA block is ~100m ahead'],
  'parking-civil':        ['From car parking, walk south on the main campus road', 'Main academic block (Civil/Computer/E&TC) is ~150m ahead'],
  'cafeteria-parking':    ['Cafeteria is adjacent to the bank/ATM at entrance', 'Car parking is ~100m inside the main gate on the right'],
  'entrance-parking':     ['From main gate, take the internal campus road', 'Car parking area is ~100m ahead on the right side'],
};

function getRoute(a, b) {
  const k1 = a + '-' + b, k2 = b + '-' + a;
  if (ROUTES[k1]) return { steps: ROUTES[k1] };
  if (ROUTES[k2]) return { steps: [...ROUTES[k2]].reverse() };
  return null;
}

// ── FAQs ──────────────────────────────────────────────────────────────────────
const FAQS = [
  { q: 'What are the departments at SSBT COET?',
    a: 'SSBT offers: Civil, Computer, Electrical, E&TC, Mechanical, Chemical, Bio-Technology Engineering (BE), plus MBA, MCA, B.Pharm (Institute of Pharmacy), and First Year Engineering. Ph.D programs are also available.',
    tag: 'Academics', tagColor: '#EEF3FF' },
  { q: 'How are admissions done for BE programs?',
    a: "BE admissions are through DTE Maharashtra's CAP (Centralized Admission Process) using JEE / MH-CET scores. Institute-Level Admission is also available for remaining seats. Visit sscoetjalgaon.ac.in/be-admission for details.",
    tag: 'Admission', tagColor: '#E8EFFE' },
  { q: 'Is SSBT NAAC accredited?',
    a: 'Yes! SSBT College of Engineering & Technology is accredited by NAAC with an "A" Grade. It is also AICTE approved and affiliated to Savitribai Phule Pune University (SPPU).',
    tag: 'About', tagColor: '#E1F5EE' },
  { q: 'What sports facilities are available?',
    a: 'SSBT has a 300m Athletics Track, Football Ground, Basketball Court, Volleyball, Handball, Badminton, Karate area, and a Gymnasium & Yoga Center. Sports quota is available in admissions.',
    tag: 'Sports', tagColor: '#FFF7E6' },
  { q: 'Is hostel facility available for both boys and girls?',
    a: "Yes. Boys' Hostel No. 1 and 2 are on the eastern part of campus with a Canteen & Dining Hall nearby. Girls' Hostel is in the south-west area of campus. Both have 24hr security and mess facilities.",
    tag: 'Hostel', tagColor: '#FCEBEB' },
  { q: 'Does the college have bus/transport service?',
    a: 'Yes, SSBT runs college buses covering multiple routes in Jalgaon district. Monthly bus passes are available. Contact the Transport Office for current routes and timing.',
    tag: 'Transport', tagColor: '#FFF7E6' },
  { q: 'Is Wi-Fi available on campus?',
    a: 'Yes, the campus has ICT infrastructure with Wi-Fi connectivity across academic blocks, library, and hostels. Students can log in using their college credentials.',
    tag: 'Facilities', tagColor: '#EEEDFE' },
  { q: 'How do I apply for scholarships?',
    a: 'Various scholarships are available — Government merit, EBC, SC/ST/OBC freeship, minority scholarships, and AICTE Fellowship Schemes. Visit sscoetjalgaon.ac.in/scholarships or contact the Scholarship Cell in the Admin Block.',
    tag: 'Fees', tagColor: '#E1F5EE' },
  { q: 'Where is the college located?',
    a: 'SSBT COET is at Bambhori, Jalgaon, Maharashtra (PO Box 94). It is located near National Highway No. 6. Contact: 0257-225 8393/94/95.',
    tag: 'Location', tagColor: '#E8EFFE' },
  { q: 'What is the exam board for BE students?',
    a: 'SSBT is affiliated to Savitribai Phule Pune University (SPPU), Pune. All BE exams, results, and hall tickets are managed by SPPU. Results are available on the SPPU portal.',
    tag: 'Exams', tagColor: '#EEEDFE' },
];

// ── CONVERSATION HISTORY ──────────────────────────────────────────────────────
const convHistory = [];

// ── UI: TAB SWITCHING ─────────────────────────────────────────────────────────
function switchToTab(tab) {
  ['chat', 'nav', 'faq', 'about'].forEach(t => {
    document.getElementById('tab-' + t).classList.toggle('active', t === tab);
    document.getElementById('view-' + t).classList.toggle('active', t === tab);
    const sb = document.getElementById('sb-' + t);
    if (sb) sb.classList.toggle('active', t === tab);
  });
}

function showChat() { switchToTab('chat'); }

function qTopic(btn, topic) {
  // Ensure chat view is shown first
  showChat();
  
  // Handle button active state - check if btn is valid element
  if (btn && btn.classList) {
    document.querySelectorAll('.sb-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  
  const msgs = {
    admissions: 'Tell me about the admission process at SSBT',
    fees:       'What is the fee structure and scholarships available?',
    library:    'Tell me about the SSBT central library',
    hostel:     'What hostel facilities are available at SSBT?',
    placement:  'What are the placement opportunities at SSBT?',
    exams:      'How do exams work and where do I get hall tickets?',
    sports:     'What sports and gym facilities are available?',
    transport:  'Tell me about bus/transport facilities',
    contact:    'How do I contact SSBT college?'
  };
  if (msgs[topic]) simulateMsg(msgs[topic]);
}

// ── UI: CHAT MESSAGES ─────────────────────────────────────────────────────────
function appendMsg(html, who) {
  const list = document.getElementById('msg-list');
  const row = document.createElement('div');
  row.className = 'msg-row' + (who === 'user' ? ' user' : '');
  row.innerHTML = who === 'user'
    ? `<div class="avatar user-av">You</div><div class="bubble user">${html}</div>`
    : `<div class="avatar bot-av">SS</div><div class="bubble bot">${html}</div>`;
  list.appendChild(row);
  list.scrollTop = list.scrollHeight;
}

function showTyping() {
  const list = document.getElementById('msg-list');
  const d = document.createElement('div');
  d.className = 'typing-row'; d.id = 'typing';
  d.innerHTML = `<div class="avatar bot-av">SS</div>
    <div class="typing-bubble">
      <div class="td"></div><div class="td"></div><div class="td"></div>
    </div>`;
  list.appendChild(d);
  list.scrollTop = list.scrollHeight;
}

function hideTyping() {
  const t = document.getElementById('typing');
  if (t) t.remove();
}

// ── UI: SEND MESSAGE ────────────────────────────────────────────────────────
function sendMsg() {
  const input = document.getElementById('user-input');
  const text = input.value.trim();
  if (!text) return;
  
  appendMsg(text, 'user');
  input.value = '';
  
  // Process the message
  botReply(text);
}

function simulateMsg(text) {
  // Simulate user clicking a chip - add to chat and process
  appendMsg(text, 'user');
  botReply(text);
}

// ── LOGIC: SMART MATCHING ─────────────────────────────────────────────────────
function smartMatchScore(query, keywords) {
  const q = query.toLowerCase();
  let score = 0;
  
  for (const kw of keywords) {
    const k = kw.toLowerCase();
    // Exact match
    if (q.includes(k)) {
      score += 3;
      // Bonus for word boundaries
      const regex = new RegExp('\\b' + k + '\\b', 'i');
      if (regex.test(q)) score += 2;
    }
  }
  
  return score;
}

// ── LOGIC: LOCAL KNOWLEDGE LOOKUP ─────────────────────────────────────────────
function localAnswer(text) {
  let bestMatch = null;
  let bestScore = 0;

  for (const [topic, data] of Object.entries(KB)) {
    const score = smartMatchScore(text.toLowerCase(), data.kw);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = { topic, ans: data.ans };
    }
  }

  if (bestScore > 1) {
    let ans = bestMatch.ans;

    if (bestMatch.topic !== 'navigation' &&
        (text.includes('where') || text.includes('location') || text.includes('find'))) {
      ans += `<br><span style="cursor:pointer;color:var(--blue);font-size:12px"
                onclick="switchToTab('nav')">→ View on Campus Map</span>`;
    }

    return ans;
  }

  return null;
}
// ── LOGIC: CLAUDE AI API CALL ─────────────────────────────────────────────────
async function callClaudeAPI(userMsg) {
  const systemPrompt = `You are CampusBot, the official AI assistant for SSBT's College of Engineering & Technology, Bambhori, Jalgaon, Maharashtra.
Key facts:
- Full name: Shrama Sadhana Bombay Trust's College of Engineering & Technology (SSBT COET)
- Location: PO Box 94, Bambhori, Jalgaon (MS), near NH-6
- Phone: 0257-225 8393/94/95
- Website: www.sscoetjalgaon.ac.in
- Accreditation: NAAC 'A' Grade, AICTE Approved, affiliated to SPPU (Savitribai Phule Pune University)
- Departments: Civil, Computer, Electrical, E&TC, Mechanical, Chemical, Bio-Technology, MBA, MCA, Pharmacy (B.Pharm), First Year Engineering
- Programs: BE (UG), MBA, MCA, Ph.D, B.Pharm
- Admissions: Via DTE Maharashtra CAP (for BE), MAH-MBA/MCA-CET for PG
- Facilities: Central Library, Computer Center, Boys Hostel (1&2), Girls Hostel, Gymnasium & Yoga Center, Sports Complex (Football ground 300m track, Basketball, Volleyball, Handball, Badminton), Canteen & Dining Hall, Transport (multi-route buses), Medical Facility, Wi-Fi campus, Cafeteria near entrance, Bank & ATM near entrance gate
Respond helpfully and concisely. Use HTML for formatting (bold with <b>, line breaks with <br>). Always be friendly and supportive.`;

  const messages = [...convHistory, { role: 'user', content: userMsg }];

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: systemPrompt,
      messages: messages
    })
  });

  const data = await resp.json();
  return data.content?.[0]?.text || "Sorry, I couldn't get a response. Please try again.";
}

// ── LOGIC: BOT REPLY FLOW ─────────────────────────────────────────────────────
async function botReply(userText) {
  showTyping();

  // First try local knowledge base
  const local = localAnswer(userText);

  if (local) {
    hideTyping();
    appendMsg(local, 'bot');
    return;
  }

  // No local match - try Claude API (if configured with valid key)
  const API_KEY = 'sk-ant-YOUR_KEY_HERE';
  if (API_KEY !== 'sk-ant-YOUR_KEY_HERE' && API_KEY.startsWith('sk-ant-')) {
    try {
      const response = await callClaudeAPI(userText);
      hideTyping();
      appendMsg(response, 'bot');
      return;
    } catch (err) {
      console.log('Claude API failed, falling back to backend');
    }
  }

  // Fallback: call local Express backend for any unmatched queries
  try {
    const res = await fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userText })
    });

    const data = await res.json();
    hideTyping();
    appendMsg(data.reply, 'bot');

  } catch (err) {
    hideTyping();
    appendMsg("⚠️ Server not running! Please ensure the backend server is running on port 5000.", 'bot');
  }
}

// ── NAV: PIN CLICK → opens location modal ────────────────────────────────────
function pinClick(id) {
  const loc = LOCATIONS[id]; if (!loc) return;

  // Highlight pin on map
  document.querySelectorAll('.pin').forEach(p => p.classList.remove('active'));
  document.getElementById('pin-' + id)?.classList.add('active');

  // Highlight loc-card in grid
  document.querySelectorAll('.loc-card').forEach(c =>
    c.classList.toggle('selected', c.dataset.id === id));

  // Pre-fill the FROM dropdown
  document.getElementById('nav-from').value = id;

  // Build tag pills HTML
  const tagPills = (loc.tags || []).map(t =>
    `<span style="display:inline-block;padding:3px 9px;background:var(--blue-light);
      color:var(--blue);border-radius:12px;font-size:11px;font-weight:600;
      font-family:'Sora',sans-serif">${t}</span>`
  ).join('');

  // Build photo section
  const photoSection = loc.photo
    ? `<img src="${loc.photo}" alt="${loc.name}"
          style="width:100%;height:160px;object-fit:cover;border-radius:8px;
                 display:block;margin-bottom:10px"
          onerror="this.outerHTML=buildPlaceholder('${id}')">`
    : buildPlaceholder(id);

  // Render location card in panel
  const panel = document.getElementById('loc-detail-panel');
  panel.style.display = 'block';
  panel.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:8px">
        <div style="width:34px;height:34px;border-radius:9px;background:${loc.color}22;
          display:flex;align-items:center;justify-content:center;font-size:17px">${loc.emoji}</div>
        <div>
          <div style="font-family:'Sora',sans-serif;font-weight:600;font-size:14px;color:var(--navy)">${loc.name}</div>
          <div style="font-size:11px;color:var(--muted)">${loc.hint}</div>
        </div>
      </div>
      <button onclick="closeLocPanel()" style="border:none;background:none;font-size:18px;
        cursor:pointer;color:var(--muted);line-height:1;padding:4px">✕</button>
    </div>

    ${photoSection}

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${tagPills}</div>

    <div style="font-size:13px;color:var(--text);line-height:1.65;margin-bottom:10px">${loc.info}</div>

    <div style="display:flex;gap:10px;margin-bottom:10px">
      <div style="flex:1;background:var(--sidebar);border-radius:8px;padding:8px 10px">
        <div style="font-size:10px;color:var(--muted);font-family:'Sora',sans-serif;font-weight:600;
          text-transform:uppercase;letter-spacing:.05em;margin-bottom:2px">Hours</div>
        <div style="font-size:12.5px;font-weight:500;color:var(--navy)">🕐 ${loc.hours}</div>
      </div>
      <div style="flex:1;background:var(--sidebar);border-radius:8px;padding:8px 10px">
        <div style="font-size:10px;color:var(--muted);font-family:'Sora',sans-serif;font-weight:600;
          text-transform:uppercase;letter-spacing:.05em;margin-bottom:2px">Level</div>
        <div style="font-size:12.5px;font-weight:500;color:var(--navy)">🏢 ${loc.floor}</div>
      </div>
    </div>

    <div style="display:flex;gap:8px">
      <button onclick="document.getElementById('nav-from').value='${id}';closeLocPanel()"
        style="flex:1;padding:8px;background:var(--blue);color:#fff;border:none;border-radius:8px;
          font-size:13px;font-family:'Sora',sans-serif;font-weight:500;cursor:pointer">
        📍 Set as Start
      </button>
      <button onclick="document.getElementById('nav-to').value='${id}';closeLocPanel()"
        style="flex:1;padding:8px;background:var(--navy);color:#fff;border:none;border-radius:8px;
          font-size:13px;font-family:'Sora',sans-serif;font-weight:500;cursor:pointer">
        🎯 Set as Destination
      </button>
    </div>

    <a href="${loc.mapLink}" target="_blank"
      style="display:block;text-align:center;margin-top:8px;font-size:12px;
        color:var(--blue);text-decoration:none;padding:6px;border:1px solid var(--border);
        border-radius:7px;transition:background .15s"
      onmouseover="this.style.background='var(--blue-light)'"
      onmouseout="this.style.background='transparent'">
      🗺️ View on Google Maps →
    </a>
  `;
}

function buildPlaceholder(id) {
  const loc = LOCATIONS[id];
  return `<div style="width:100%;height:160px;border-radius:8px;background:var(--sidebar);
      border:2px dashed var(--border);display:flex;flex-direction:column;align-items:center;
      justify-content:center;gap:6px;margin-bottom:10px;cursor:pointer"
      onclick="showUploadTip('${id}')">
    <div style="font-size:32px">${loc.emoji}</div>
    <div style="font-size:12px;font-weight:600;font-family:'Sora',sans-serif;color:var(--navy)">${loc.name}</div>
    <div style="font-size:11px;color:var(--muted);text-align:center;padding:0 16px">
      No photo yet · Click to learn how to add one
    </div>
    <div style="font-size:11px;color:var(--blue);font-weight:500">+ Add Photo</div>
  </div>`;
}

function showUploadTip(id) {
  alert(`To add a real photo for "${LOCATIONS[id].name}":\n\n1. Take or save a photo of this location\n2. Put it in a "photos/" folder next to script.js\n3. In script.js, find the "${id}" entry in LOCATIONS\n4. Change:  photo: null\n   To:      photo: 'photos/${id}.jpg'`);
}

function closeLocPanel() {
  document.getElementById('loc-detail-panel').style.display = 'none';
  document.querySelectorAll('.pin').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.loc-card').forEach(c => c.classList.remove('selected'));
}

// ── NAV: SHOW ROUTE ───────────────────────────────────────────────────────────
function showRoute() {
  const from   = document.getElementById('nav-from').value;
  const to     = document.getElementById('nav-to').value;
  const result = document.getElementById('route-result');

  if (!from || !to) {
    result.className = 'route-result show';
    result.innerHTML = '<span style="color:var(--red)">Please select both From and To locations.</span>';
    return;
  }
  if (from === to) {
    result.className = 'route-result show';
    result.innerHTML = '<span style="color:var(--amber)">Start and destination are the same!</span>';
    return;
  }

  const fromL = LOCATIONS[from], toL = LOCATIONS[to];
  const route  = getRoute(from, to);
  result.className = 'route-result show';

  if (route) {
    result.innerHTML =
      `<div class="route-header">🗺️ ${fromL.emoji} ${fromL.name} → ${toL.emoji} ${toL.name}</div>` +
      route.steps.map((s, i) =>
        `<div class="route-step"><div class="step-num">${i + 1}</div><span>${s}</span></div>`
      ).join('');
  } else {
    result.innerHTML = `<div class="route-header">🗺️ ${fromL.emoji} ${fromL.name} → ${toL.emoji} ${toL.name}</div>
      <div class="route-step"><div class="step-num">1</div><span>Head towards the main central campus road</span></div>
      <div class="route-step"><div class="step-num">2</div><span>Follow campus signboards to <b>${toL.name}</b></span></div>
      <div class="route-step"><div class="step-num">3</div><span>Ask any staff or security for further guidance</span></div>
      <div style="margin-top:6px;font-size:12px;color:var(--muted)">Tip: The campus is compact — most locations are within 5 min walk.</div>`;
  }

  // Draw SVG route line on map
  const canvas = document.getElementById('map-canvas');
  const svg    = document.getElementById('route-svg');
  const w = canvas.offsetWidth, h = canvas.offsetHeight;
  const fx = fromL.x * w, fy = fromL.y * h;
  const tx = toL.x   * w, ty = toL.y   * h;

  svg.innerHTML = `
    <defs>
      <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#1D6FE8"/>
      </marker>
    </defs>
    <line x1="${fx}" y1="${fy}" x2="${tx}" y2="${ty}"
          stroke="#1D6FE8" stroke-width="2.5" stroke-dasharray="7,4"
          marker-end="url(#arrow)" opacity=".85"/>
    <circle cx="${fx}" cy="${fy}" r="7" fill="#1D9E75" stroke="#fff" stroke-width="2"/>
    <circle cx="${tx}" cy="${ty}" r="7" fill="#E24B4A" stroke="#fff" stroke-width="2"/>`;
}

// ── FAQ: RENDER & TOGGLE ──────────────────────────────────────────────────────
function initFAQ() {
  const list = document.getElementById('faq-list');
  list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-card">
      <div class="faq-q" onclick="toggleFaq(${i})">
        <span style="flex:1">${f.q}</span>
        <span class="faq-tag" style="background:${f.tagColor};color:var(--navy)">${f.tag}</span>
        <span class="faq-caret" id="fc${i}">⌄</span>
      </div>
      <div class="faq-a" id="fa${i}">${f.a}</div>
    </div>`).join('');
}

function toggleFaq(i) {
  document.getElementById('fa' + i).classList.toggle('open');
  document.getElementById('fc' + i).classList.toggle('open');
}

// ── LOCATION GRID: RENDER ─────────────────────────────────────────────────────
function initLocGrid() {
  const grid = document.getElementById('loc-grid');
  grid.innerHTML = Object.entries(LOCATIONS).map(([id, loc]) => `
    <div class="loc-card" data-id="${id}" onclick="switchToTab('nav');pinClick('${id}')">
      <div class="loc-emoji">${loc.emoji}</div>
      <div class="loc-info">
        <div class="loc-name">${loc.name}</div>
        <div class="loc-hint">${loc.hint}</div>
      </div>
    </div>`).join('');
}

// ── WELCOME MESSAGE ───────────────────────────────────────────────────────────
function showWelcome() {
  appendMsg(`👋 <b>Namaste! Welcome to SSBT CampusBot!</b><br>
I'm your AI assistant for <b>Shrama Sadhana Bombay Trust's College of Engineering & Technology, Bambhori, Jalgaon</b>.<br><br>
I can help you with admissions, fees, departments, facilities, campus navigation & more!
<div class="chips">
  <span class="chip" onclick="simulateMsg('Tell me about admission process')">Admissions</span>
  <span class="chip" onclick="simulateMsg('What are the fees and scholarships?')">Fees & Scholarships</span>
  <span class="chip" onclick="simulateMsg('What departments are available?')">Departments</span>
  <span class="chip" onclick="switchToTab('nav')">🗺️ Campus Map</span>
  <span class="chip" onclick="simulateMsg('Tell me about hostel facilities')">Hostels</span>
  <span class="chip" onclick="simulateMsg('What are placement opportunities?')">Placements</span>
</div>`, 'bot');
}

// ── INIT ──────────────────────────────────────────────────────────────────────
initFAQ();
initLocGrid();
showWelcome();
