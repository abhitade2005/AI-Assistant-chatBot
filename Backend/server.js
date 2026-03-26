const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('CampusBot Backend Running 🚀');
});



app.post('/chat', (req, res) => {
  const userMsg = req.body.message?.toLowerCase() || '';

  if (!userMsg) {
    return res.json({ reply: 'Please enter a message' });
  }

  let reply = "Sorry, I didn't understand that. Try asking about admissions, fees, hostel, placement, library, exams, sports, transport, contact, faculty, infrastructure, or any other college-related topic!";

  // === ADMISSIONS ===
  if (userMsg.includes('admission') || userMsg.includes('apply') || userMsg.includes('enroll') || userMsg.includes('eligibility') || userMsg.includes('cutoff') || userMsg.includes('merit') || userMsg.includes('register') || userMsg.includes('intake') || userMsg.includes('seat')) {
    reply = `🎓 <b>Admissions at SSBT COET</b><br>
• <b>BE (UG):</b> Via DTE Maharashtra CAP rounds (JEE/MH-CET score)<br>
• <b>MBA/MCA:</b> Via MAH-MBA-CET / MAH-MCA-CET<br>
• <b>B.Pharm:</b> Via DTE CAP rounds<br>
• <b>Ph.D:</b> Contact research cell at college directly<br>
• Institute-Level Admission also available for vacant seats<br>
• Documents: 10th & 12th marksheets, TC, Aadhaar, caste certificate, passport photos<br>
• <b>Intake:</b> Computer: 180 | Civil: 120 | E&TC: 120 | Mechanical: 120 | Electrical: 60 | Chemical: 60 | Bio-Tech: 60 | MBA: 60 | MCA: 60 | B.Pharm: 100<br>
• 🌐 <a href="https://www.sscoetjalgaon.ac.in/admission-committee/" target="_blank">Admission details →</a>`;
  }
  // === FEES & SCHOLARSHIPS ===
  else if (userMsg.includes('fee') || userMsg.includes('fees') || userMsg.includes('tuition') || userMsg.includes('cost') || userMsg.includes('scholarship') || userMsg.includes('financial') || userMsg.includes('installment') || userMsg.includes('fra')) {
    reply = `💰 <b>Fee & Scholarship Info</b><br>
• Fee structure is regulated by FRA (Fee Regulation Authority), Maharashtra<br>
• View exact fees: <a href="https://www.sscoetjalgaon.ac.in/fra-fee-structure/" target="_blank">FRA Fee Structure →</a><br>
• <b>Scholarships available:</b><br>
&nbsp;&nbsp;✓ Government merit scholarships<br>
&nbsp;&nbsp;✓ EBC (Economic Backward Class)<br>
&nbsp;&nbsp;✓ SC/ST/OBC freeship<br>
&nbsp;&nbsp;✓ Minority scholarships<br>
&nbsp;&nbsp;✓ Freeship card holders<br>
• AICTE Fellowship Schemes also available<br>
• 📋 <a href="https://www.sscoetjalgaon.ac.in/scholarships/" target="_blank">Scholarship details →</a>`;
  }
  // === LIBRARY ===
  else if (userMsg.includes('library') || userMsg.includes('book') || userMsg.includes('journal') || userMsg.includes('borrow') || userMsg.includes('reading') || userMsg.includes('resource') || userMsg.includes('catalogue') || userMsg.includes('e-lib')) {
    reply = `📚 <b>SSBT Central Library</b><br>
• Large collection of books, journals & e-resources<br>
• Separate reading rooms for students & staff<br>
• Digital catalogue & OPAC access<br>
• E-library & online database subscriptions<br>
• <b>Collections:</b> 50,000+ books, 150+ journals (print + online)<br>
• <b>E-Resources:</b> IEEE, ASME, DELNET, N-LIST, Shodhganga<br>
• Located centrally between the main academic blocks<br>
• Open: 8:00 AM - 10:00 PM (Exam days: 24 Hours)<br>
• 🌐 <a href="https://www.sscoetjalgaon.ac.in/central-library/" target="_blank">Library details →</a>`;
  }
  // === HOSTEL ===
  else if (userMsg.includes('hostel') || userMsg.includes('room') || userMsg.includes('mess') || userMsg.includes('warden') || userMsg.includes('accommodation') || userMsg.includes('stay') || userMsg.includes('dormitory')) {
    reply = `🏠 <b>Hostel Facilities at SSBT</b><br>
• <b>Boys Hostel:</b> Hostel No. 1 & 2 (on campus, east side)<br>
&nbsp;&nbsp;✓ 500+ capacity | Rooms: Single, Double, Triple sharing<br>
• <b>Girls Hostel:</b> Separate block (south-west area of campus)<br>
&nbsp;&nbsp;✓ 300+ capacity | Rooms: Single, Double sharing<br>
• <b>Facilities:</b> Mess, Wi-Fi, 24hr security, common room, TV, Indoor games<br>
• Canteen & Dining Hall near Boys Hostel<br>
• Laundry service available<br>
• <a href="https://www.sscoetjalgaon.ac.in/boys-hostel/" target="_blank">Boys Hostel →</a> | <a href="https://www.sscoetjalgaon.ac.in/girls-hostel/" target="_blank">Girls Hostel →</a>`;
  }
  // === PLACEMENTS ===
  else if (userMsg.includes('placement') || userMsg.includes('job') || userMsg.includes('company') || userMsg.includes('salary') || userMsg.includes('recruit') || userMsg.includes('internship') || userMsg.includes('career') || userMsg.includes('interview') || userMsg.includes('tpo') || userMsg.includes('package') || userMsg.includes('offer')) {
    reply = `💼 <b>Training & Placements</b><br>
• Active T&P Cell with dedicated placement officer<br>
• <b>Top Recruiters:</b><br>
&nbsp;&nbsp;✓ TCS | Infosys | Wipro | L&T | Capgemini | IBM | Tech Mahindra<br>
&nbsp;&nbsp;✓ Accenture | Cognizant | HCL | Deloitte | Amazon | Google<br>
• <b>Pre-placement Training:</b><br>
&nbsp;&nbsp;✓ Aptitude tests | GD | Technical interviews | Soft skills<br>
• Internship Cell for 3rd year students<br>
• Industry–Institute Interface Cell (IIC) active<br>
• <b>Placement Statistics:</b> 80-85% students placed annually<br>
• Contact TPO: placement@sscoetjalgaon.ac.in`;
  }
  // === EXAMS ===
  else if (userMsg.includes('exam') || userMsg.includes('result') || userMsg.includes('grade') || userMsg.includes('marks') || userMsg.includes('timetable') || userMsg.includes('schedule') || userMsg.includes('revaluation') || userMsg.includes('hall ticket') || userMsg.includes('sppu') || userMsg.includes('nmu') || userMsg.includes('backlog') || userMsg.includes('supplementary')) {
    reply = `📝 <b>Examination Info</b><br>
• Affiliated to <b>NMU (North Maharashtra University Jalgaon)</b><br>
• <b>Exam Schedule:</b><br>
&nbsp;&nbsp;✓ Odd sem exams: November - December<br>
&nbsp;&nbsp;✓ Even sem exams: April - May<br>
• Hall tickets available via college portal 7 days prior<br>
• Results declared on NMU website<br>
• Revaluation/photocopy: apply within 15 days of result<br>
• Supplementary exams for backlog subjects<br>
• For exam issues contact: Exam Cell, Admin Block`;
  }
  // === SPORTS ===
  else if (userMsg.includes('sport') || userMsg.includes('sports') || userMsg.includes('gym') || userMsg.includes('gymnasium') || userMsg.includes('yoga') || userMsg.includes('football') || userMsg.includes('basketball') || userMsg.includes('volleyball') || userMsg.includes('ground') || userMsg.includes('fitness') || userMsg.includes('athletic') || userMsg.includes('track') || userMsg.includes('handball') || userMsg.includes('badminton') || userMsg.includes('cricket')) {
    reply = `⚽ <b>Sports & Fitness Facilities</b><br>
• <b>Outdoor Facilities:</b><br>
&nbsp;&nbsp;✓ 300m Athletics Track (400m standard)<br>
&nbsp;&nbsp;✓ Football Ground (full size)<br>
&nbsp;&nbsp;✓ Basketball Court (2 courts)<br>
&nbsp;&nbsp;✓ Volleyball Court | Handball Court | Kabaddi Court<br>
&nbsp;&nbsp;✓ Cricket Ground | Tennis Court<br>
• <b>Indoor Facilities:</b><br>
&nbsp;&nbsp;✓ Gymnasium & Yoga Center<br>
&nbsp;&nbsp;✓ Badminton Court | Table Tennis<br>
&nbsp;&nbsp;✓ Chess | Carrom<br>
• Sports quota available in admissions<br>
• Annual sports meet: "SSBT SPARDHA"<br>
• <a href="https://www.sscoetjalgaon.ac.in/sports-facilities/" target="_blank">Sports details →</a>`;
  }
  // === TRANSPORT ===
  else if (userMsg.includes('transport') || userMsg.includes('bus') || userMsg.includes('route') || userMsg.includes('shuttle') || userMsg.includes('pickup') || userMsg.includes('drop') || userMsg.includes('travel') || userMsg.includes('commute')) {
    reply = `🚌 <b>Transport Facility</b><br>
• SSBT runs college buses on multiple routes covering Jalgaon city and nearby areas<br>
• <b>Coverage Areas:</b><br>
&nbsp;&nbsp;✓ Jalgaon City (all major areas)<br>
&nbsp;&nbsp;✓ Bhusawal | Yaval | Faizpur | Chopda<br>
&nbsp;&nbsp;✓ Nandurbar Road | Jamner<br>
• Monthly bus pass available at Transport Office<br>
• Pickup/drop at major stops within Jalgaon district<br>
• GPS tracking available in buses<br>
• For routes & timings: <a href="https://www.sscoetjalgaon.ac.in/transport-facility/" target="_blank">Transport details →</a>`;
  }
  // === CONTACT ===
  else if (userMsg.includes('contact') || userMsg.includes('phone') || userMsg.includes('address') || userMsg.includes('email') || userMsg.includes('reach') || userMsg.includes('location') || userMsg.includes('helpline')) {
    reply = `📞 <b>SSBT Contact Information</b><br>
• <b>Phone:</b> 0257-225 8393 / 8394 / 8395<br>
• <b>Fax:</b> 0257-225 8396<br>
• <b>Email:</b> info@sscoetjalgaon.ac.in<br>
• <b>Address:</b> PO Box 94, Bambhori, Jalgaon, Maharashtra 425001<br>
• <b>Website:</b> <a href="https://www.sscoetjalgaon.ac.in" target="_blank">sscoetjalgaon.ac.in</a><br>
• <b>Admission Enquiry:</b> <a href="https://www.sscoetjalgaon.ac.in/admission-enquiry/" target="_blank">Enquiry Form →</a><br>
• Located on National Highway No. 6 (towards Jalgaon city)`;
  }
  // === WIFI/INTERNET ===
  else if (userMsg.includes('wifi') || userMsg.includes('wi-fi') || userMsg.includes('internet') || userMsg.includes('network') || userMsg.includes('connectivity') || userMsg.includes('ict') || userMsg.includes('computer')) {
    reply = `📶 <b>Internet & Wi-Fi / Computer Center</b><br>
• Campus-wide Wi-Fi (ICT infrastructure)<br>
• Available in classrooms, labs, library & hostels<br>
• Login using your student credentials<br>
• <b>Computer Center:</b><br>
&nbsp;&nbsp;✓ 600+ computers<br>
&nbsp;&nbsp;✓ High-speed internet (100 Mbps)<br>
&nbsp;&nbsp;✓ Licensed software<br>
• <b>Software Labs:</b> MATLAB, AutoCAD, SolidWorks, Oracle, etc.<br>
• <a href="https://www.sscoetjalgaon.ac.in/internet-and-wifi-facility/" target="_blank">ICT facility details →</a>`;
  }
  // === MEDICAL ===
  else if (userMsg.includes('medical') || userMsg.includes('health') || userMsg.includes('doctor') || userMsg.includes('hospital') || userMsg.includes('clinic') || userMsg.includes('first aid') || userMsg.includes('medicine')) {
    reply = `🏥 <b>Medical Facility</b><br>
• On-campus medical facility with doctor & nurse<br>
• First aid and basic healthcare available<br>
• Tie-up with nearby hospitals for emergencies<br>
• Health check-up camps organized periodically<br>
• Emergency contact available through Admin Office<br>
• Ambulance service available for campus emergencies<br>
• <a href="https://www.sscoetjalgaon.ac.in/medical-facility/" target="_blank">Medical facility →</a>`;
  }
  // === ABOUT/DEPARTMENTS ===
  else if (userMsg.includes('department') || userMsg.includes('about') || userMsg.includes('college') || userMsg.includes('course') || userMsg.includes('program') || userMsg.includes('engineering')) {
    reply = `🏛️ <b>About SSBT COET</b><br>
• <b>Established:</b> 1983 (Shrama Sadhana Bombay Trust)<br>
• <b>NAAC Accreditation:</b> 'A' Grade (3rd Cycle)<br>
• <b>AICTE Approved</b> | <b>NBA Accredited</b> (Civil, Computer, E&TC, Mechanical)<br>
• <b>Affiliation:</b> NMU Jalgaon (formerly North Maharashtra University)<br>
• <b>Departments (UG):</b><br>
&nbsp;&nbsp;✓ Civil Engineering (120 seats)<br>
&nbsp;&nbsp;✓ Computer Engineering (180 seats)<br>
&nbsp;&nbsp;✓ Electrical Engineering (60 seats)<br>
&nbsp;&nbsp;✓ E&TC Engineering (120 seats)<br>
&nbsp;&nbsp;✓ Mechanical Engineering (120 seats)<br>
&nbsp;&nbsp;✓ Chemical Engineering (60 seats)<br>
&nbsp;&nbsp;✓ Bio-Technology (60 seats)<br>
• <b>Departments (PG):</b> MBA (60), MCA (60), M.Tech (18), B.Pharm (100)<br>
• <b>Research:</b> Ph.D programs in all engineering disciplines<br>
• 🌐 <a href="https://www.sscoetjalgaon.ac.in" target="_blank">Website →</a>`;
  }
  // === FACULTY ===
  else if (userMsg.includes('faculty') || userMsg.includes('teacher') || userMsg.includes('professor') || userMsg.includes('principal') || userMsg.includes('staff') || userMsg.includes('lecturer')) {
    reply = `👨‍🏫 <b>Faculty at SSBT COET</b><br>
• <b>Principal:</b> Dr. G. K. Patnaik (Ph.D., M.E (CSE))<br>
• <b>Faculty Count:</b> 200+ experienced professors<br>
• <b>Qualifications:</b> Most faculty hold Ph.D from IITs, NITs, IISc<br>
• <b>Departments with Expert Faculty:</b><br>
&nbsp;&nbsp;✓ Computer: 25+ faculty <br>
&nbsp;&nbsp;✓ Civil: 15+ faculty (Structural, Environmental)<br>
&nbsp;&nbsp;✓ Mechanical: 20+ faculty (Thermal, Design)<br>
&nbsp;&nbsp;✓ E&TC: 18+ faculty (VLSI, Communication)<br>
&nbsp;&nbsp;✓ Electrical: 12+ faculty (Power Systems, Drives)<br>
• Regular faculty development programs<br>
• Guest lectures by industry experts`;
  }
  // === INFRASTRUCTURE ===
  else if (userMsg.includes('infrastructure') || userMsg.includes('building') || userMsg.includes('campus') || userMsg.includes('lab') || userMsg.includes('workshop') || userMsg.includes('classroom')) {
    reply = `🏗️ <b>Infrastructure & Campus</b><br>
• <b>Campus Area:</b> 50+ acres (Bambhori, Jalgaon)<br>
• <b>Academic Blocks:</b> Separate blocks for each department<br>
• <b>Classrooms:</b> 50+ well-ventilated classrooms with LCD projectors<br>
• <b>Laboratories:</b> 30+ well-equipped labs<br>
• <b>Workshops:</b> Mechanical workshop with modern machinery<br>
• <b>Seminar Halls:</b> 3 state-of-the-art seminar halls (200-500 capacity)<br>
• <b>Auditorium:</b> 1000+ capacity main auditorium<br>
• <b>Cafeteria:</b> Multi-cuisine food court<br>
• <b>Bank & ATM:</b> Bank of Maharashtra ATM at entrance<br>
• <b>Green Campus:</b> 50% campus area with gardens & trees`;
  }
  // === RESEARCH ===
  else if (userMsg.includes('research') || userMsg.includes('phd') || userMsg.includes('project') || userMsg.includes('publication') || userMsg.includes('paper') || userMsg.includes('conference') || userMsg.includes('journal')) {
    reply = `🔬 <b>Research & Development</b><br>
• <b>Research Cell:</b> Active R&D cell for faculty & students<br>
• <b>Ph.D Programs:</b> Recognized research center for all engineering branches<br>
• <b>Publications:</b> 500+ research papers in peer-reviewed journals<br>
• <b>Patents:</b> Multiple patents filed by faculty & students<br>
• <b>Funded Projects:</b> DST, AICTE, TEQIP funded projects<br>
• <b>Conferences:</b> National & International conferences organized<br>
• <b>Collaborations:</b> IITs, NITs, and industry partnerships<br>
• <b>Student Research:</b> Students encouraged for undergraduate research<br>
• 📚 <a href="https://www.sscoetjalgaon.ac.in/research/" target="_blank">Research details →</a>`;
  }
  // === STUDENT ACTIVITIES ===
  else if (userMsg.includes('student') || userMsg.includes('activity') || userMsg.includes('club') || userMsg.includes('event') || userMsg.includes('cultural') || userMsg.includes('technical') || userMsg.includes('club') || userMsg.includes('festival')) {
    reply = `🎉 <b>Student Activities & Clubs</b><br>
• <b>Technical Clubs:</b><br>
&nbsp;&nbsp;✓ CSI Student Chapter | ISTE Student Chapter<br>
&nbsp;&nbsp;✓ Code Club | Robotics Club | Innovation Club<br>
• <b>Cultural Festivals:</b><br>
&nbsp;&nbsp;✓ "UTSAV" - Annual Cultural Festival<br>
&nbsp;&nbsp;✓ "TECHNOZ" - Technical Festival<br>
• <b>Sports:</b> Annual Sports Meet "SPARDHA"<br>
• <b>NSS:</b> National Service Scheme unit active<br>
• <b>Student Council:</b> Class representatives & student council<br>
• <b>Workshops:</b> Regular technical & soft skill workshops<br>
• <b>Guest Lectures:</b> Industry experts & eminent personalities`;
  }
  // === ALUMNI ===
  else if (userMsg.includes('alumni') || userMsg.includes('alumnus') || userMsg.includes('passed out') || userMsg.includes('graduate') || userMsg.includes('ex-student')) {
    reply = `🎓 <b>SSBT Alumni</b><br>
• <b>Alumni Network:</b> 10,000+ passed out students<br>
• <b>Notable Alumni:</b> Placed in top companies globally<br>
• <b>Entrepreneurs:</b> Many successful startup founders<br>
• <b>Higher Studies:</b> Alumni pursuing MS/Ph.D abroad (USA, UK, Australia)<br>
• <b>Alumni Meet:</b> Annual alumni meet organized<br>
• <b>Mentorship:</b> Alumni guide current students<br>
• LinkedIn: SSBT COET Alumni Association`;
  }
  // === ANTI-RAGGING ===
  else if (userMsg.includes('ragging') || userMsg.includes('anti') || userMsg.includes('harassment') || userMsg.includes('safety') || userMsg.includes('security')) {
    reply = `🛡️ <b>Anti-Ragging & Safety</b><br>
• <b>Zero Tolerance:</b> Strict anti-ragging policy<br>
• <b>Anti-Ragging Committee:</b> Dedicated committee for complaints<br>
• <b>Helpline:</b> 24/7 helpline for students<br>
• <b>Security:</b> 24/7 security guards on campus<br>
• <b>CCTV:</b> Campus under CCTV surveillance<br>
• <b>Women's Grievance Cell:</b> Separate cell for women safety<br>
• <b>Counseling:</b> Student counselor available<br>
• <b>Online Complaint:</b> Anonymous ragging complaints via college portal<br>
• 📞 Helpline: 1800-180-5522 (Toll Free)`;
  }
  // === NAVIGATION/MAP ===
  else if (userMsg.includes('navigate') || userMsg.includes('direction') || userMsg.includes('route to') || userMsg.includes('map') || userMsg.includes('building') || userMsg.includes('where is') || userMsg.includes('find')) {
    reply = `🗺️ <b>Campus Navigation</b><br>
• Switch to the <b>Navigation tab</b> to explore the SSBT campus map<br>
• Get step-by-step directions between any two locations<br>
• Click on map pins to see building details<br>
• <b>Key Locations:</b><br>
&nbsp;&nbsp;✓ Entrance Gate (from NH-6)<br>
&nbsp;&nbsp;✓ Main Buliding Block (Civil/Computer/E&TC)<br>
&nbsp;&nbsp;✓ Mechanical Department<br>
&nbsp;&nbsp;✓ Admin Block & MBA<br>
&nbsp;&nbsp;✓ Pharmacy Institute<br>
&nbsp;&nbsp;✓ Electrical & MCA<br>
&nbsp;&nbsp;✓ Boys Hostel (1 & 2) | Girls Hostel<br>
&nbsp;&nbsp;✓ Football Ground | Basketball Court<br>
&nbsp;&nbsp;✓ Library | Canteen | Cafeteria`;
  }

  res.json({ reply });
});



app.listen(5000, () => {
  console.log('Server running on port 5000');
});