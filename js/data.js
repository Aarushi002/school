/* School ERP - Data Layer & LocalStorage */
const STORAGE_KEY = 'school_erp_data';
const DATA_VERSION = 3;

const defaultData = {
  _version: DATA_VERSION,
  settings: {
    schoolName: 'SmartKidz Public School',
    schoolNameHi: 'स्मार्टकिड्ज़ पब्लिक स्कूल',
    tagline: 'Empowering Young Minds Through Education',
    taglineHi: 'शिक्षा के माध्यम से युवा मनों को सशक्त बनाना',
    logo: '',
    primaryColor: '#1a365d',
    accentColor: '#c9a227',
    phone: '+91 9263726482',
    whatsapp: '919263726482',
    email: 'admin@smartkidz.com',
    address: '42, MG Road, Sector 14, Gurugram, Haryana 122001, India',
    addressHi: '42, एमजी रोड, सेक्टर 14, गुरुग्राम, हरियाणा 122001, भारत',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    established: '1998',
    principal: 'Dr. Rajesh Sharma',
    vision: 'To unlock every child\'s potential through the transformative power of education and lifelong learning.',
    mission: 'Providing quality education that develops critical thinking, creativity, confidence, and character.',
    values: ['Excellence', 'Integrity', 'Innovation', 'Respect', 'Curiosity']
  },
  students: [
    { id: 'STU001', name: 'Omar Hassan', nameAr: 'عمر حسن', class: 'Grade 5', section: 'A', rollNo: '501', gender: 'Male', dob: '2014-03-15', parentId: 'PAR001', phone: '+966 50 111 2233', email: 'omar.parent@email.com', status: 'Active', admissionDate: '2022-09-01' },
    { id: 'STU002', name: 'Fatima Al-Zahra', nameAr: 'فاطمة الزهراء', class: 'Grade 6', section: 'B', rollNo: '602', gender: 'Female', dob: '2013-07-22', parentId: 'PAR002', phone: '+966 50 222 3344', email: 'fatima.parent@email.com', status: 'Active', admissionDate: '2021-09-01' },
    { id: 'STU003', name: 'Khalid Ibrahim', nameAr: 'خالد إبراهيم', class: 'Grade 4', section: 'A', rollNo: '401', gender: 'Male', dob: '2015-01-10', parentId: 'PAR003', phone: '+966 50 333 4455', email: 'khalid.parent@email.com', status: 'Active', admissionDate: '2023-09-01' },
    { id: 'STU004', name: 'Layla Mohammed', nameAr: 'ليلى محمد', class: 'Grade 7', section: 'A', rollNo: '701', gender: 'Female', dob: '2012-11-05', parentId: 'PAR004', phone: '+966 50 444 5566', email: 'layla.parent@email.com', status: 'Active', admissionDate: '2020-09-01' },
    { id: 'STU005', name: 'Yusuf Abdullah', nameAr: 'يوسف عبدالله', class: 'Grade 3', section: 'B', rollNo: '302', gender: 'Male', dob: '2016-05-18', parentId: 'PAR005', phone: '+966 50 555 6677', email: 'yusuf.parent@email.com', status: 'Active', admissionDate: '2023-09-01' },
    { id: 'STU006', name: 'Aisha Rahman', nameAr: 'عائشة رحمن', class: 'Grade 8', section: 'A', rollNo: '801', gender: 'Female', dob: '2011-09-30', parentId: 'PAR001', phone: '+966 50 111 2233', email: 'omar.parent@email.com', status: 'Active', admissionDate: '2019-09-01' },
    { id: 'STU007', name: 'Hamza Saleh', nameAr: 'حمزة صالح', class: 'Grade 5', section: 'B', rollNo: '502', gender: 'Male', dob: '2014-12-08', parentId: 'PAR002', phone: '+966 50 222 3344', email: 'fatima.parent@email.com', status: 'Active', admissionDate: '2022-09-01' },
    { id: 'STU008', name: 'Mariam Ali', nameAr: 'مريم علي', class: 'Grade 6', section: 'A', rollNo: '601', gender: 'Female', dob: '2013-04-25', parentId: 'PAR003', phone: '+966 50 333 4455', email: 'khalid.parent@email.com', status: 'Active', admissionDate: '2021-09-01' },
    { id: 'STU009', name: 'Zaid Nasser', nameAr: 'زيد ناصر', class: 'Grade 4', section: 'B', rollNo: '402', gender: 'Male', dob: '2015-08-14', parentId: 'PAR004', phone: '+966 50 444 5566', email: 'layla.parent@email.com', status: 'Active', admissionDate: '2023-09-01' },
    { id: 'STU010', name: 'Noor Faisal', nameAr: 'نور فيصل', class: 'Grade 7', section: 'B', rollNo: '702', gender: 'Female', dob: '2012-02-20', parentId: 'PAR005', phone: '+966 50 555 6677', email: 'yusuf.parent@email.com', status: 'Active', admissionDate: '2020-09-01' }
  ],
  parents: [
    { id: 'PAR001', name: 'Hassan Kumar', nameHi: 'हसन कुमार', phone: '+91 98100 11223', email: 'omar.parent@email.com', occupation: 'Engineer', address: 'Gurugram, Sector 14', children: ['STU001', 'STU006'] },
    { id: 'PAR002', name: 'Noura Sharma', nameHi: 'नूरा शर्मा', phone: '+91 98100 22334', email: 'fatima.parent@email.com', occupation: 'Doctor', address: 'Gurugram, DLF Phase 2', children: ['STU002', 'STU007'] },
    { id: 'PAR003', name: 'Ibrahim Singh', nameHi: 'इब्राहिम सिंह', phone: '+91 98100 33445', email: 'khalid.parent@email.com', occupation: 'Business Owner', address: 'Gurugram, Palam Vihar', children: ['STU003', 'STU008'] },
    { id: 'PAR004', name: 'Maha Patel', nameHi: 'माहा पटेल', phone: '+91 98100 44556', email: 'layla.parent@email.com', occupation: 'Teacher', address: 'Gurugram, Sector 56', children: ['STU004', 'STU009'] },
    { id: 'PAR005', name: 'Abdullah Reddy', nameHi: 'अब्दुल्ला रेड्डी', phone: '+91 98100 55667', email: 'yusuf.parent@email.com', occupation: 'Accountant', address: 'Gurugram, Sohna Road', children: ['STU005', 'STU010'] }
  ],
  teachers: [
    { id: 'TCH001', name: 'Dr. Sarah Williams', nameHi: 'डॉ. सारा विलियम्स', subject: 'Mathematics', qualification: 'PhD Mathematics', experience: '12 years', email: 's.williams@smartkidz.com', phone: '+91 9263726481', status: 'Active', classAssigned: 'Grade 5-8' },
    { id: 'TCH002', name: 'Mr. James Anderson', nameHi: 'श्री जेम्स एंडरसन', subject: 'English', qualification: 'MA English Literature', experience: '10 years', email: 'j.anderson@smartkidz.com', phone: '+91 9263726482', status: 'Active', classAssigned: 'Grade 3-7' },
    { id: 'TCH003', name: 'Ms. Priya Verma', nameHi: 'श्रीमती प्रिया वर्मा', subject: 'Hindi & Moral Science', qualification: 'MA Hindi Literature', experience: '15 years', email: 'p.verma@smartkidz.com', phone: '+91 9263726483', status: 'Active', classAssigned: 'All Grades' },
    { id: 'TCH004', name: 'Mr. David Chen', nameHi: 'श्री डेविड चेन', subject: 'Science', qualification: 'MSc Physics', experience: '8 years', email: 'd.chen@smartkidz.com', phone: '+91 9263726484', status: 'Active', classAssigned: 'Grade 4-8' },
    { id: 'TCH005', name: 'Ms. Amina Hassan', nameHi: 'श्रीमती अमीना हसन', subject: 'Art & Physical Education', qualification: 'BA Fine Arts', experience: '6 years', email: 'a.hassan@smartkidz.com', phone: '+91 9263726485', status: 'Active', classAssigned: 'All Grades' }
  ],
  inquiries: [
    { id: 'INQ001', name: 'Mohammed Al-Farsi', email: 'm.farsi@email.com', phone: '+966 55 123 4567', childName: 'Ali Mohammed', grade: 'Grade 1', message: 'Interested in admission for next academic year.', date: '2026-06-15', status: 'New' },
    { id: 'INQ002', name: 'Reem Al-Shammari', email: 'r.shammari@email.com', phone: '+966 55 234 5678', childName: 'Sara Reem', grade: 'Grade 3', message: 'Would like to schedule a school tour.', date: '2026-06-12', status: 'Contacted' },
    { id: 'INQ003', name: 'Rahul Mehta', email: 'r.mehta@email.com', phone: '+91 98765 43210', childName: 'Arjun Mehta', grade: 'Grade 5', message: 'Transfer student from another school in Delhi.', date: '2026-06-10', status: 'In Progress' },
    { id: 'INQ004', name: 'Huda Al-Malki', email: 'h.malki@email.com', phone: '+966 55 456 7890', childName: 'Yasmin Huda', grade: 'KG', message: 'Requesting fee structure and curriculum details.', date: '2026-06-08', status: 'New' },
    { id: 'INQ005', name: 'Tariq Al-Ghamdi', email: 't.ghamdi@email.com', phone: '+966 55 567 8901', childName: 'Omar Tariq', grade: 'Grade 2', message: 'Sibling discount inquiry for two children.', date: '2026-06-05', status: 'Resolved' }
  ],
  fees: [
    { id: 'FEE001', studentId: 'STU001', studentName: 'Omar Hassan', class: 'Grade 5', amount: 18000, paid: 18000, due: 0, term: 'Term 1 2025-26', status: 'Paid', dueDate: '2025-09-15' },
    { id: 'FEE002', studentId: 'STU002', studentName: 'Fatima Al-Zahra', class: 'Grade 6', amount: 19000, paid: 9500, due: 9500, term: 'Term 1 2025-26', status: 'Partial', dueDate: '2025-09-15' },
    { id: 'FEE003', studentId: 'STU003', studentName: 'Khalid Ibrahim', class: 'Grade 4', amount: 17000, paid: 0, due: 17000, term: 'Term 1 2025-26', status: 'Pending', dueDate: '2025-09-15' },
    { id: 'FEE004', studentId: 'STU004', studentName: 'Layla Mohammed', class: 'Grade 7', amount: 20000, paid: 20000, due: 0, term: 'Term 1 2025-26', status: 'Paid', dueDate: '2025-09-15' },
    { id: 'FEE005', studentId: 'STU005', studentName: 'Yusuf Abdullah', class: 'Grade 3', amount: 16000, paid: 8000, due: 8000, term: 'Term 1 2025-26', status: 'Partial', dueDate: '2025-09-15' }
  ],
  notices: [
    { id: 'NOT001', title: 'School Reopening Announcement', titleAr: 'إعلان إعادة فتح المدرسة', content: 'School will reopen on September 1st, 2026. All students must report by 7:30 AM.', date: '2026-06-20', category: 'General', published: true },
    { id: 'NOT002', title: 'Parent-Teacher Meeting', titleAr: 'اجتماع أولياء الأمور', content: 'PTM scheduled for June 28, 2026. Please confirm your attendance.', date: '2026-06-18', category: 'Event', published: true },
    { id: 'NOT003', title: 'Fee Payment Reminder', titleAr: 'تذكير بدفع الرسوم', content: 'Last date for Term 1 fee payment is September 15, 2026.', date: '2026-06-15', category: 'Finance', published: true },
    { id: 'NOT004', title: 'Sports Day Registration', titleAr: 'تسجيل اليوم الرياضي', content: 'Annual Sports Day on July 10, 2026. Register your child by June 30.', date: '2026-06-12', category: 'Sports', published: true },
    { id: 'NOT005', title: 'Library Week Celebration', titleAr: 'احتفال أسبوع المكتبة', content: 'Join us for Library Week from July 1-5, 2026 with reading activities.', date: '2026-06-10', category: 'Academic', published: true }
  ],
  events: [
    { id: 'EVT001', title: 'Annual Science Fair', titleAr: 'معرض العلوم السنوي', description: 'Students showcase innovative science projects.', date: '2026-07-15', time: '9:00 AM - 2:00 PM', location: 'School Auditorium', image: '', published: true },
    { id: 'EVT002', title: 'Inter-School Debate Competition', titleHi: 'अंतर-विद्यालय वाद-विवाद प्रतियोगिता', description: 'Students showcase eloquence, reasoning, and confidence in a spirited debate.', date: '2026-07-20', time: '10:00 AM - 12:00 PM', location: 'School Auditorium', image: '', published: true },
    { id: 'EVT003', title: 'Graduation Ceremony', titleAr: 'حفل التخرج', description: 'Celebrating our Grade 8 graduates.', date: '2026-06-25', time: '4:00 PM - 7:00 PM', location: 'Main Hall', image: '', published: true },
    { id: 'EVT004', title: 'Summer Camp Registration', titleAr: 'تسجيل المعسكر الصيفي', description: 'Fun-filled summer camp with arts, sports, and STEM activities.', date: '2026-07-01', time: '8:00 AM - 1:00 PM', location: 'School Campus', image: '', published: true },
    { id: 'EVT005', title: 'Career Day', titleAr: 'يوم المهنة', description: 'Professionals from various fields share career insights.', date: '2026-08-05', time: '9:00 AM - 3:00 PM', location: 'Conference Room', image: '', published: true }
  ],
  documents: [
    { id: 'DOC001', title: 'School Prospectus 2026', titleAr: 'كتيب المدرسة 2026', category: 'Admissions', fileType: 'PDF', size: '2.4 MB', url: '#', description: 'Complete school overview and programs.', published: true },
    { id: 'DOC002', title: 'Admission Form', titleAr: 'نموذج القبول', category: 'Admissions', fileType: 'PDF', size: '450 KB', url: '#', description: 'Download and fill for new admissions.', published: true },
    { id: 'DOC003', title: 'Fee Structure 2025-26', titleAr: 'هيكل الرسوم 2025-26', category: 'Finance', fileType: 'PDF', size: '320 KB', url: '#', description: 'Detailed fee breakdown by grade.', published: true },
    { id: 'DOC004', title: 'Academic Calendar', titleAr: 'التقويم الأكاديمي', category: 'Academic', fileType: 'PDF', size: '180 KB', url: '#', description: 'Important dates and holidays.', published: true },
    { id: 'DOC005', title: 'Parent Handbook', titleAr: 'دليل أولياء الأمور', category: 'General', fileType: 'PDF', size: '1.8 MB', url: '#', description: 'Policies, procedures, and guidelines.', published: true }
  ],
  classes: [
    { id: 'CLS001', name: 'Grade 3', nameAr: 'الصف الثالث', sections: ['A', 'B'], capacity: 30, teacher: 'Mr. James Anderson', room: 'Room 301' },
    { id: 'CLS002', name: 'Grade 4', nameAr: 'الصف الرابع', sections: ['A', 'B'], capacity: 30, teacher: 'Mr. David Chen', room: 'Room 401' },
    { id: 'CLS003', name: 'Grade 5', nameAr: 'الصف الخامس', sections: ['A', 'B'], capacity: 28, teacher: 'Dr. Sarah Williams', room: 'Room 501' },
    { id: 'CLS004', name: 'Grade 6', nameAr: 'الصف السادس', sections: ['A', 'B'], capacity: 28, teacher: 'Dr. Sarah Williams', room: 'Room 601' },
    { id: 'CLS005', name: 'Grade 7', nameAr: 'الصف السابع', sections: ['A', 'B'], capacity: 25, teacher: 'Mr. James Anderson', room: 'Room 701' }
  ],
  subjects: [
    { id: 'SUB001', name: 'Mathematics', nameAr: 'الرياضيات', code: 'MATH', teacher: 'Dr. Sarah Williams', classes: ['Grade 3-8'] },
    { id: 'SUB002', name: 'English', nameAr: 'اللغة الإنجليزية', code: 'ENG', teacher: 'Mr. James Anderson', classes: ['Grade 3-8'] },
    { id: 'SUB003', name: 'Hindi', nameHi: 'हिंदी', code: 'HIN', teacher: 'Ms. Priya Verma', classes: ['All Grades'] },
    { id: 'SUB004', name: 'Science', nameHi: 'विज्ञान', code: 'SCI', teacher: 'Mr. David Chen', classes: ['Grade 4-8'] },
    { id: 'SUB005', name: 'Moral Science', nameHi: 'नैतिक शिक्षा', code: 'MOR', teacher: 'Ms. Priya Verma', classes: ['All Grades'] }
  ],
  attendance: [
    { id: 'ATT001', studentId: 'STU001', date: '2026-06-23', status: 'Present' },
    { id: 'ATT002', studentId: 'STU002', date: '2026-06-23', status: 'Present' },
    { id: 'ATT003', studentId: 'STU003', date: '2026-06-23', status: 'Absent' },
    { id: 'ATT004', studentId: 'STU004', date: '2026-06-23', status: 'Present' },
    { id: 'ATT005', studentId: 'STU005', date: '2026-06-23', status: 'Late' }
  ],
  timetable: [
    { id: 'TT001', class: 'Grade 5', section: 'A', day: 'Sunday', period: 1, subject: 'Mathematics', teacher: 'Dr. Sarah Williams', time: '7:30-8:15' },
    { id: 'TT002', class: 'Grade 5', section: 'A', day: 'Sunday', period: 2, subject: 'English', teacher: 'Mr. James Anderson', time: '8:15-9:00' },
    { id: 'TT003', class: 'Grade 5', section: 'A', day: 'Monday', period: 3, subject: 'Hindi', teacher: 'Ms. Priya Verma', time: '9:15-10:00' },
    { id: 'TT004', class: 'Grade 5', section: 'A', day: 'Tuesday', period: 1, subject: 'Science', teacher: 'Mr. David Chen', time: '7:30-8:15' },
    { id: 'TT005', class: 'Grade 5', section: 'A', day: 'Tuesday', period: 2, subject: 'Moral Science', teacher: 'Ms. Priya Verma', time: '8:15-9:00' }
  ],
  exams: [
    { id: 'EXM001', name: 'Mid-Term Exam', class: 'Grade 5', subject: 'Mathematics', date: '2026-10-15', maxMarks: 100, status: 'Scheduled' },
    { id: 'EXM002', name: 'Mid-Term Exam', class: 'Grade 5', subject: 'English', date: '2026-10-17', maxMarks: 100, status: 'Scheduled' },
    { id: 'EXM003', name: 'Unit Test 1', class: 'Grade 6', subject: 'Science', date: '2026-07-05', maxMarks: 50, status: 'Scheduled' },
    { id: 'EXM004', name: 'Final Exam', class: 'Grade 7', subject: 'Hindi', date: '2026-12-10', maxMarks: 100, status: 'Scheduled' },
    { id: 'EXM005', name: 'Quiz', class: 'Grade 4', subject: 'Moral Science', date: '2026-06-30', maxMarks: 20, status: 'Scheduled' }
  ],
  homework: [
    { id: 'HW001', title: 'Algebra Practice', class: 'Grade 5', subject: 'Mathematics', dueDate: '2026-06-25', description: 'Complete exercises 1-20 from Chapter 5.', status: 'Active' },
    { id: 'HW002', title: 'Essay Writing', class: 'Grade 6', subject: 'English', dueDate: '2026-06-26', description: 'Write a 300-word essay on "My Hero".', status: 'Active' },
    { id: 'HW003', title: 'Science Project', class: 'Grade 7', subject: 'Science', dueDate: '2026-07-01', description: 'Build a simple electric circuit model.', status: 'Active' },
    { id: 'HW004', title: 'Essay on Education', class: 'Grade 4', subject: 'Moral Science', dueDate: '2026-06-28', description: 'Write a short essay on "Why Education Matters".', status: 'Active' },
    { id: 'HW005', title: 'Reading Assignment', class: 'Grade 3', subject: 'English', dueDate: '2026-06-24', description: 'Read Chapter 3 and answer questions.', status: 'Active' }
  ],
  users: [
    { id: 'USR001', name: 'System Admin', email: 'admin@smartkidz.com', password: 'admin123', role: 'admin', permissions: ['all'] },
    { id: 'USR002', name: 'Principal', email: 'principal@school.com', password: 'principal123', role: 'principal', permissions: ['dashboard', 'students', 'staff', 'reports', 'notices', 'website'] },
    { id: 'USR003', name: 'Teacher User', email: 'teacher@school.com', password: 'teacher123', role: 'teacher', permissions: ['dashboard', 'attendance', 'homework', 'exams', 'timetable'] },
    { id: 'USR004', name: 'Accountant', email: 'accounts@school.com', password: 'accounts123', role: 'accountant', permissions: ['dashboard', 'fees', 'reports'] }
  ],
  gallery: [
    { id: 'GAL001', title: 'School Campus', category: 'Campus', color: '#1a365d' },
    { id: 'GAL002', title: 'Science Lab', category: 'Facilities', color: '#2c5282' },
    { id: 'GAL003', title: 'Sports Day 2025', category: 'Events', color: '#c9a227' },
    { id: 'GAL004', title: 'Library', category: 'Facilities', color: '#4a5568' },
    { id: 'GAL005', title: 'Graduation 2025', category: 'Events', color: '#744210' },
    { id: 'GAL006', title: 'Art Exhibition', category: 'Events', color: '#9b2c2c' },
    { id: 'GAL007', title: 'Computer Lab', category: 'Facilities', color: '#285e61' },
    { id: 'GAL008', title: 'Activity Hall', category: 'Campus', color: '#553c9a' }
  ],
  website: {
    heroTitle: 'Education Is the Most Powerful Weapon',
    heroTitleHi: 'शिक्षा सबसे शक्तिशाली हथियार है',
    heroSubtitle: 'Empowering every child to learn, grow, and build a brighter future — because education opens doors, fuels dreams, and transforms lives.',
    heroSubtitleHi: 'हर बच्चे को सीखने, बढ़ने और उज्ज्वल भविष्य बनाने के लिए सशक्त बनाना — क्योंकि शिक्षा द्वार खोलती है, सपनों को पंख देती है और जीवन बदलती है।',
    aboutContent: 'SmartKidz Public School has been a beacon of educational excellence for over 25 years. We believe education is the foundation of progress — nurturing curious minds, building strong character, and preparing students to thrive in an ever-changing world.',
    aboutContentHi: 'स्मार्टकिड्ज़ पब्लिक स्कूल 25 से अधिक वर्षों से शैक्षिक उत्कृष्टता का प्रतीक रहा है। हम मानते हैं कि शिक्षा प्रगति की नींव है।',
    admissionsSteps: [
      { step: 1, title: 'Submit Inquiry', description: 'Fill out the online inquiry form or visit our admissions office.' },
      { step: 2, title: 'School Tour', description: 'Schedule a campus tour and meet our faculty.' },
      { step: 3, title: 'Assessment', description: 'Student assessment and parent interview.' },
      { step: 4, title: 'Enrollment', description: 'Complete registration and fee payment.' }
    ],
    feeStructure: [
      { grade: 'KG', tuition: 14000, registration: 2000, transport: 3000 },
      { grade: 'Grade 1-2', tuition: 15000, registration: 2000, transport: 3000 },
      { grade: 'Grade 3-5', tuition: 17000, registration: 2500, transport: 3500 },
      { grade: 'Grade 6-8', tuition: 19000, registration: 2500, transport: 3500 },
      { grade: 'Grade 9-12', tuition: 22000, registration: 3000, transport: 4000 }
    ],
    faqs: [
      { q: 'What curriculum do you follow?', a: 'We follow a comprehensive CBSE-aligned curriculum focused on holistic learning, critical thinking, and creativity.' },
      { q: 'Why is education important?', a: 'Education empowers children with knowledge, skills, and confidence to shape their future and contribute meaningfully to society.' },
      { q: 'Is transportation available?', a: 'Yes, we offer safe bus transportation across major areas of Gurugram and nearby regions.' },
      { q: 'How do I apply for admission?', a: 'Submit an inquiry through our website or visit the admissions office.' },
      { q: 'What is the student-teacher ratio?', a: 'We maintain a ratio of approximately 15:1 for optimal learning.' },
      { q: 'Do you offer sibling discounts?', a: 'Yes, a 10% discount is available for the second child and 15% for the third.' }
    ],
    stats: { students: 850, teachers: 65, years: 28, awards: 15 }
  },
  session: null
};

function initData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return;
  }
  const parsed = JSON.parse(stored);
  if (parsed._version !== DATA_VERSION) {
    const session = parsed.session;
    const merged = { ...defaultData, session };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  }
}

function getData() {
  initData();
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function generateId(prefix) {
  return prefix + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
}

function resetData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...defaultData, session: null }));
}

function exportData() {
  const data = getData();
  delete data.session;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'school_erp_backup_' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        const current = getData();
        imported.session = current.session;
        saveData(imported);
        resolve(true);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

initData();
