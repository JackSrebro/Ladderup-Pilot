/* Ladder Up listings — Will County + SW suburbs pilot.
   Every row was checked against its source page on the date in `checked`.
   null means the source does not publish that value. */
window.LADDER_DATA = {
  updated: "2026-12-21",
  region: "Will County + southwest suburbs",
  /* Public sign-up form (Google Form). Leave "" to use the built-in waitlist. */
  signupForm: "https://docs.google.com/forms/d/e/1FAIpQLSdQe1j7_XIkkeYRCO91B2UxG5dtcokpOR0wqA_sxu9343R5eA/viewform",
  /* Google Form question IDs (entry.<id>) used to send dashboard sign-ups to the form */
  signupFields: { name: 480697194, email: 480831727, zip: 2036656934, stage: 1427098453 },

  /* apply: where a student starts an application (null = no online application right now; see applyNote)
     sponsor (academies): "open" = anyone can enroll, "sponsored" = must be on a fire department */
  programs: [
    {"id":"harper-emt","apply":null,"applyNote":"Spring 2027 applications are closed. Watch the program page for the next window.","type":"emt","name":"Emergency Medical Technician Certificate","provider":"Harper College","city":"Palatine","lat":42.114,"lng":-88.043,"cost":null,"costNote":"Tuition not listed on the program page. Not eligible for financial aid.","length":"9 credit hours in three modules (EMS 111, 112, 113)","schedule":"Limited enrollment. Taught at Northwest Community Hospital.","status":"check","statusNote":"The Spring 2027 application window closed Dec 18, 2026. The next window isn't posted yet.","reqs":"Age 18, high school diploma or GED, 2.0 Harper GPA, EMS 111 prerequisite and health requirements","contact":"(847) 925-6700","url":"https://www.harpercollege.edu/academics/public-service/emergency-medical-services/emt.php","checked":"2026-12-21"},
    {"id":"harper-pm","apply":"https://harpercollege.my.site.com/apply/","applyNote":"Apply to Harper, schedule the EMT validation exam, then get the paramedic application after you pass.","type":"medic","name":"Paramedic Certificate","provider":"Harper College + Northwest Community Healthcare EMS","city":"Palatine","lat":42.114,"lng":-88.043,"cost":null,"costNote":"Tuition not listed on the program page.","length":"39 credit hours over two semesters, fall through spring","schedule":"Starts each fall. Classroom, lab, hospital and field clinicals.","status":"check","statusNote":"The fall 2026 window (Mar 2–Jun 8) is closed. The next window isn't posted yet.","reqs":"Age 18, current EMT or AEMT license, AHA CPR card, 75% or higher on the EMT validation exam","contact":"(847) 925-6700","url":"https://www.harpercollege.edu/academics/public-service/emergency-medical-services/paramedic.php","checked":"2026-12-21"},
    {"id":"cod-emt","apply":"https://cod.elluciancrmrecruit.com/Apply/","applyNote":"Apply to COD ($20 fee), then complete the EMT registration requirements, including the background check.","type":"emt","name":"Emergency Medical Technician (FIRE 2271)","provider":"College of DuPage","city":"Glen Ellyn","lat":41.866,"lng":-88.065,"cost":null,"costNote":"Tuition is listed per section in the class schedule. About $200 extra for the access code if not bought at the bookstore.","length":"10 credits, at least 180 hours","schedule":"Offered each semester. Find sections under Fire Science 2271.","status":"check","statusNote":"Spring 2027 registration is closed. Background checks completed as of Nov 24, 2026 apply to Summer 2027. Contact Brian Baudek (baudekb@cod.edu) about open seats or the interest list.","reqs":"Age 18, high school diploma or equivalent by the exam date, reading/writing placement, background check, health insurance and health requirements","contact":"(630) 942-2107","url":"https://www.cod.edu/academics/areas/fire/emt/","checked":"2026-12-21"},
    {"id":"cod-pm","apply":null,"applyNote":"Each partner hospital has its own application packet and $25 fee.","type":"medic","name":"Paramedic Program","provider":"College of DuPage + partner hospitals (Advocate Good Samaritan, Edward, Loyola, Northwestern Central DuPage)","city":"Glen Ellyn","lat":41.866,"lng":-88.065,"cost":null,"costNote":"Tuition not listed. $25 fee per partner application.","length":"Set by each partner hospital program","schedule":"Each partner sets its own dates and class times.","status":"check","statusNote":"All four 2027 application windows are closed. Check back for the next cycle.","reqs":"Entrance exam and interview. Anatomy and physiology preferred. In-district applicants get priority.","contact":"(630) 942-2800","url":"https://www.cod.edu/academics/areas/fire/paramedic-program.html","checked":"2026-12-21"},
    {"id":"triton-emt","apply":"https://triton.elluciancrmrecruit.com/Apply","applyNote":"Apply through Triton's online application, then register for EMS 131.","type":"emt","name":"Emergency Medical Technician Certificate","provider":"Triton College","city":"River Grove","lat":41.928,"lng":-87.839,"cost":null,"costNote":"8 credit hours at Triton's tuition rate.","length":"One semester (EMS 131, 8 credits)","schedule":"See the course schedule.","status":"open","statusNote":"Credit course. Apply to Triton, then register for EMS 131.","reqs":"EMS 131 prerequisite, with a B or better required in the course","contact":"Vince Pesavento · vincentpesavento@triton.edu · (708) 456-0300","url":"https://www.triton.edu/academics/degrees-and-programs/emergency-medicine/emergency-medical-tech-cert.html","checked":"2026-12-21"},
    {"id":"oakton-emt","apply":"https://oakton.my.site.com/OnlineApp/TX_SiteLogin?startURL=%2FOnlineApp%2FTargetX_Portal__PB","applyNote":"Apply to Oakton online, then register for the EMT course.","type":"emt","name":"Emergency Medical Technician - Basic Certificate","provider":"Oakton College","city":"Des Plaines","lat":42.047,"lng":-87.886,"cost":null,"costNote":"8 credit hours at Oakton's tuition rate.","length":"One semester, 8 credit hours","schedule":"See the course schedule.","status":"open","statusNote":"Credit course.","reqs":"Health records for clinicals: physical, TB test, immunizations and flu vaccine","contact":"Aref Abdellatif · aabdellatif@oakton.edu · (847) 376-7890","url":"https://catalog.oakton.edu/career-programs-pathways/fire-science-technology/emergency-medical-technician--basic-certificate/","checked":"2026-12-21"},
    {"id":"oakton-pm","apply":"https://www.oakton.edu/_pdfs/applications/2026-algh-paramedic-program-application-process-information-packet.pdf","applyNote":"Apply through a partner hospital program. The Lutheran General packet is linked.","type":"medic","name":"Emergency Medical Technician - Paramedic Certificate","provider":"Oakton College + Advocate Lutheran General / Saint Francis","city":"Des Plaines","lat":42.047,"lng":-87.886,"cost":null,"costNote":"24 credit hours at Oakton's tuition rate.","length":"24 credit hours, with clinicals at area hospitals","schedule":"Set by the partner hospital program.","status":"check","statusNote":"Admission runs through the partner hospitals. Confirm the next application window.","reqs":"Set by the partner hospital (EMT license required)","contact":"Michael Doocy · mdoocy@oakton.edu · (847) 376-7887","url":"https://catalog.oakton.edu/career-programs-pathways/fire-science-technology/emergency-medical-technician--paramedic-certificate/","checked":"2026-12-21"},
    {"id":"clc-emt","apply":"https://clcadmissions.my.site.com/application/TX_SiteLogin?startURL=%2Fapplication%2FTargetX_Portal__PB","applyNote":"Apply to CLC, then register for EMT 111 through the hosting site.","type":"emt","name":"Emergency Medical Technician - Basic Certificate","provider":"College of Lake County","city":"Grayslake","lat":42.352,"lng":-88.055,"cost":null,"costNote":"Tuition not listed. Not eligible for federal financial aid.","length":"One semester","schedule":"Day and evening classes at area hospitals and fire departments.","status":"open","statusNote":"Registration is handled by the hosting site.","reqs":"EMT 111 prerequisites","contact":"(847) 543-2142","url":"https://clcillinois.coursedog.com/programs/21EM","checked":"2026-12-21"},
    {"id":"clc-pm","apply":"https://www.advocatehealth.com/-/media/Project/Health-System-Enterprise/AdvocateHealthCom/advocatehealth/documents/education/paramedic_application.pdf","applyNote":"Fill out the Advocate Condell paramedic application and enroll at CLC.","type":"medic","name":"EMT - Paramedic Certificate","provider":"College of Lake County + Advocate Condell","city":"Grayslake","lat":42.352,"lng":-88.055,"cost":null,"costNote":"Tuition not listed. Not eligible for federal financial aid.","length":"Three semesters, 32–36 credit hours","schedule":"Day and evening options. The Advocate Condell paramedic class is dual-enrolled with CLC.","status":"check","statusNote":"The posted application is for the 2026–2027 class. Confirm the next class with the Advocate Condell EMS Office at (847) 990-5309.","reqs":"Illinois EMT-B or EMT-I license","contact":"(847) 543-2142","url":"https://clcillinois.coursedog.com/programs/21EP","checked":"2026-12-21"},
    {"id":"mcc-emt","apply":"https://www.mchenry.edu/apply/","applyNote":"Apply to MCC, then register for the EMT certificate courses.","type":"emt","name":"Emergency Medical Technician Certificate","provider":"McHenry County College","city":"Crystal Lake","lat":42.231,"lng":-88.332,"cost":2303,"costNote":"In-district program total ($1,432.50 tuition plus $870.50 other costs). Out-of-district: $5,239.70.","length":"16 weeks, 10 credit hours","schedule":"See the course schedule.","status":"open","statusNote":"Apply to MCC, then register.","reqs":"Must meet the EMS physical expectations","contact":"(815) 479-7511","url":"https://www.mchenry.edu/emtambulance","checked":"2026-12-21","costOut":5240},
    {"id":"mcc-pm","apply":"https://www.mchenry.edu/ems/application.html","applyNote":"Apply on MCC's Paramedic Program application page when the window opens.","type":"medic","name":"Emergency Medical Technician - Paramedic Certificate","provider":"McHenry County College","city":"Crystal Lake","lat":42.231,"lng":-88.332,"cost":7404,"costNote":"In-district program total ($5,443.50 tuition plus $1,960.50 other costs). Out-of-district: $18,563.46.","length":"48 weeks, 38 credit hours","schedule":"Cohort program.","status":"check","statusNote":"The next application window isn't posted yet. The last one ran Mar 1–Apr 3, 2026.","reqs":"Must meet the EMS physical expectations","contact":"(815) 479-7511","url":"https://www.mchenry.edu/paramedic/index.html","checked":"2026-12-21","costOut":18563},
    {"id":"wcc-emt","apply":"https://www.waubonsee.edu/admissions/how-enroll/enrollment-steps/new-student-application","applyNote":"Submit Waubonsee's New Student Application, then register.","type":"emt","name":"Emergency Medical Technician - Basic","provider":"Waubonsee Community College","city":"Sugar Grove","lat":41.774,"lng":-88.44,"cost":null,"costNote":"Tuition not listed. About $255–$320 in extra fees.","length":"One course","schedule":"Strict enrollment caps.","status":"open","statusNote":"Apply to Waubonsee, then register.","reqs":"English placement; 18+ and HS diploma/GED to test; TB test, background check, drug screen and AHA BLS for clinicals","contact":"(630) 870-3910 · HPPS@waubonsee.edu","url":"https://www.waubonsee.edu/node/5696","checked":"2026-12-21"},
    {"id":"wcc-pm","apply":"https://www.waubonsee.edu/media/9429","applyNote":"Use the EMT-P application packet, available each June.","type":"medic","name":"EMT - Paramedic (Certificate or AAS)","provider":"Waubonsee Community College + Northwestern Medicine Delnor","city":"Sugar Grove","lat":41.774,"lng":-88.44,"cost":null,"costNote":"Tuition not listed.","length":"12 months, starting each January","schedule":"One cohort a year, courses in sequence.","status":"check","statusNote":"Applications open each June for the next January cohort.","reqs":"EMT-B license, transcripts, entrance exam (75% or higher), immunizations, background check, drug screen, BLS","contact":"Kenneth Snow · kenneth.snow@nm.org · (630) 938-8461","url":"https://www.waubonsee.edu/node/23256","checked":"2026-12-21"},
    {"id":"ecc-emt","apply":"https://elginedu.my.site.com/admissions/s/login/SelfRegister","applyNote":"Apply to ECC online, then register for EMT.","type":"emt","name":"Emergency Medical Technician (Basic Vocational Specialist Certificate)","provider":"Elgin Community College","city":"Elgin","lat":42.038,"lng":-88.261,"cost":null,"costNote":"8 credits at ECC's tuition rate. Use ECC's tuition calculator.","length":"One 8-credit course","schedule":"Fall and spring only, not summer.","status":"open","statusNote":"Apply to ECC, then register.","reqs":"Not listed on the program page","contact":"(847) 214-7385 · admissions@elgin.edu","url":"https://elgin.edu/areas-of-study/emergency-medical-technician/","checked":"2026-12-21"},
    {"id":"ecc-pm","apply":"https://elginedu.my.site.com/admissions/s/login/SelfRegister","applyNote":"Apply to ECC, then complete the paramedic entrance steps.","type":"medic","name":"EMT - Paramedic (Basic Vocational Specialist Certificate)","provider":"Elgin Community College","city":"Elgin","lat":42.038,"lng":-88.261,"cost":null,"costNote":"Charged per credit hour.","length":"See program page","schedule":"Fall and spring.","status":"check","statusNote":"Confirm the next start with the program coordinator.","reqs":"EMT-B first, 18+, HS diploma or GED, background check, drug test and entrance exams","contact":"(847) 886-5398 · rtwobulls@elgin.edu","url":"https://elgin.edu/areas-of-study/emt-paramedic/","checked":"2026-12-21"},
    {"id":"loyola-pm","apply":null,"applyNote":"Contact the EMS education office for the application.","type":"medic","name":"Paramedic Academy","provider":"Loyola University Medical Center (with College of DuPage)","city":"Maywood","lat":41.879,"lng":-87.843,"cost":null,"costNote":"Billed at College of DuPage in-district tuition for 32 credits, plus a lab fee.","length":"11 months. The 2027 class runs Jan 5–Dec 3, 2027.","schedule":"Class on Tuesdays, Wednesdays and every other Thursday, plus clinical and field internship hours.","status":"check","statusNote":"About 20% of applicants are accepted. Contact the program about the next class.","reqs":"18+, Illinois EMT license, BLS card, A&P and medical terminology, employer letter, two recommendations, entrance exams and interview","contact":"(888) 584-7888","url":"https://www.loyolamedicine.org/ems/resources/class-descriptions-info/paramedic-academy","checked":"2026-12-21"},
    {"id":"wcc-fire","apply":"https://www.waubonsee.edu/admissions/how-enroll/enrollment-steps/new-student-application","applyNote":"Apply to Waubonsee, then meet with an advisor to plan the course sequence.","type":"academy","name":"Firefighter Certificate (Basic Operations Firefighter)","provider":"Waubonsee Community College","city":"Sugar Grove","lat":41.774,"lng":-88.44,"cost":null,"costNote":"Charged per credit hour. 16 credit hours.","length":"About 4 months, 16 credit hours","schedule":"Some fire science courses have strict enrollment caps.","status":"open","statusNote":"Covers Basic Operations Firefighter Modules A, B and C plus Hazmat Operations.","reqs":"C or better in each course. Non-rostered students need a physician-signed medical waiver, respirator questionnaire, health insurance and a liability release.","contact":"(630) 870-3900 · HPPS@waubonsee.edu","url":"https://www.waubonsee.edu/programs-courses/programs-subject/public-and-human-services/fire-science/firefighter","checked":"2026-12-21","sponsor":"open"},
    {"id":"sc-emt","apply":null,"applyNote":"The next EMT class isn't posted yet. Call the EMS office.","type":"emt","name":"EMT-Basic","provider":"Silver Cross Hospital EMS System","city":"New Lenox","lat":41.524,"lng":-87.94,"cost":2000,"costNote":"Includes books and materials","length":"Oct 27, 2026 – May 4, 2027","schedule":"Tue & Thu, 5–9 PM","status":"check","statusNote":"The Oct 27, 2026 class is underway and ends May 4, 2027. The next class isn't posted yet.","reqs":"Not listed on the class page.","contact":"(815) 300-1100","url":"https://www.silvercross.org/silver-cross-ems-system/paramedic-and-emt-class/","checked":"2026-12-21"},
    {"id":"sc-pm","apply":null,"applyNote":"Applications for the 2027 class are full.","type":"medic","name":"Paramedic","provider":"Silver Cross Hospital EMS System","city":"New Lenox","lat":41.524,"lng":-87.94,"cost":null,"costNote":"Tuition not published","length":"Jan 11, 2027 – Nov 10, 2027","schedule":"Mon, Wed, Fri, 9 AM–2 PM","status":"full","statusNote":"The 2027 class is full.","reqs":"Listed in the 2027 application packet.","contact":"jgray@silvercross.org","url":"https://www.silvercross.org/silver-cross-ems-system/paramedic-and-emt-class/","checked":"2026-12-21"},
    {"id":"mv-emt","apply":"https://www.morainevalley.edu/admissions/apply-now/","applyNote":"Apply to Moraine Valley, then register for EMS-101","type":"emt","name":"EMT Certificate (EMS-101)","provider":"Moraine Valley Community College","city":"Palos Hills","lat":41.702,"lng":-87.83,"cost":1680,"costOut":3710,"costNote":"In-district tuition. All-in estimate up to $2,958 (out-of-district $6,668) with books, uniform, background check, drug test and CPR.","length":"One semester, 8 credit hours, 50 clinical hours","schedule":"See the semester course schedule","status":"open","statusNote":"Apply to the college, then register for the class.","reqs":"Age 18+, HS diploma, drug screen, background check, immunizations, lift 50 lb","contact":null,"url":"https://www.morainevalley.edu/program/emergency-medical-technician/","checked":"2026-12-21"},
    {"id":"mv-pm","apply":"https://www.morainevalley.edu/admissions/apply-now/","applyNote":"Apply to Moraine Valley, then follow the paramedic admission steps","type":"medic","name":"Paramedic Certificate / EMS A.A.S.","provider":"Moraine Valley Community College","city":"Palos Hills","lat":41.702,"lng":-87.83,"cost":null,"costNote":"Charged per credit hour. The paramedic certificate is 40 credit hours.","length":"The A.A.S. takes about two years","schedule":"See catalog","status":"open","statusNote":"The program meets IDPH paramedic licensure requirements.","reqs":"EMS-101 (EMT) first","contact":null,"url":"https://www.morainevalley.edu/program/emergency-medical-services/","checked":"2026-12-21"},
    {"id":"psc-emt","apply":"https://www.prairiestate.edu/apply-and-aid/admissions/default.html","applyNote":"Apply to Prairie State, then register for EMS 101.","type":"emt","name":"EMT Certificate (EMS 101)","provider":"Prairie State College","city":"Chicago Heights","lat":41.505,"lng":-87.64,"cost":null,"costNote":"7 credit hours at the college's tuition rate","length":"One course, 7 credits","schedule":"See course schedule","status":"open","statusNote":"Credit course.","reqs":"Must be 18 or older to take the licensure exam.","contact":"(708) 709-2941","url":"https://www.prairiestate.edu/academics/public-service-and-education/emt.html","checked":"2026-12-21"},
    {"id":"psc-pm","apply":"https://www.prairiestate.edu/apply-and-aid/admissions/default.html","applyNote":"Apply to Prairie State. The program runs with Region VII hospitals.","type":"medic","name":"Paramedic Certificate","provider":"Prairie State College + Region VII EMS","city":"Chicago Heights","lat":41.505,"lng":-87.64,"cost":5952,"costNote":"Published total cost if finished on schedule.","length":"18 months, 31 credits","schedule":"See program page","status":"open","statusNote":"Run with Region VII resource hospitals.","reqs":"HS diploma, age 18+","contact":"(708) 709-2941","url":"https://www.prairiestate.edu/academics/public-service-and-education/paramedic.html","checked":"2026-12-21"},
    {"id":"ssc-emt","apply":null,"applyNote":"Apply through South Suburban College admissions, or call (708) 596-2000 ext. 2258.","type":"emt","name":"EMT-Basic Certificate","provider":"South Suburban College","city":"South Holland","lat":41.6,"lng":-87.62,"cost":null,"costNote":"Not eligible for financial aid, but grants may be available.","length":"One fast-paced course plus 48 clinical hours","schedule":"Starts in spring, summer or fall","status":"open","statusNote":"Credit course.","reqs":"Age 18+, HS diploma, placement into RDG 082 / ENG 098, health insurance, immunizations","contact":"(708) 596-2000 ext. 2258","url":"https://www.ssc.edu/academics/programs-of-study/allied-health-careers/emergency-medical-technician/","checked":"2026-12-21"},
    {"id":"ssc-pm","apply":null,"applyNote":"Admission goes through a sponsoring south Cook County EMS agency. Call (708) 915-6900.","type":"medic","name":"EMS Paramedic A.A.S. / Advanced Certificate","provider":"South Suburban College + Ingalls (Region VII)","city":"South Holland","lat":41.6,"lng":-87.62,"cost":null,"costNote":"Tuition not published on program page","length":"See program page","schedule":"See program page","status":"open","statusNote":"Admission goes through a sponsoring south Cook County EMS agency.","reqs":"Illinois EMT-B license, age 18+, 6 months' experience preferred","contact":"(708) 915-6900","url":"https://www.ssc.edu/academics/programs-of-study/allied-health-careers/emergency-medical-services/","checked":"2026-12-21"},
    {"id":"jjc-emt","apply":null,"applyNote":"Call (815) 280-2356 or email cdeboer@jjc.edu for a faculty advisor appointment.","type":"emt","name":"EMT-Basic (EMS 200)","provider":"Joliet Junior College","city":"Joliet","lat":41.505,"lng":-88.18,"cost":null,"costNote":"Not listed on JJC's EMS page","length":"One semester, after the EMS 101 prerequisite","schedule":"See the class schedule or ask a faculty advisor.","status":"check","statusNote":"Meet with a JJC faculty advisor before you enroll. Dates and cost aren't posted on the program page.","reqs":"EMS 101 (Emergency Medical Responder) first. See an advisor for the other requirements.","contact":"cdeboer@jjc.edu · (815) 280-2356","url":"https://jjc.edu/choose-your-path/health-public-safety-human-services/emergency-medical-services-emsfire-science","checked":"2026-12-21"},
    {"id":"jjc-pm","apply":"https://forms.cloud.microsoft/r/Ti2vHr1pc6","applyNote":"The form works only during application periods (Apr 1–30 and Sep 1–30). You need a JJC student account first.","type":"medic","name":"Paramedic (with Morris Hospital)","provider":"Joliet Junior College + Morris Hospital","city":"Joliet","lat":41.505,"lng":-88.18,"cost":null,"costNote":"Not listed on JJC's EMS page","length":"About 12 months, starts each August","schedule":"Taught by Morris Hospital EMS instructors on JJC's main campus","status":"check","statusNote":"The next application window is Apr 1–30, 2027, for a fall start.","reqs":"Illinois EMT license. JJC EMS students and graduates get preference points.","contact":"cdeboer@jjc.edu · (815) 280-2356","url":"https://jjc.edu/choose-your-path/health-public-safety-human-services/emergency-medical-services-emsfire-science","checked":"2026-12-21"},
    {"id":"jjc-fire","apply":"https://forms.cloud.microsoft/r/6qC7CrRHCv","applyNote":"The form works only during application periods (Apr 1–30 and Sep 1–30). You need a JJC student account first.","type":"academy","sponsor":null,"name":"JJC Fire Academy (Basic Operations Firefighter)","provider":"Joliet Junior College","city":"Joliet","lat":41.505,"lng":-88.18,"cost":null,"costNote":"Not listed on the program page","length":"Not listed on the program page","schedule":"Fall and spring starts","status":"check","statusNote":"The next application window is Apr 1–30, 2027, for a fall start.","reqs":"Not listed on the program page. Meet with a faculty advisor before you enroll.","contact":"Michelle Francoeur · michelle.francoeur@jjc.edu · (815) 280-2356","url":"https://jjc.edu/choose-your-path/health-public-safety-human-services/fire-scienceems","checked":"2026-12-21"},
    {"id":"rfa-emt","apply":"https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370","applyNote":"Register on the online form. Questions: (815) 372-4042.","type":"emt","name":"EMT-Basic","provider":"Romeoville Fire Academy","city":"Romeoville","lat":41.655,"lng":-88.1,"cost":2100,"costNote":"Published course price. Full payment is due by the first night of class.","length":"About 5 months","schedule":"2027 classes: Jan 4–Jun 7 and Jun 14–Nov 17","status":"open","statusNote":"2027 classes meet Mon and Wed, 6–10 PM.","reqs":"Age 18, high school diploma or GED, valid Illinois driver's license, U.S. citizenship, BLS Provider CPR card, and MMR, hepatitis B and TB records (no vaccine exemptions)","contact":"(815) 372-4042","url":"https://romeoville.org/734/Emergency-Medical-Technician-EMT-B","checked":"2026-12-21"},
    {"id":"firstfive-emt","apply":null,"applyNote":"First Five's website was unavailable on Dec 21, 2026, so sign-up isn't possible online right now.","type":"emt","name":"EMT Academy","provider":"First Five","city":"Schiller Park","lat":41.9535,"lng":-87.8727,"cost":2100,"costNote":"Paid in full at sign-up; the $100 pre-application counts toward it. Includes lab supplies and online course access. Book, uniform, and the NREMT fee are extra.","length":"8 weeks","schedule":"Hybrid: online lessons and Zoom reviews (6–10 PM), plus four in-person practical days (9 AM–6 PM) at the Four Points Sheraton Chicago O'Hare, 10249 W. Irving Park Rd.","status":"check","statusNote":"The October 2026 class ended Dec 6. First Five's website was unavailable on Dec 21, 2026, and the next class isn't confirmed.","reqs":"Age 18 (17 with parental approval), high school diploma or GED, read and write English, meet the technology requirements, and finish the prerequisite lessons.","contact":null,"url":"https://firstfiveems.com/emtacademy/","checked":"2026-12-21"},
    {"id":"rfa-bof","apply":"https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370","applyNote":"Use the online registration form. Self-pay students register by phone at (815) 372-4042.","type":"academy","sponsor":"open","name":"Basic Operations Firefighter Academy","provider":"Romeoville Fire Academy","city":"Romeoville","lat":41.655,"lng":-88.1,"cost":4200,"costNote":"Published course price","length":"Full-time: about 9 weeks. Part-time: about 5 months","schedule":"Full-time: Mon–Fri, 8 AM–5 PM. Part-time: Mon and Thu 6–10 PM plus Sat 8 AM–5 PM (at Tinley Park FD), or Tue and Thu 6–10 PM plus Sat 8 AM–5 PM","status":"open","statusNote":"2027 sessions start Jan 4, Jan 23 (part-time), Feb 22, Apr 12, Jul 10 (part-time), Aug 2 and Oct 11.","reqs":"Not listed on the course page. Ask the academy.","contact":"(815) 372-4042","url":"https://romeoville.org/697/Basic-Operations-Firefighter-Academy","checked":"2026-12-21"},
    {"id":"mv-fire","costEst":true,"apply":"https://www.morainevalley.edu/admissions/apply-now/","applyNote":"Apply to Moraine Valley, then turn in the Fire Academy application at office B-150 by noon on Jan 11, 2027.","type":"academy","sponsor":"open","name":"Fire Academy Certificate","provider":"Moraine Valley Community College","city":"Palos Hills","lat":41.702,"lng":-87.83,"cost":3696,"costOut":8162,"costNote":"Ladder Up estimate: 22 credit hours at $168 each in-district ($371 out-of-district). Books and fees are extra.","length":"10 weeks full-time, then an internship the next semester (16+ hours a week)","schedule":"Mon–Fri, 7:30 AM–4:30 PM. Spring (Feb–May) and fall (Aug–Nov)","status":"open","statusNote":"Spring 2027 applications are due by noon on Jan 11, 2027.","reqs":"EMT or Paramedic license (or a passed NREMT), 2.0 GPA, and placement into MTH-095 and COM-101. Paramedics are ranked first, then EMTs; district residents come first in each group.","contact":"(708) 974-4300","url":"https://www.morainevalley.edu/program/fire-academy-certifiate/","checked":"2026-12-21"},
    {"id":"cod-fire","apply":"https://cod.elluciancrmrecruit.com/Apply/","applyNote":"Apply to College of DuPage for credit classes.","type":"academy","sponsor":"open","name":"Basic Operations Fire Academy","provider":"College of DuPage","city":"Glen Ellyn","lat":41.84,"lng":-88.07,"cost":null,"costNote":"Charged per credit hour. Part of the 24-credit Fire Fighter Certificate.","length":"16-week semester, 3 modules","schedule":"Fall and spring semesters","status":"open","statusNote":"Open to students who aren't on a fire department.","reqs":"Not listed. See the program page.","contact":"baudekb@cod.edu · (630) 942-2107","url":"https://cod.edu/academics/areas/fire/index.html","checked":"2026-12-21"},
    {"id":"psc-fire","apply":"https://www.prairiestate.edu/apply-and-aid/admissions/default.html","applyNote":"Show proof of fire department affiliation, then apply to Prairie State.","type":"academy","sponsor":"sponsored","name":"Basic Firefighter Operations Certificate","provider":"Prairie State College","city":"Chicago Heights","lat":41.505,"lng":-87.64,"cost":null,"costNote":"10 credit hours at the college's tuition rate","length":"2 courses, 10 credits","schedule":"See program page","status":"open","statusNote":"Fire department members only.","reqs":"Current affiliation with a fire department","contact":"samccain@prairiestate.edu","url":"https://www.prairiestate.edu/academics/public-service-and-education/basic-firefighter-operations.html","checked":"2026-12-21"},
    {"id":"triton-fire","apply":"https://www.triton.edu/apply","applyNote":"Apply to Triton College.","type":"academy","sponsor":"sponsored","name":"Basic Operations Firefighter Certificate","provider":"Triton College","city":"River Grove","lat":41.92,"lng":-87.84,"cost":null,"costNote":"14 credit hours at the college's tuition rate","length":"Two semesters (fall + spring), 14 credits","schedule":"See catalog","status":"open","statusNote":"State certification requires being on a fire department's roster.","reqs":"Placement testing and a C or better in each FIR course.","contact":"williamjustiz@triton.edu","url":"https://triton.smartcatalogiq.com/en/2026-2027/triton-college-catalog/applied-science-programs/fire-science/basic-operations-firefighter-certificate","checked":"2026-12-21"},
    {"id":"nipsta-bof","apply":"https://secure.rec1.com/IL/nipsta-il/catalog","applyNote":"Your department registers you.","type":"academy","sponsor":"sponsored","name":"Basic Operations Firefighter Academy (320 Hours)","provider":"NIPSTA","city":"Glenview","lat":42.08,"lng":-87.82,"cost":null,"costNote":"Billed to the sponsoring department","length":"9 weeks, 320 hours","schedule":"Mon–Fri, 8 AM–5:30 PM","status":"open","statusNote":"2027 sessions are Jan 18–Mar 19, Apr 5–Jun 4, Jul 5–Sep 3 and Oct 4–Dec 3. No independent students are being accepted right now.","reqs":"Must be employed or engaged by a fire department. No independent students.","contact":"fireacademy@nipsta.org · (847) 998-8090","url":"https://www.nipsta.org/177/Basic-Firefighter-Academy","checked":"2026-12-21"},
    {"id":"harper-bof","apply":"https://www.harpercollege.edu/apply/","applyNote":"Apply to Harper, then meet the academy admission requirements.","type":"academy","sponsor":"open","name":"Basic Operations Firefighter Academy","provider":"Harper College","city":"Palatine","lat":42.08,"lng":-88.07,"cost":null,"costNote":"Charged per credit hour (FIS 110, 111, 112 and 132).","length":"9 weeks","schedule":"Limited-enrollment cohorts","status":"check","statusNote":"Only Fall 2026 is posted, so ask about the next start. Department-sponsored candidates must verify their fire department affiliation.","reqs":"Sponsored students: on a department roster. Others: CPAT card, CPR card and medical clearance.","contact":null,"url":"https://www.harpercollege.edu/academics/public-service/fire-science/basic-operations-firefighter-certificate.php","checked":"2026-12-21"},
    {"id":"ecc-bof","apply":"https://elgin.edu/admissions/apply/","applyNote":"Apply to ECC. Sponsored students also turn in the BOF Sponsorship Form.","type":"academy","sponsor":"open","name":"Basic Operations Firefighter","provider":"Elgin Community College","city":"Burlington","lat":42.05,"lng":-88.55,"cost":null,"costNote":"Use ECC's online tuition calculator.","length":"See program page","schedule":"See program page","status":"open","statusNote":"Approved by the Office of the State Fire Marshal.","reqs":"Illinois driver's license, background check, drug test, physical, and NFPA-compliant gear and SCBA.","contact":"rtwobulls@elgin.edu","url":"https://elgin.edu/areas-of-study/basic-operations-firefighter/","checked":"2026-12-21"},
    {"id":"ifsi-bof","apply":"https://www.fsi.illinois.edu/academy/enrollment.cfm","applyNote":"Your department enrolls you (Chief's PIN required).","type":"academy","sponsor":"sponsored","name":"Firefighter Academy (7-Week Residential)","provider":"Illinois Fire Service Institute","city":"Champaign","lat":40.09,"lng":-88.24,"cost":null,"costNote":"Tuition covers 13 courses, a helmet, textbooks and certification fees. Ask your department for the cost.","length":"7 weeks","schedule":"Residential academy","status":"open","statusNote":"Your Fire Chief must approve enrollment.","reqs":"Department sponsorship and OSFM number","contact":null,"url":"https://www.fsi.illinois.edu/academy/enrollment.cfm","checked":"2026-12-21"},
    {"id":"christ-emt","apply":null,"applyNote":"Call the EMS Academy at (708) 684-5993 to ask about open seats or the next class.","type":"emt","name":"EMT Course","provider":"Advocate Christ Medical Center EMS Academy","city":"Oak Lawn","lat":41.702,"lng":-87.756,"cost":1650,"costNote":"Covers books, uniform shirt, CPR class, background check, lab fees and instruction. The required health assessment is about $200 extra. A $500 non-refundable deposit is due at registration.","length":"Jan 11 – Jun 1, 2027","schedule":"Mon and Wed, 9 AM–2 PM, plus some Fridays","status":"check","statusNote":"Registration for the Jan 11, 2027 class was due Dec 16, 2026. Seats are limited.","reqs":"State photo ID, high school or GED transcript, immunization record, background check, and a health assessment with a drug screen and TB test","contact":"Jennifer Verhaeren · Jennifer.Verhaeren@advocatehealth.org · (708) 684-3799","url":"https://regionviiems.com/advocate-christ-emss/","checked":"2026-12-21"},
    {"id":"christ-pm","apply":null,"applyNote":"The next application will be posted on the program page in March 2027.","type":"medic","name":"Paramedic Education Program","provider":"Advocate Christ Medical Center EMS Academy","city":"Oak Lawn","lat":41.702,"lng":-87.756,"cost":null,"costNote":"Tuition not listed on the program page.","length":"August 2027 – May 2028","schedule":"See the application when it's posted.","status":"check","statusNote":"Applications for the August 2027 class will be posted in March 2027.","reqs":"Listed in the application packet.","contact":"Linda Abrahamson · Linda.Abrahamson@advocatehealth.org · (708) 684-5957","url":"https://regionviiems.com/advocate-christ-emss/","checked":"2026-12-21"},
    {"id":"elburn-emt","apply":null,"applyNote":"The 2027 application isn't posted yet. The last one was returned to HR Operations Manager Pam Hall at phall@elburnfire.gov.","type":"emt","name":"EMT-B Class","provider":"Elburn & Countryside Fire Protection District","city":"Elburn","lat":41.892,"lng":-88.472,"cost":1500,"costNote":"Tuition for the 2026 class.","length":"About 3 months (the 2026 class ran Aug 10–Nov 13)","schedule":"Annual class. In 2026 it met Mon, Wed and Fri, 8 AM–noon.","status":"check","statusNote":"The 2026 class has ended. The district runs this class every year, and 2027 dates aren't posted yet.","reqs":"Age 17½ or older to attend, high school diploma or GED to take the national exam, 10-panel drug test and criminal background check","contact":"Pam Hall · phall@elburnfire.gov","url":"https://www.elburnfire.gov/content/emtb","checked":"2026-12-21"}
  ],

  /* Departments. status: open | rolling | closed | unknown.
     lastTest: most recent full-time entry-level testing round found. nextTest: a date the department announced.
     The page projects the next round two years after lastTest when nothing is announced. */
  /* about: union, timeOff (shift schedule and time off), area, residents (population served), staff; null = not published. sources = pages read. */
  /* runs: stations and total calls (runs) per year from "Chicagoland FD Run Totals" by Tyler Tobolt; null = not reported. */
  runsSource: { name:"Chicagoland FD Run Totals (compiled by Tyler Tobolt)", url:"https://docs.google.com/spreadsheets/d/e/2PACX-1vSAXia7gzf0Lx-i_lCwaV7E0cekB0kMJ6IZWOZwPhRKvDwYBy0iQ9gCwF-eflcDCi2Ge_mqFgjlovDw/pubhtml" },
  departments: [
    { id:"lockport", name:"Lockport Township FPD", city:"Lockport", lat:41.585, lng:-88.11, address:"19623 W. Renwick Rd, Lockport", site:"https://www.lockportfire.org", jobs:null, runs:{stations:6, calls:{"2023":11532, "2024":11450, "2025":11611}}, about:{"union": "IAFF Local 1544", "timeOff": null, "area": "Lockport, Crest Hill, parts of Romeoville and nearby unincorporated Will County.", "residents": "About 85,000 (district job posting, 2025).", "staff": null, "sources": ["https://www.lockportfire.org/iaff-local-1544", "https://www.lockportfire.org/fire-stations", "https://www.lockportfire.org", "https://theblueline.com/findAJob/view/26074"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2023-03-01", "label": "Applications closed Mar 1, and the written exam was Mar 12.", "source": "https://www.lockportfire.org/post/we-re-hiring"}, note:"Not accepting applications right now." },
    {"id":"homer","name":"Homer Township FPD","city":"Homer Glen / Lockport","lat":41.605,"lng":-87.99,"address":"16050 S. Cedar Rd, Lockport","site":"https://www.homerfire.org","jobs":null,"runs":{"stations":3,"calls":{"2023":2056,"2024":2123,"2025":null}},"about":{"union":"Homer Township Professional Firefighters Local 4223","timeOff":"Three shifts, each supervised by a Battalion Chief.","area":null,"residents":null,"staff":"32 full-time Firefighter/Paramedics, plus a Fire Chief, Deputy Chief and 3 Battalion Chiefs.","sources":["https://homerfire.specialdistrict.org/district-overview","https://homerfire.specialdistrict.org/frequently-asked-questions","https://homerglenil.org/DocumentCenter/View/2790/2017-Homer-Twnshp-Fire-District-Annual-Report"],"checked":"2026-11-09"},"status":"closed","lastTest":{"date":"2026-06-26","label":"Applications closed Jun 26. The hiring list was posted Aug 3.","source":"https://www.homerfire.org/fire-fighter-eligibility-list"},"note":"Its ongoing Public Safety Testing posting was no longer listed on Dec 21, 2026."},
    { id:"newlenox", name:"New Lenox FPD", city:"New Lenox", lat:41.51, lng:-87.97, address:null, site:null, jobs:"https://www.publicsafetytesting.com/career-path/positions/firefighter?preselected_position=1345", runs:{stations:4, calls:{"2023":5185, "2024":5611, "2025":6050}}, about:{"union": null, "timeOff": null, "area": "About 36 square miles in and around New Lenox.", "residents": "More than 50,000 (2025).", "staff": "59 on payroll, 56 of them full-time (2018).", "sources": ["https://patch.com/illinois/newlenox/new-lenox-fire-referendum-10-things-know", "https://senatorhastings.com/news/11-latest-news/444-hastings-meets-with-new-lenox-fire-protection-district-on-recruitment-and-emergency-response-needs"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2026-12-04", "label": "Firefighter/Paramedic or EMT testing through Public Safety Testing closed Dec 4, 2026. The 2027 starting salary was $79,488.", "source": "https://www.publicsafetytesting.com/departments/New-Lenox-FPD/firefighter-paramedic-emt"}, note:"The last testing round closed Dec 4, 2026. No new posting found." },
    { id:"frankfort", name:"Frankfort FPD", city:"Frankfort", lat:41.497, lng:-87.855, address:"333 W. Nebraska, Frankfort", site:"https://www.frankfortfire.org", jobs:"https://candidates.nationaltestingnetwork.com/#/jobs/3214", runs:{stations:5, calls:{"2023":5587, "2024":5608, "2025":5846}}, about:{"union": "Frankfort Firefighters Local 4338 (2017 source)", "timeOff": null, "area": "About 42 square miles: Frankfort, Frankfort Square, Green Garden and parts of Mokena.", "residents": "About 43,000.", "staff": "70 members.", "sources": ["https://www.frankfortfire.org/new-page-2", "https://fwrnews.com/2026/06/12/this-is-a-community-fire-district-frankfort-fire-opens-its-doors-to-residents/", "https://patch.com/illinois/frankfort/union-asks-frankfort-fire-trustee-resign"], "checked": "2026-11-09"}, status:"open", lastTest:{"date": "2025-10-03", "label": "Applications closed Oct 3. The hiring list runs through 2027.", "source": "https://www.frankfortfire.org/employment"}, note:"Firefighter/Paramedic testing through National Testing Network. Applications close Jan 8, 2027." },
    { id:"mokena", name:"Mokena FPD", city:"Mokena", lat:41.53, lng:-87.87, address:"19853 S. Wolf Rd, Mokena", site:"https://www.mokenafire.org", jobs:null, runs:{stations:3, calls:{"2023":3042, "2024":3164, "2025":3270}}, about:{"union": null, "timeOff": null, "area": "12.5 square miles: parts of Mokena, Frankfort, Homer Glen and Orland Park.", "residents": "About 20,500.", "staff": "37 members (line and administrative).", "sources": ["https://www.mokenafire.org"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2026-05-29", "label": "Applications closed May 29.", "source": "https://nationaltestingnetwork.com/publicsafetyjobs/fullJobDetails.cfm?agentid=1708&jobid=2&agencyjobid=3384"}, note:"Tests through National Testing Network." },
    { id:"manhattan", name:"Manhattan FPD (Incl. Former Peotone FPD)", city:"Manhattan / Peotone", lat:41.42, lng:-87.99, address:null, site:"https://manhattanfire.org", jobs:"https://manhattanfire.org/employment/", runs:{stations:3, calls:{"2023":2293, "2024":2734, "2025":2733}}, about:{"union": "IAFF Local 4991", "timeOff": "Crews work 12- and 24-hour shifts.", "area": "About 145 square miles: Manhattan, Peotone and Manhattan, Jackson, Peotone, Will, Green Garden and Wilton Townships.", "residents": null, "staff": "28 full-time Firefighter/Paramedics and 25 part-time firefighters.", "sources": ["https://manhattanfire.org/", "https://manhattanfire.org/district-info/", "https://manhattanfire.org/faqs/"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2025-07-15", "label": "Applications closed Jul 15, and the written exam was Aug 6.", "source": "https://manhattanfire.org/news/manhattan-fire-protection-district-accepting-applications/"}, note:"Peotone FPD consolidated into Manhattan FPD after the November 2022 referendum." },
    { id:"plainfield", name:"Plainfield FPD", city:"Plainfield", lat:41.63, lng:-88.2, address:"23748 W. 135th St, Plainfield", site:"https://www.plainfieldfpd.org", jobs:"https://www.plainfieldfpd.org/fire-fighter-paramedic-employment", runs:{stations:4, calls:{"2023":5635, "2024":5680, "2025":6281}}, about:{"union": "Plainfield Firefighters Local 4560", "timeOff": "24 on, 48 off, with 9 Kelly days a year. Vacation starts at 5 days after one year and reaches 15 days at 20 years, plus 96 holiday hours a year and 12 sick hours a month (contract through 2027).", "area": "54 square miles: the Plainfield area and unincorporated parts of Will and Kendall Counties.", "residents": "About 60,000.", "staff": null, "sources": ["https://www.plainfieldfpd.org/fire-fighter-paramedic-employment", "https://www.plainfieldfpd.org/general-faq"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2026-07-31", "label": "The testing deadline was Jul 31. The hiring list was approved Oct 14.", "source": "https://www.plainfieldfpd.org/fire-fighter-paramedic-employment"}, note:"Plans to hire 5 in early 2027. Starting pay is $75,296.79, rising to $109,657.47 by year 7." },
    { id:"bolingbrook", name:"Bolingbrook Fire Department", city:"Bolingbrook", lat:41.7, lng:-88.07, address:null, site:"https://www.bolingbrook.com/fire", jobs:null, runs:{stations:5, calls:{"2023":8826, "2024":9347, "2025":9323}}, about:{"union": null, "timeOff": null, "area": "The Village of Bolingbrook.", "residents": "73,922 in the Village of Bolingbrook (2020 Census).", "staff": "94 full-time sworn personnel (Jan 2025).", "sources": ["https://www.bolingbrook.gov/fire_history", "https://en.wikipedia.org/wiki/Bolingbrook,_Illinois"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2025-08-31", "label": "Applications were open Jul 14 to Aug 31. The hiring list is good for two years.", "source": "https://nationaltestingnetwork.com/publicsafetyjobs/fullJobDetails.cfm?agentid=1635&jobid=2&agencyjobid=3179"}, note:"Tests through National Testing Network." },
    { id:"romeoville", name:"Romeoville Fire Department", city:"Romeoville", lat:41.64, lng:-88.09, address:null, site:null, jobs:"https://www.romeoville.org/135/Employment-Opportunities", runs:{stations:3, calls:{"2023":3903, "2024":4039, "2025":4326}}, about:{"union": null, "timeOff": "A Kelly day every 14th shift, plus comp time. New hires start with 106 hours of vacation a year (up to about 322 with tenure), 132 hours of sick time (up to 180) and up to 48 hours of personal time.", "area": "The Village of Romeoville.", "residents": "39,863 in the Village of Romeoville (2020 Census).", "staff": "36 sworn members across three fire stations (2026 job posting).", "sources": ["https://www.romeoville.org/1470/Career-Opportunities---Fire-Department", "https://en.wikipedia.org/wiki/Romeoville,_Illinois", "https://www.theblueline.com/findAJob/view/39976"], "checked": "2026-11-10"}, status:"closed", lastTest:{"date": "2026-11-13", "label": "Registration opened Oct 14 and closed at midnight Nov 13, 2026. The orientation and written exam are Nov 18.", "source": "https://www.theblueline.com/findAJob/view/39976"}, note:"The last Firefighter/Paramedic registration closed Nov 13, 2026. Fire department: (815) 886-7227." },
    { id:"lemont", name:"Lemont FPD", city:"Lemont", lat:41.67, lng:-87.99, address:null, site:"https://www.lemontfire.com", jobs:"https://www.lemontfire.com/employment-opportunities/", runs:{stations:4, calls:{"2023":4323, "2024":4324, "2025":4124}}, about:{"union": null, "timeOff": "24-hour shifts on three rotations (Black, Red and Gold).", "area": "26.4 square miles: Lemont, Lemont Township and parts of Darien, Palos Park and Woodridge.", "residents": "About 32,000.", "staff": "54 sworn firefighters and officers, plus 10 civilian staff (2025).", "sources": ["https://www.lemontfire.com/wp-content/uploads/pdf/2025-LFPD-annual-report-FINAL.pdf"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2026-08-28", "label": "Applications closed Aug 28.", "source": "https://www.lemontfire.com/employment-opportunities/"}, note:"No positions open right now." },
    { id:"eastjoliet", name:"East Joliet FPD", city:"Joliet", lat:41.52, lng:-88.05, address:null, site:"https://ejfpd.specialdistrict.org", jobs:"https://www.publicsafetytesting.com/career-path/positions/firefighter?preselected_position=1315", runs:{stations:2, calls:{"2023":2270, "2024":2490, "2025":2484}}, about:{"union": "IAFF Local 3775", "timeOff": null, "area": "Unincorporated Joliet Township around the City of Joliet.", "residents": "About 18,000 (district job posting, 2025).", "staff": "The district's website lists 8 full-time and 17 part-time or paid-on-call members.", "sources": ["https://ejfpd.specialdistrict.org/east-joliet-firefighters-local-3775", "https://ejfpd.specialdistrict.org/full-time-564c71f", "https://ejfpd.specialdistrict.org/part-time-paid-on-call", "https://ejfpd.specialdistrict.org/history", "https://theblueline.com/findAJob/view/30218"], "checked": "2026-11-09"}, status:"rolling", note:"The agency pays the test fee. Eligibility list set every two years." },
    { id:"joliet", name:"Joliet Fire Department", city:"Joliet", lat:41.525, lng:-88.08, address:null, site:"https://fire.joliet.gov/Home", jobs:"https://www.joliet.gov/government/departments/fire-department/about-us/recruitment", runs:{stations:9, calls:{"2023":23082, "2024":23909, "2025":24084}}, about:{"union": "Union department (local number not listed on its website)", "timeOff": "Three rotating 24-hour shifts (A, B and C).", "area": "65 square miles (City of Joliet).", "residents": "150,489 (2023 Census estimate).", "staff": "223 sworn and 4 civilian personnel.", "sources": ["https://fire.joliet.gov/About-Us", "https://fire.joliet.gov/files/sharedassets/fire/v/1/documents/2025-annual-report.pdf"], "checked": "2026-11-09"}, status:"closed", lastTest:null, nextTest:{"date": "2027-09-01", "label": "Fall 2027", "basis": "announced", "source": "https://www.joliet.gov/government/departments/fire-department/about-us/recruitment"}, note:"The current hiring list expires Mar 18, 2028." },
    { id:"orland", name:"Orland FPD", city:"Orland Park", lat:41.61, lng:-87.87, address:"9790 W. 151st St, Orland Park", site:"https://www.orlandfire.org", jobs:"https://www.orlandfire.org/firefighter-testing", runs:{stations:6, calls:{"2023":12739, "2024":12422, "2025":12916}}, about:{"union": "IAFF Local 2754", "timeOff": null, "area": "33 square miles: Orland Park, Orland Hills and unincorporated Orland Township.", "residents": "About 75,000.", "staff": "More than 111 suppression personnel and 50 support staff.", "sources": ["https://www.orlandfire.org/district-unions", "https://www.orlandfire.org/ofpd-history"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2025-10-20", "label": "Applications closed Oct 20.", "source": "https://www.orlandfire.org/firefighter-testing"}, nextTest:{"date": "2028-02-01", "label": "February 2028", "basis": "announced", "source": "https://www.orlandfire.org/firefighter-testing"}, note:"Last posted starting pay: $80,947." },
    { id:"tinley", name:"Tinley Park Fire Department", city:"Tinley Park", lat:41.575, lng:-87.79, address:"17355 S. 68th Ct, Tinley Park", site:"https://www.tinleypark.org/fire", jobs:"https://www.tinleypark.org/government/departments/human_resources/employment_opportunities.php", runs:{stations:4, calls:{"2023":null, "2024":11166, "2025":12610}}, about:{"union": null, "timeOff": null, "area": "The Village of Tinley Park.", "residents": "55,971 in the Village of Tinley Park (2020 Census).", "staff": "More than 125 personnel, with 15 on duty each shift. Ambulance transport is contracted to Kurtz Ambulance Service.", "sources": ["https://www.tinleypark.org/government/departments/fire_department/index.php", "https://en.wikipedia.org/wiki/Tinley_Park,_Illinois"], "checked": "2026-11-09"}, status:"unknown", note:"" },
    { id:"palosheights", name:"Palos Heights FPD", city:"Palos Heights", lat:41.67, lng:-87.8, address:null, site:null, jobs:"https://www.applytoserve.com/Application.aspx?ID=817", runs:{stations:2, calls:{"2023":2488, "2024":2713, "2025":2745}}, about:{"union": null, "timeOff": "7 shift days of paid time off the first year, up to 26 days at full seniority.", "area": "Palos Heights.", "residents": "11,819.", "staff": "21 sworn personnel.", "sources": ["https://www.applytoserve.com/Application.aspx?ID=817"], "checked": "2026-11-09"}, status:"closed", note:"The last Firefighter/Paramedic round closed Nov 20, 2026.", lastTest:{"date":"2026-11-20","label":"Firefighter/Paramedic applications closed Nov 20, 2026, at 4 PM. The written exam is Dec 1–3, 2026.","source":"https://www.applytoserve.com/Application.aspx?ID=817"} },
    { id:"northpalos", name:"North Palos FPD", city:"Palos Hills", lat:41.7, lng:-87.82, address:null, site:null, jobs:"https://www.publicsafetytesting.com/career-path/positions/firefighter?preselected_position=1285", runs:{stations:3, calls:{"2023":6123, "2024":6636, "2025":6891}}, about:{"union": "IAFF Local 4323", "timeOff": "14 paid days off a year. Each shift staffs 4 members per station, with a Battalion Chief at Station 1.", "area": "14 square miles: Palos Hills, Worth, and parts of Hickory Hills and Palos Heights.", "residents": "About 30,000.", "staff": "27 full-time union members on the district website; its testing posting lists 35 full-time staff.", "sources": ["https://northpalosfpd.org/", "https://www.publicsafetytesting.com/departments/north-palos-FPD/NPFPD-FFPM"], "checked": "2026-11-09"}, status:"unknown", note:"Its ongoing Public Safety Testing posting was no longer listed on Nov 24, 2026." },
    {"id":"manteno","name":"Manteno Community FPD","city":"Manteno","lat":41.25,"lng":-87.83,"address":null,"site":null,"jobs":"https://www.applytoserve.com/Application.aspx?ID=826","runs":{"stations":2,"calls":{"2023":null,"2024":3454,"2025":3452}},"about":{"union":null,"timeOff":null,"area":"The Manteno area.","residents":"About 12,500 (2015).","staff":"20 full-time and 10 paid-on-call members (2015).","sources":["https://www.theblueline.com/findAJob/view/32524","https://robinkelly.house.gov/media-center/press-releases/federal-grant-boost-manteno-fire-district-staff"],"checked":"2026-11-09"},"status":"open","note":"Open until filled. Starting pay is $73,777 effective Jan 1, 2027."},
    {"id":"troy","name":"Troy FPD","city":"Shorewood","lat":41.52,"lng":-88.2,"address":null,"site":null,"jobs":"https://www.applytoserve.com/Application.aspx?ID=832","runs":{"stations":2,"calls":{"2023":3554,"2024":3771,"2025":3534}},"about":{"union":"IAFF Local 4909","timeOff":"Three vacation shifts after 6 months, plus personal days, sick leave and 96 hours of holiday pay.","area":"18 square miles: Shorewood and Troy Township (2022).","residents":"About 28,000 (2022).","staff":"36 full-time employees and 20 part-time positions (2022).","sources":["https://www.applytoserve.com/Application.aspx?ID=832","https://www.shawlocal.com/the-herald-news/news/2022/06/01/troy-voters-face-4-million-question"],"checked":"2026-12-21"},"status":"open","lastTest":{"date":"2024-10-09","label":"Applications closed Oct 9, and the written exam was the week of Nov 4.","source":"https://theblueline.com/findAJob/view/24754"},"note":"Firefighter/Paramedic applications are due Jan 8, 2027, at 4:00 PM. Starting pay is $75,322."},
    { id:"channahon", name:"Channahon FPD", city:"Channahon", lat:41.43, lng:-88.22, address:null, site:null, jobs:null, runs:{stations:2, calls:{"2023":1672, "2024":1971, "2025":1985}}, about:{"union": null, "timeOff": null, "area": null, "residents": "13,383 in the Village of Channahon (2020 Census).", "staff": null, "sources": ["https://en.wikipedia.org/wiki/Channahon,_Illinois"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2025-04-18", "label": "Applications closed Apr 18, and the written exam was May 14.", "source": "https://iosolutions.com/product/channahon-il-firefighter-paramedic-job-application-2/"}, note:"Tests through I/O Solutions." },
    { id:"crete", name:"Crete Township FPD", city:"Crete", lat:41.44, lng:-87.63, address:null, site:"https://cretetwpfire.com", jobs:"https://cretetwpfire.com/careers/", runs:{stations:3, calls:{"2023":1533, "2024":1523, "2025":1715}}, about:{"union": null, "timeOff": null, "area": "30 square miles in northeastern Will County.", "residents": "Just under 10,000.", "staff": "5 full-time contract members, 18 part-time members and 12 paid-on-call members.", "sources": ["https://cretetwpfire.com/", "https://cretetwpfire.com/staff-and-personnel/"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2023-02-22", "label": "Applications closed Feb 22, and the test was Mar 11.", "source": "https://theblueline.com/findAJob/view/17806"}, note:"Application form on its careers page." },
    { id:"monee", name:"Monee FPD", city:"Monee", lat:41.42, lng:-87.74, address:null, site:null, jobs:null, runs:{stations:2, calls:{"2023":2060, "2024":2015, "2025":2069}}, about:{"union": null, "timeOff": "24 hours on, 48 hours off.", "area": "36 square miles.", "residents": "About 8,500.", "staff": "7 personnel on duty each day.", "sources": ["https://southwestregionalpublishing.com/2024/10/16/cool-stuff-at-the-monee-fire-department-open-house/", "https://theblueline.com/findAJob/view/25644"], "checked": "2026-11-09"}, status:"unknown", note:"Website not yet verified." },
    { id:"wilmington", name:"Wilmington FPD", city:"Wilmington", lat:41.31, lng:-88.15, address:null, site:null, jobs:null, runs:{stations:2, calls:{"2023":2066, "2024":2426, "2025":2640}}, about:{"union": null, "timeOff": "12-hour shifts (7 a.m. to 7 p.m. and 7 p.m. to 7 a.m.) with 6 crew members each, backed by paid-on-call members.", "area": "104 square miles: Wilmington and Florence, Wilmington and Wesley Townships.", "residents": "About 15,000.", "staff": null, "sources": ["https://www.wilmingtonfire.org/about-us/", "https://www.wilmingtonfire.org/"], "checked": "2026-11-09"}, status:"closed", lastTest:{"date": "2024-10-23", "label": "Applications closed Oct 23, and the written exam was Oct 25.", "source": "https://theblueline.com/findAJob/view/24752"}, note:"Website not yet verified." },
    { id:"a-addison", name:"Addison FPD", city:"Addison", county:"DuPage", lat:41.934, lng:-88.005, address:"10 South Addison Rd, Addison, IL 60101", site:"https://addisonfire.org/", jobs:"https://addisonfire.org/general-2/", runs:{stations:3, calls:{"2023":5656, "2024":5811, "2025":5828}}, about:{"union": null, "timeOff": "Three shifts (Black, Red and Gold) each work 24 hours on and 48 hours off.", "area": "11.7 square miles: the Village of Addison and nearby unincorporated areas (2023).", "residents": "39,294 residents served (2023).", "staff": "57 uniformed and 8 civilian personnel across three stations (2023).", "sources": ["https://addisonfire.org/", "https://addisonfire.org/general-2/", "https://addisonfire.org/operations/emergency-response/", "https://addisonfire.org/wp-content/uploads/2025/07/2023-Annual-report-PDF.pdf", "https://theblueline.com/findAJob/view/8394"], "checked": "2026-11-17"}, status:"open", lastTest:{"date": "2020-10-16", "label": "Firefighter/Paramedic applications through IO Solutions closed Oct 16, 2020. This is the most recent full-time round found.", "source": "https://theblueline.com/findAJob/view/8394"}, note:"Firefighter/Paramedic testing through Public Safety Testing. The testing deadline is Jan 11, 2027." },
    { id:"a-algonquin-lake-in-the-hills-fpd", name:"Algonquin-Lake in the Hills FPD", city:"Lake in the Hills", county:"McHenry", lat:42.182, lng:-88.33, address:"1020 W Algonquin Road, Lake in the Hills, IL 60156", site:"https://www.alfpd.org/", jobs:"https://www.alfpd.org/Jobs.aspx", runs:{stations:3, calls:{"2023":5082, "2024":5255, "2025":5608}}, about:{"union": "Algonquin Lake in the Hills Firefighters Union Local 3985.", "timeOff": "24 hours on, 48 hours off (district part-time posting).", "area": "22 square miles in McHenry and Kane Counties along the Fox River.", "residents": "About 40,000.", "staff": "66 sworn firefighters and 3 civilian staff.", "sources": ["https://www.alfpd.org/", "https://www.alfpd.org/Jobs.aspx", "https://theblueline.com/findAJob/view/34776", "https://patch.com/illinois/algonquin/algonquin-lake-hills-fire-protection-district-now-hiring", "https://www.gudsy.org/nonprofits/algonquin-lake-in-the-hills-firefighters-union-local-3985-algonquin-il"], "checked": "2026-11-17"}, status:"closed", lastTest:{"date": "2026-05-08", "label": "Full-time Firefighter/Paramedic testing through National Testing Network closed May 8, 2026. Starting pay was $79,452 to $84,036.", "source": "https://theblueline.com/findAJob/view/34776"}, note:"No full-time Firefighter openings are listed on the district's jobs page right now." },
    { id:"a-alsip", name:"Alsip Fire Department", city:"Alsip", county:"Cook", lat:41.672, lng:-87.736, address:"12600 S. Pulaski Rd, Alsip, IL 60803", site:"https://villageofalsip.org/wp/fire-department/", jobs:"https://villageofalsip.org/wp/job-openings/", runs:{stations:2, calls:{"2023":3938, "2024":3737, "2025":4055}}, about:{"union": null, "timeOff": null, "area": "6.63 square miles: the Village of Alsip, served from two stations.", "residents": "19,063 in the Village of Alsip (2020 Census).", "staff": "38 sworn members, with at least 8 on duty each day (2026 job posting).", "sources": ["https://www.theblueline.com/findAJob/view/39486", "https://theblueline.com/findAJob/view/37468", "https://villageofalsip.org/wp/fire-department/", "https://villageofalsip.org/wp/fire-location/", "https://villageofalsip.org/wp/job-openings/", "https://en.wikipedia.org/wiki/Alsip,_Illinois"], "checked": "2026-11-17"}, status:"open", lastTest:{"date": "2026-10-14", "label": "Firefighter/Paramedic applications through COPS and FIRE Testing closed Oct 14, 2026. The written exam was Nov 1, 2026.", "source": "https://www.theblueline.com/findAJob/view/39486"}, note:"Firefighter/Paramedic applications through COPS and FIRE Testing are due Jan 13, 2027. Starting pay is $77,925." },
    {"id":"a-antioch","name":"Antioch Fire Department (First FPD of Antioch)","city":"Antioch","county":"Lake","lat":42.465,"lng":-88.118,"address":null,"site":"https://www.antiochfire.org/","jobs":"https://www.antiochfire.org/career-center","runs":{"stations":3,"calls":{"2023":3338,"2024":3626,"2025":3997}},"about":{"union":null,"timeOff":null,"area":"34 square miles: the Village of Antioch and Antioch Township.","residents":"14,622 in the Village of Antioch (2020 Census).","staff":"About 90 full-time and part-time firefighters across three stations.","sources":["https://www.antiochfire.org/","https://www.antiochfire.org/career-center","https://en.wikipedia.org/wiki/Antioch,_Illinois"],"checked":"2026-12-21"},"status":"rolling","note":"Always accepting part-time firefighter applications, with hiring generally twice a year. No full-time round found."},
    {"id":"a-arlington-heights","name":"Arlington Heights Fire Department","city":"Arlington Heights","county":"Cook","lat":42.112,"lng":-87.979,"address":"1150 N. Arlington Heights Rd, Arlington Heights","site":"https://www.vah.com/government/departments/fire/index.php","jobs":"https://www.vah.com/government/departments/fire/fire_department_recruitment.php","runs":{"stations":4,"calls":{"2023":11311,"2024":11484,"2025":11641}},"about":{"union":null,"timeOff":"24 hours on and 48 off, with 13 FLSA/Hanson days a year plus vacation, holidays and sick leave.","area":"The Village of Arlington Heights, from four stations.","residents":"77,676 in the Village of Arlington Heights (2020 Census).","staff":"More than 102 shift personnel and 8 staff positions.","sources":["https://www.vah.com/government/departments/fire/index.php","https://www.vah.com/government/departments/fire/fire_department_recruitment.php","https://en.wikipedia.org/wiki/Arlington_Heights,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-11-12","label":"Firefighter testing through Public Safety Testing closed Nov 12, 2026.","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter"},"note":"The last testing round closed Nov 12, 2026. Pay ranges from $90,498 to $133,406, and the department pays for EMT, paramedic and fire academy training after hire."},
    {"id":"a-aurora","name":"Aurora Fire Department","city":"Aurora","county":"Kane","lat":41.752,"lng":-88.245,"address":"75 N. Broadway, Aurora, IL 60505","site":"https://publicsafety.aurora.il.us/Fire","jobs":"https://publicsafety.aurora.il.us/Fire/Join-AFD/Fire-Private","runs":{"stations":10,"calls":{"2023":23399,"2024":24540,"2025":24434}},"about":{"union":null,"timeOff":null,"area":"The City of Aurora.","residents":"180,542 in the City of Aurora (2020 Census).","staff":null,"sources":["https://publicsafety.aurora.il.us/Fire/Join-AFD/Fire-Private","https://publicsafety.aurora.il.us/Fire/About-AFD/FAQs","https://www.theblueline.com/findAJob/view/33280","https://en.wikipedia.org/wiki/Aurora,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-01-26","label":"Fire Private applications closed Jan 26, 2026. A final eligibility list was certified in March 2026.","source":"https://www.theblueline.com/findAJob/view/33280"},"note":"Not accepting applications right now. Starting pay on the 2025 schedule is $72,699, rising to $98,641 after 6 months."},
    {"id":"a-aurora-township-fpd","name":"Aurora Township FPD","city":"Montgomery","county":"Kane","lat":41.752,"lng":-88.245,"address":"599 Montgomery Rd, Montgomery, IL 60538","site":null,"jobs":null,"runs":{"stations":2,"calls":{"2023":807,"2024":856,"2025":822}},"about":{"union":null,"timeOff":null,"area":null,"residents":null,"staff":"Listed as a volunteer department.","sources":["https://neris.fsri.org/departments/FD17089149","https://chamberofmontgomeryil.org/member-directory/132/aurora-township-fire-department/"],"checked":"2026-12-21"},"status":"unknown","note":"No current testing or hiring posting found. The national fire registry lists this as a volunteer department. Phone: (630) 898-2121."},
    {"id":"a-barrington-city","name":"Barrington Fire Department","city":"Barrington","county":"Lake","lat":42.161,"lng":-88.138,"address":"400 N. Northwest Hwy, Barrington, IL 60010","site":"https://www.barrington-il.gov/government/departments/fire-department/","jobs":"https://www.barrington-il.gov/government/departments/human-resources-risk-management/employment/","runs":{"stations":1,"calls":{"2023":2518,"2024":2454,"2025":2590}},"about":{"union":"IAFF Local 3481","timeOff":"24 hours on and 48 off, with a Kelly day every 18th duty day. New firefighters get 192 hours of PTO a year.","area":"4.62 square miles: the Village of Barrington.","residents":"10,722 in the Village of Barrington (2020 Census).","staff":"19 sworn members.","sources":["https://www.theblueline.com/findAJob/view/39567","https://www.barrington-il.gov/wp-content/uploads/2025/12/Barrington-Fire-Department-2025-Annual-Report.pdf","https://www.barrington-il.gov/government/departments/fire-department/","https://en.wikipedia.org/wiki/Barrington,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-10-08","label":"Firefighter/Paramedic applications through National Testing Network closed Oct 8, 2026.","source":"https://www.theblueline.com/findAJob/view/39567"},"note":"The last round closed Oct 8, 2026. Starting pay was $86,955 to $92,031."},
    {"id":"a-barrington-countryside-fpd","name":"Barrington Countryside FPD","city":"Barrington","county":"Lake","lat":42.161,"lng":-88.138,"address":"22222 N. Pepper Rd, Lake Barrington, IL 60010","site":"https://www.bcfpd.org/","jobs":"https://www.bcfpd.org/careers/","runs":{"stations":3,"calls":{"2023":2205,"2024":2275,"2025":2391}},"about":{"union":null,"timeOff":null,"area":"48 square miles: parts of Barrington Hills, South Barrington, Lake Barrington, North Barrington, Fox River Grove and Inverness, plus unincorporated Cook, Lake and McHenry counties.","residents":null,"staff":null,"sources":["https://www.bcfpd.org/","https://www.bcfpd.org/about/","https://www.bcfpd.org/careers/","https://www.theblueline.com/findAJob/view/39750"],"checked":"2026-12-21"},"status":"rolling","note":"Hiring career and paid-on-premise Firefighter/Paramedics with no deadline posted. Career pay starts at $85,000 on a five-step scale to $115,000."},
    {"id":"a-bartlett","name":"Bartlett Fire Protection District","city":"Bartlett","county":"DuPage","lat":41.979,"lng":-88.206,"address":"234 N. Oak Ave, Bartlett, IL 60103","site":"https://www.bartlettilfd.gov/","jobs":"https://www.bartlettilfd.gov/280/Employment-Home-Page","runs":{"stations":3,"calls":{"2023":4580,"2024":4694,"2025":4870}},"about":{"union":null,"timeOff":null,"area":null,"residents":"41,105 in the Village of Bartlett (2020 Census).","staff":"52 sworn members (2024).","sources":["https://www.bartlettilfd.gov/165/Station-1---Headquarters","https://www.bartlettilfd.gov/280/Employment-Home-Page","https://candidates.nationaltestingnetwork.com/#/jobs/2881","https://www.theblueline.com/findAJob/view/24477","https://en.wikipedia.org/wiki/Bartlett,_Illinois"],"checked":"2026-12-21"},"status":"rolling","note":"Ongoing Firefighter/Paramedic testing through National Testing Network. Starting pay is $79,496."},
    {"id":"a-batavia","name":"Batavia Fire Department","city":"Batavia","county":"Kane","lat":41.848,"lng":-88.31,"address":"800 E. Wilson St, Batavia","site":"https://www.bataviail.gov/o/police/page/fire-department","jobs":"https://www.bataviail.gov/o/police/page/fire-department-employment","runs":{"stations":2,"calls":{"2023":5083,"2024":5379,"2025":5369}},"about":{"union":null,"timeOff":null,"area":"The City of Batavia, Batavia Township and the Batavia & Countryside FPD.","residents":"26,098 in the City of Batavia (2020 Census).","staff":"25 full-time firefighters, 12 full-time paramedics and 27 part-time personnel.","sources":["https://www.bataviail.gov/o/police/page/fire-department","https://www.bataviail.gov/o/police/page/fire-department-employment","https://en.wikipedia.org/wiki/Batavia,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-07-01","label":"Full-time applications closed Jul 1, 2026.","source":"https://www.bataviail.gov/o/police/page/fire-department-employment"},"note":"The last full-time round closed Jul 1, 2026. The city still posts a part-time firefighter application."},
    {"id":"a-beach-park","name":"Beach Park Fire Protection District","city":"Beach Park","county":"Lake","lat":42.399,"lng":-87.855,"address":null,"site":null,"jobs":null,"runs":{"stations":1,"calls":{"2023":1632,"2024":1727,"2025":1633}},"about":{"union":null,"timeOff":null,"area":"About 10 square miles: most of the Village of Beach Park and nearby unincorporated areas.","residents":"About 15,000 residents served.","staff":null,"sources":["https://villageofbeachpark.com/government/departments/fire-protection"],"checked":"2026-12-21"},"status":"unknown","note":"No current testing or hiring posting found."},
    {"id":"a-bedford-park","name":"Bedford Park Fire Department","city":"Bedford Park","county":"Cook","lat":41.812,"lng":-87.687,"address":"6820 S. Archer Rd, Bedford Park, IL 60501","site":"https://bedfordparkfd.org/","jobs":"https://bedfordparkfd.org/about/employment/","runs":{"stations":3,"calls":{"2023":1827,"2024":1828,"2025":1645}},"about":{"union":"IAFF Local 3571","timeOff":"24 hours on and 48 off, with 11 paid Kelly days and 10 paid holidays a year (2025).","area":"8.5 square miles: the Village of Bedford Park.","residents":"602 in the Village of Bedford Park (2020 Census). The daytime population tops 20,000.","staff":"58 career members across three stations.","sources":["https://bedfordparkfd.org/about/","https://bedfordparkfd.org/about/employment/","https://www.theblueline.com/findAJob/view/30067","https://en.wikipedia.org/wiki/Bedford_Park,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2025-09-08","label":"Firefighter/Paramedic applications closed Sep 8, 2025. A final eligibility list followed in October 2025.","source":"https://www.theblueline.com/findAJob/view/30067"},"note":"No open round right now. The last posted starting pay was $80,100."},
    {"id":"a-beecher","name":"Beecher Fire Protection District","city":"Beecher","county":"Will","lat":41.344,"lng":-87.612,"address":"711 Penfield St, Beecher, IL 60401","site":"https://www.beecherfire.org/","jobs":"https://www.beecherfire.org/content/employment/","runs":{"stations":1,"calls":{"2023":1244,"2024":1185,"2025":1165}},"about":{"union":null,"timeOff":"Part-time shifts run 12 to 24 hours.","area":"The Village of Beecher, Washington Township and part of Will Township.","residents":"4,713 in the Village of Beecher (2020 Census).","staff":"47 part-time Firefighter/Paramedics and EMTs, 3 career Lieutenant/Paramedics, 3 full-time contract Firefighter/Paramedics and a full-time Fire Chief.","sources":["https://www.beecherfire.org/content/employment/","https://en.wikipedia.org/wiki/Beecher,_Illinois"],"checked":"2026-12-21"},"status":"rolling","note":"Accepting part-time Firefighter/Paramedic and Firefighter/EMT applications. Pay is $20.09 to $23.69 an hour."},
    {"id":"a-bellwood","name":"Bellwood Fire Department","city":"Bellwood","county":"Cook","lat":41.883,"lng":-87.879,"address":"3200 Washington Blvd, Bellwood","site":"https://www.vil.bellwood.il.us/departments/fire-department/","jobs":"https://www.vil.bellwood.il.us/government/commissions/","runs":{"stations":1,"calls":{"2023":4550,"2024":4704,"2025":null}},"about":{"union":null,"timeOff":null,"area":"The Village of Bellwood, from one station.","residents":"18,789 in the Village of Bellwood (2020 Census).","staff":"25 sworn members.","sources":["https://www.theblueline.com/findAJob/view/39302","https://www.vil.bellwood.il.us/departments/fire-department/","https://en.wikipedia.org/wiki/Bellwood,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-10-07","label":"Entry-level Firefighter applications through COPS and FIRE Testing closed Oct 7, 2026.","source":"https://www.theblueline.com/findAJob/view/39302"},"note":"The last round closed Oct 7, 2026. Pay starts at $57,028 and rises to $81,297 after one year."},
    {"id":"a-bensenville","name":"Bensenville Fire Protection District","city":"Bensenville","county":"DuPage","lat":41.95,"lng":-87.945,"address":"500 S. York Rd, Bensenville, IL 60106","site":"https://www.bensenvillefpd.org/","jobs":"https://www.bensenvillefpd.org/employment.html","runs":{"stations":2,"calls":{"2023":3625,"2024":3666,"2025":3502}},"about":{"union":null,"timeOff":null,"area":null,"residents":"18,813 in the Village of Bensenville (2020 Census).","staff":"25 sworn members.","sources":["https://www.bensenvillefpd.org/","https://www.bensenvillefpd.org/employment.html","https://www.theblueline.com/findAJob/view/40837","https://en.wikipedia.org/wiki/Bensenville,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-11-30","label":"Full-time Firefighter/Paramedic applications through National Testing Network closed Nov 30, 2026.","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2754"},"note":"The last full-time round closed Nov 30, 2026. Still hiring part-time Firefighter/Paramedics and single-role paramedics."},
    {"id":"a-berkeley","name":"Berkeley Fire Department","city":"Berkeley","county":"Cook","lat":41.889,"lng":-87.909,"address":null,"site":"https://www.berkeley.il.us/fire","jobs":"https://www.berkeley.il.us/jobs","runs":{"stations":1,"calls":{"2023":892,"2024":898,"2025":838}},"about":{"union":null,"timeOff":"Four members on duty around the clock, working 12-hour shifts.","area":"About 1.5 square miles: the Village of Berkeley, the Union Pacific railyard and parts of I-290 and I-294.","residents":"5,338 in the Village of Berkeley (2020 Census).","staff":"30 members.","sources":["https://www.berkeley.il.us/fire","https://www.berkeley.il.us/jobs","https://en.wikipedia.org/wiki/Berkeley,_Illinois"],"checked":"2026-12-21"},"status":"unknown","note":"No fire department opening is listed on the village's jobs page right now."},
    {"id":"a-berwyn","name":"Berwyn Fire Department","city":"Berwyn","county":"Cook","lat":41.835,"lng":-87.791,"address":"6700 W. 26th St, Berwyn, IL 60402","site":"https://www.berwyn-il.gov/government/departmental-directory/fire-department","jobs":"https://www.berwyn-il.gov/government/city-employment","runs":{"stations":3,"calls":{"2023":9140,"2024":9002,"2025":9793}},"about":{"union":null,"timeOff":"17 Kelly days a year, plus 5 vacation days after the first year (2025).","area":"3.9 square miles: the City of Berwyn.","residents":"57,250 in the City of Berwyn (2020 Census).","staff":"82 sworn firefighters across three stations.","sources":["https://www.berwyn-il.gov/government/departmental-directory/fire-department","https://www.berwyn-il.gov/government/city-commissions/police-and-fire-commission","https://www.theblueline.com/findAJob/view/31708","https://en.wikipedia.org/wiki/Berwyn,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2025-11-07","label":"Firefighter/Paramedic applications through IO Solutions closed Nov 7, 2025. The entry-level list was revised Feb 11, 2026.","source":"https://www.theblueline.com/findAJob/view/31708"},"note":"No open round right now. The last posted starting pay was $80,704."},
    {"id":"a-big-rock","name":"Big Rock Fire Protection District","city":"Big Rock","county":"Kane","lat":41.759,"lng":-88.538,"address":"47W863 E. Second Dr, Big Rock, IL 60511","site":null,"jobs":null,"runs":{"stations":1,"calls":{"2023":583,"2024":525,"2025":486}},"about":{"union":null,"timeOff":null,"area":null,"residents":"1,104 in the Village of Big Rock (2020 Census).","staff":"Listed as a volunteer department.","sources":["https://neris.fsri.org/departments/FD17089477","https://en.wikipedia.org/wiki/Big_Rock,_Illinois"],"checked":"2026-12-21"},"status":"unknown","note":"No current testing or hiring posting found. The national fire registry lists this as a volunteer department."},
    {"id":"a-bloomingdale","name":"Bloomingdale Fire Protection District","city":"Bloomingdale","county":"DuPage","lat":41.948,"lng":-88.078,"address":"179 S. Bloomingdale Rd, Bloomingdale, IL 60108","site":"https://www.bloomingdalefire.com/","jobs":"https://www.bloomingdalefire.com/ffpm-eligibility-list.html","runs":{"stations":2,"calls":{"2023":6028,"2024":5942,"2025":5988}},"about":{"union":null,"timeOff":null,"area":"14.4 square miles: Bloomingdale and parts of Addison, Glendale Heights, Hanover Park, Itasca, Medinah, Roselle and unincorporated DuPage County.","residents":"More than 40,000 residents served.","staff":"49 full-time employees, including 45 sworn, plus three paid-on-call firefighters.","sources":["https://www.bloomingdalefire.com/about-bfd.html"],"checked":"2026-12-21"},"status":"unknown","note":"No current testing or hiring posting found. The district posts its Firefighter/Paramedic eligibility list online."},
    {"id":"a-blue-island","name":"Blue Island Fire Department","city":"Blue Island","county":"Cook","lat":41.658,"lng":-87.68,"address":"2450 Vermont St, Blue Island, IL 60406","site":"https://www.blueisland.org/193/Fire-Department","jobs":"https://www.blueisland.org/193/Fire-Department","runs":{"stations":2,"calls":{"2023":4333,"2024":4705,"2025":4671}},"about":{"union":null,"timeOff":"A Kelly day every seventh shift (17 a year), plus 11 paid holidays, 10 sick days and 4 personal days in the first year (2025).","area":"4.07 square miles: the City of Blue Island.","residents":"22,558 in the City of Blue Island (2020 Census).","staff":"40 sworn members (2025).","sources":["https://www.blueisland.org/193/Fire-Department","https://www.theblueline.com/findAJob/view/32067","https://en.wikipedia.org/wiki/Blue_Island,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2025-11-26","label":"Firefighter/Paramedic applications closed Nov 26, 2025. This is the most recent round found.","source":"https://www.theblueline.com/findAJob/view/32067"},"note":"No open round right now. The city posted a final eligibility list dated Dec 8, 2026."},
    {"id":"a-braidwood","name":"Braidwood Fire Department","city":"Braidwood","county":"Will","lat":41.266,"lng":-88.223,"address":"275 W. Main St, Braidwood","site":"https://braidwoodfire.org/","jobs":"https://braidwoodfire.org/employment/","runs":{"stations":2,"calls":{"2023":1901,"2024":2028,"2025":2240}},"about":{"union":null,"timeOff":null,"area":null,"residents":"6,194 in the City of Braidwood (2020 Census).","staff":null,"sources":["https://braidwoodfire.org/employment/","https://en.wikipedia.org/wiki/Braidwood,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2026-11-16","label":"Firefighter/EMT or Paramedic applications closed Nov 16, 2026.","source":"https://braidwoodfire.org/employment/"},"note":"The last round closed Nov 16, 2026. Still takes part-time and paid-on-call applications."},
    {"id":"a-bridgeview","name":"Bridgeview Fire Department","city":"Bridgeview","county":"Cook","lat":41.743,"lng":-87.807,"address":"7500 S. Oketo Ave, Bridgeview","site":"https://bridgeview-il.gov/fire-department/","jobs":"https://bridgeview-il.gov/job-application/","runs":{"stations":2,"calls":{"2023":4085,"2024":4152,"2025":3985}},"about":{"union":null,"timeOff":"10 Kelly days, 9 paid holidays and 5 sick days a year (2025).","area":"4.13 square miles: the Village of Bridgeview, from two stations.","residents":"17,027 in the Village of Bridgeview (2020 Census).","staff":"30 full-time members.","sources":["https://bridgeview-il.gov/fire-department/","https://www.theblueline.com/findAJob/view/26426","https://en.wikipedia.org/wiki/Bridgeview,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2025-04-14","label":"Firefighter/Paramedic applications closed Apr 14, 2025.","source":"https://www.theblueline.com/findAJob/view/26426"},"note":"No open round right now. The last posted pay range was $76,188 to $114,808."},
    {"id":"a-bristol-kendall-fpd","name":"Bristol Kendall Fire Protection District","city":"Yorkville","county":"Kendall","lat":41.702,"lng":-88.44,"address":"103 E. Beaver St, Yorkville, IL 60560","site":"https://bkfire.org/","jobs":"https://bkfire.org/news/employment/","runs":{"stations":3,"calls":{"2023":3742,"2024":3546,"2025":4056}},"about":{"union":null,"timeOff":null,"area":"About 77 square miles: most of Bristol and Kendall townships, including Yorkville.","residents":"21,533 in the City of Yorkville (2020 Census).","staff":null,"sources":["https://bkfire.org/","https://bkfire.org/news/employment/","https://en.wikipedia.org/wiki/Yorkville,_Illinois"],"checked":"2026-12-21"},"status":"rolling","note":"Accepts part-time firefighter applications year-round. The current full-time Firefighter/Paramedic eligibility list was posted Aug 18, 2026."},
    {"id":"a-broadview","name":"Broadview Fire Department","city":"Broadview","county":"Cook","lat":41.858,"lng":-87.856,"address":"2400 S. 25th Ave, Broadview, IL 60155","site":"https://broadview-il.gov/village-services/fire/","jobs":"https://broadview-il.gov/reference/employment-opportunities/","runs":{"stations":1,"calls":{"2023":3225,"2024":3344,"2025":3534}},"about":{"union":null,"timeOff":null,"area":"1.78 square miles: the Village of Broadview.","residents":"7,998 in the Village of Broadview (2020 Census).","staff":"24 sworn members (2023).","sources":["https://broadview-il.gov/village-services/fire/","https://broadview-il.gov/reference/employment-opportunities/","https://www.theblueline.com/findAJob/view/20828","https://en.wikipedia.org/wiki/Broadview,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2023-11-29","label":"Firefighter/Paramedic applications through COPS and FIRE Testing closed Nov 29, 2023. This is the most recent round found.","source":"https://www.theblueline.com/findAJob/view/20828"},"note":"The village sends Firefighter/Paramedic candidates to National Testing Network, but no Broadview posting is listed there right now."},
    {"id":"a-brookfield","name":"Brookfield Fire Department","city":"Brookfield","county":"Cook","lat":41.822,"lng":-87.849,"address":null,"site":"https://www.brookfieldil.gov/departments/fire/index.php","jobs":"https://www.publicsafetytesting.com/career-path/positions/firefighter","runs":{"stations":2,"calls":{"2023":null,"2024":null,"2025":3024}},"about":{"union":null,"timeOff":"24 hours on and 48 off on three shifts, with 13 Kelly days and 13 paid holidays a year. Vacation starts at 5 shifts after one year.","area":"3.07 square miles: the Village of Brookfield, from two stations.","residents":"19,476 in the Village of Brookfield (2020 Census).","staff":"25 members: the Fire Chief, three Battalion Chiefs, three Lieutenants and 18 Firefighter/Paramedics.","sources":["https://www.brookfieldil.gov/departments/fire/index.php","https://www.theblueline.com/findAJob/view/35071","https://en.wikipedia.org/wiki/Brookfield,_Illinois"],"checked":"2026-12-21"},"status":"rolling","note":"Ongoing Firefighter/Paramedic testing through Public Safety Testing. The test is free for paramedics."},
    {"id":"a-buffalo-grove","name":"Buffalo Grove Fire Department","city":"Buffalo Grove","county":"Lake","lat":42.16,"lng":-87.964,"address":"1051 Highland Grove Dr, Buffalo Grove, IL 60089","site":"https://www.vbg.org/243/Fire-Emergency-Services","jobs":"https://www.vbg.org/325/Fire-Department-Recruitment","runs":{"stations":3,"calls":{"2023":5215,"2024":5280,"2025":5537}},"about":{"union":null,"timeOff":null,"area":"9.6 square miles: the Village of Buffalo Grove, from three stations.","residents":"43,212 in the Village of Buffalo Grove (2020 Census).","staff":"54 full-time firefighters, paramedics and officers, plus 6 full-time and 3 part-time staff.","sources":["https://www.vbg.org/243/Fire-Emergency-Services","https://www.vbg.org/325/Fire-Department-Recruitment","https://www.theblueline.com/findAJob/view/40667","https://en.wikipedia.org/wiki/Buffalo_Grove,_Illinois"],"checked":"2026-12-21"},"status":"open","note":"Firefighter/Paramedic applications are due Jan 8, 2027. The written exam is through National Testing Network. Starting pay is $80,335.84."},
    {"id":"a-burbank","name":"Burbank Fire Department","city":"Burbank","county":"Cook","lat":41.745,"lng":-87.77,"address":null,"site":"https://www.burbankil.gov/174/Fire-Department","jobs":"https://www.burbankil.gov/181/Fire-Police-Commission","runs":{"stations":2,"calls":{"2023":4616,"2024":4779,"2025":4833}},"about":{"union":null,"timeOff":"48 hours on and 96 off, with 6 Kelly days a year (2025).","area":"4.17 square miles: the City of Burbank.","residents":"29,439 in the City of Burbank (2020 Census).","staff":"28 full-time members (2025) and about 15 paid-on-call members.","sources":["https://www.burbankil.gov/174/Fire-Department","https://www.theblueline.com/findAJob/view/28394","https://en.wikipedia.org/wiki/Burbank,_Illinois"],"checked":"2026-12-21"},"status":"closed","lastTest":{"date":"2025-07-23","label":"Entry-level Firefighter applications through COPS and FIRE Testing closed Jul 23, 2025.","source":"https://www.theblueline.com/findAJob/view/28394"},"note":"No open round right now. The last posted starting pay was $78,274."}
  ],

  /* Open postings. type: "full" (default) or "part" (part-time / paid-on-call). deadline: ISO date, or null when open until filled.
     needs: certifications required (emt | medic | cpat | ffii), or null when the posting doesn't say. */
  jobs: [
    {"id":"j-manteno","deptId":"manteno","needs":["medic","ffii"],"needsNote":null,"dept":"Manteno Community FPD","title":"Firefighter/Paramedic","city":"Manteno","lat":41.25,"lng":-87.83,"deadline":null,"deadlineNote":"Open until filled.","pay":73777.03,"payNote":"Effective Jan 1, 2027.","reqs":["Paramedic license at time of application","Firefighter II (Basic) certification from the Office of the State Fire Marshal at time of application","Age 21 to under 35 unless previously a full-time Illinois firefighter","CPAT with ladder climb recommended but not required","$48 non-refundable application processing fee"],"apply":"https://www.applytoserve.com/Application.aspx?ID=826","source":"https://www.theblueline.com/findAJob/view/40244","sourceName":"The Blue Line","fee":null,"checked":"2026-12-21"},
    {"id":"j-eastjoliet","deptId":"eastjoliet","needs":null,"needsNote":"Requirements on the Public Safety Testing posting","dept":"East Joliet FPD","title":"Firefighter/Paramedic","city":"Joliet","lat":41.52,"lng":-88.05,"deadline":null,"deadlineNote":"Ongoing testing. The agency pays the test fee.","pay":null,"payNote":null,"reqs":["See posting on Public Safety Testing"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter?preselected_position=1315","source":"https://www.publicsafetytesting.com/departments/east-joliet-FPD/firefighter-paramedic-41","sourceName":"Public Safety Testing","fee":0,"checked":"2026-12-21"},
    {"id":"pt-wilmington","deptId":"wilmington","type":"part","needs":["ffii","emt"],"dept":"Wilmington FPD","title":"Part-Time Firefighter/EMT","city":"Wilmington","lat":41.3087,"lng":-88.1468,"deadline":null,"deadlineNote":"Rolling. The district lists part-time positions as available, with no deadline.","pay":null,"payHr":null,"payNote":null,"reqs":["Illinois Basic Operations Firefighter (or higher)","Illinois EMT-Basic license (the employment page also lists paramedic, but the application asks for EMT-B)","Age 18 or older","Valid Class B non-CDL (or higher) driver's license","High school diploma or equivalent","Part-time positions are for people who live outside the district"],"applyTip":"Download the part-time application or pick one up at the station. Questions: (815) 476-6675.","apply":"https://www.wilmingtonfire.org/wp-content/uploads/2026/01/Application-Part-Time-CURRENT-6.26.25.pdf","source":"https://www.wilmingtonfire.org/employment/","sourceName":"Wilmington FPD","fee":null,"checked":"2026-12-21"},
    {"id":"pt-braidwood","runs":{"stations":2,"calls":{"2023":1901,"2024":2028,"2025":2240}},"type":"part","status":"check","needs":["ffii","emt"],"dept":"Braidwood FPD","title":"Part-Time or Paid-On-Call Firefighter/EMT","city":"Braidwood","lat":41.2656,"lng":-88.214,"deadline":null,"deadlineNote":"No application window posted. Applications are dropped off at the station during business hours.","pay":null,"payHr":null,"payNote":null,"reqs":["Illinois EMT-B, EMT-I or Paramedic license","Firefighter II (Basic Operations) or Firefighter III (Advanced Technician)","Valid Class B non-CDL driver's license","Age 18 or older","High school diploma","Physical agility test"],"applyTip":"Call (815) 458-2000 to confirm part-time openings, then drop off the part-time or paid-on-call application at Station 1, 275 W. Main St., Braidwood.","apply":"https://braidwoodfire.org/wp-content/uploads/2018/01/parttimeapp.pdf","source":"https://braidwoodfire.org/employment/","sourceName":"Braidwood FPD","fee":null,"checked":"2026-12-21","deptId":"a-braidwood"},
    {"id":"pt-manhattan","deptId":"manhattan","type":"part","status":"check","needs":["ffii","emt"],"dept":"Manhattan FPD","title":"Part-Time Firefighter/EMT-B or Firefighter/Paramedic","city":"Manhattan","lat":41.4222,"lng":-87.9857,"deadline":null,"deadlineNote":"Posting dated Nov 1, 2023, with no closing date. Call to confirm it's still open.","pay":null,"payHr":19,"payNote":"$19.00/hour for Firefighter/EMT-B; $21.00/hour for Firefighter/Paramedic. 24 hours on, 48 off.","reqs":["Firefighter II or Basic Operations Firefighter (OSFM)","Illinois EMT-B license (paramedic preferred), able to test into the Silver Cross EMS System","Age 18 or older","Valid Illinois Class B non-CDL driver's license","High school diploma or GED"],"applyTip":"Apply in person with Deputy Chief David Piper at Station 81 headquarters, 15151 W. Vander Boegh Ct., Manhattan, Monday–Friday 8:30 AM–4 PM.","apply":"https://manhattanfire.org/wp-content/uploads/2023/11/The-Manhattan-Fire-Protection-District-Fillable-Application1.pdf","source":"https://manhattanfire.org/part-time-employment/part-time-ff-pm-or-ff-emt-b/","sourceName":"Manhattan FPD","fee":null,"checked":"2026-12-21"},
    {"id":"pt-crete","deptId":"crete","type":"part","status":"check","needs":null,"dept":"Crete Township FPD","title":"Paid-On-Call or Part-Time Firefighter/Paramedic","city":"Crete","lat":41.4445,"lng":-87.6315,"deadline":null,"deadlineNote":"The district posts an application, but no current opening or deadline.","pay":null,"payHr":null,"payNote":null,"reqs":["Illinois driver's license with Class B (minimum) endorsement","Copies of your Illinois firefighter, paramedic and CPR certifications, where applicable"],"applyTip":"Call the district to ask whether it's hiring before you apply.","apply":"https://cretetwpfire.com/careers/","source":"https://cretetwpfire.com/careers/","sourceName":"Crete Township FPD","fee":null,"checked":"2026-12-21"},
    {"id":"pt-bensenville","runs":{"stations":2,"calls":{"2023":3625,"2024":3666,"2025":3502}},"type":"part","needs":["medic"],"dept":"Bensenville FPD","title":"Part-Time Firefighter/Paramedic or Single-Role Paramedic","city":"Bensenville","lat":41.948,"lng":-87.9405,"deadline":null,"deadlineNote":"Open until filled.","pay":null,"payHr":25,"payNote":"Starting at $25/hour depending on experience. 24-hour or 12-hour shifts.","reqs":["IDPH-licensed paramedic, able to test into the Good Samaritan EMS System","Age 21 or older","High school diploma or GED","Valid Illinois driver's license","CPAT and ladder climb preferred"],"applyTip":"Single-role paramedics who work 30 24-hour shifts can be sponsored to take the state fire academy exams. Part-timers earn preference points when testing for full-time.","apply":"https://form.jotform.com/70606707257155","source":"https://www.theblueline.com/findAJob/view/40837","sourceName":"The Blue Line","fee":null,"checked":"2026-12-21","deptId":"a-bensenville"},
    {"id":"j-calumetcity","runs":{"stations":2,"calls":{"2023":9727,"2024":9666,"2025":10139}},"type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Calumet City Fire Department","title":"Firefighter/Paramedic","city":"Calumet City","lat":41.6156,"lng":-87.5295,"deadline":"2026-12-31","deadlineNote":"Apply through National Testing Network by 5:00 PM on Dec 31, 2026.","pay":81345,"payNote":"$95,366 after three years.","reqs":["Age 21 or older","U.S. citizen","High school diploma or GED","Valid driver's license","Vision correctable to 20/20"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2148","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2148","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","deptId":"a-calumet-city"},
    {"id":"j-mountprospect","deptId":"a-mount-prospect","type":"full","needs":["emt"],"needsNote":"EMT-B license needed before the interview, not to take the written exam","dept":"Mount Prospect","title":"Firefighter/Paramedic","city":"Mount Prospect","lat":42.062,"lng":-87.938,"deadline":"2027-01-15","deadlineNote":"The Blue Line posting lists Jan 15, 2027, as the application deadline. Apply and test through National Testing Network.","pay":89902.43,"payHr":null,"payNote":"Rises to $133,933.63 after five years. Starting pay without a paramedic license is $83,869.20. The posting lists three openings.","reqs":["Age 20 to 34 at the exam unless exempt by state law; 21 at hire","U.S. citizenship","High school diploma or GED","Valid driver's license","EMT-B license (or higher) before the Board of Fire and Police Commissioners interview"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/3545","source":"https://www.theblueline.com/findAJob/view/40747","sourceName":"The Blue Line","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-frankfort","deptId":"frankfort","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Frankfort FPD","title":"Firefighter/Paramedic","city":"Frankfort","lat":41.497,"lng":-87.855,"deadline":"2027-01-08","deadlineNote":"Apply through National Testing Network.","pay":88305,"payHr":null,"payNote":"Rises to $120,400.","reqs":["Age 19 or older","U.S. citizen, permanent resident or DACA","High school diploma or GED","Valid driver's license","Corrected 20/20 vision","Fire academy certification preferred","Includes the National Testing Network Firefighter exam and PSSA"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/3214","source":"https://candidates.nationaltestingnetwork.com/#/jobs/3214","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-riverforest","deptId":"a-river-forest","type":"full","needs":["medic","cpat"],"needsNote":"Paramedic license needed by date of hire","dept":"River Forest","title":"Firefighter/Paramedic","city":"River Forest","lat":41.895,"lng":-87.816,"deadline":null,"deadlineNote":"Ongoing eligibility testing. The posting lists an immediate opening.","pay":79328.75,"payHr":null,"payNote":"Plus $7,232.46 paramedic pay. Base rises to $118,597.73 at 7 years.","reqs":["Illinois paramedic license by date of hire","CPAT with ladder climb within 18 months of the written exam","Age 21 to under 35 at application","High school diploma or equivalent"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/1458","source":"https://www.theblueline.com/findAJob/view/39716","sourceName":"The Blue Line","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-countryclubhills","deptId":"a-country-club-hills","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Country Club Hills","title":"Firefighter/Paramedic","city":"Country Club Hills","lat":41.564,"lng":-87.725,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":74825,"payHr":null,"payNote":"Rises to $102,500.","reqs":["Age 21 or older","U.S. citizen","Fire academy certification required","Prior experience required","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/1801","source":"https://candidates.nationaltestingnetwork.com/#/jobs/1801","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-lakeforest","deptId":"a-lake-forest","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Lake Forest","title":"Firefighter/Paramedic","city":"Lake Forest","lat":42.237,"lng":-87.848,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":81316,"payHr":null,"payNote":"Rises to $117,600.","reqs":["Age 21 or older","High school diploma or GED"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2379","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2379","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-oakbrook","deptId":"a-oak-brook","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Oak Brook","title":"Firefighter/Paramedic","city":"Oak Brook","lat":41.837,"lng":-87.964,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":85610.46,"payHr":null,"payNote":null,"reqs":["Age 19 or older","U.S. citizen","Vision correctable to 20/20","High school diploma or GED"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/1482","source":"https://candidates.nationaltestingnetwork.com/#/jobs/1482","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-hazelcrest","deptId":"a-hazel-crest","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Hazel Crest","title":"Firefighter/Paramedic","city":"Hazel Crest","lat":41.574,"lng":-87.685,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":73966.61,"payHr":null,"payNote":null,"reqs":["Age 21 or older","Fire academy certification preferred","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2878","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2878","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-leyden","deptId":"a-leyden-twp-fpd","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Leyden Township FPD","title":"Firefighter/Paramedic","city":"Franklin Park area","lat":41.934,"lng":-87.873,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":73000,"payHr":null,"payNote":null,"reqs":["Age 21 or older","U.S. citizen","Vision correctable to 20/20","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2918","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2918","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-bartlett","deptId":"a-bartlett","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Bartlett","title":"Firefighter/Paramedic","city":"Bartlett","lat":41.979,"lng":-88.206,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":79496,"payHr":null,"payNote":null,"reqs":["Age 21 or older","U.S. citizen","High school diploma or GED","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2881","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2881","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-hanoverpark","deptId":"a-hanover-park","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Hanover Park","title":"Full-Time Firefighter/Paramedic","city":"Hanover Park","lat":41.999,"lng":-88.145,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":79243.48,"payHr":null,"payNote":null,"reqs":["Age 21 or older","Fire academy certification required","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/1894","source":"https://candidates.nationaltestingnetwork.com/#/jobs/1894","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"id":"j-forestpark","deptId":"a-forest-park","type":"full","needs":["medic","cpat"],"needsNote":"Paramedic license (or enrollment) needed","dept":"Forest Park","title":"Firefighter/Paramedic","city":"Forest Park","lat":41.874,"lng":-87.811,"deadline":null,"deadlineNote":"Rolling. Applications are reviewed monthly.","pay":68219.12,"payHr":null,"payNote":"Base pay; $105,030.82 by year 5. Contract in negotiation.","reqs":["Illinois paramedic license (or proof of paramedic enrollment) at conditional offer","CPAT with ladder climb within 12 months of application","Age 21 to under 34 at the written exam","$25 application fee"],"apply":"https://applytoserve.com/Application.aspx?ID=804","source":"https://www.theblueline.com/findAJob/view/39275","sourceName":"The Blue Line","fee":25,"checked":"2026-12-21"},
    {"id":"j-barringtoncountryside","deptId":"a-barrington-countryside-fpd","type":"full","needs":["medic","cpat"],"needsNote":"Paramedic license, or current enrollment in a paramedic class","dept":"Barrington Countryside FPD","title":"Firefighter/Paramedic","city":"Barrington","lat":42.161,"lng":-88.138,"deadline":null,"deadlineNote":"No deadline posted. Questions: (224) 848-4800.","pay":85000,"payHr":null,"payNote":"Five-step scale to $115,000.","reqs":["Illinois paramedic license, or current enrollment in a paramedic class","Basic Operations Firefighter or Firefighter II, or attend a fire academy as soon as possible","CPAT with ladder climb by the Fire Chief interview"],"apply":"https://www.bcfpd.org/application/","source":"https://www.theblueline.com/findAJob/view/39750","sourceName":"The Blue Line","fee":null,"checked":"2026-12-21"},
    {"id":"j-brookfield","deptId":"a-brookfield","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Brookfield","title":"Firefighter/Paramedic","city":"Brookfield","lat":41.822,"lng":-87.849,"deadline":null,"deadlineNote":"Ongoing testing through Public Safety Testing. The test is free for paramedics.","pay":null,"payHr":null,"payNote":null,"reqs":["See the posting on Public Safety Testing"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter","sourceName":"Public Safety Testing","fee":null,"checked":"2026-12-21","applyTip":"Find Brookfield on the Public Safety Testing firefighter list."},
    {"id":"j-mortongrove","deptId":"a-morton-grove","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Morton Grove","title":"Entry-Level Firefighter/Paramedic","city":"Morton Grove","lat":42.043,"lng":-87.79,"deadline":null,"deadlineNote":"Ongoing testing through Public Safety Testing.","pay":null,"payHr":null,"payNote":null,"reqs":["See the posting on Public Safety Testing"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter","sourceName":"Public Safety Testing","fee":null,"checked":"2026-12-21","applyTip":"Find Morton Grove on the Public Safety Testing firefighter list."},
    {"id":"j-northbrook","deptId":"a-northbrook","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"Northbrook","title":"Firefighter/Paramedic","city":"Northbrook","lat":42.125,"lng":-87.847,"deadline":null,"deadlineNote":"Ongoing testing through Public Safety Testing.","pay":null,"payHr":null,"payNote":null,"reqs":["See the posting on Public Safety Testing"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter","sourceName":"Public Safety Testing","fee":null,"checked":"2026-12-21","applyTip":"Find Northbrook on the Public Safety Testing firefighter list."},
    {"id":"j-southholland","deptId":"a-south-holland","type":"full","needs":null,"needsNote":"Check the posting for license requirements","dept":"South Holland","title":"Firefighter/Paramedic","city":"South Holland","lat":41.598,"lng":-87.594,"deadline":null,"deadlineNote":"Ongoing testing. The agency pays the test fee.","pay":null,"payHr":null,"payNote":null,"reqs":["See the posting on Public Safety Testing"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter","sourceName":"Public Safety Testing","fee":0,"checked":"2026-12-21","applyTip":"Find South Holland on the Public Safety Testing firefighter list."},
    {"id":"pt-hanoverpark","deptId":"a-hanover-park","type":"part","needs":null,"needsNote":"Check the posting for license requirements","dept":"Hanover Park","title":"Part-Time Firefighter/EMT","city":"Hanover Park","lat":41.999,"lng":-88.145,"deadline":"2026-12-31","deadlineNote":"Apply through National Testing Network.","pay":null,"payHr":22.84,"payNote":"$22.84–$25.32 an hour.","reqs":["Age 21 or older","High school diploma or GED","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/1782","source":"https://candidates.nationaltestingnetwork.com/#/jobs/1782","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list.","status":"open"},
    {"id":"pt-longgrove","deptId":"a-long-grove","type":"part","needs":["medic"],"needsNote":"Paramedic role","dept":"Long Grove","title":"Part-Time Firefighter/Paramedic","city":"Long Grove","lat":42.217,"lng":-88.077,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":null,"payHr":22.66,"payNote":"$22.66–$28.35 an hour.","reqs":["Age 18 or older","High school diploma or GED","Valid driver's license"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2197","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2197","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list.","status":"open"},
    {"id":"pt-robbins","deptId":"a-robbins","type":"part","needs":["emt"],"needsNote":"EMT-B role","dept":"Robbins","title":"Part-Time Firefighter/EMT-B","city":"Robbins","lat":41.642,"lng":-87.709,"deadline":null,"deadlineNote":"Ongoing testing through National Testing Network.","pay":null,"payHr":null,"payNote":null,"reqs":["See the posting on National Testing Network"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2402","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2402","sourceName":"National Testing Network","fee":null,"checked":"2026-12-21","applyTip":"Search the job list for the department name if the link opens the main list.","status":"open"},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-addison","deptId":"a-addison","needs":["medic","cpat"],"needsNote":"Paramedic license needed by date of hire","dept":"Addison FPD","title":"Firefighter/Paramedic","city":"Addison","lat":41.934,"lng":-88.005,"deadline":"2027-01-11","deadlineNote":"Testing deadline. The district pays the test fee.","pay":90382.69,"payNote":"Starting salary as of June 1, 2026. Contract negotiations are ongoing.","reqs":["Illinois paramedic license at time of hire","CPAT with ladder climb within 12 months before hire","Age 21 to 35","U.S. citizen, lawful permanent resident or DACA recipient","High school diploma or GED","Valid driver's license"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter","sourceName":"Public Safety Testing","applyTip":"Find Addison on the Public Safety Testing firefighter list."},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-buffalogrove","deptId":"a-buffalo-grove","needs":["emt","cpat"],"needsNote":"EMT-B or paramedic license needed at time of hire","dept":"Buffalo Grove","title":"Firefighter/Paramedic","city":"Buffalo Grove","lat":42.16,"lng":-87.964,"deadline":"2027-01-08","deadlineNote":"Applications are due Jan 8, 2027, by 5:00 PM. Then take the written exam through National Testing Network.","pay":80335.84,"payNote":"Rises to $130,971.36.","reqs":["EMT-B or EMT-P license at time of hire","CPAT and ladder climb within 12 months before the conditional offer","Age 21 at appointment and under 35 unless previously a full-time Illinois firefighter","U.S. citizen","High school diploma or equivalent","Valid Class B non-CDL driver's license or able to obtain one"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/3518","source":"https://www.theblueline.com/findAJob/view/40667","sourceName":"The Blue Line","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-palatine","deptId":"a-palatine","needs":["emt","cpat"],"needsNote":"EMT-B, EMT-I or paramedic license needed when you apply","dept":"Palatine","title":"Firefighter/Paramedic","city":"Palatine","lat":42.114,"lng":-88.043,"deadline":"2027-02-05","deadlineNote":"Take the National Testing Network written exam and send the village application and documents by Feb 5, 2027, at 4:00 PM.","pay":80920,"payNote":"Rises to $133,467.","reqs":["EMT-B, EMT-I or EMT-P license at time of application","CPAT and ladder climb within one year of the deadline","60 semester hours of college credit or equivalent OSFM training or experience","Age 21 to 35 by the deadline, except as provided by law","High school diploma or GED","Valid driver's license"],"apply":"https://www.palatine.il.us/876/Apply-to-Become-a-Firefighter","source":"https://www.theblueline.com/findAJob/view/40689","sourceName":"The Blue Line"},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-highlandpark","deptId":"a-highland-park","needs":["emt","cpat"],"needsNote":"EMT-B license needed when you apply","dept":"Highland Park","title":"Firefighter/EMT or Firefighter/Paramedic","city":"Highland Park","lat":42.179,"lng":-87.806,"deadline":"2027-01-05","deadlineNote":"Applications are due Jan 5, 2027, at 8:00 AM. The written exam is Jan 19–20, 2027.","pay":90946.02,"payNote":"2027 pay: $90,946.02–$121,662.67 for Firefighter/EMT and $96,400.66–$127,927.50 for Firefighter/Paramedic.","reqs":["EMT-B license, with proof sent with the application","CPAT and ladder climb completed","Driver's license or state ID"],"apply":"https://www.cityhpil.com/careers","source":"https://www.theblueline.com/findAJob/view/40710","sourceName":"The Blue Line"},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-northchicago","deptId":"a-north-chicago","needs":null,"needsNote":"Check the posting for license requirements","dept":"North Chicago","title":"Firefighter/Paramedic","city":"North Chicago","lat":42.325,"lng":-87.856,"deadline":"2027-01-15","deadlineNote":"Apply through National Testing Network by Jan 15, 2027.","pay":77456,"payNote":"The posting lists one opening.","reqs":["Age 21 or older","U.S. citizenship","High school diploma or GED","Valid driver's license","Includes the National Testing Network Firefighter exam and PSSA"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2486","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2486","sourceName":"National Testing Network","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-robertspark","deptId":"a-roberts-park-fpd","needs":null,"needsNote":"Check the posting for license requirements","dept":"Roberts Park FPD","title":"Firefighter/Paramedic","city":"Justice","lat":41.745,"lng":-87.835,"deadline":"2027-01-22","deadlineNote":"Apply through National Testing Network by 2:00 PM on Jan 22, 2027.","pay":78620.6,"payNote":"Rises to $104,133.42.","reqs":["Age 21 or older","U.S. citizenship","High school diploma or GED","Valid driver's license","Corrected 20/20 vision"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/3047","source":"https://candidates.nationaltestingnetwork.com/#/jobs/3047","sourceName":"National Testing Network","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-lincolnshire","deptId":"a-lincolnshire-riverwoods","needs":null,"needsNote":"Check the posting for license requirements","dept":"Lincolnshire-Riverwoods FPD","title":"Firefighter/Paramedic","city":"Lincolnshire","lat":42.198,"lng":-87.926,"deadline":"2027-01-15","deadlineNote":"Apply through National Testing Network by Jan 15, 2027.","pay":null,"payNote":null,"reqs":["See the full posting on National Testing Network for requirements"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2398","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2398","sourceName":"National Testing Network","applyTip":"Search the job list for the department name if the link opens the main list."},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","id":"j-pleasantview","deptId":"a-pleasantview-fpd","needs":["medic","ffii","cpat"],"needsNote":"Paramedic license (or current paramedic school enrollment) needed to test","dept":"Pleasantview FPD","title":"Firefighter/Paramedic","city":"La Grange Highlands","lat":41.784,"lng":-87.869,"deadline":"2027-01-15","deadlineNote":"Test through Public Safety Testing by Jan 15, 2027. EMTs get 25% off and paramedics 50% off the test fee; email your license to the district for a code.","pay":76757,"payNote":"2027 scale rises to $117,891 after year 5, plus a $4,500 medic stipend. One vacancy.","reqs":["Illinois or NREMT paramedic license, or proof of current paramedic school enrollment, to test; licensed paramedic at hire","Basic Operations Firefighter or Firefighter II by time of hire","CPAT with ladder climb within one year of the conditional offer","Age 21 to 34 when certified to the list unless exempt","High school diploma or GED","Valid driver's license"],"apply":"https://www.publicsafetytesting.com/career-path/positions/firefighter","source":"https://www.publicsafetytesting.com/career-path/positions/firefighter","sourceName":"Public Safety Testing"},
    {"type":"full","fee":15,"payHr":null,"checked":"2026-12-21","id":"j-alsip","deptId":"a-alsip","needs":["medic","ffii","cpat"],"needsNote":"Paramedic license, or EMT-B enrolled in a paramedic class, at application","dept":"Alsip","title":"Firefighter/Paramedic","city":"Alsip","lat":41.672,"lng":-87.736,"deadline":"2027-01-13","deadlineNote":"Buy the $15 application from COPS and FIRE Testing by 2:00 PM on Jan 13, 2027. The completed application is due at their Schaumburg office by 4:00 PM that day. Written exam Jan 27, 2027.","pay":77925,"payNote":"Rises to $93,078 after 3 years and $109,793 after 5 years. The contract is in negotiation.","reqs":["Illinois paramedic license, or EMT-B currently enrolled in a paramedic class","Firefighter II/Basic Operations Firefighter certificate (or a Basic Operations completion certificate) at application","CPAT with ladder climb at the conditional offer","Age 20 by the deadline and under 35 unless exempt","High school diploma or equivalent","Valid driver's license","Illinois residence within 6 months after probation"],"apply":"https://jobsource.copsandfiretesting.com","source":"https://www.theblueline.com/findAJob/view/40802","sourceName":"The Blue Line"},
    {"type":"full","fee":null,"payHr":20.27,"checked":"2026-12-21","id":"j-argonne","needs":["medic"],"needsNote":"Illinois paramedic license required","dept":"Argonne National Laboratory Fire Department","title":"Firefighter/Paramedic","city":"Lemont","lat":41.67,"lng":-87.98,"deadline":null,"deadlineNote":"No deadline is listed.","pay":null,"payNote":"$20.27–$30.67 an hour. Union position working 24 hours on and 48 hours off.","reqs":["Age 21 or older","Illinois paramedic license and acceptance into the department's EMS system","Valid Illinois driver's license","High school diploma or equivalent","Firefighter II/Basic Operations Firefighter within one year of hire (preferred)"],"apply":"https://www.theblueline.com/findAJob/view/40738","source":"https://www.theblueline.com/findAJob/view/40738","sourceName":"The Blue Line","runs":{"stations":1,"calls":{"2023":718,"2024":776,"2025":670}}},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","needs":null,"needsNote":"Check the posting for license requirements","applyTip":"Search the job list for the department name if the link opens the main list.","sourceName":"National Testing Network","id":"j-lakezurich","deptId":"a-lake-zurich","dept":"Lake Zurich","title":"Firefighter/Paramedic","city":"Lake Zurich","lat":42.196,"lng":-88.093,"deadline":"2027-04-01","deadlineNote":"Apply through National Testing Network by Apr 1, 2027.","pay":82282.5,"payNote":"Rises to $120,899.99. The posting lists four openings.","reqs":["Age 21 or older","U.S. citizenship","High school diploma or GED","Valid driver's license","Corrected 20/20 vision","Fire academy certification required","Prior experience required","Includes the National Testing Network Firefighter exam and PSSA"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2526","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2526"},
    {"type":"full","fee":null,"payHr":null,"checked":"2026-12-21","needs":null,"needsNote":"Check the posting for license requirements","applyTip":"Search the job list for the department name if the link opens the main list.","sourceName":"National Testing Network","id":"j-mundelein","deptId":"a-mundelein","dept":"Mundelein","title":"Firefighter/Paramedic","city":"Mundelein","lat":42.263,"lng":-88.004,"deadline":"2027-03-15","deadlineNote":"Opens Jan 1, 2027. Apply through National Testing Network by Mar 15, 2027.","pay":88268,"payNote":"Rises to $123,317.","reqs":["Includes the National Testing Network Firefighter exam and PSSA","Other requirements aren't posted yet"],"apply":"https://candidates.nationaltestingnetwork.com/#/jobs/2466","source":"https://candidates.nationaltestingnetwork.com/#/jobs/2466"},
    {"type":"full","payHr":null,"checked":"2026-12-21","id":"j-chicagoridge","deptId":"a-chicago-ridge","needs":["medic","cpat"],"needsNote":"Paramedic license, or proof of current paramedic school enrollment, at application","dept":"Chicago Ridge","title":"Firefighter/Paramedic","city":"Chicago Ridge","lat":41.702,"lng":-87.777,"deadline":"2027-01-04","deadlineNote":"Apply online by 4:00 PM on Jan 4, 2027. The mandatory orientation and written exam are Jan 16, 2027, at 8:00 AM.","pay":76490.89,"payNote":"Plus a $950 clothing allowance and education stipends.","reqs":["Paramedic license, or proof of current enrollment in an accredited paramedic program, at application","CPAT card with ladder climb issued between Jan 16, 2026 and Jan 16, 2027","Age 21 to under 35 on Jan 16, 2027, unless exempt","U.S. citizen","High school diploma, GED or equivalent","Valid driver's license","Illinois residence within 6 months after probation"],"apply":"https://www.applytoserve.com/Application.aspx?ID=828","source":"https://www.applytoserve.com/Application.aspx?ID=828","sourceName":"Apply to Serve","fee":5},
    {"type":"full","payHr":null,"checked":"2026-12-21","id":"j-troy","deptId":"troy","needs":["medic","ffii","cpat"],"needsNote":"Paramedic license, firefighter certification and CPAT needed at time of hire","dept":"Troy FPD","title":"Firefighter/Paramedic","city":"Shorewood","lat":41.52,"lng":-88.2,"deadline":"2027-01-08","deadlineNote":"Apply online by 4:00 PM on Jan 8, 2027. The written exam is online Jan 19–21, 2027.","pay":75322,"payNote":"Rises to $85,220 after 5 years, plus an education incentive.","reqs":["Illinois paramedic license at time of hire","Firefighter II or Basic Operations Firefighter certification at time of hire","CPAT and ladder climb certification at time of hire","At least 21 at hire and under 35 on Jan 8, 2027, unless exempt","High school diploma or GED","Valid driver's license","Able to test into the Morris Hospital EMS System"],"apply":"https://www.applytoserve.com/Application.aspx?ID=832","source":"https://www.applytoserve.com/Application.aspx?ID=832","sourceName":"Apply to Serve","fee":25},
    {"type":"part","status":"open","pay":null,"fee":null,"deadline":null,"checked":"2026-12-21","id":"pt-antioch","deptId":"a-antioch","needs":["cpat"],"needsNote":"No firefighter or EMT license needed to apply","dept":"Antioch FPD","title":"Part-Time Firefighter","city":"Antioch","lat":42.465,"lng":-88.118,"deadlineNote":"Applications are always accepted. Hiring generally happens twice a year.","payHr":null,"payNote":null,"reqs":["Age 18 or older","High school diploma or equivalent","CPAT with ladder climb within 12 months of the application","Illinois firefighter and EMT-Basic certification within the department's timeframes after hire","Drug screening, medical exam and background check"],"applyTip":"Email the application to AFDAPP@antiochfire.org. Questions: (847) 395-5511.","apply":"https://www.antiochfire.org/career-center","source":"https://www.antiochfire.org/career-center","sourceName":"Antioch FPD"},
    {"type":"part","status":"open","pay":null,"fee":null,"deadline":null,"checked":"2026-12-21","id":"pt-beecher","deptId":"a-beecher","needs":["ffii","emt"],"dept":"Beecher FPD","title":"Part-Time Firefighter/Paramedic or Firefighter/EMT","city":"Beecher","lat":41.344,"lng":-87.612,"deadlineNote":"The district is accepting applications now, with no deadline listed.","payHr":20.09,"payNote":"$20.09/hour for Firefighter/EMT and $22.66/hour for Firefighter/Paramedic, effective May 1, 2026. Apparatus operators earn more. Shifts run 12 to 24 hours.","reqs":["Basic Operations Firefighter (OSFM)","Illinois EMT-Basic license (paramedic preferred), able to test into the Riverside EMS System","Age 18 or older","High school diploma or GED","Valid driver's license","No felony convictions"],"applyTip":"Drop off the application at 711 Penfield St., Beecher, Monday–Friday, 8 AM–4 PM. Single-role paramedics are considered case by case and sent to fire academy.","apply":"https://www.beecherfire.org/content/employment/2024%20BFPD%20Application.pdf","source":"https://www.beecherfire.org/content/employment/","sourceName":"Beecher FPD"},
    {"type":"part","status":"open","pay":null,"fee":null,"deadline":null,"checked":"2026-12-21","id":"pt-bristolkendall","deptId":"a-bristol-kendall-fpd","needs":["ffii","emt"],"dept":"Bristol Kendall FPD","title":"Part-Time Firefighter","city":"Yorkville","lat":41.702,"lng":-88.44,"deadlineNote":"Applications are accepted year-round.","payHr":null,"payNote":null,"reqs":["Basic Operations Firefighter certification","EMT-Basic license","Age 18 or older","High school diploma or GED","Valid driver's license","Work at least 96 hours a month"],"applyTip":"Return the application in person at Station 1, 103 Beaver St., Yorkville.","apply":"https://bkfire.org/wp-content/uploads/2026/05/BK_Part-time-Application.pdf","source":"https://bkfire.org/news/employment/","sourceName":"Bristol Kendall FPD"},
    {"type":"part","status":"open","pay":null,"fee":null,"deadline":null,"checked":"2026-12-21","id":"pt-barringtoncountryside","deptId":"a-barrington-countryside-fpd","needs":null,"needsNote":"Requirements for this role aren't listed on the careers page","dept":"Barrington Countryside FPD","title":"Paid-On-Premise Firefighter/Paramedic","city":"Barrington","lat":42.161,"lng":-88.138,"deadlineNote":"Listed as a current opportunity, with no deadline.","payHr":null,"payNote":null,"reqs":["Not listed for this role. Ask the district before you apply."],"applyTip":"Questions: (224) 848-4800.","apply":"https://www.bcfpd.org/application/","source":"https://www.bcfpd.org/careers/","sourceName":"Barrington Countryside FPD"},
    {"type":"part","status":"check","pay":null,"fee":null,"deadline":null,"checked":"2026-12-21","id":"pt-batavia","deptId":"a-batavia","needs":null,"needsNote":"Requirements are in the application packet","dept":"Batavia Fire Department","title":"Part-Time Firefighter","city":"Batavia","lat":41.848,"lng":-88.31,"deadlineNote":"The city posts a part-time application, but no deadline.","payHr":null,"payNote":null,"reqs":["See the supplemental forms in the application packet"],"applyTip":"Questions: Deputy Fire Chief John Lucas, (630) 454-2100.","apply":"https://www.bataviail.gov/o/police/page/part-time-firefighters","source":"https://www.bataviail.gov/o/police/page/part-time-firefighters","sourceName":"City of Batavia"},
    {"type":"part","status":"check","pay":null,"fee":null,"deadline":null,"checked":"2026-12-21","id":"pt-elburn","deptId":"a-elburn-countryside-fpd","needs":["emt"],"needsNote":"Must be certified as both a firefighter and an EMT or paramedic","dept":"Elburn & Countryside FPD","title":"Part-Time Firefighter/EMT or Firefighter/Paramedic","city":"Elburn","lat":41.882,"lng":-88.461,"deadlineNote":"The district posts an application, but no current opening or deadline.","payHr":null,"payNote":null,"reqs":["Firefighter certification","EMT-B or paramedic license"],"applyTip":"Call (630) 365-6855 to ask about current openings.","apply":"https://www.elburnfire.gov/content/parttime/ECFPD_Employment_Application%20FILLABLE%20FINAL.pdf","source":"https://www.elburnfire.gov/content/parttime/","sourceName":"Elburn & Countryside FPD"}
  ],

  /* Funding. for: emt | medic | fire. needs: college | fafsa | firefighter | workforce | hired */
  funding: [
    {"id":"wioa-cook","name":"WIOA Training Funds (Suburban Cook County)","provider":"Chicago Cook Workforce Partnership","amount":"Covers approved training costs","for":["emt","medic","fire"],"needs":["workforce"],"who":"Adults who are unemployed, underemployed or laid off and training in an approved program.","deadline":"Rolling","url":"https://www.cookcountyil.gov/agency/chicago-cook-workforce-partnership"},
    {"id":"wioa-lake","name":"WIOA Training Funds (Lake County)","provider":"Lake County Workforce Development","amount":"Covers approved training costs","for":["emt","medic","fire"],"needs":["workforce"],"who":"Adults who are unemployed, underemployed or laid off and training in an approved program.","deadline":"Rolling","url":"https://www.lakecountyil.gov/5269/Grant-Funded-Workforce-Training"},
    {"id":"wioa-kane","name":"WIOA Training Funds (Kane County)","provider":"Kane County Workforce Development Division","amount":"Covers approved training costs","for":["emt","medic","fire"],"needs":["workforce"],"who":"Adults who are unemployed, underemployed or laid off and training in an approved program.","deadline":"Rolling","url":"https://www2.kanecountyil.gov/WDD"},
    {"id":"wioa-mchenry","name":"WIOA Training Funds (McHenry County)","provider":"McHenry County Workforce Network","amount":"Covers approved training costs","for":["emt","medic","fire"],"needs":["workforce"],"who":"Adults who are unemployed, underemployed or laid off and training in an approved program.","deadline":"Rolling","url":"https://www.mchenry.edu/wioa/index.html"},
    {"id":"wioa-dupage","name":"WIOA Training Funds (DuPage County)","provider":"workNet DuPage","amount":"Covers approved training costs","for":["emt","medic","fire"],"needs":["workforce"],"who":"Adults who are unemployed, underemployed or laid off and training in an approved program. See who qualifies on Illinois workNet.","deadline":"Rolling","url":"https://www.illinoisworknet.com/WIOA/Pages/eligibleWIOAgroups.aspx"},
    {"id":"map","name":"Illinois MAP Grant","provider":"Illinois Student Assistance Commission","amount":"Up to $8,064 for 2026–27","for":["emt","medic"],"needs":["college","fafsa"],"who":"Illinois residents with financial need in a credit program at an Illinois college, such as Moraine Valley, Prairie State or South Suburban.","deadline":"No set deadline. File the FAFSA early, because funding can run out.","url":"https://www.isac.org/paying-college/find-isac-financial-aid-programs/grants/monetary-award-program-map"},
    { id:"pell", name:"Federal Pell Grant", provider:"U.S. Department of Education", amount:"Varies by need, up to $7,395 for 2026–27", for:["emt","medic"], needs:["college","fafsa"],
      who:"Students with financial need in an aid-eligible credit program. Some short EMT courses aren't aid-eligible (South Suburban's isn't).", deadline:"File the FAFSA", url:"https://studentaid.gov/understand-aid/types/grants/pell" },
    { id:"wioa", name:"WIOA Training Funds (Will County)", provider:"Will County Workforce Board / Illinois workNet", amount:"Covers approved training costs", for:["emt","medic","fire"], needs:["workforce"],
      who:"Adults who are unemployed, underemployed or laid off and training in an approved program.", deadline:"Rolling", url:"https://willcountyworkforceboard.com/" },
    {"id":"mvf","name":"Moraine Valley Foundation Scholarships","provider":"Moraine Valley Community College","amount":"$250 – $5,000","for":["emt","medic","fire"],"needs":["college"],"who":"Moraine Valley students. Includes a Police/Firefighter Scholarship and health-care scholarships. Requires a 300–500-word essay. The spring-semester window ends Jan 15, 2027. The main window for the next academic year runs Mar 31–May 31, and a fall window runs Jul 1–Aug 15.","deadline":"2027-01-15","url":"https://www.morainevalley.edu/tuition-and-fees/scholarships/"},
    { id:"naemt", name:"NAEMT Foundation Scholarship", provider:"National Association of EMTs", amount:"Up to $1,000 plus one-year student membership", for:["emt"], needs:[],
      who:"People entering an EMR or EMT course. Not for courses already taken.", deadline:"Mar 1–Apr 30 each year", url:"https://www.naemt.org/about-naemt/naemt-foundation/foundation-scholarships" },
    {"id":"ifca","name":"IFCA Foundation Annual Scholarship","provider":"Illinois Fire Chiefs Educational & Research Foundation","amount":"Not published","for":["medic","fire"],"needs":["firefighter"],"who":"Members of the Illinois fire service. Three categories: college courses, fire officer certification and fire service training.","deadline":"Jan 1–Mar 15 each year","url":"https://www.illinoisfirechiefs.org/aws/IFCA/pt/sp/scholarship"},
    { id:"ifsi", name:"IFSI Memorial Scholarships", provider:"Illinois Fire Service Institute", amount:"Six $1,000 grants", for:["fire"], needs:["firefighter"],
      who:"Illinois firefighters pursuing fire service training or education. Awarded through IFCA.", deadline:"Postmarked by Mar 15", url:"https://www.fsi.illinois.edu/content/giving/scholarship.cfm" },
    {"id":"hire","name":"Get Hired as an EMT, Then Earn Your Paramedic License","provider":"Fire departments (examples: Arlington Heights and New Lenox FPD)","amount":"Varies by department","for":["medic"],"needs":["hired"],"who":"Some departments hire people who earn the paramedic license after hire. Arlington Heights covers the cost and pays regular salary during paramedic school. New Lenox allows 18 months. Ask each department whether it helps pay.","deadline":"Tied to each department's hiring cycle","url":"https://www.vah.com/government/departments/fire/fire_department_recruitment.php"},
    {"id":"ivg","name":"Illinois Veteran Grant (IVG)","provider":"Illinois Student Assistance Commission","amount":"Covers eligible tuition and mandatory fees","for":["emt","medic","fire"],"needs":["veteran","college"],"who":"Illinois veterans with at least one year of active duty (or qualifying service) and an honorable discharge, at Illinois public community colleges and universities. Ask the college's financial aid office whether your EMT or paramedic course counts.","deadline":"Rolling","url":"https://www.isac.org/paying-college/find-isac-financial-aid-programs/grants/illinois-veteran-grant-program-ivg"},
    { id:"gibill", name:"Post-9/11 GI Bill (Non-College Degree Programs)", provider:"U.S. Department of Veterans Affairs", amount:"A monthly payment based on your class hours, service and location", for:["emt","medic","fire"], needs:["veteran"],
      who:"Veterans with GI Bill benefits. The VA lists EMT training as a covered program, and it can also pay back licensing and certification test fees.", deadline:"Rolling", url:"https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/non-college-degree-programs/" },
    {"id":"wcc-bykowski","name":"Eric Bykowski Memorial Scholarship","provider":"Waubonsee Community College Foundation","amount":"$1,000","for":["emt","medic","fire"],"needs":["college"],"who":"Waubonsee students majoring in fire science, EMT/paramedic or law enforcement. Students are considered automatically through the Foundation's General Application.","deadline":"2027-05-03","url":"https://waubonsee.academicworks.com/opportunities/3522"},
    {"id":"harper-metallica","name":"Metallica Scholars Initiative Scholarship","provider":"Harper College Educational Foundation","amount":"Up to $2,500","for":["fire"],"needs":["college"],"who":"Students in Harper's Basic Operations Firefighter Academy. Preference goes to students with financial need who aren't sponsored by a fire department.","deadline":"Fall 2026 applications closed Aug 31. The next deadline isn't posted yet.","url":"https://www.harpercollege.edu/foundation/metallica-scholars.php"},
    {"id":"jjc-crawford","name":"Kim Crawford Memorial Scholarship","provider":"Joliet Junior College","amount":"Not published","for":["emt","medic","fire"],"needs":["college"],"who":"JJC Fire Science/EMS students in their second year with a GPA of 3.0 or higher and financial need.","deadline":"Check the JJC scholarships page","url":"https://jjc.edu/choose-your-path/health-public-safety-human-services/fire-scienceems"}
  ],

  /* Continuing education for working firefighters. sessions: [{s: ISO start, e: ISO end (optional), t: label, u: that session's registration link (optional), seats (optional)}].
     IFSI rows (provider "IFSI") are rebuilt each week with tools/ifsi-refresh.js; gk is the "CITY|ZIP" key used to reuse map coordinates. */
  ce: {
 "courses": [
  {
   "id": "rfa-atf",
   "cat": "ff",
   "name": "Advanced Technician Firefighter",
   "cert": "Advanced Technician Firefighter",
   "aka": "ATF advanced firefighter FF II",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 825,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-03-15",
     "t": "Mar 15–19, 2027"
    },
    {
     "s": "2027-05-03",
     "t": "May 3–7, 2027"
    },
    {
     "s": "2027-08-23",
     "t": "Aug 23–27, 2027"
    },
    {
     "s": "2027-11-29",
     "t": "Nov 29–Dec 3, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-engine",
   "cat": "ff",
   "name": "Engine Company Operations",
   "cert": null,
   "aka": "",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 650,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-04-05",
     "t": "Apr 5–7, 2027"
    },
    {
     "s": "2027-06-28",
     "t": "Jun 28–30, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-truck",
   "cat": "ff",
   "name": "Truck Company Operations",
   "cert": null,
   "aka": "ladder aerial",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 650,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-10-19",
     "t": "Oct 19–21, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-scba",
   "cat": "ff",
   "name": "Advanced SCBA",
   "cert": null,
   "aka": "",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-09-20",
     "t": "Sep 20–22, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-ric",
   "cat": "ff",
   "name": "Rapid Intervention Company Operations",
   "cert": null,
   "aka": "RIT RIC firefighter survival",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 600,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-09-13",
     "t": "Sep 13–16, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-fsvo",
   "cat": "app",
   "name": "Fire Service Vehicle Operator",
   "cert": "Fire Service Vehicle Operator",
   "aka": "FSVO driver",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 200,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-15",
     "t": "Feb 15, 2027"
    },
    {
     "s": "2027-04-05",
     "t": "Apr 5, 2027"
    },
    {
     "s": "2027-05-24",
     "t": "May 24, 2027"
    },
    {
     "s": "2027-09-13",
     "t": "Sep 13, 2027"
    },
    {
     "s": "2027-11-22",
     "t": "Nov 22, 2027"
    }
   ],
   "note": "Taught during Basic Operations Firefighter academies. Contact the academy for open seats.",
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-fae",
   "cat": "app",
   "name": "Fire Apparatus Engineer",
   "cert": "Fire Apparatus Engineer",
   "aka": "FAE engineer pump operator driver",
   "provider": "Romeoville Fire Academy",
   "location": "WILCO Career Center, Romeoville",
   "lat": 41.64,
   "lng": -88.09,
   "cost": 800,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-03-29",
     "t": "Mar 29–Apr 2, 2027"
    },
    {
     "s": "2027-06-07",
     "t": "Jun 7–11, 2027"
    },
    {
     "s": "2027-08-02",
     "t": "Aug 2–6, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-fae",
   "cat": "app",
   "name": "Fire Apparatus Engineer (40 Hours)",
   "cert": "Fire Apparatus Engineer",
   "aka": "FAE engineer pump operator driver",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check the registration page.",
   "length": "40 hours",
   "sessions": [
    {
     "s": "2027-03-29",
     "t": "Mar 29–Apr 2, 2027"
    },
    {
     "s": "2027-06-21",
     "t": "Jun 21–25, 2027"
    },
    {
     "s": "2027-09-13",
     "t": "Sep 13–17, 2027"
    },
    {
     "s": "2027-09-27",
     "t": "Sep 27–Oct 1, 2027"
    }
   ],
   "note": null,
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog/index/fd5a6df6d57df6c9d7e8088d03e60411?filter=c2VhcmNoPSZjYXRlZ29yeSU1QjEwMDAyJTVEPTE%3D",
   "page": "https://www.nipsta.org/361/Fire-Apparatus-Engineer-FAE",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-rope-ops",
   "cat": "rescue",
   "name": "Rope Operations",
   "cert": "Rope Operations",
   "aka": "rope rescue high angle",
   "provider": "Romeoville Fire Academy",
   "location": "North Aurora FPD, North Aurora",
   "lat": 41.8,
   "lng": -88.33,
   "cost": 1000,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-04-05",
     "t": "Apr 5–9, 2027"
    },
    {
     "s": "2027-05-03",
     "t": "May 3–7, 2027"
    },
    {
     "s": "2027-08-09",
     "t": "Aug 9–13, 2027"
    },
    {
     "s": "2027-09-13",
     "t": "Sep 13–17, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-rope-tech",
   "cat": "rescue",
   "name": "Rope Technician",
   "cert": "Rope Technician",
   "aka": "rope rescue high angle",
   "provider": "Romeoville Fire Academy",
   "location": "North Aurora FPD, North Aurora",
   "lat": 41.8,
   "lng": -88.33,
   "cost": 1100,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-08-23",
     "t": "Aug 23–27, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-trench-ops",
   "cat": "rescue",
   "name": "Trench Operations",
   "cert": "Trench Operations",
   "aka": "trench rescue",
   "provider": "Romeoville Fire Academy",
   "location": "Troy FPD, Shorewood",
   "lat": 41.52,
   "lng": -88.2,
   "cost": 1200,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-04-26",
     "t": "Apr 26–29, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-trench-tech",
   "cat": "rescue",
   "name": "Trench Technician",
   "cert": "Trench Technician",
   "aka": "trench rescue",
   "provider": "Romeoville Fire Academy",
   "location": "Troy FPD, Shorewood",
   "lat": 41.52,
   "lng": -88.2,
   "cost": 1300,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-10-11",
     "t": "Oct 11–14, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-cs-ops",
   "cat": "rescue",
   "name": "Confined Space Operations",
   "cert": "Confined Space Operations",
   "aka": "confined space rescue",
   "provider": "Romeoville Fire Academy",
   "location": "North Aurora FPD, North Aurora",
   "lat": 41.8,
   "lng": -88.33,
   "cost": 950,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-17",
     "t": "May 17–21, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-col-ops",
   "cat": "rescue",
   "name": "Structural Collapse Operations",
   "cert": "Structural Collapse Operations",
   "aka": "collapse",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 1800,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-10-18",
     "t": "Oct 18–22, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-col-tech",
   "cat": "rescue",
   "name": "Structural Collapse Technician",
   "cert": "Structural Collapse Technician",
   "aka": "collapse",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 2500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-11-15",
     "t": "Nov 15–19, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-cpvr",
   "cat": "rescue",
   "name": "Common Passenger Vehicle Rescue (Formerly VMO)",
   "cert": "Common Passenger Vehicle Rescue",
   "aka": "VMO vehicle machinery operations extrication auto",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 1100,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-03-08",
     "t": "Mar 8–12, 2027"
    },
    {
     "s": "2027-04-26",
     "t": "Apr 26–30, 2027"
    },
    {
     "s": "2027-08-09",
     "t": "Aug 9–13, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-hvr",
   "cat": "rescue",
   "name": "Heavy Vehicle Rescue (Formerly VMT)",
   "cert": "Heavy Vehicle Rescue",
   "aka": "VMT vehicle machinery technician extrication truck bus",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 1200,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-06-21",
     "t": "Jun 21–25, 2027"
    },
    {
     "s": "2027-10-11",
     "t": "Oct 11–15, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-water-ops",
   "cat": "water",
   "name": "Surface Water Operations",
   "cert": "Surface Water Operations",
   "aka": "water ops water rescue",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 525,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-03-22",
     "t": "Mar 22–26, 2027"
    },
    {
     "s": "2027-08-16",
     "t": "Aug 16–20, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-swift",
   "cat": "water",
   "name": "Swift Water Rescue Technician",
   "cert": null,
   "aka": "swiftwater water rescue",
   "provider": "Romeoville Fire Academy",
   "location": "Pontiac Fire Department, Pontiac",
   "lat": 40.88,
   "lng": -88.63,
   "cost": 425,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-24",
     "t": "May 24–26, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-watercraft",
   "cat": "water",
   "name": "Watercraft Technician",
   "cert": "Watercraft Technician",
   "aka": "boat water rescue",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 400,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-06-17",
     "t": "Jun 17–18, 2027"
    },
    {
     "s": "2027-07-17",
     "t": "Jul 17 and 24, 2027 (weekends)"
    },
    {
     "s": "2027-09-09",
     "t": "Sep 9–10, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-ice",
   "cat": "water",
   "name": "Surface Ice Rescue Technician",
   "cert": null,
   "aka": "ice rescue",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 300,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-29",
     "t": "Jan 29, 2027"
    },
    {
     "s": "2027-02-06",
     "t": "Feb 6, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-hm-ops",
   "cat": "hazmat",
   "name": "Hazardous Materials Operations",
   "cert": "Hazardous Materials Operations",
   "aka": "hazmat",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 700,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-22",
     "t": "Feb 22–26, 2027"
    },
    {
     "s": "2027-04-12",
     "t": "Apr 12–16, 2027"
    },
    {
     "s": "2027-09-20",
     "t": "Sep 20–24, 2027"
    },
    {
     "s": "2027-11-29",
     "t": "Nov 29–Dec 3, 2027"
    }
   ],
   "note": "Taught during Basic Operations Firefighter academies. Contact the academy for open seats.",
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-hm-tech",
   "cat": "hazmat",
   "name": "Hazardous Materials Technician",
   "cert": "Hazardous Materials Technician",
   "aka": "hazmat",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 1500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-10-25",
     "t": "Oct 25–29 and Nov 1–5, 2027 (both weeks required)"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-cfo",
   "cat": "officer",
   "name": "Company Fire Officer",
   "cert": "Company Fire Officer",
   "aka": "lieutenant captain officer CFO",
   "provider": "Romeoville Fire Academy",
   "location": "Troy FPD, Shorewood",
   "lat": 41.52,
   "lng": -88.2,
   "cost": 1325,
   "costNote": "Phases 1 and 2: $1,325. Phase 3 (task book): $525.",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-04",
     "t": "Phase 1: Jan 4–8. Phase 2: Jan 11–15 and Jan 18–22. Phase 3 (task book): Feb 22–26, 2027"
    },
    {
     "s": "2027-08-02",
     "t": "Phase 1: Aug 2–6. Phase 2: Aug 9–13 and Aug 16–20. Phase 3 (task book): Sep 20–24, 2027"
    }
   ],
   "note": "You must pass the OSFM certification exam before starting the task book.",
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-afo",
   "cat": "officer",
   "name": "Advanced Fire Officer",
   "cert": "Advanced Fire Officer",
   "aka": "officer AFO",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 1325,
   "costNote": "Phases 1 and 2: $1,325. Phase 3 (task book): $525.",
   "length": null,
   "sessions": [
    {
     "s": "2027-11-01",
     "t": "Phase 1: Nov 1–5. Phase 2: Nov 8–12 and Nov 15–19. Phase 3 (task book): Dec 13–17, 2027"
    }
   ],
   "note": "You must pass the OSFM certification exam before starting the task book.",
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-chief",
   "cat": "officer",
   "name": "Chief Fire Officer",
   "cert": "Chief Fire Officer",
   "aka": "chief officer",
   "provider": "Romeoville Fire Academy",
   "location": "Troy FPD, Shorewood",
   "lat": 41.52,
   "lng": -88.2,
   "cost": 4200,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-28",
     "t": "Thursdays, Jan 28–Jul 15, 2027"
    }
   ],
   "note": "Exact in-person dates are given on acceptance.",
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-iso",
   "cat": "officer",
   "name": "Fire Department Incident Safety Officer",
   "cert": "Fire Department Incident Safety Officer",
   "aka": "ISO safety officer",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 550,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "t": "Feb 8–12, 2027"
    },
    {
     "s": "2027-08-16",
     "t": "Aug 16–20, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-inst1",
   "cat": "officer",
   "name": "Instructor I",
   "cert": "Fire Service Instructor I",
   "aka": "instructor teaching",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 550,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-15",
     "t": "Feb 15–19, 2027"
    },
    {
     "s": "2027-05-17",
     "t": "May 17–21, 2027"
    },
    {
     "s": "2027-12-06",
     "t": "Dec 6–10, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-inst2",
   "cat": "officer",
   "name": "Instructor II",
   "cert": "Fire Service Instructor II",
   "aka": "instructor teaching",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 550,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-09-27",
     "t": "Sep 27–Oct 1, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-bootcamp",
   "cat": "officer",
   "name": "Company Officer Boot Camp",
   "cert": null,
   "aka": "officer lieutenant",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 350,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-24",
     "t": "May 24–25, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-fcoa",
   "cat": "officer",
   "name": "Fire Company Officer Academy",
   "cert": null,
   "aka": "officer lieutenant",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 725,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-06-14",
     "t": "Jun 14–18, 2027"
    },
    {
     "s": "2027-10-04",
     "t": "Oct 4–8, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-coa",
   "cat": "officer",
   "name": "Command Officer Academy",
   "cert": null,
   "aka": "officer battalion chief command",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 725,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-06-14",
     "t": "Jun 14–18, 2027"
    },
    {
     "s": "2027-10-04",
     "t": "Oct 4–8, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-insp1",
   "cat": "prev",
   "name": "Fire Inspector I (with IFIA)",
   "cert": "Fire Inspector I",
   "aka": "inspector prevention",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": null,
   "costNote": "Contact the Illinois Fire Inspectors Association (IFIA).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-07",
     "t": "Thursdays, Jan 7–Feb 4, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-insp2",
   "cat": "prev",
   "name": "Fire Inspector II (with IFIA)",
   "cert": "Fire Inspector II",
   "aka": "inspector prevention",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": null,
   "costNote": "Contact the Illinois Fire Inspectors Association (IFIA).",
   "length": null,
   "sessions": [
    {
     "s": "2027-09-02",
     "t": "Thursdays, Sep 2–30, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-pfle",
   "cat": "prev",
   "name": "Public Fire and Life Safety Educator (with IFIA)",
   "cert": "Public Fire and Life Safety Educator I",
   "aka": "public education",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": null,
   "costNote": "Contact the Illinois Fire Inspectors Association (IFIA).",
   "length": null,
   "sessions": [
    {
     "s": "2027-07-26",
     "t": "Jul 26–30, 2027"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-inv",
   "cat": "prev",
   "name": "Fire Investigator",
   "cert": "Fire Investigator",
   "aka": "investigation arson cause origin",
   "provider": "Romeoville Fire Academy",
   "location": "Troy FPD, Shorewood",
   "lat": 41.52,
   "lng": -88.2,
   "cost": 1600,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-09-27",
     "t": "Sep 27–Oct 1, Oct 11–15 and Oct 25–29, 2027 (all three weeks required)"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "rfa-uas",
   "cat": "other",
   "name": "Public Safety UAS (Drone)",
   "cert": null,
   "aka": "drone UAS",
   "provider": "Romeoville Fire Academy",
   "location": "Romeoville Fire Academy, Romeoville",
   "lat": 41.655,
   "lng": -88.1,
   "cost": 500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-17",
     "t": "May 17–21, 2027 (Crete Township FPD)"
    },
    {
     "s": "2027-09-13",
     "t": "Sep 13–17, 2027 (Troy FPD)"
    }
   ],
   "note": null,
   "register": "https://romeoville.org/FormCenter/Fire-Academy-13/Fire-Classes-Online-Registration-Fire-Ac-370",
   "page": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "contact": "(815) 372-4042",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-atf",
   "cat": "ff",
   "name": "Advanced Technician Firefighter (40 Hours)",
   "cert": "Advanced Technician Firefighter",
   "aka": "ATF advanced firefighter",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": "40 hours",
   "sessions": [
    {
     "s": "2027-03-01",
     "t": "Mar 1–5, 2027"
    },
    {
     "s": "2027-05-17",
     "t": "May 17–21, 2027"
    },
    {
     "s": "2027-08-16",
     "t": "Aug 16–20, 2027"
    },
    {
     "s": "2027-11-15",
     "t": "Nov 15–19, 2027"
    }
   ],
   "note": null,
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/360/Advanced-Technician-Firefighter",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-vm",
   "cat": "rescue",
   "name": "Vehicle & Machinery: Common Passenger and Heavy Vehicle Rescue",
   "cert": "Common Passenger Vehicle Rescue",
   "aka": "VMO VMT extrication",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": "40 hours (8 online, 32 in person, Tue–Fri)",
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/374/Vehicle-Machinery-Programs",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-cs",
   "cat": "rescue",
   "name": "Confined Space Operations and Technician",
   "cert": "Confined Space Operations",
   "aka": "confined space",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/371/Confined-Space-Programs",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-rope",
   "cat": "rescue",
   "name": "Rope Operations and Technician",
   "cert": "Rope Operations",
   "aka": "rope rescue",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/367/Rope-Rescue-Programs",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-trench",
   "cat": "rescue",
   "name": "Trench Rescue Operations and Technician",
   "cert": "Trench Operations",
   "aka": "trench rescue",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/372/Trench-Rescue-Programs",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-col",
   "cat": "rescue",
   "name": "Structural Collapse Operations and Technician",
   "cert": "Structural Collapse Operations",
   "aka": "collapse",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/373/Collapse-Rescue-Programs",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-off",
   "cat": "officer",
   "name": "Fire Officer and Instructor Courses (CFO, AFO, Instructor I and II, ISO)",
   "cert": "Company Fire Officer",
   "aka": "officer instructor ISO lieutenant",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/394/Fire-Officer-Training",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-inv",
   "cat": "prev",
   "name": "Fire Investigator",
   "cert": "Fire Investigator",
   "aka": "investigation arson",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-05",
     "t": "Spring 2027: Apr 5–9, Apr 19–23 and May 3–7"
    },
    {
     "s": "2027-10-18",
     "t": "Fall 2027: Oct 18–22, Nov 1–5 and Nov 15–19"
    }
   ],
   "note": "Three one-week parts.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/488/Fire-Investigator",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "nip-hm",
   "cat": "hazmat",
   "name": "Hazardous Materials Operations and Technician",
   "cert": "Hazardous Materials Operations",
   "aka": "hazmat",
   "provider": "NIPSTA",
   "location": "NIPSTA, Glenview",
   "lat": 42.08,
   "lng": -87.82,
   "cost": null,
   "costNote": "Not listed. Check NIPSTA.",
   "length": null,
   "sessions": [],
   "note": "NIPSTA hasn't posted 2027 dates on this page yet.",
   "register": "https://secure.rec1.com/IL/nipsta-il/catalog",
   "page": "https://www.nipsta.org/338/Hazardous-Materials-Training",
   "contact": "(847) 998-8090",
   "checked": "2026-12-21"
  },
  {
   "id": "ofd-bluecard",
   "cat": "officer",
   "name": "Blue Card Incident Command",
   "cert": null,
   "aka": "incident commander IC command officer",
   "provider": "Orland Fire Protection District",
   "location": "Orland Training Facility, Orland Park",
   "lat": 41.6159,
   "lng": -87.8583,
   "cost": null,
   "costNote": "Not listed on the schedule. See the registration link.",
   "length": "3 days",
   "sessions": [
    {
     "s": "2027-01-26",
     "t": "Jan 26–28, 2027"
    },
    {
     "s": "2027-04-26",
     "t": "Apr 26–28, 2027"
    },
    {
     "s": "2027-08-30",
     "t": "Aug 30–Sep 1, 2027"
    },
    {
     "s": "2027-12-06",
     "t": "Dec 6–8, 2027"
    }
   ],
   "note": "Times and locations can change. Registration links are in the district's schedule table.",
   "register": "https://www.orlandfire.org/fire-service-training-the-remaining-2026-and-2027-course-schedule",
   "page": "https://www.orlandfire.org/fire-service-training-the-remaining-2026-and-2027-course-schedule",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-789-saintjacob",
   "cat": "hazmat",
   "name": "Flammable Liquids by Rail Awareness",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Saint Jacob (hosted by St. Jacob Twp. FPD)",
   "address": "113 E. Second St., Saint Jacob, IL 62281",
   "gk": "SAINT JACOB|62281",
   "lat": 38.7139,
   "lng": -89.7681,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2026-12-15",
     "e": "2026-12-15",
     "t": "Dec 15, 2026, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700151&session=133765",
     "seats": "14 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700151&session=133765",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=789",
   "contact": "(618) 644-4636",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1541-calumetcit",
   "cat": "app",
   "name": "iPUMPS",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Calumet City (hosted by Calumet City FD)",
   "address": "24 East State St., Calumet City, IL 60409",
   "gk": "CALUMET CITY|60409",
   "lat": 41.616,
   "lng": -87.5296,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2026-12-17",
     "e": "2026-12-17",
     "t": "Dec 17, 2026, 9 a.m.–1 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701041&session=135106",
     "seats": "29 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701041&session=135106",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1541",
   "contact": "(708) 891-8145",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-560-greenville",
   "cat": "ff",
   "name": "Fire Behavior and Reading Smoke",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Greenville (hosted by Greenville FPD)",
   "address": "1110 E. Harris St., Greenville, IL 62246",
   "gk": "GREENVILLE|62246",
   "lat": 38.8923,
   "lng": -89.4131,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2026-12-28",
     "e": "2026-12-28",
     "t": "Dec 28, 2026, 7 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700904&session=134876",
     "seats": "Full"
    }
   ],
   "note": "Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700904&session=134876",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=560",
   "contact": "(618) 664-4265",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-233-mattoon",
   "cat": "ff",
   "name": "Essentials I",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Mattoon (hosted by Lincoln FPD)",
   "address": "1100 Old Fellow, Mattoon, IL 61938",
   "gk": "MATTOON|61938",
   "lat": 39.4843,
   "lng": -88.3773,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-04",
     "e": "2027-01-25",
     "t": "Jan 4, Jan 11, Jan 18 and Jan 25, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701159&session=135285",
     "seats": "50 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701159&session=135285",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=233",
   "contact": "(217) 549-0482",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1609-springbay",
   "cat": "other",
   "name": "Fire Service Vehicle Operator / NFPA 1010",
   "cert": "Fire Service Vehicle Operator",
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Spring Bay (hosted by Spring Bay FPD)",
   "address": "310 W Missouri St., Spring Bay, IL 61611",
   "gk": "SPRING BAY|61611",
   "lat": 40.6862,
   "lng": -89.5492,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-09",
     "e": "2027-01-09",
     "t": "Jan 9, 2027, 8 a.m.–4 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701086&session=135171",
     "seats": "21 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701086&session=135171",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1609",
   "contact": "(309) 822-0152",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1604-rockford",
   "cat": "ff",
   "name": "Firefighter I / NFPA 1010 - Blended",
   "cert": "Basic Operations Firefighter",
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Rockford (hosted by Cherry Valley FPD)",
   "address": "4919 Blackhawk Road, Rockford, IL 61109",
   "gk": "ROCKFORD|61109",
   "lat": 42.2714,
   "lng": -89.094,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-09",
     "e": "2027-05-16",
     "t": "Jan 9–May 16, 2027 (11 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700984&session=134966",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700984&session=134966",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1604",
   "contact": "(815) 332-5382",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1604-sherman",
   "cat": "ff",
   "name": "Firefighter I / NFPA 1010 - Blended",
   "cert": "Basic Operations Firefighter",
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Sherman (hosted by Sherman FPD)",
   "address": "2215 E Andrew Road, Sherman, IL 62684",
   "gk": "SHERMAN|62684",
   "lat": 39.8937,
   "lng": -89.6048,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-09",
     "e": "2027-05-16",
     "t": "Jan 9–May 16, 2027 (11 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700986&session=134988",
     "seats": "13 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700986&session=134988",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1604",
   "contact": "(319) 572-3289",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1604-swansea",
   "cat": "ff",
   "name": "Firefighter I / NFPA 1010 - Blended",
   "cert": "Basic Operations Firefighter",
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Swansea (hosted by Swansea FD)",
   "address": "144 Huntwood Road, Swansea, IL 62226",
   "gk": "SWANSEA|62226",
   "lat": 38.5339,
   "lng": -89.989,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-09",
     "e": "2027-05-16",
     "t": "Jan 9–May 16, 2027 (11 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700988&session=135010",
     "seats": "3 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700988&session=135010",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1604",
   "contact": "(618) 234-3291",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1415-staunton",
   "cat": "officer",
   "name": "Attributes of Leading",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Staunton (hosted by Staunton FPD)",
   "address": "215 S. Wood St., Staunton, IL 62088",
   "gk": "STAUNTON|62088",
   "lat": 39.0122,
   "lng": -89.7885,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-11",
     "e": "2027-01-11",
     "t": "Jan 11, 2027, 6:30 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701026&session=135071",
     "seats": "27 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701026&session=135071",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1415",
   "contact": "(618) 780-4491",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1528-zeigler",
   "cat": "app",
   "name": "DRIVE (Driver Training)",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Zeigler (hosted by Zeigler FD)",
   "address": "301 Church Street, Zeigler, IL 62999",
   "gk": "ZEIGLER|62999",
   "lat": 37.8995,
   "lng": -89.052,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-11",
     "e": "2027-01-11",
     "t": "Jan 11, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701053&session=135118",
     "seats": "33 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701053&session=135118",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1528",
   "contact": "(618) 596-6301",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1353-chebanse",
   "cat": "hazmat",
   "name": "Hazardous Materials Refresher",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Chebanse (hosted by Otto Twp. FPD)",
   "address": "100 W Chebanse Ave, Chebanse, IL 60922",
   "gk": "CHEBANSE|60922",
   "lat": 41.0027,
   "lng": -87.9093,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-12",
     "e": "2027-01-12",
     "t": "Jan 12, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701148&session=135274"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701148&session=135274",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1353",
   "contact": "(815) 573-3403",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1646-champaign-online",
   "cat": "ff",
   "name": "BOF/NFPA 1010 Firefighter I - Module A",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Online",
   "address": null,
   "gk": null,
   "lat": null,
   "lng": null,
   "cost": 500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-16",
     "e": "2027-03-05",
     "t": "Jan 16–Mar 5, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700847&session=134804",
     "seats": "99 seats left"
    },
    {
     "s": "2027-07-31",
     "e": "2027-09-17",
     "t": "Jul 31–Sep 17, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800048&session=134807",
     "seats": "100 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700847&session=134804",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1646",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1045-golconda",
   "cat": "ff",
   "name": "Firefighting Tools - What You Need To Know",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Golconda (hosted by Rural Pope County FPD)",
   "address": "64 Franks Road, Golconda, IL 62938",
   "gk": "GOLCONDA|62938",
   "lat": 37.3673,
   "lng": -88.4864,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-18",
     "e": "2027-01-18",
     "t": "Jan 18, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700922&session=134896",
     "seats": "32 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700922&session=134896",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1045",
   "contact": "(618) 949-3789",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1541-lockport",
   "cat": "app",
   "name": "iPUMPS",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Lockport (hosted by Lockport FPD)",
   "address": "19623 W Renwick Rd, Lockport, IL 60441",
   "gk": "LOCKPORT|60441",
   "lat": 41.5895,
   "lng": -88.0578,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-19",
     "e": "2027-01-19",
     "t": "Jan 19, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701087&session=135172",
     "seats": "30 seats left"
    },
    {
     "s": "2027-01-20",
     "e": "2027-01-20",
     "t": "Jan 20, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701088&session=135173",
     "seats": "30 seats left"
    },
    {
     "s": "2027-01-21",
     "e": "2027-01-21",
     "t": "Jan 21, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701089&session=135174",
     "seats": "29 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701087&session=135172",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1541",
   "contact": "(815) 838-3287",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-431-columbia",
   "cat": "rescue",
   "name": "Responder Intervention Team - Basic",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Columbia (hosted by Columbia Vol. FPD)",
   "address": "1020 N. Main St., Columbia, IL 62236",
   "gk": "COLUMBIA|62236",
   "lat": 38.4428,
   "lng": -90.1998,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-19",
     "e": "2027-01-19",
     "t": "Jan 19, 2027, 6:30 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701114&session=135202",
     "seats": "30 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701114&session=135202",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=431",
   "contact": "(708) 606-5297",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-326-roodhouse",
   "cat": "ff",
   "name": "Thermal Imaging Camera",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Roodhouse (hosted by Roodhouse FPD)",
   "address": "1140 South State St., Roodhouse, IL 62082",
   "gk": "ROODHOUSE|62082",
   "lat": 39.4839,
   "lng": -90.3715,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-21",
     "e": "2027-01-21",
     "t": "Jan 21, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701027&session=135072",
     "seats": "29 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701027&session=135072",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=326",
   "contact": "(217) 589-4141",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-917-lawrencevi",
   "cat": "rescue",
   "name": "Grain Bin Rescue Operations",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Lawrenceville (hosted by Lawrence-Allison FPD)",
   "address": "1106 Walnut St., Lawrenceville, IL 62439",
   "gk": "LAWRENCEVILLE|62439",
   "lat": 38.7292,
   "lng": -87.6817,
   "cost": 300,
   "costNote": "Illinois rate. Out of state: $450.",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-22",
     "e": "2027-01-31",
     "t": "Jan 22–31, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700758&session=134662",
     "seats": "20 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700758&session=134662",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=917",
   "contact": "(618) 943-2828",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1439-peru",
   "cat": "hazmat",
   "name": "Hazardous Materials Awareness and Operations (470 - Ch 7, 9.2, 9.6)",
   "cert": "Hazardous Materials Operations",
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Peru (hosted by Peru FD)",
   "address": "816 West St., Peru, IL 61354",
   "gk": "PERU|61354",
   "lat": 41.3273,
   "lng": -89.1288,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-23",
     "e": "2027-01-31",
     "t": "Jan 23–31, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701140&session=135237",
     "seats": "15 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701140&session=135237",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1439",
   "contact": "(815) 224-2141",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-560-alhambra",
   "cat": "ff",
   "name": "Fire Behavior and Reading Smoke",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Alhambra (hosted by Alhambra Community FPD)",
   "address": "Alhambra Fireman & Legion Park & Hall, Alhambra, IL 62001",
   "gk": "ALHAMBRA|62001",
   "lat": 38.8884,
   "lng": -89.7315,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-25",
     "e": "2027-01-25",
     "t": "Jan 25, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701061&session=135139",
     "seats": "19 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701061&session=135139",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=560",
   "contact": "(618) 560-3553",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1670-lockport",
   "cat": "officer",
   "name": "Instructor II / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Lockport (hosted by Homer Twp. FPD)",
   "address": "16050 S. Cedar Rd, Lockport, IL 60491",
   "gk": "LOCKPORT|60491",
   "lat": 41.5895,
   "lng": -88.0578,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-25",
     "e": "2027-01-29",
     "t": "Jan 25–29, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701071&session=135153",
     "seats": "14 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701071&session=135153",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1670",
   "contact": "(815) 838-5006",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1436-chicagohei",
   "cat": "hazmat",
   "name": "Pipeline Emergencies - First Responder Awareness",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Chicago Heights (hosted by Chicago Heights FD)",
   "address": "1600 State Street, Chicago Heights, IL 60411",
   "gk": "CHICAGO HTS|60411",
   "lat": 41.5063,
   "lng": -87.6357,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-01-26",
     "e": "2027-01-26",
     "t": "Jan 26, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701007&session=135052",
     "seats": "25 seats left"
    },
    {
     "s": "2027-01-27",
     "e": "2027-01-27",
     "t": "Jan 27, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701008&session=135053",
     "seats": "25 seats left"
    },
    {
     "s": "2027-01-28",
     "e": "2027-01-28",
     "t": "Jan 28, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701009&session=135054",
     "seats": "25 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701007&session=135052",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1436",
   "contact": "(309) 303-4579",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-409-farmercity",
   "cat": "hazmat",
   "name": "Hazardous Materials Awareness - NFPA",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Farmer City (hosted by Farmer City FD)",
   "address": "200 E. Clinton Ave., Farmer City, IL 61842",
   "gk": "FARMER CITY|61842",
   "lat": 40.2434,
   "lng": -88.6426,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-01-30",
     "e": "2027-01-30",
     "t": "Jan 30, 2027, 8 a.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701143&session=135264"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701143&session=135264",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=409",
   "contact": "(217) 390-4233",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-579-springfiel",
   "cat": "hazmat",
   "name": "All Hazards Logistics Section Chief (L 0967)",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Springfield (hosted by Iema-Ohs (springfield))",
   "address": "Cms Regional Complex, Springfield, IL 62711",
   "gk": "SPRINGFIELD|62711",
   "lat": 39.799,
   "lng": -89.644,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $1,000.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-01",
     "e": "2027-02-05",
     "t": "Feb 1–5, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701147&session=135273",
     "seats": "24 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701147&session=135273",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=579",
   "contact": "(217) 299-1622",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1650-marengo",
   "cat": "officer",
   "name": "Fire Department Incident Safety Officer / NFPA 1550",
   "cert": "Fire Department Incident Safety Officer",
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Marengo (hosted by Marengo FPD)",
   "address": "Marengo FPD, Marengo, IL 60152",
   "gk": "MARENGO|60152",
   "lat": 42.2501,
   "lng": -88.6081,
   "cost": 650,
   "costNote": "Illinois rate. Out of state: $850.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-01",
     "e": "2027-02-05",
     "t": "Feb 1–5, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700717&session=134616",
     "seats": "13 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700717&session=134616",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1650",
   "contact": "(815) 568-8912",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1650-champaign",
   "cat": "officer",
   "name": "Fire Department Incident Safety Officer / NFPA 1550",
   "cert": "Fire Department Incident Safety Officer",
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "Illinois Fire Service Institute, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 650,
   "costNote": "Illinois rate. Out of state: $850.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-01",
     "e": "2027-02-05",
     "t": "Feb 1–5, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700799&session=134713",
     "seats": "27 seats left"
    },
    {
     "s": "2027-12-06",
     "e": "2027-12-10",
     "t": "Dec 6–10, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800016&session=134714",
     "seats": "30 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700799&session=134713",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1650",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1171-crystallak",
   "cat": "prev",
   "name": "NFA Plans Review for Fire and Life Safety",
   "cert": null,
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Crystal Lake (hosted by Crystal Lake FD)",
   "address": "Crystal Lake FD, Crystal Lake, IL 60014",
   "gk": "CRYSTAL LAKE|60014",
   "lat": 42.2411,
   "lng": -88.3162,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-01",
     "e": "2027-02-06",
     "t": "Feb 1–6, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700527&session=134373",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700527&session=134373",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1171",
   "contact": "(815) 356-3643",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-595-alhambra",
   "cat": "other",
   "name": "Fire Ground Communications",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Alhambra (hosted by Alhambra Community FPD)",
   "address": "Alhambra Fireman & Legion Park & Hall, Alhambra, IL 62001",
   "gk": "ALHAMBRA|62001",
   "lat": 38.8884,
   "lng": -89.7315,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "e": "2027-02-08",
     "t": "Feb 8, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701079&session=135162",
     "seats": "28 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701079&session=135162",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=595",
   "contact": "(618) 365-5656",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1029-johnsburg",
   "cat": "prev",
   "name": "Fire Investigator",
   "cert": "Fire Investigator",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Johnsburg (hosted by Mchenry Township FPD)",
   "address": "3710 N. Johnsburg Road, Johnsburg, IL 60051",
   "gk": "JOHNSBURG|60051",
   "lat": 42.38,
   "lng": -88.242,
   "cost": 2500,
   "costNote": "Illinois rate. Out of state: $2,950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "e": "2027-02-26",
     "t": "Feb 8–26, 2027 (3 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701085&session=135168",
     "seats": "21 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701085&session=135168",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1029",
   "contact": "(815) 385-0075",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1090-addison",
   "cat": "prev",
   "name": "NFA Residential Sprinkler Plan Review",
   "cert": null,
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Addison (hosted by Addison FPD)",
   "address": "Addison FPD, Addison, IL 60101",
   "gk": "ADDISON|60101",
   "lat": 41.9317,
   "lng": -87.989,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "e": "2027-02-09",
     "t": "Feb 8–9, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700525&session=134371",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700525&session=134371",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1090",
   "contact": "(630) 628-3100",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1393-staunton",
   "cat": "ff",
   "name": "Respectful Entry",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Staunton (hosted by Staunton FPD)",
   "address": "215 S. Wood St., Staunton, IL 62088",
   "gk": "STAUNTON|62088",
   "lat": 39.0122,
   "lng": -89.7885,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "e": "2027-02-08",
     "t": "Feb 8, 2027, 6:30 p.m.–10 p.m.",
     "seats": "30 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Register by phone with the host department.",
   "register": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1393",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1393",
   "contact": "(618) 780-4491",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1702-champaign",
   "cat": "rescue",
   "name": "RIT Chief Under Fire",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 2650,
   "costNote": "Illinois rate. Out of state: $2,850.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "e": "2027-02-11",
     "t": "Feb 8–11, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701035&session=135097",
     "seats": "10 seats left"
    },
    {
     "s": "2027-05-03",
     "e": "2027-05-06",
     "t": "May 3–6, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701036&session=135098",
     "seats": "10 seats left"
    },
    {
     "s": "2027-05-17",
     "e": "2027-05-20",
     "t": "May 17–20, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701037&session=135099",
     "seats": "8 seats left"
    },
    {
     "s": "2027-11-08",
     "e": "2027-11-11",
     "t": "Nov 8–11, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800069&session=135101",
     "seats": "6 seats left"
    },
    {
     "s": "2027-11-29",
     "e": "2027-12-02",
     "t": "Nov 29–Dec 2, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800068&session=135100",
     "seats": "11 seats left"
    },
    {
     "s": "2027-12-13",
     "e": "2027-12-16",
     "t": "Dec 13–16, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800070&session=135102",
     "seats": "14 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701035&session=135097",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1702",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1701-champaign",
   "cat": "rescue",
   "name": "RIT Under Fire",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 2650,
   "costNote": "Illinois rate. Out of state: $2,850.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-08",
     "e": "2027-02-11",
     "t": "Feb 8–11, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701032&session=135091",
     "seats": "Full"
    },
    {
     "s": "2027-05-03",
     "e": "2027-05-06",
     "t": "May 3–6, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701033&session=135092",
     "seats": "Full"
    },
    {
     "s": "2027-05-17",
     "e": "2027-05-20",
     "t": "May 17–20, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701034&session=135093",
     "seats": "1 seat left"
    },
    {
     "s": "2027-11-08",
     "e": "2027-11-11",
     "t": "Nov 8–11, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800066&session=135095",
     "seats": "Full"
    },
    {
     "s": "2027-11-29",
     "e": "2027-12-02",
     "t": "Nov 29–Dec 2, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800065&session=135094",
     "seats": "2 seats left"
    },
    {
     "s": "2027-12-13",
     "e": "2027-12-16",
     "t": "Dec 13–16, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800067&session=135096",
     "seats": "33 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701032&session=135091",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1701",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1541-elkville",
   "cat": "app",
   "name": "iPUMPS",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Elkville (hosted by Elkville FD)",
   "address": "103 N 5th Street, Elkville, IL 62932",
   "gk": "ELKVILLE|62932",
   "lat": 37.9102,
   "lng": -89.2358,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-10",
     "e": "2027-02-10",
     "t": "Feb 10, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701100&session=135188",
     "seats": "31 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701100&session=135188",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1541",
   "contact": "(618) 357-0949",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1541-mountverno",
   "cat": "app",
   "name": "iPUMPS",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Mount Vernon (hosted by Mount Vernon City FD)",
   "address": "714 S 42nd Street, Mount Vernon, IL 62864",
   "gk": "MOUNT VERNON|62864",
   "lat": 38.3173,
   "lng": -88.9031,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-11",
     "e": "2027-02-11",
     "t": "Feb 11, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701167&session=135311",
     "seats": "30 seats left"
    },
    {
     "s": "2027-02-12",
     "e": "2027-02-12",
     "t": "Feb 12, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701168&session=135312",
     "seats": "30 seats left"
    },
    {
     "s": "2027-02-13",
     "e": "2027-02-13",
     "t": "Feb 13, 2027, 1 p.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701169&session=135313",
     "seats": "30 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701167&session=135311",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1541",
   "contact": "(618) 242-6880",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-560-forreston",
   "cat": "ff",
   "name": "Fire Behavior and Reading Smoke",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Forreston (hosted by Forreston FPD)",
   "address": "301 E. Main St., Forreston, IL 61030",
   "gk": "FORRESTON|61030",
   "lat": 42.1262,
   "lng": -89.5791,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-15",
     "e": "2027-02-15",
     "t": "Feb 15, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701149&session=135275",
     "seats": "48 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701149&session=135275",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=560",
   "contact": "(815) 138-1241",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1603-champaign",
   "cat": "ff",
   "name": "Firefighter I / NFPA 1010 - Academy",
   "cert": "Basic Operations Firefighter",
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 8500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-15",
     "e": "2027-04-09",
     "t": "Feb 15–Apr 9, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700742&session=134645",
     "seats": "28 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700742&session=134645",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1603",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1045-alhambra",
   "cat": "ff",
   "name": "Firefighting Tools - What You Need To Know",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Alhambra (hosted by Alhambra Community FPD)",
   "address": "Alhambra Fireman & Legion Park & Hall, Alhambra, IL 62001",
   "gk": "ALHAMBRA|62001",
   "lat": 38.8884,
   "lng": -89.7315,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-15",
     "e": "2027-02-15",
     "t": "Feb 15, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701138&session=135235",
     "seats": "26 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701138&session=135235",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1045",
   "contact": "(618) 365-5656",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1438-champaign",
   "cat": "prev",
   "name": "Youth Firesetting Prevention and Intervention Specialist",
   "cert": "Youth Firesetter Intervention Specialist",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 250,
   "costNote": "Illinois rate. Out of state: $450.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-18",
     "e": "2027-02-19",
     "t": "Feb 18–19, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700845&session=134796",
     "seats": "29 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700845&session=134796",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1438",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-917-mountcarme",
   "cat": "rescue",
   "name": "Grain Bin Rescue Operations",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Mount Carmel (hosted by Mount Carmel FD)",
   "address": "830 Walnut St., Mount Carmel, IL 62863",
   "gk": "MOUNT CARMEL|62863",
   "lat": 38.4109,
   "lng": -87.7614,
   "cost": 300,
   "costNote": "Illinois rate. Out of state: $450.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-19",
     "e": "2027-03-07",
     "t": "Feb 19–Mar 7, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700762&session=134668",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700762&session=134668",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=917",
   "contact": "(618) 262-4311",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-538-bethany",
   "cat": "other",
   "name": "ICS 300 - Intermediate ICS (O0465)",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Bethany (hosted by Bethany FPD)",
   "address": "Bethany FPD, Bethany, IL 61914",
   "gk": "BETHANY|61914",
   "lat": 39.6456,
   "lng": -88.7381,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $750.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-19",
     "e": "2027-02-21",
     "t": "Feb 19–21, 2027, 6 p.m.–7 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701042&session=135107",
     "seats": "1 seat left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701042&session=135107",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=538",
   "contact": "(217) 665-3726",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1670-oregon",
   "cat": "officer",
   "name": "Instructor II / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Oregon (hosted by Oregon FD)",
   "address": "100 W. Washington St., Oregon, IL 61061",
   "gk": "OREGON|61061",
   "lat": 42.0148,
   "lng": -89.3323,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-20",
     "e": "2027-02-28",
     "t": "Feb 20–28, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700702&session=134597",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700702&session=134597",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1670",
   "contact": "(815) 732-7214",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1440-peoria",
   "cat": "other",
   "name": "Accountability and Tracking of Companies",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Peoria (hosted by Limestone Township Fpd-Peoria Co.)",
   "address": "7800 W. Plank Rd., Peoria, IL 61604",
   "gk": "PEORIA|61604",
   "lat": 40.6939,
   "lng": -89.5891,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-22",
     "e": "2027-02-22",
     "t": "Feb 22, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701132&session=135229",
     "seats": "34 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701132&session=135229",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1440",
   "contact": "(309) 573-8600",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1650-maywood",
   "cat": "officer",
   "name": "Fire Department Incident Safety Officer / NFPA 1550",
   "cert": "Fire Department Incident Safety Officer",
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Maywood (hosted by Maywood FD)",
   "address": "Economic Empowerment Center, Maywood, IL 60153",
   "gk": "MAYWOOD|60153",
   "lat": 41.879,
   "lng": -87.8436,
   "cost": 650,
   "costNote": "Illinois rate. Out of state: $850.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-22",
     "e": "2027-02-26",
     "t": "Feb 22–26, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701048&session=135113",
     "seats": "17 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701048&session=135113",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1650",
   "contact": "(708) 681-8860",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1015-orlandpark",
   "cat": "rescue",
   "name": "Rope Rescue Awareness and Operations",
   "cert": "Rope Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 163rd Pl., Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 0,
   "costNote": "Illinois rate. Out of state: $2,350.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-22",
     "e": "2027-02-26",
     "t": "Feb 22–26, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700806&session=134721",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700806&session=134721",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1015",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1436-cicero",
   "cat": "hazmat",
   "name": "Pipeline Emergencies - First Responder Awareness",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Cicero (hosted by Cicero FD)",
   "address": "5303 W 25th St., Cicero, IL 60804",
   "gk": "CICERO|60804",
   "lat": 41.8455,
   "lng": -87.754,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-02-23",
     "e": "2027-02-23",
     "t": "Feb 23, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700872&session=134836",
     "seats": "23 seats left"
    },
    {
     "s": "2027-02-24",
     "e": "2027-02-24",
     "t": "Feb 24, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700873&session=134837",
     "seats": "23 seats left"
    },
    {
     "s": "2027-02-25",
     "e": "2027-02-25",
     "t": "Feb 25, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700874&session=134838",
     "seats": "23 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700872&session=134836",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1436",
   "contact": "(708) 268-0616",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-482-decatur",
   "cat": "ff",
   "name": "Basic Engine Company Operations",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Decatur (hosted by Harristown FPD)",
   "address": "4417 W. Main St., Decatur, IL 62522",
   "gk": "DECATUR|62522",
   "lat": 39.8454,
   "lng": -88.9524,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-27",
     "e": "2027-02-27",
     "t": "Feb 27, 2027, 8 a.m.–4 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701069&session=135149",
     "seats": "35 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701069&session=135149",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=482",
   "contact": "(217) 423-2912",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1607-champaign",
   "cat": "ff",
   "name": "Firefighter II / NFPA 1010 - Advanced Technician Firefighter",
   "cert": "Advanced Technician Firefighter",
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1550,
   "costNote": "Illinois rate. Out of state: $1,750.",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-27",
     "e": "2027-03-07",
     "t": "Feb 27–Mar 7, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700836&session=134777",
     "seats": "24 seats left"
    },
    {
     "s": "2027-04-19",
     "e": "2027-04-23",
     "t": "Apr 19–23, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700837&session=134779",
     "seats": "30 seats left"
    },
    {
     "s": "2027-10-11",
     "e": "2027-10-15",
     "t": "Oct 11–15, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800040&session=134780",
     "seats": "34 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700836&session=134777",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1607",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-431-cedarville",
   "cat": "rescue",
   "name": "Responder Intervention Team - Basic",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Cedarville (hosted by Cedarville FPD)",
   "address": "245 N. Stephenson, Cedarville, IL 61013",
   "gk": "CEDARVILLE|61013",
   "lat": 42.376,
   "lng": -89.6332,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-02-27",
     "e": "2027-02-27",
     "t": "Feb 27, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701074&session=135157",
     "seats": "37 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701074&session=135157",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=431",
   "contact": "(815) 291-9109",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1507-champaign",
   "cat": "prev",
   "name": "Fire and Life Safety Educator I",
   "cert": "Public Fire and Life Safety Educator I",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 750,
   "costNote": "Illinois rate. Out of state: $950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-01",
     "e": "2027-03-05",
     "t": "Mar 1–5, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700844&session=134795",
     "seats": "22 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700844&session=134795",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1507",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-547-alhambra",
   "cat": "other",
   "name": "Fire Ground Search and Rescue",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Alhambra (hosted by Alhambra Community FPD)",
   "address": "Alhambra Fireman & Legion Park & Hall, Alhambra, IL 62001",
   "gk": "ALHAMBRA|62001",
   "lat": 38.8884,
   "lng": -89.7315,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-01",
     "e": "2027-03-01",
     "t": "Mar 1, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701139&session=135236",
     "seats": "28 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701139&session=135236",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=547",
   "contact": "(618) 365-5656",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-149-plainfield",
   "cat": "officer",
   "name": "Fireground Command Officer School",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Plainfield (hosted by Plainfield FPD)",
   "address": "23748 W 135th Street, Plainfield, IL 60544",
   "gk": "PLAINFIELD|60544",
   "lat": 41.6087,
   "lng": -88.2054,
   "cost": 1975,
   "costNote": "Illinois rate. Out of state: $2,175.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-01",
     "e": "2027-03-05",
     "t": "Mar 1–5, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700827&session=134760"
    },
    {
     "s": "2027-09-13",
     "e": "2027-09-17",
     "t": "Sep 13–17, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800033&session=134764"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700827&session=134760",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=149",
   "contact": "(815) 436-5335",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-148-plainfield",
   "cat": "officer",
   "name": "Fireground Company Officer School",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Plainfield (hosted by Plainfield FPD)",
   "address": "23748 W 135th Street, Plainfield, IL 60544",
   "gk": "PLAINFIELD|60544",
   "lat": 41.6087,
   "lng": -88.2054,
   "cost": 1975,
   "costNote": "Illinois rate. Out of state: $2,175.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-01",
     "e": "2027-03-05",
     "t": "Mar 1–5, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700826&session=134759",
     "seats": "23 seats left"
    },
    {
     "s": "2027-09-13",
     "e": "2027-09-17",
     "t": "Sep 13–17, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800032&session=134763",
     "seats": "23 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700826&session=134759",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=148",
   "contact": "(815) 436-5335",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-595-freeport",
   "cat": "other",
   "name": "Fire Ground Communications",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Freeport (hosted by Freeport FD)",
   "address": "1650 S. Walnut, Freeport, IL 61032",
   "gk": "FREEPORT|61032",
   "lat": 42.2967,
   "lng": -89.6212,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-02",
     "e": "2027-03-02",
     "t": "Mar 2, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701128&session=135224",
     "seats": "28 seats left"
    },
    {
     "s": "2027-03-03",
     "e": "2027-03-03",
     "t": "Mar 3, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701129&session=135225",
     "seats": "28 seats left"
    },
    {
     "s": "2027-03-04",
     "e": "2027-03-04",
     "t": "Mar 4, 2027, 8 a.m.–noon",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701130&session=135226",
     "seats": "29 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701128&session=135224",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=595",
   "contact": "(815) 235-8217",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1541-lockport2",
   "cat": "app",
   "name": "iPUMPS",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Lockport (hosted by Homer Twp. FPD)",
   "address": "16050 S Cedar Road, Lockport, IL 60491",
   "gk": "LOCKPORT|60491",
   "lat": 41.5895,
   "lng": -88.0578,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-03",
     "e": "2027-03-03",
     "t": "Mar 3, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701090&session=135175",
     "seats": "29 seats left"
    },
    {
     "s": "2027-03-04",
     "e": "2027-03-04",
     "t": "Mar 4, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701091&session=135176",
     "seats": "30 seats left"
    },
    {
     "s": "2027-03-05",
     "e": "2027-03-05",
     "t": "Mar 5, 2027, 8 a.m.–2 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701092&session=135177",
     "seats": "28 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701090&session=135175",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1541",
   "contact": "(815) 838-5006",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-538-freeport",
   "cat": "other",
   "name": "ICS 300 - Intermediate ICS (O0465)",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Freeport (hosted by Freeport FD)",
   "address": "Freeport FD, Freeport, IL 61032",
   "gk": "FREEPORT|61032",
   "lat": 42.2967,
   "lng": -89.6212,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $750.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-05",
     "e": "2027-03-07",
     "t": "Mar 5–7, 2027, 6 p.m.–7 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701044&session=135109",
     "seats": "1 seat left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701044&session=135109",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=538",
   "contact": "(815) 235-8217",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1100-champaign",
   "cat": "ff",
   "name": "Firefighter-II Challenge Exam - Skills Assessment",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 650,
   "costNote": "Illinois rate. Out of state: $750.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-06",
     "e": "2027-03-07",
     "t": "Mar 6–7, 2027, 7 a.m.–6 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700860&session=134820",
     "seats": "4 seats left"
    },
    {
     "s": "2027-04-22",
     "e": "2027-04-23",
     "t": "Apr 22–23, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700861&session=134821",
     "seats": "4 seats left"
    },
    {
     "s": "2027-10-14",
     "e": "2027-10-15",
     "t": "Oct 14–15, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800051&session=134822",
     "seats": "4 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700860&session=134820",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1100",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1003-orlandpark",
   "cat": "rescue",
   "name": "Confined Space Rescue Awareness and Operations",
   "cert": "Confined Space Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 163rd Pl., Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 0,
   "costNote": "Illinois rate. Out of state: $2,275.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-08",
     "e": "2027-03-12",
     "t": "Mar 8–12, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700808&session=134724",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700808&session=134724",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1003",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-570-golconda",
   "cat": "ff",
   "name": "Residential Building Operations",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Golconda (hosted by Rural Pope County FPD)",
   "address": "64 Franks Road, Golconda, IL 62938",
   "gk": "GOLCONDA|62938",
   "lat": 37.3673,
   "lng": -88.4864,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-08",
     "e": "2027-03-08",
     "t": "Mar 8, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700923&session=134897",
     "seats": "33 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700923&session=134897",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=570",
   "contact": "(618) 949-3789",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-539-freeport",
   "cat": "other",
   "name": "ICS 400 - Advanced ICS for Complex Incidents (O0467)",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Freeport (hosted by Freeport FD)",
   "address": "Freeport FD, Freeport, IL 61032",
   "gk": "FREEPORT|61032",
   "lat": 42.2967,
   "lng": -89.6212,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $650.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-13",
     "e": "2027-03-14",
     "t": "Mar 13–14, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701045&session=135110",
     "seats": "1 seat left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701045&session=135110",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=539",
   "contact": "(815) 235-8217",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1667-flossmoor",
   "cat": "officer",
   "name": "Instructor I / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Flossmoor (hosted by Flossmoor FD)",
   "address": "2828 Flossmoor Rd, Flossmoor, IL 60422",
   "gk": "FLOSSMOOR|60422",
   "lat": 41.5428,
   "lng": -87.6848,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-13",
     "e": "2027-03-21",
     "t": "Mar 13–21, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700877&session=134841",
     "seats": "21 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700877&session=134841",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1667",
   "contact": "(708) 798-3885",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-691-champaign",
   "cat": "ff",
   "name": "Light and Fight - On Campus",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $325.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-13",
     "e": "2027-03-13",
     "t": "Mar 13, 2027, 8 a.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700814&session=134735",
     "seats": "49 seats left"
    },
    {
     "s": "2027-03-27",
     "e": "2027-03-27",
     "t": "Mar 27, 2027, 8 a.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700815&session=134736",
     "seats": "60 seats left"
    },
    {
     "s": "2027-05-08",
     "e": "2027-05-08",
     "t": "May 8, 2027, 8 a.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700816&session=134737",
     "seats": "60 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700814&session=134735",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=691",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-650-maplepark",
   "cat": "other",
   "name": "NWCG S-219 Ignition Operations",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Maple Park (hosted by Maple Park-Countryside FPD)",
   "address": "50w262 Harter Rd., Maple Park, IL 60151",
   "gk": "MAPLE PARK|60151",
   "lat": 41.9075,
   "lng": -88.5992,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-13",
     "e": "2027-03-14",
     "t": "Mar 13–14, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700870&session=134834",
     "seats": "19 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700870&session=134834",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=650",
   "contact": "(815) 827-3126",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-41-champaign",
   "cat": "ff",
   "name": "Engine Company Operations",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 900,
   "costNote": "Illinois rate. Out of state: $1,100.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-15",
     "e": "2027-03-17",
     "t": "Mar 15–17, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700832&session=134770",
     "seats": "23 seats left"
    },
    {
     "s": "2027-08-30",
     "e": "2027-09-01",
     "t": "Aug 30–Sep 1, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800037&session=134774",
     "seats": "21 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700832&session=134770",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=41",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-592-pearlcity",
   "cat": "app",
   "name": "Hydrant Supply Operations",
   "cert": null,
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Pearl City (hosted by Pearl City FPD)",
   "address": "300 Station St., Pearl City, IL 61062",
   "gk": "PEARL CITY|61062",
   "lat": 42.2653,
   "lng": -89.826,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-15",
     "e": "2027-03-15",
     "t": "Mar 15, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701080&session=135163",
     "seats": "31 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701080&session=135163",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=592",
   "contact": "(815) 443-2514",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1016-champaign",
   "cat": "rescue",
   "name": "Structural Collapse Rescue Awareness and Operations",
   "cert": "Structural Collapse Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr., Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $3,275.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-15",
     "e": "2027-03-19",
     "t": "Mar 15–19, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700823&session=134748",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700823&session=134748",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1016",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-559-polo",
   "cat": "ff",
   "name": "Building Construction",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Polo (hosted by Polo FPD)",
   "address": "206 S. Franklin Ave, Polo, IL 61064",
   "gk": "POLO|61064",
   "lat": 41.9861,
   "lng": -89.5793,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-17",
     "e": "2027-03-17",
     "t": "Mar 17, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701081&session=135164",
     "seats": "25 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701081&session=135164",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=559",
   "contact": "(815) 946-2153",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-238-champaign",
   "cat": "ff",
   "name": "Truck Company Operations",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1100,
   "costNote": "Illinois rate. Out of state: $1,300.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-17",
     "e": "2027-03-19",
     "t": "Mar 17–19, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700834&session=134772",
     "seats": "9 seats left"
    },
    {
     "s": "2027-09-01",
     "e": "2027-09-03",
     "t": "Sep 1–3, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800038&session=134775",
     "seats": "27 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700834&session=134772",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=238",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1647-champaign-online",
   "cat": "ff",
   "name": "BOF/NFPA 1010 Firefighter I - Module B",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Online",
   "address": null,
   "gk": null,
   "lat": null,
   "lng": null,
   "cost": 500,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-03-20",
     "e": "2027-05-07",
     "t": "Mar 20–May 7, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700848&session=134805",
     "seats": "100 seats left"
    },
    {
     "s": "2027-10-02",
     "e": "2027-11-19",
     "t": "Oct 2–Nov 19, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800049&session=134808",
     "seats": "100 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700848&session=134805",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1647",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-547-byron",
   "cat": "other",
   "name": "Fire Ground Search and Rescue",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Byron (hosted by Byron FPD)",
   "address": "123 N. Franklin St., Byron, IL 61010",
   "gk": "BYRON|61010",
   "lat": 42.127,
   "lng": -89.2557,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-20",
     "e": "2027-03-21",
     "t": "Mar 20–21, 2027, 8 a.m.–4 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701096&session=135181",
     "seats": "19 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701096&session=135181",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=547",
   "contact": "(815) 997-6838",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-539-bethany",
   "cat": "other",
   "name": "ICS 400 - Advanced ICS for Complex Incidents (O0467)",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Bethany (hosted by Bethany FPD)",
   "address": "Bethany FPD, Bethany, IL 61914",
   "gk": "BETHANY|61914",
   "lat": 39.6456,
   "lng": -88.7381,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $650.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-20",
     "e": "2027-03-21",
     "t": "Mar 20–21, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701043&session=135108",
     "seats": "1 seat left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701043&session=135108",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=539",
   "contact": "(217) 665-3726",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-869-glenview",
   "cat": "officer",
   "name": "Leadership Development and Decision Making Program: Chief Officer Level",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI class in Glenview",
   "address": "NIPSTA, Glenview, IL 60026",
   "gk": "GLENVIEW|60026",
   "lat": 42.0701,
   "lng": -87.8114,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,700.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-22",
     "e": "2027-03-26",
     "t": "Mar 22–26, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700795&session=134706",
     "seats": "3 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700795&session=134706",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=869",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-871-glenview",
   "cat": "officer",
   "name": "Leadership Development and Decision Making Program: Fire Officer Level",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI class in Glenview",
   "address": "NIPSTA, Glenview, IL 60026",
   "gk": "GLENVIEW|60026",
   "lat": 42.0701,
   "lng": -87.8114,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,350.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-22",
     "e": "2027-03-26",
     "t": "Mar 22–26, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700794&session=134705",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700794&session=134705",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=871",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-870-glenview",
   "cat": "officer",
   "name": "Leadership Development and Decision Making Program: Firefighter Level",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI class in Glenview",
   "address": "NIPSTA, Glenview, IL 60026",
   "gk": "GLENVIEW|60026",
   "lat": 42.0701,
   "lng": -87.8114,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $1,950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-22",
     "e": "2027-03-26",
     "t": "Mar 22–26, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700793&session=134704",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700793&session=134704",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=870",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1015-champaign",
   "cat": "rescue",
   "name": "Rope Rescue Awareness and Operations",
   "cert": "Rope Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr., Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,350.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-22",
     "e": "2027-03-26",
     "t": "Mar 22–26, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700819&session=134740",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700819&session=134740",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1015",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1520-champaign",
   "cat": "prev",
   "name": "Fire Inspector",
   "cert": "Fire Inspector I",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 800,
   "costNote": "Illinois rate. Out of state: $950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-29",
     "e": "2027-04-02",
     "t": "Mar 29–Apr 2, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700846&session=134797",
     "seats": "26 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700846&session=134797",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1520",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-538-springfiel",
   "cat": "other",
   "name": "ICS 300 - Intermediate ICS (O0465)",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Springfield (hosted by Springfield FD Training Division)",
   "address": "Springfield FD Training Division, Springfield, IL 62703",
   "gk": "SPRINGFIELD|62703",
   "lat": 39.799,
   "lng": -89.644,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $750.",
   "length": null,
   "sessions": [
    {
     "s": "2027-03-29",
     "e": "2027-03-31",
     "t": "Mar 29–31, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701046&session=135111",
     "seats": "1 seat left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701046&session=135111",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=538",
   "contact": "(217) 788-8430",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-539-springfiel",
   "cat": "other",
   "name": "ICS 400 - Advanced ICS for Complex Incidents (O0467)",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Springfield (hosted by Springfield FD Training Division)",
   "address": "Springfield FD Training Division, Springfield, IL 62703",
   "gk": "SPRINGFIELD|62703",
   "lat": 39.799,
   "lng": -89.644,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $650.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-01",
     "e": "2027-04-02",
     "t": "Apr 1–2, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701047&session=135112",
     "seats": "Full"
    }
   ],
   "note": "Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701047&session=135112",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=539",
   "contact": "(217) 788-8430",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1670-flossmoor",
   "cat": "officer",
   "name": "Instructor II / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Flossmoor (hosted by Flossmoor FD)",
   "address": "2828 Flossmoor Rd, Flossmoor, IL 60422",
   "gk": "FLOSSMOOR|60422",
   "lat": 41.5428,
   "lng": -87.6848,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-03",
     "e": "2027-04-11",
     "t": "Apr 3–11, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700878&session=134843",
     "seats": "28 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700878&session=134843",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1670",
   "contact": "(708) 798-3885",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-93-roxana",
   "cat": "rescue",
   "name": "Large Vehicle Extrication",
   "cert": null,
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Roxana (hosted by Roxana FD)",
   "address": "4289 Industrial Dr., Roxana, IL 62084",
   "gk": "ROXANA|62084",
   "lat": 38.8483,
   "lng": -90.0769,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-03",
     "e": "2027-04-03",
     "t": "Apr 3, 2027, 9 a.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701083&session=135166",
     "seats": "25 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701083&session=135166",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=93",
   "contact": "(618) 254-8293",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1610-champaign",
   "cat": "app",
   "name": "Fire Apparatus Engineer - NFPA 1010 Driver/Operator - Pumper",
   "cert": "Fire Apparatus Engineer",
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 850,
   "costNote": "Illinois rate. Out of state: $1,200.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-12",
     "e": "2027-04-16",
     "t": "Apr 12–16, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700811&session=134727",
     "seats": "Full"
    },
    {
     "s": "2027-11-08",
     "e": "2027-11-12",
     "t": "Nov 8–12, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800018&session=134729",
     "seats": "11 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700811&session=134727",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1610",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1317-elkgrovevi",
   "cat": "prev",
   "name": "NFA Fire Investigation: First Responders",
   "cert": null,
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Elk Grove Village (hosted by Elk Grove Village FD)",
   "address": "Elk Grove Fire Department Training Center, Elk Grove Village, IL 60007",
   "gk": "ELK GROVE VILLAGE|60007",
   "lat": 42.0036,
   "lng": -88.0038,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-04-12",
     "e": "2027-04-13",
     "t": "Apr 12–13, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700718&session=134617",
     "seats": "23 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700718&session=134617",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1317",
   "contact": "(847) 734-8000",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1533-champaign",
   "cat": "rescue",
   "name": "Common Passenger Vehicle Rescue",
   "cert": "Common Passenger Vehicle Rescue",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1700,
   "costNote": "Illinois rate. Out of state: $1,900.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-19",
     "e": "2027-04-23",
     "t": "Apr 19–23, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700825&session=134756",
     "seats": "Full"
    },
    {
     "s": "2027-11-15",
     "e": "2027-11-19",
     "t": "Nov 15–19, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800030&session=134757",
     "seats": "13 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700825&session=134756",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1533",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1520-mundelein",
   "cat": "prev",
   "name": "Fire Inspector",
   "cert": "Fire Inspector I",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Mundelein (hosted by Northern Illinois Fire Inspectors Association)",
   "address": "1000 N. Midlothian Road, Mundelein, IL 60060",
   "gk": "MUNDELEIN|60060",
   "lat": 42.2631,
   "lng": -88.004,
   "cost": 800,
   "costNote": "Illinois rate. Out of state: $1,000.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-19",
     "e": "2027-04-23",
     "t": "Apr 19–23, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701073&session=135156",
     "seats": "24 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701073&session=135156",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1520",
   "contact": "(847) 340-2443",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1016-frankfort",
   "cat": "rescue",
   "name": "Structural Collapse Rescue Awareness and Operations",
   "cert": "Structural Collapse Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Frankfort (hosted by Orland FPD)",
   "address": "24420 S. Lagrange Rd., Frankfort, IL 60423",
   "gk": "FRANKFORT|60423",
   "lat": 41.4979,
   "lng": -87.8496,
   "cost": 0,
   "costNote": "Illinois rate. Out of state: $3,275.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-19",
     "e": "2027-04-23",
     "t": "Apr 19–23, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700810&session=134726",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700810&session=134726",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1016",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-692-rockford",
   "cat": "ff",
   "name": "Light and Fight - Off Campus",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Rockford (hosted by Cherry Valley FPD)",
   "address": "4919 Blackhawk Rd., Rockford, IL 61109",
   "gk": "ROCKFORD|61109",
   "lat": 42.2714,
   "lng": -89.094,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $325.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-24",
     "e": "2027-04-24",
     "t": "Apr 24, 2027, 8 a.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700908&session=134882",
     "seats": "33 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700908&session=134882",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=692",
   "contact": "(815) 332-5382",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1672-frankfort",
   "cat": "officer",
   "name": "Advanced Fire Officer Blended / NFPA 1020 - Fire Officer II",
   "cert": "Advanced Fire Officer",
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Frankfort (hosted by Orland FPD)",
   "address": "24420 S. Lagrange Rd., Frankfort, IL 60423",
   "gk": "FRANKFORT|60423",
   "lat": 41.4979,
   "lng": -87.8496,
   "cost": 0,
   "costNote": "Illinois rate. Out of state: $2,000.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-26",
     "e": "2027-06-11",
     "t": "Apr 26–Jun 11, 2027 (4 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700892&session=134861",
     "seats": "25 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700892&session=134861",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1672",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1003-champaign",
   "cat": "rescue",
   "name": "Confined Space Rescue Awareness and Operations",
   "cert": "Confined Space Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr., Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,275.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-26",
     "e": "2027-04-30",
     "t": "Apr 26–30, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700820&session=134743",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700820&session=134743",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1003",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-133-champaign",
   "cat": "ff",
   "name": "Smoke Divers (Advanced Breathing Apparatus Specialist)",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1450,
   "costNote": "Illinois rate. Out of state: $1,650.",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-27",
     "e": "2027-04-29",
     "t": "Apr 27–29, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700830&session=134767",
     "seats": "31 seats left"
    },
    {
     "s": "2027-09-08",
     "e": "2027-09-10",
     "t": "Sep 8–10, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800036&session=134768",
     "seats": "19 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700830&session=134767",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=133",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1007-roxana",
   "cat": "other",
   "name": "State of Illinois Traffic Incident Management",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Roxana (hosted by Roxana FD)",
   "address": "310 N. Central Ave., Roxana, IL 62084",
   "gk": "ROXANA|62084",
   "lat": 38.8483,
   "lng": -90.0769,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-27",
     "e": "2027-04-27",
     "t": "Apr 27, 2027, 6 p.m.–10 p.m.",
     "seats": "30 seats left"
    }
   ],
   "note": "Register by phone with the host department.",
   "register": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1007",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1007",
   "contact": "(618) 254-8293",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-562-polo",
   "cat": "other",
   "name": "Fire Service Ladders",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Polo (hosted by Polo FPD)",
   "address": "206 S. Franklin Ave, Polo, IL 61064",
   "gk": "POLO|61064",
   "lat": 41.9861,
   "lng": -89.5793,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-04-28",
     "e": "2027-04-28",
     "t": "Apr 28, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701082&session=135165",
     "seats": "25 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701082&session=135165",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=562",
   "contact": "(815) 946-2153",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-209-peoria",
   "cat": "ff",
   "name": "Firefighter Self Rescue and Survival",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Peoria (hosted by Limestone Township Fpd-Peoria Co.)",
   "address": "7800 W. Plank Rd., Peoria, IL 61604",
   "gk": "PEORIA|61604",
   "lat": 40.6939,
   "lng": -89.5891,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-03",
     "e": "2027-05-03",
     "t": "May 3, 2027, 6 p.m.–10 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701084&session=135167",
     "seats": "29 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202701084&session=135167",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=209",
   "contact": "(309) 697-4312",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-869-urbana",
   "cat": "officer",
   "name": "Leadership Development and Decision Making Program: Chief Officer Level",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI class in Urbana",
   "address": "ILEAS, Urbana, IL 61802",
   "gk": "URBANA|61802",
   "lat": 40.1117,
   "lng": -88.2073,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,700.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-03",
     "e": "2027-05-07",
     "t": "May 3–7, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700798&session=134709",
     "seats": "5 seats left"
    },
    {
     "s": "2027-10-25",
     "e": "2027-10-29",
     "t": "Oct 25–29, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800015&session=134712",
     "seats": "10 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700798&session=134709",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=869",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-871-urbana",
   "cat": "officer",
   "name": "Leadership Development and Decision Making Program: Fire Officer Level",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI class in Urbana",
   "address": "ILEAS, Urbana, IL 61802",
   "gk": "URBANA|61802",
   "lat": 40.1117,
   "lng": -88.2073,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,350.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-03",
     "e": "2027-05-07",
     "t": "May 3–7, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700797&session=134708",
     "seats": "7 seats left"
    },
    {
     "s": "2027-10-25",
     "e": "2027-10-29",
     "t": "Oct 25–29, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800014&session=134711",
     "seats": "9 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700797&session=134708",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=871",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-870-urbana",
   "cat": "officer",
   "name": "Leadership Development and Decision Making Program: Firefighter Level",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI class in Urbana",
   "address": "ILEAS, Urbana, IL 61802",
   "gk": "URBANA|61802",
   "lat": 40.1117,
   "lng": -88.2073,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $1,950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-03",
     "e": "2027-05-07",
     "t": "May 3–7, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700796&session=134707",
     "seats": "14 seats left"
    },
    {
     "s": "2027-10-25",
     "e": "2027-10-29",
     "t": "Oct 25–29, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800013&session=134710",
     "seats": "19 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700796&session=134707",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=870",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1673-elkgrovevi",
   "cat": "officer",
   "name": "NFA - Politics and the White Helmet",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Elk Grove Village (hosted by Elk Grove Village FD)",
   "address": "Elk Grove Fire Department Training Center, Elk Grove Village, IL 60007",
   "gk": "ELK GROVE VILLAGE|60007",
   "lat": 42.0036,
   "lng": -88.0038,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-03",
     "e": "2027-05-04",
     "t": "May 3–4, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700719&session=134618",
     "seats": "22 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700719&session=134618",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1673",
   "contact": "(847) 734-8000",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1660-elgin",
   "cat": "prev",
   "name": "NFA Fire Investigation: Fire as a Weapon",
   "cert": null,
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Elgin (hosted by Pingree Grove FPD)",
   "address": "Pingree Grove FPD Station 1, Elgin, IL 60124",
   "gk": "ELGIN|60124",
   "lat": 42.0373,
   "lng": -88.2811,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-06",
     "e": "2027-05-07",
     "t": "May 6–7, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700526&session=134372",
     "seats": "6 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700526&session=134372",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1660",
   "contact": "(847) 741-3151",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1648-champaign-online",
   "cat": "ff",
   "name": "BOF/NFPA 1010 Firefighter I (Module C)",
   "cert": null,
   "aka": "IFSI firefighter",
   "provider": "IFSI",
   "location": "Online",
   "address": null,
   "gk": null,
   "lat": null,
   "lng": null,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-05-08",
     "e": "2027-06-11",
     "t": "May 8–Jun 11, 2027",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700849&session=134806",
     "seats": "100 seats left"
    },
    {
     "s": "2027-11-20",
     "e": "2027-12-24",
     "t": "Nov 20–Dec 24, 2027",
     "seats": "100 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700849&session=134806",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1648",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-149-champaign",
   "cat": "officer",
   "name": "Fireground Command Officer School",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1975,
   "costNote": "Illinois rate. Out of state: $2,175.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-10",
     "e": "2027-05-14",
     "t": "May 10–14, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700829&session=134762"
    },
    {
     "s": "2027-11-15",
     "e": "2027-11-19",
     "t": "Nov 15–19, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800035&session=134766"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700829&session=134762",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=149",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-148-champaign",
   "cat": "officer",
   "name": "Fireground Company Officer School",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1975,
   "costNote": "Illinois rate. Out of state: $2,175.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-10",
     "e": "2027-05-14",
     "t": "May 10–14, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700828&session=134761",
     "seats": "36 seats left"
    },
    {
     "s": "2027-11-15",
     "e": "2027-11-19",
     "t": "Nov 15–19, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800034&session=134765",
     "seats": "36 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700828&session=134761",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=148",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1518-orlandpark",
   "cat": "rescue",
   "name": "Rope Rescue Technician (1006 - Ch 5)",
   "cert": "Rope Technician",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 163rd Pl., Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 0,
   "costNote": "Illinois rate. Out of state: $3,650.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-10",
     "e": "2027-05-21",
     "t": "May 10–21, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700807&session=134722",
     "seats": "24 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700807&session=134722",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1518",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1017-wilmington",
   "cat": "rescue",
   "name": "Trench Rescue Awareness and Operations",
   "cert": "Trench Operations",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI class in Wilmington",
   "address": "19800 W. Arsenal Rd., Wilmington, IL 60481",
   "gk": "WILMINGTON|60481",
   "lat": 41.3079,
   "lng": -88.1468,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,000.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-11",
     "e": "2027-05-14",
     "t": "May 11–14, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700821&session=134746",
     "seats": "6 seats left"
    },
    {
     "s": "2027-05-24",
     "e": "2027-05-27",
     "t": "May 24–27, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700822&session=134747",
     "seats": "16 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700821&session=134746",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1017",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1667-canton",
   "cat": "officer",
   "name": "Instructor I / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "Canton (hosted by Canton FD/City of Canton FD)",
   "address": "101 E. Spruce St., Canton, IL 61520",
   "gk": "CANTON|61520",
   "lat": 40.5581,
   "lng": -90.0351,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-05-15",
     "e": "2027-05-23",
     "t": "May 15–23, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700881&session=134848",
     "seats": "23 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700881&session=134848",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1667",
   "contact": "(309) 647-0040",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1515-wilmington",
   "cat": "rescue",
   "name": "Trench Rescue Technician (1006 - Ch 12)",
   "cert": "Trench Technician",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Wilmington (hosted by Orland FPD)",
   "address": "19800 W. Arsenal Rd., Wilmington, IL 60481",
   "gk": "WILMINGTON|60481",
   "lat": 41.3079,
   "lng": -88.1468,
   "cost": 0,
   "costNote": "Illinois rate. Out of state: $2,375.",
   "length": null,
   "sessions": [
    {
     "s": "2027-06-21",
     "e": "2027-06-25",
     "t": "Jun 21–25, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700809&session=134725",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202700809&session=134725",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1515",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1029-champaign",
   "cat": "prev",
   "name": "Fire Investigator",
   "cert": "Fire Investigator",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr., Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 2500,
   "costNote": "Illinois rate. Out of state: $2,950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-07-19",
     "e": "2027-08-20",
     "t": "Jul 19–Aug 20, 2027 (3 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800044&session=134798",
     "seats": "27 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800044&session=134798",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1029",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1324-orlandpark",
   "cat": "other",
   "name": "Small Unmanned Aircraft System (sUAS) Operations - NFPA 2400",
   "cert": null,
   "aka": "IFSI ",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 163rd Pl., Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 1600,
   "costNote": "Illinois rate. Out of state: $1,975.",
   "length": null,
   "sessions": [
    {
     "s": "2027-08-09",
     "e": "2027-08-13",
     "t": "Aug 9–13, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800029&session=134755",
     "seats": "24 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800029&session=134755",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1324",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1610-orlandpark",
   "cat": "app",
   "name": "Fire Apparatus Engineer - NFPA 1010 Driver/Operator - Pumper",
   "cert": "Fire Apparatus Engineer",
   "aka": "IFSI engineer driver pump",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 163rd Place, Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 850,
   "costNote": "Illinois rate. Out of state: $1,200.",
   "length": null,
   "sessions": [
    {
     "s": "2027-08-16",
     "e": "2027-08-20",
     "t": "Aug 16–20, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800031&session=134758",
     "seats": "21 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800031&session=134758",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1610",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-420-champaign",
   "cat": "rescue",
   "name": "Confined Space Rescue Technician",
   "cert": "Confined Space Technician",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr., Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,550.",
   "length": null,
   "sessions": [
    {
     "s": "2027-08-30",
     "e": "2027-09-03",
     "t": "Aug 30–Sep 3, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800023&session=134744",
     "seats": "3 seats left"
    },
    {
     "s": "2027-10-11",
     "e": "2027-10-15",
     "t": "Oct 11–15, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800024&session=134745",
     "seats": "31 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800023&session=134744",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=420",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1518-utica",
   "cat": "rescue",
   "name": "Rope Rescue Technician (1006 - Ch 5)",
   "cert": "Rope Technician",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI class in Utica",
   "address": "2945 North Route 178, Utica, IL 61373",
   "gk": "UTICA|61373",
   "lat": 41.3406,
   "lng": -89.0101,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $3,650.",
   "length": null,
   "sessions": [
    {
     "s": "2027-09-13",
     "e": "2027-09-24",
     "t": "Sep 13–24, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800022&session=134741",
     "seats": "Full"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Full right now. Call to ask about a waitlist.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800022&session=134741",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1518",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1029-frankfort",
   "cat": "prev",
   "name": "Fire Investigator",
   "cert": "Fire Investigator",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Frankfort (hosted by Frankfort FPD)",
   "address": "24420 S. Lagrange Rd., Frankfort, IL 60423",
   "gk": "FRANKFORT|60423",
   "lat": 41.4979,
   "lng": -87.8496,
   "cost": 2500,
   "costNote": "Illinois rate. Out of state: $2,950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-09-20",
     "e": "2027-10-22",
     "t": "Sep 20–Oct 22, 2027 (3 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800052&session=134823",
     "seats": "24 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800052&session=134823",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1029",
   "contact": "(815) 469-1700",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1509-champaign",
   "cat": "hazmat",
   "name": "Hazardous Materials Technician (470 - Ch 11)",
   "cert": "Hazardous Materials Technician",
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,975.",
   "length": null,
   "sessions": [
    {
     "s": "2027-09-20",
     "e": "2027-10-01",
     "t": "Sep 20–Oct 1, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800028&session=134753",
     "seats": "27 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800028&session=134753",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1509",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1441-champaign",
   "cat": "rescue",
   "name": "Structural Collapse Rescue Technician",
   "cert": "Structural Collapse Technician",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr., Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $3,475.",
   "length": null,
   "sessions": [
    {
     "s": "2027-09-27",
     "e": "2027-10-01",
     "t": "Sep 27–Oct 1, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800025&session=134749",
     "seats": "11 seats left"
    },
    {
     "s": "2027-10-18",
     "e": "2027-10-22",
     "t": "Oct 18–22, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800026&session=134750",
     "seats": "22 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800025&session=134749",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1441",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1672-eastdundee",
   "cat": "officer",
   "name": "Advanced Fire Officer Blended / NFPA 1020 - Fire Officer II",
   "cert": "Advanced Fire Officer",
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "East Dundee (hosted by East Dundee-Countryside FPD)",
   "address": "401 Dundee Av., East Dundee, IL 60118",
   "gk": "EAST DUNDEE|60118",
   "lat": 42.0989,
   "lng": -88.2715,
   "cost": 1575,
   "costNote": "Illinois rate. Out of state: $2,000.",
   "length": null,
   "sessions": [
    {
     "s": "2027-10-04",
     "e": "2027-11-19",
     "t": "Oct 4–Nov 19, 2027 (4 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800091&session=135265",
     "seats": "30 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800091&session=135265",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1672",
   "contact": "(224) 293-7121",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1515-marion",
   "cat": "rescue",
   "name": "Trench Rescue Technician (1006 - Ch 12)",
   "cert": "Trench Technician",
   "aka": "IFSI technical rescue",
   "provider": "IFSI",
   "location": "Marion (hosted by Marion FD)",
   "address": "8963 Crinshaw Rd., Marion, IL 62959",
   "gk": "MARION|62959",
   "lat": 37.7306,
   "lng": -88.9331,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD). Out of state: $2,375.",
   "length": null,
   "sessions": [
    {
     "s": "2027-10-04",
     "e": "2027-10-08",
     "t": "Oct 4–8, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800039&session=134776",
     "seats": "12 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800039&session=134776",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1515",
   "contact": "(618) 997-5730",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1520-orlandpark",
   "cat": "prev",
   "name": "Fire Inspector",
   "cert": "Fire Inspector I",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 W. 163rd Place, Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 800,
   "costNote": "Illinois rate. Out of state: $950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-10-25",
     "e": "2027-10-29",
     "t": "Oct 25–29, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800045&session=134801",
     "seats": "28 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800045&session=134801",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1520",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1667-westchicag",
   "cat": "officer",
   "name": "Instructor I / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "West Chicago (hosted by West Chicago FPD)",
   "address": "320 Kress Rd., West Chicago, IL 60185",
   "gk": "WEST CHICAGO|60185",
   "lat": 41.8848,
   "lng": -88.204,
   "cost": 600,
   "costNote": "Illinois rate. Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-10-25",
     "e": "2027-10-29",
     "t": "Oct 25–29, 2027, 8 a.m.–5 p.m. daily",
     "seats": "30 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Register by phone with the host department.",
   "register": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1667",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1667",
   "contact": "(630) 231-2123",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1672-champaign",
   "cat": "officer",
   "name": "Advanced Fire Officer Blended / NFPA 1020 - Fire Officer II",
   "cert": "Advanced Fire Officer",
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "IFSI campus, Champaign",
   "address": "11 Gerty Dr, Champaign, IL 61820",
   "gk": "CHAMPAIGN|61820",
   "lat": 40.1165,
   "lng": -88.2431,
   "cost": 1575,
   "costNote": "Illinois rate. Out of state: $2,000.",
   "length": null,
   "sessions": [
    {
     "s": "2027-11-01",
     "e": "2027-12-17",
     "t": "Nov 1–Dec 17, 2027 (4 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800043&session=134788",
     "seats": "29 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800043&session=134788",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1672",
   "contact": "(217) 333-3800",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1670-westchicag",
   "cat": "officer",
   "name": "Instructor II / NFPA 1020",
   "cert": null,
   "aka": "IFSI officer leadership",
   "provider": "IFSI",
   "location": "West Chicago (hosted by West Chicago FPD)",
   "address": "320 Kress Rd., West Chicago, IL 60185",
   "gk": "WEST CHICAGO|60185",
   "lat": 41.8848,
   "lng": -88.204,
   "cost": 600,
   "costNote": "Illinois rate. Out of state: $800.",
   "length": null,
   "sessions": [
    {
     "s": "2027-11-01",
     "e": "2027-11-05",
     "t": "Nov 1–5, 2027, 8 a.m.–5 p.m. daily",
     "seats": "24 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN. Register by phone with the host department.",
   "register": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1670",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1670",
   "contact": "(630) 231-2123",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1439-troy",
   "cat": "hazmat",
   "name": "Hazardous Materials Awareness and Operations (470 - Ch 7, 9.2, 9.6)",
   "cert": "Hazardous Materials Operations",
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Troy (hosted by Troy FPD Madison Co.)",
   "address": "116 W. Clay St., Troy, IL 62294",
   "gk": "TROY|62294",
   "lat": 38.7292,
   "lng": -89.8832,
   "cost": 0,
   "costNote": "Tuition-free for members of Illinois fire departments (except Chicago FD).",
   "length": null,
   "sessions": [
    {
     "s": "2027-11-06",
     "e": "2027-11-14",
     "t": "Nov 6–14, 2027 (2 parts)",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800090&session=135239",
     "seats": "40 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800090&session=135239",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1439",
   "contact": "(618) 667-6722",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1438-orlandpark",
   "cat": "prev",
   "name": "Youth Firesetting Prevention and Intervention Specialist",
   "cert": "Youth Firesetter Intervention Specialist",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 W. 163rd Place, Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 250,
   "costNote": "Illinois rate. Out of state: $450.",
   "length": null,
   "sessions": [
    {
     "s": "2027-11-08",
     "e": "2027-11-09",
     "t": "Nov 8–9, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800046&session=134802",
     "seats": "27 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800046&session=134802",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1438",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1507-orlandpark",
   "cat": "prev",
   "name": "Fire and Life Safety Educator I",
   "cert": "Public Fire and Life Safety Educator I",
   "aka": "IFSI prevention",
   "provider": "IFSI",
   "location": "Orland Park (hosted by Orland FPD)",
   "address": "10728 W. 163rd Place, Orland Park, IL 60467",
   "gk": "ORLAND PARK|60467",
   "lat": 41.6307,
   "lng": -87.8536,
   "cost": 750,
   "costNote": "Illinois rate. Out of state: $950.",
   "length": null,
   "sessions": [
    {
     "s": "2027-11-29",
     "e": "2027-12-03",
     "t": "Nov 29–Dec 3, 2027, 8 a.m.–5 p.m. daily",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800047&session=134803",
     "seats": "28 seats left"
    }
   ],
   "note": "Online registration asks for your Fire Chief's PIN.",
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800047&session=134803",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1507",
   "contact": "(708) 349-0074",
   "checked": "2026-12-21"
  },
  {
   "id": "ifsi-1436-peoria",
   "cat": "hazmat",
   "name": "Pipeline Emergencies - First Responder Awareness",
   "cert": null,
   "aka": "IFSI hazmat",
   "provider": "IFSI",
   "location": "Peoria (hosted by Limestone Township Fpd-Peoria Co.)",
   "address": "7800 West Plank Road, Peoria, IL 61604",
   "gk": "PEORIA|61604",
   "lat": 40.6939,
   "lng": -89.5891,
   "cost": 0,
   "costNote": null,
   "length": null,
   "sessions": [
    {
     "s": "2027-12-06",
     "e": "2027-12-06",
     "t": "Dec 6, 2027, 1 p.m.–5 p.m.",
     "u": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800089&session=135228",
     "seats": "25 seats left"
    }
   ],
   "note": null,
   "register": "https://www.fsi.illinois.edu/content/courses/register/step1.cfm?activity=202800089&session=135228",
   "page": "https://www.fsi.illinois.edu/content/courses/programs/description.cfm?course_id=1436",
   "contact": "(309) 573-8600",
   "checked": "2026-12-21"
  }
 ],
 "categories": {
  "ff": "Firefighter Skills",
  "app": "Driving and Apparatus",
  "rescue": "Technical Rescue",
  "water": "Water and Ice Rescue",
  "hazmat": "Hazardous Materials",
  "officer": "Officer and Instructor",
  "prev": "Prevention and Investigation",
  "other": "Other"
 },
 "dive": "Illinois' Office of the State Fire Marshal doesn't currently offer a dive certification. Fire department dive teams train through public safety diving programs. Ask your department's dive team or your MABAS division for the course they use.",
 "providers": [
  {
   "name": "Romeoville Fire Academy",
   "url": "https://www.romeoville.org/DocumentCenter/View/15985/RFA-2026-Course-Catalog",
   "note": "2027 course catalog (PDF). Register online or by phone at (815) 372-4042."
  },
  {
   "name": "NIPSTA (Glenview)",
   "url": "https://www.nipsta.org/149/Training-Information",
   "note": "Fire, technical rescue, officer and hazmat programs."
  },
  {
   "name": "Orland Fire Protection District Training",
   "url": "https://www.orlandfire.org/fire-service-training-the-remaining-2026-and-2027-course-schedule",
   "note": "Remaining 2026 and 2027 course schedule."
  },
  {
   "name": "Illinois Fire Service Institute (IFSI)",
   "url": "https://www.fsi.illinois.edu/content/courses/schedule/schedule.cfm",
   "note": "Every scheduled IFSI class is listed above and refreshed weekly. Most are tuition-free for Illinois fire department members, and many need your Fire Chief's PIN to register."
  },
  {
   "name": "OSFM Certification List",
   "url": "https://sfm.illinois.gov/about/divisions/personnel-standards/current-list-of-certifications.html",
   "note": "Every current Illinois firefighter certification."
  }
 ]
},

  /* CPAT test sites. The CPAT card and the Illinois ladder climb certificate are separate; most
     departments want a CPAT card from the last 12 months. sessions: upcoming dates (YYYY-MM-DD) with a short label. */
  cpat: {
    note: "Each department sets its own rules. Most want a CPAT card from the last 12 months (some allow two years), and some accept only certain test sites, so check the job posting before you book, especially at a site far away. Illinois departments also require a ladder climb certificate, which is separate from the CPAT card.",
    sites: [
      {"id":"cpat-mabas24","name":"MABAS 24 CPAT Center","provider":"MABAS Division 24","city":"Homewood","address":"17555 Ashland Ave., Homewood, IL 60430","lat":41.5703,"lng":-87.6557,"cost":null,"costNote":"The price is shown when you book through National Testing Network.","ladder":"The Illinois ladder climb is offered on site on testing days for $10.","schedule":"Daytime dates start with an 8:30 a.m. orientation, followed by CPAT times from 9:45 a.m. Evening dates have CPAT times from 5:45 p.m. Book through National Testing Network, where dates and open seats are listed.","sessions":[{"d":"2026-12-29","t":"Orientation and test times"},{"d":"2027-01-07","t":"Orientation and test times"},{"d":"2027-01-16","t":"Orientation and test times"},{"d":"2027-01-20","t":"Orientation and test times"},{"d":"2027-01-23","t":"Orientation and test times"},{"d":"2027-01-29","t":"Orientation and test times"},{"d":"2027-02-06","t":"Orientation and test times"},{"d":"2027-02-10","t":"Evening test times"},{"d":"2027-02-18","t":"Orientation and test times"},{"d":"2027-02-22","t":"Orientation and test times"},{"d":"2027-02-27","t":"Orientation and test times"},{"d":"2027-03-06","t":"Orientation and test times"},{"d":"2027-03-09","t":"Orientation and test times"},{"d":"2027-03-18","t":"Orientation and test times"},{"d":"2027-03-27","t":"Orientation and test times"},{"d":"2027-03-31","t":"Orientation and test times"},{"d":"2027-04-08","t":"Evening test times"},{"d":"2027-04-10","t":"Orientation and test times"},{"d":"2027-04-17","t":"Orientation and test times"},{"d":"2027-04-22","t":"Orientation and test times"},{"d":"2027-04-29","t":"Orientation and test times"},{"d":"2027-05-04","t":"Orientation and test times"},{"d":"2027-05-08","t":"Orientation and test times"},{"d":"2027-05-13","t":"Orientation and test times"},{"d":"2027-05-20","t":"Orientation and test times"},{"d":"2027-05-29","t":"Orientation and test times"},{"d":"2027-06-08","t":"Orientation and test times"},{"d":"2027-06-12","t":"Orientation and test times"},{"d":"2027-06-16","t":"Evening test times"},{"d":"2027-06-24","t":"Orientation and test times"},{"d":"2027-06-28","t":"Orientation and test times"}],"register":"https://candidates.nationaltestingnetwork.com/#/cpat-info","url":"http://cpat.mabas24.org/","contact":"info@mabas24cpat.org · 708-607-2728","checked":"2026-12-21"},
      {"id":"cpat-naperville","name":"Naperville Fire Department CPAT","provider":"Naperville Fire Department","city":"Naperville","address":"1200 W. Ogden Ave., Naperville, IL 60563","lat":41.7816,"lng":-88.1725,"cost":165,"costNote":"The registration calendar lists $165 for a full session (orientation, up to two practice tests and the final test) or a one-time challenge. Non-refundable. The city's CPAT page still says $160.","ladder":"The state ladder climb is included in the fee. If you passed the CPAT outside Illinois, a ladder climb alone is $25 on test dates.","schedule":"Full session under way: practices Jan. 2 and Jan. 15, 2027, final test Jan. 30, 2027. One-time challenges are offered on each of those dates.","sessions":[{"d":"2027-01-02","t":"Practice 1 and one-time challenge"},{"d":"2027-01-15","t":"Practice 2 and one-time challenge"},{"d":"2027-01-30","t":"Final test and one-time challenge"}],"register":"https://www.trumba.com/calendars/fire-department-cpat","url":"https://www.naperville.il.us/cpat","contact":"cpat@naperville.il.us","checked":"2026-12-21"},
      {"id":"cpat-nipsta","name":"NIPSTA CPAT","provider":"Northeastern Illinois Public Safety Training Academy","city":"Glenview","address":"2300 Patriot Blvd., Glenview, IL 60026","lat":42.0969,"lng":-87.8257,"cost":170,"costNote":"$170 per candidate plus a 2.5% transaction fee, non-refundable.","ladder":"NIPSTA doesn't say whether the ladder climb is included, so ask when you register.","schedule":"One test date a month. Both orientations fall within the eight weeks before your test, and practice runs are about 30 days before it.","sessions":[{"d":"2027-01-09","t":"Test date"},{"d":"2027-02-06","t":"Test date"},{"d":"2027-03-06","t":"Test date"},{"d":"2027-04-03","t":"Test date"},{"d":"2027-05-01","t":"Test date"},{"d":"2027-06-05","t":"Test date"},{"d":"2027-07-10","t":"Test date"},{"d":"2027-08-07","t":"Test date"},{"d":"2027-09-11","t":"Test date"},{"d":"2027-10-02","t":"Test date"},{"d":"2027-11-06","t":"Test date"},{"d":"2027-12-04","t":"Test date"}],"register":"https://secure.rec1.com/IL/nipsta-il/catalog","url":"https://www.nipsta.org/240/CPAT-Schedule","contact":"CanTest@nipsta.org · 847-998-8090","checked":"2026-12-21"},
      {"id":"cpat-huntley","name":"Huntley Fire Protection District CPAT","provider":"Huntley Fire Protection District","city":"Huntley","address":"Station 1, 11118 Main St., Huntley, IL 60142","lat":42.1684,"lng":-88.4179,"cost":150,"costNote":"$150 by check or $155 by credit card. No cash. Payment is due at the first practice and is non-refundable.","ladder":"The ladder climb is offered with the test.","schedule":"Tests are on the Wednesday and Saturday of the first full week and the third week of each month. Practices are the two Wednesdays before your test, starting at 5 p.m. at Station 1.","sessions":[{"d":"2027-01-09","t":"Test day"},{"d":"2027-01-23","t":"Test day"},{"d":"2027-02-06","t":"Test day"},{"d":"2027-02-20","t":"Test day"},{"d":"2027-03-06","t":"Test day"},{"d":"2027-03-20","t":"Test day"},{"d":"2027-04-10","t":"Test day"},{"d":"2027-04-24","t":"Test day"},{"d":"2027-05-08","t":"Test day"},{"d":"2027-05-22","t":"Test day"},{"d":"2027-06-12","t":"Test day"},{"d":"2027-06-26","t":"Test day"},{"d":"2027-07-10","t":"Test day"},{"d":"2027-07-24","t":"Test day"},{"d":"2027-08-21","t":"Test day"},{"d":"2027-09-11","t":"Test day"},{"d":"2027-09-25","t":"Test day"},{"d":"2027-10-09","t":"Test day"},{"d":"2027-10-23","t":"Test day"},{"d":"2027-11-06","t":"Test day"},{"d":"2027-11-20","t":"Test day"},{"d":"2027-12-11","t":"Test day"}],"register":"https://www.signupgenius.com/go/10C0544AAAC2AAAF5C34-67586992-cpatcandidate","url":"https://www.huntleyfpd.org/cpat-testing","contact":"See the Huntley FPD CPAT page.","checked":"2026-12-21"},
      {"id":"cpat-cifca","name":"Central Illinois Fire Chiefs CPAT","provider":"Central Illinois Fire Chiefs Association","city":"Decatur","address":"2121 S. Imboden Ct., Decatur, IL 62521","lat":39.8175,"lng":-88.9666,"cost":165,"costNote":"$35 registration paid online, plus $130 due at check-in. The CPAT card is valid for one year from its issue date, though hiring departments may set their own rules.","ladder":"The required Illinois ladder climb is included.","schedule":"Two options: an open test challenge (one official attempt, 8 a.m. start, no practice), or a full session with orientation, station practice and up to three official attempts. Session 1 of 2027 starts with orientation Jan. 5 or Jan. 19, with attempts Feb. 2, Feb. 16 and Mar. 2. Session 2 starts with orientation Mar. 16 or Mar. 30.","sessions":[{"d":"2027-01-05","t":"Session 1 orientation"},{"d":"2027-01-12","t":"Open test challenge"},{"d":"2027-01-19","t":"Session 1 orientation"},{"d":"2027-01-26","t":"Open test challenge"},{"d":"2027-02-02","t":"Session 1 test attempt"},{"d":"2027-02-09","t":"Open test challenge"},{"d":"2027-02-16","t":"Session 1 test attempt"},{"d":"2027-02-23","t":"Open test challenge"},{"d":"2027-03-02","t":"Session 1 test attempt"},{"d":"2027-03-09","t":"Open test challenge"},{"d":"2027-03-16","t":"Session 2 orientation"},{"d":"2027-03-23","t":"Open test challenge"},{"d":"2027-03-30","t":"Session 2 orientation"},{"d":"2027-04-06","t":"Open test challenge"},{"d":"2027-04-13","t":"Session 2 test attempt"},{"d":"2027-04-20","t":"Open test challenge"},{"d":"2027-04-27","t":"Session 2 test attempt"},{"d":"2027-05-04","t":"Open test challenge"},{"d":"2027-05-11","t":"Session 2 test attempt"},{"d":"2027-05-18","t":"Open test challenge"},{"d":"2027-05-25","t":"Session 3 orientation"},{"d":"2027-06-01","t":"Open test challenge"},{"d":"2027-06-08","t":"Session 3 orientation"},{"d":"2027-06-22","t":"Session 3 test attempt"},{"d":"2027-07-06","t":"Session 3 test attempt"},{"d":"2027-07-20","t":"Session 3 test attempt"}],"register":"https://cpat.centralillinoisfirechiefs.com/","url":"https://cpat.centralillinoisfirechiefs.com/candidate-guide","contact":"IllinoisCPAT@gmail.com","checked":"2026-12-21"},
      {"id":"cpat-maac","name":"MAAC Foundation CPAT","provider":"MAAC Foundation First Responder Training Campus","city":"Valparaiso, Ind.","outOfState":true,"address":"4203 Montdale Park Dr., Valparaiso, IN 46383","lat":41.4451,"lng":-87.0111,"cost":null,"costNote":"The price is shown when you book through National Testing Network.","ladder":"An optional 24-foot ladder climb is offered separately. Check that your Illinois department accepts it.","schedule":"Test days start with a 9 a.m. orientation, followed by practices and tests from 9:45 a.m. to noon. Book through National Testing Network and choose the MAAC location.","sessions":[{"d":"2026-12-22","t":"Orientation and test times"},{"d":"2027-01-05","t":"Orientation and test times"},{"d":"2027-01-14","t":"Orientation and test times"},{"d":"2027-01-27","t":"Orientation and test times"},{"d":"2027-02-08","t":"Orientation and test times"},{"d":"2027-02-16","t":"Orientation and test times"},{"d":"2027-02-23","t":"Orientation and test times"},{"d":"2027-03-03","t":"Orientation and test times"},{"d":"2027-03-10","t":"Orientation and test times"},{"d":"2027-03-24","t":"Orientation and test times"},{"d":"2027-04-14","t":"Orientation and test times"},{"d":"2027-04-21","t":"Orientation and test times"},{"d":"2027-04-29","t":"Orientation and test times"}],"register":"https://candidates.nationaltestingnetwork.com/#/cpat-info","url":"https://maacfoundation.org/cpat/","contact":"Mike Wirtes, CPAT Manager · cpat@maacfoundation.org · 219-508-7579","checked":"2026-12-21"}
    ]
  },

  /* Programs for teens under 18: fire department cadets, a junior academy and high school fire science.
     status: "open" when the program's own page or a 2025–2026 source shows it active; "check" when it couldn't be confirmed. */
  youth: {
    note: "Illinois requires you to be 18 to be licensed as an EMT (you can take the exam at 17) and 21 to be hired as a firefighter. Cadet programs are how most teens get started, and some departments help their cadets pay for EMT, paramedic and fire academy later.",
    programs: [
      {"id":"y-frankfort","name":"Frankfort Fire Cadets","org":"Frankfort Fire Protection District","type":"cadet","city":"Frankfort","address":"333 W. Nebraska St., Frankfort, IL 60423","lat":41.4982,"lng":-87.8585,"ages":"Ages 15 to 21","minAge":15,"residency":null,"schedule":"Tuesdays, 6–9 p.m. New cadets are usually added once a year, in January.","cost":null,"earn":"Train with district staff, ride on apparatus, help at public education events and attend training in Champaign. Dedicated cadets may get help earning an EMT license, paramedic license or Basic Firefighter certification.","apply":"https://forms.office.com/r/HgScR7mWcC?origin=lprLink","url":"https://www.frankfortfire.org/about-2","contact":"815-469-1700","status":"open","checked":"2026-12-21"},
      {"id":"y-minooka","name":"Minooka Fire Cadets","org":"Minooka Fire Protection District","type":"cadet","city":"Minooka","address":"Station 1, 7901 E. Minooka Rd., Minooka, IL 60447","lat":41.4543,"lng":-88.2822,"ages":"Ages 15 up to your 18th birthday","minAge":15,"residency":"You must live in the Minooka, Channahon or Troy (Shorewood) fire districts and keep at least a C average.","schedule":"Not posted. Ask the district.","cost":null,"earn":"Training with the district. At 18 you can apply for its separate volunteer firefighter internship.","apply":"https://www.minookafire.com/volunteer-firefighter-internship-and-cadets/","url":"https://www.minookafire.com/volunteer-firefighter-internship-and-cadets/","contact":"815-467-5637 · info@minookafire.com","status":"open","checked":"2026-12-21"},
      {"id":"y-lockport","name":"Lockport Township Fire Cadets","org":"Lockport Township Fire Protection District","type":"cadet","city":"Lockport","address":"19623 W. Renwick Rd., Lockport, IL 60441","lat":41.595,"lng":-88.0951,"ages":"Ages 16 to 21","minAge":16,"residency":"You must live in the district, be immediate family of a district employee, or attend Lockport Township High School or Wilco Area Career Center. A 3.0 GPA is required.","schedule":"A four-week Saturday orientation academy, then monthly drills.","cost":null,"earn":"Ride time with crews and possible district sponsorship for EMT, paramedic and fire academy, based on performance.","apply":"https://www.lockportfire.org/post/now-taking-cadet-applications-1","url":"https://www.lockportfire.org/post/now-taking-cadet-applications-1","contact":"815-838-3287","status":"open","checked":"2026-12-21"},
      {"id":"y-plainfield","name":"Plainfield Fire Cadets","org":"Plainfield Fire Protection District","type":"cadet","city":"Plainfield","address":"23748 W. 135th St., Plainfield, IL 60544","lat":41.638,"lng":-88.1974,"ages":"Ages 16 to 21","minAge":16,"residency":"District residents only.","schedule":"At least 12 trainings a year plus monthly ride time.","cost":0,"earn":"Four days at the Illinois Fire Service Institute's Cadet College, and sponsorship for the Basic Operations Firefighter academy and paramedic school.","apply":"https://plainfieldfpd.specialdistrict.org/cadet-program","url":"https://plainfieldfpd.specialdistrict.org/cadet-program","contact":"Brett Krasuski · bkrasuski@plainfieldfpd.com · 815-436-5335","status":"open","checked":"2026-12-21"},
      {"id":"y-naperville","name":"Naperville Fire Cadets","org":"Naperville Fire Department","type":"cadet","city":"Naperville","address":"Station 4, 1936 Brookdale Rd., Naperville, IL 60563","lat":41.7914,"lng":-88.2016,"ages":"High school freshman, age 14, up to age 20","minAge":14,"residency":null,"schedule":"Tuesdays, 6–9 p.m. Applications are not being accepted right now. The 2026 window ran April 1 to July 15, so watch for the 2027 window in the spring.","cost":null,"earn":"Training in hose lines, ladders, ventilation, search and rescue, fire behavior, water supply and EMS.","apply":"https://www.naperville.il.us/399/Naperville-Fire-Cadets","url":"https://www.naperville.il.us/399/Naperville-Fire-Cadets","contact":"FF/PM Chris Garon · garonc@naperville.il.us","status":"closed","checked":"2026-12-21"},
      {"id":"y-orland-jr","name":"Junior Cadet Fire Academy","org":"Orland Fire Protection District","type":"academy","city":"Orland Park","address":"9790 W. 151st St., Orland Park, IL 60462","lat":41.6159,"lng":-87.8583,"ages":"Ages 13 to 18","minAge":13,"residency":null,"schedule":"A one-day academy, most recently held June 16, 2026. Call for the next date.","cost":null,"earn":"A hands-on day with Orland firefighters. A good first taste before committing to a cadet program.","apply":"https://opfpd.specialdistrict.org/junior-cadet-fire-academy","url":"https://opfpd.specialdistrict.org/junior-cadet-fire-academy","contact":"708-349-0074","status":"check","checked":"2026-12-21"},
      {"id":"y-orland","name":"Orland Fire Cadets","org":"Orland Fire Protection District","type":"cadet","city":"Orland Park","address":"9790 W. 151st St., Orland Park, IL 60462","lat":41.6159,"lng":-87.8583,"ages":"Ages 16 to 20","minAge":16,"residency":null,"schedule":"Online coursework plus Saturday-morning hands-on training. The district's cadet page was unavailable on Dec 21, 2026, so email or call 708-349-0074 to confirm.","cost":null,"earn":"Basic Operations Firefighter training, first aid and CPR, and EMT and paramedic sponsorship.","apply":"https://www.orlandfire.org/","url":"https://www.orlandfire.org/","contact":"j.girdick@orlandfire.org","status":"check","checked":"2026-12-21"},
      {"id":"y-crete","name":"Crete Fire Cadets and Explorers","org":"Crete Fire Department","type":"cadet","city":"Crete","address":"524 W. Exchange St., Crete, IL 60417","lat":41.4442,"lng":-87.6328,"ages":"Ages 14 to 18","minAge":14,"residency":null,"schedule":"Not posted. Visit the station or call and ask for the recruitment coordinator.","cost":0,"earn":"A volunteer program, not a paid position.","apply":"https://villageofcrete.org/government/departments/fire-department/recruitment-employment/cadet-program/","url":"https://villageofcrete.org/government/departments/fire-department/recruitment-employment/cadet-program/","contact":"708-672-2727","status":"check","checked":"2026-12-21"},
      {"id":"y-wilco","name":"Fire Science","org":"Wilco Area Career Center","type":"school","city":"Romeoville","address":"500 Wilco Blvd., Romeoville, IL 60446","lat":41.5989,"lng":-88.0937,"ages":"High school students at Bolingbrook, Lemont, Lockport, Plainfield (Central, East, North and South), Reed-Custer, Romeoville and Wilmington high schools","minAge":14,"residency":"For students at Wilco's partner high schools. Ask your school counselor.","schedule":"Part of the school day. Dual-credit enrollment goes through Joliet Junior College.","cost":159,"earn":"7 Joliet Junior College credits (FSCI 120 and EMS 101) and the chance to earn IDPH Emergency Medical Responder, CPR/BLS and FEMA incident command certificates. Cost is a $75 student fee plus $84 JJC tuition.","apply":"https://jjc.dualenroll.com","url":"https://wilco.socs.net/vnews/display.v/ART/504f4b313a940","contact":"Mark Oglesby · moglesby@wilcoacc.org · 815-838-6941 ext. 1017","status":"open","checked":"2026-12-21"},
    {"id":"y-antioch","name":"Antioch Fire Cadet Corps","org":"First Fire Protection District of Antioch","type":"cadet","city":"Antioch","address":null,"lat":42.465,"lng":-88.118,"ages":"Ages 14 to 18","minAge":14,"residency":"You must live within 15 miles of the Antioch area, stay in school and keep a C average.","schedule":"Scheduled meetings and training. Ask the department for current dates.","cost":null,"earn":"Classroom and hands-on training with firefighter mentors, ride-alongs and community events. You buy your own black work boots and navy uniform pants.","apply":"https://www.antiochfire.org/post/antioch-fire-cadet-program","url":"https://www.antiochfire.org/post/antioch-fire-cadet-program","contact":"847-395-5511 · info@antiochfire.org","status":"open","checked":"2026-12-21"},
    {"id":"y-skokie","name":"Skokie Fire Explorers","org":"Skokie Fire Department","type":"explorer","city":"Skokie","address":null,"lat":42.036,"lng":-87.733,"ages":"Ages 14 to 20","minAge":14,"residency":"A 2.0 GPA is required.","schedule":"Twice a month for the full year: one weeknight and one Saturday morning.","cost":null,"earn":"Hands-on firefighting and EMS training, a uniform and gear, and a chance to attend the Illinois Fire Service Institute's Explorer weekend in Champaign.","apply":"https://skokie-portal.app.transform.civicplus.com/forms/34522","url":"https://www.skokie.org/1386/Fire-Explorer-Program","contact":"See the Skokie Fire Explorer page.","status":"open","checked":"2026-12-21"},
    {"id":"y-clarendonhills","name":"Clarendon Hills Fire Explorers","org":"Clarendon Hills Fire Department","type":"explorer","city":"Clarendon Hills","address":null,"lat":41.797,"lng":-87.957,"ages":"Ages 14 to 20","minAge":14,"residency":"A 2.0 GPA is required.","schedule":"Not posted. Ask the department.","cost":null,"earn":"Hands-on firefighting and EMS training, leadership experience and community service.","apply":"https://clarendonhills.us/DocumentCenter/View/2382","url":"https://clarendonhills.us/478/CHFD-Explorer-Program","contact":"Deputy Chief Roger Krupp · rkrupp@clarendonhills.us · 630-286-5430","status":"open","checked":"2026-12-21"},
    {"id":"y-elgin","name":"Elgin Fire Explorer Post 439","org":"Elgin Fire Department","type":"explorer","city":"Elgin","address":null,"lat":42.038,"lng":-88.261,"ages":"Ages not posted. Ask the post.","minAge":null,"residency":null,"schedule":"First and third Wednesday of each month at 6 p.m. Anyone interested can come to a meeting.","cost":null,"earn":"CPR and first-aid certification, plus training in search and rescue, fire suppression, extrication and firefighter survival. Uniform and gear are provided.","apply":"https://elginil.gov/2321/Elgin-Fire-Department-Explorer-Post-439","url":"https://elginil.gov/2321/Elgin-Fire-Department-Explorer-Post-439","contact":"efdexplorers439@cityofelgin.org · 847-931-6175","status":"open","checked":"2026-12-21"},
    {"id":"y-lakezurich","name":"Lake Zurich Fire Explorer Post 343","org":"Lake Zurich Fire Department","type":"explorer","city":"Lake Zurich","address":null,"lat":42.217,"lng":-88.077,"ages":"High school students age 14 or older","minAge":14,"residency":null,"schedule":"Not posted. Ask the post.","cost":null,"earn":"Not posted. Ask the post advisors what's covered.","apply":"https://lakezurich.org/613/Explorer-Post-343","url":"https://lakezurich.org/613/Explorer-Post-343","contact":"ExploringFire@LakeZurich.org","status":"check","checked":"2026-12-21"},
    {"id":"y-palatine","name":"Palatine Fire Explorer Post 85","org":"Palatine Fire Department","type":"explorer","city":"Palatine","address":"1475 N. Hicks Rd., Palatine, IL 60074","lat":42.114,"lng":-88.043,"ages":"High school students ages 14 to 18 (members can stay until 21)","minAge":14,"residency":"Open to all. Priority goes to Palatine residents and Palatine or Fremd High School students, then to nearby towns and the Harper College district.","schedule":"Two weeknights a month, 6–8 p.m., and one Saturday, 10 a.m.–4 p.m.","cost":62,"earn":"Classroom and hands-on training with active Firefighter/Paramedics. Uniform shirts and protective gear are provided. You buy navy pants, a belt and boots.","apply":"https://www.palatine.il.us/906/Explorer-Program","url":"https://www.palatine.il.us/906/Explorer-Program","contact":"PalatineFDexplorers@palatine.il.us · 847-202-6340","status":"open","checked":"2026-12-21"},
    {"id":"y-elburn","name":"Elburn & Countryside Fire Cadets","org":"Elburn & Countryside Fire Protection District","type":"cadet","city":"Elburn","address":"200 E. Route 38, Elburn, IL 60119","lat":41.882,"lng":-88.461,"ages":"Ages 14 to 21 (14 to 17 join as provisional cadets)","minAge":14,"residency":null,"schedule":"First, third and fourth Thursday of each month.","cost":null,"earn":"Classroom and hands-on training in basic firefighting.","apply":"https://www.elburnfire.gov/content/cadet/","url":"https://www.elburnfire.gov/content/cadet/","contact":"FF/PM Josh Kuefler · jkuefler@elburnfire.gov","status":"open","checked":"2026-12-21"},
    {"id":"y-mchenry","name":"McHenry Township Fire Cadets","org":"McHenry Township Fire Protection District","type":"cadet","city":"Johnsburg","address":"Station 2, 3710 Johnsburg Rd., Johnsburg, IL","lat":42.331,"lng":-88.296,"ages":"Ages 15 to 18","minAge":15,"residency":"A 3.0 GPA and an annual physical are required.","schedule":"Second and fourth Monday of each month, 6–9 p.m., January through August. The next application window opens in May 2027.","cost":null,"earn":"Hands-on fire and EMS training, CPR certification, a mentor, and ride-alongs after one year. At 18 you can apply for part-time work with the district.","apply":"https://www.mtfpd.org/about/page/cadet-program","url":"https://www.mtfpd.org/about/page/cadet-program","contact":"815-385-0075","status":"closed","checked":"2026-12-21"},
    {"id":"y-beecher","name":"Beecher Fire Cadets","org":"Beecher Fire Protection District","type":"cadet","city":"Beecher","address":"711 Penfield St., Beecher, IL 60401","lat":41.344,"lng":-87.612,"ages":"Ages 15 to 18","minAge":15,"residency":null,"schedule":"Not posted. Ask the district.","cost":null,"earn":"Fire service history, basic firefighting skills and a look at emergency scenes.","apply":"https://www.beecherfire.org/content/employment/Cadet%20Application(1).pdf","url":"https://www.beecherfire.org/content/employment/","contact":"708-946-6585","status":"open","checked":"2026-12-21"},
    {"id":"y-aurora","name":"Aurora Fire Cadets","org":"Aurora Fire Department","type":"cadet","city":"Aurora","address":"75 N. Broadway, Aurora, IL 60505","lat":41.752,"lng":-88.245,"ages":"Ages 17 to 20","minAge":17,"residency":"You need senior standing in high school at the test, a 2.0 GPA, a driver's license, and a diploma or GED at hire.","schedule":"Up to 20 hours a week, Monday–Friday, 8 a.m.–4 p.m. Applications are closed and open only when there are vacancies.","cost":null,"earn":"A paid job starting at $16.09 an hour, with benefits and tuition for EMT-Basic classes and paramedic school.","apply":"https://publicsafety.aurora.il.us/Fire/Join-AFD/Fire-Cadet","url":"https://publicsafety.aurora.il.us/Fire/Join-AFD/Fire-Cadet","contact":"fire@aurora.il.us · 630-256-4007","status":"closed","checked":"2026-12-21"}
    ]
  },

  /* Approximate ZIP centroids for distance sorting in the pilot area. */
  zips: {
    "60441":[41.59,-88.06,"Lockport"],"60491":[41.6,-87.94,"Homer Glen"],"60451":[41.51,-87.97,"New Lenox"],"60448":[41.53,-87.88,"Mokena"],
    "60423":[41.5,-87.85,"Frankfort"],"60442":[41.42,-87.99,"Manhattan"],"60468":[41.33,-87.79,"Peotone"],"60432":[41.54,-88.06,"Joliet"],
    "60431":[41.51,-88.18,"Joliet"],"60433":[41.5,-88.06,"Joliet"],"60435":[41.55,-88.13,"Joliet"],"60436":[41.49,-88.12,"Joliet"],
    "60403":[41.57,-88.11,"Crest Hill"],"60446":[41.64,-88.09,"Romeoville"],"60440":[41.7,-88.07,"Bolingbrook"],"60490":[41.68,-88.14,"Bolingbrook"],
    "60544":[41.6,-88.2,"Plainfield"],"60585":[41.65,-88.22,"Plainfield"],"60586":[41.57,-88.24,"Plainfield"],"60404":[41.51,-88.22,"Shorewood"],
    "60410":[41.43,-88.21,"Channahon"],"60447":[41.46,-88.28,"Minooka"],"60439":[41.67,-87.98,"Lemont"],"60462":[41.62,-87.85,"Orland Park"],
    "60467":[41.6,-87.89,"Orland Park"],"60477":[41.57,-87.79,"Tinley Park"],"60487":[41.56,-87.83,"Tinley Park"],"60463":[41.66,-87.79,"Palos Heights"],
    "60465":[41.7,-87.83,"Palos Hills"],"60464":[41.66,-87.87,"Palos Park"],"60453":[41.71,-87.75,"Oak Lawn"],"60452":[41.6,-87.75,"Oak Forest"],
    "60449":[41.42,-87.74,"Monee"],"60484":[41.44,-87.7,"University Park"],"60417":[41.44,-87.63,"Crete"],"60411":[41.51,-87.63,"Chicago Heights"],
    "60473":[41.6,-87.61,"South Holland"],"60421":[41.42,-88.1,"Elwood"],"60481":[41.31,-88.15,"Wilmington"],"60408":[41.27,-88.21,"Braidwood"],
    "60950":[41.25,-87.83,"Manteno"],"60540":[41.77,-88.15,"Naperville"],"60564":[41.71,-88.2,"Naperville"],"60480":[41.73,-87.88,"Willow Springs"],
    "60475":[41.47,-87.64,"Steger"],"60401":[41.34,-87.62,"Beecher"],"60443":[41.51,-87.73,"Matteson"],"60466":[41.48,-87.68,"Park Forest"],
    "60430":[41.56,-87.66,"Homewood"],"60601":[41.886,-87.62,"Chicago"]
  }
};

/* WHATS-NEW START: written by the weekly refresh with tools/whats-new.js. Replace everything between the START and END lines. */
window.LADDER_DATA.whatsNew = {
 "date": "2026-12-21",
 "summary": "<b>4 new full-time jobs</b> · <b>6 part-time jobs</b> added · <b>7 departments</b> started hiring",
 "items": [
  {
   "h": "New Jobs",
   "go": "jobs",
   "link": "View on the Job Board",
   "t": "4 new full-time jobs, including Lake Zurich, Mundelein, and Chicago Ridge."
  },
  {
   "h": "Part-Time",
   "go": "jobs",
   "link": "View on the Job Board",
   "t": "6 new part-time or paid-on-call jobs: Antioch FPD, Beecher FPD, and Bristol Kendall FPD, and more."
  },
  {
   "h": "Started Hiring",
   "go": "depts",
   "link": "See Departments",
   "t": "Shorewood, Antioch, Beecher, Yorkville, Lake Zurich, Mundelein, and Chicago Ridge."
  },
  {
   "h": "Classes",
   "go": "classes",
   "link": "Open Class Finder",
   "t": "New: Advocate Christ Medical Center EMS Academy EMT Course, Advocate Christ Medical Center EMS Academy Paramedic Education Program, and Elburn & Countryside Fire Protection District EMT-B Class."
  },
  {
   "h": "CPAT",
   "go": "classes",
   "link": "See CPAT Dates",
   "t": "44 new CPAT test dates posted."
  },
  {
   "h": "Continuing Education",
   "go": "ce",
   "link": "Browse Courses",
   "t": "13 new continuing education classes added."
  },
  {
   "h": "Funding",
   "go": "funding",
   "link": "See Funding",
   "t": "New: Metallica Scholars Initiative Scholarship and Kim Crawford Memorial Scholarship."
  },
  {
   "h": "Closed",
   "t": "Postings closed: 8 full-time. Homer Glen / Lockport, Hoffman Estates, Oakbrook Terrace, Elburn & Countryside FPD, Marengo, Franklin Park, Carpentersville, and Pingree Grove & Countryside FPD no longer have an open posting."
  }
 ],
 "foot": "Also rechecked this week: 42 training programs, every CPAT site, and 168 continuing education classes."
};
/* WHATS-NEW END */
