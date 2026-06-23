/* School ERP - Admin Dashboard JS */
(function () {
  'use strict';

  let currentModule = 'dashboard';
  let editingId = null;
  let currentUser = null;

  const rolePermissions = {
    admin: ['all'],
    principal: ['dashboard', 'students', 'parents', 'staff', 'inquiries', 'attendance', 'timetable', 'classes', 'subjects', 'exams', 'homework', 'notices', 'documents', 'reports', 'website'],
    teacher: ['dashboard', 'attendance', 'timetable', 'exams', 'homework', 'notices'],
    accountant: ['dashboard', 'fees', 'reports', 'inquiries']
  };

  function checkAuth() {
  if (!window.location.pathname.includes('admin-login')) {
      const data = getData();
      if (!data.session || !data.session.loggedIn) {
        window.location.href = 'admin-login.html';
        return false;
      }
      currentUser = data.session;
      return true;
    }
    return true;
  }

  function hasPermission(module) {
    if (!currentUser) return false;
    const perms = rolePermissions[currentUser.role] || [];
    return perms.includes('all') || perms.includes(module);
  }

  function showToast(msg, type) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.className = 'toast show ' + (type || '');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function openModal(title, bodyHTML, footerHTML) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHTML;
    document.getElementById('modalFooter').innerHTML = footerHTML || '<button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" id="modalSave">Save</button>';
    document.getElementById('modalOverlay').classList.add('open');
  }

  window.closeModal = function () {
    document.getElementById('modalOverlay').classList.remove('open');
    editingId = null;
  };

  function switchModule(module) {
    if (!hasPermission(module)) {
      showToast('You do not have permission to access this module.', 'error');
      return;
    }
    currentModule = module;
    document.querySelectorAll('.module-section').forEach((s) => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
    const section = document.getElementById('module-' + module);
    if (section) section.classList.add('active');
    const navItem = document.querySelector('[data-module="' + module + '"]');
    if (navItem) navItem.classList.add('active');
    document.getElementById('pageTitle').textContent = module.charAt(0).toUpperCase() + module.slice(1).replace(/-/g, ' ');
    renderModule(module);
  }

  window.switchModule = switchModule;

  function renderModule(module) {
    const renderers = {
      dashboard: renderDashboard,
      students: () => renderCRUDTable('students', studentColumns, studentForm),
      parents: () => renderCRUDTable('parents', parentColumns, parentForm),
      staff: () => renderCRUDTable('teachers', teacherColumns, teacherForm),
      inquiries: () => renderCRUDTable('inquiries', inquiryColumns, inquiryForm),
      fees: () => renderCRUDTable('fees', feeColumns, feeForm),
      attendance: () => renderCRUDTable('attendance', attendanceColumns, attendanceForm),
      timetable: () => renderCRUDTable('timetable', timetableColumns, timetableForm),
      classes: () => renderCRUDTable('classes', classColumns, classForm),
      subjects: () => renderCRUDTable('subjects', subjectColumns, subjectForm),
      exams: () => renderCRUDTable('exams', examColumns, examForm),
      homework: () => renderCRUDTable('homework', homeworkColumns, homeworkForm),
      notices: renderNoticesModule,
      documents: () => renderCRUDTable('documents', documentColumns, documentForm),
      reports: renderReports,
      users: () => renderCRUDTable('users', userColumns, userForm, true),
      website: renderWebsiteCMS
    };
    if (renderers[module]) renderers[module]();
  }

  function renderDashboard() {
    const data = getData();
    document.getElementById('statStudents').textContent = data.students.length;
    document.getElementById('statTeachers').textContent = data.teachers.length;
    document.getElementById('statInquiries').textContent = data.inquiries.filter((i) => i.status === 'New').length;
    document.getElementById('statFees').textContent = data.fees.filter((f) => f.status !== 'Paid').length;

    const recentInquiries = data.inquiries.slice(-5).reverse();
    document.getElementById('recentInquiries').innerHTML = recentInquiries.map((i) =>
      '<tr><td>' + i.name + '</td><td>' + i.grade + '</td><td>' + i.date + '</td><td><span class="badge badge-' + (i.status === 'New' ? 'info' : i.status === 'Resolved' ? 'success' : 'warning') + '">' + i.status + '</span></td></tr>'
    ).join('') || '<tr><td colspan="4" class="empty-state">No inquiries yet</td></tr>';

    const recentNotices = data.notices.slice(-5).reverse();
    document.getElementById('recentNotices').innerHTML = recentNotices.map((n) =>
      '<tr><td>' + n.title + '</td><td>' + n.category + '</td><td>' + n.date + '</td></tr>'
    ).join('') || '<tr><td colspan="3" class="empty-state">No notices yet</td></tr>';
  }

  // Column definitions
  const studentColumns = [
    { key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'class', label: 'Class' },
    { key: 'section', label: 'Section' }, { key: 'rollNo', label: 'Roll No' }, { key: 'status', label: 'Status', badge: true }
  ];
  const parentColumns = [
    { key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' }, { key: 'occupation', label: 'Occupation' }
  ];
  const teacherColumns = [
    { key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'subject', label: 'Subject' },
    { key: 'qualification', label: 'Qualification' }, { key: 'status', label: 'Status', badge: true }
  ];
  const inquiryColumns = [
    { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'grade', label: 'Grade' },
    { key: 'date', label: 'Date' }, { key: 'status', label: 'Status', badge: true }
  ];
  const feeColumns = [
    { key: 'studentName', label: 'Student' }, { key: 'class', label: 'Class' }, { key: 'amount', label: 'Amount' },
    { key: 'paid', label: 'Paid' }, { key: 'due', label: 'Due' }, { key: 'status', label: 'Status', badge: true }
  ];
  const attendanceColumns = [
    { key: 'studentId', label: 'Student ID' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status', badge: true }
  ];
  const timetableColumns = [
    { key: 'class', label: 'Class' }, { key: 'section', label: 'Section' }, { key: 'day', label: 'Day' },
    { key: 'time', label: 'Time' }, { key: 'subject', label: 'Subject' }, { key: 'teacher', label: 'Teacher' }
  ];
  const classColumns = [
    { key: 'name', label: 'Class' }, { key: 'sections', label: 'Sections', array: true },
    { key: 'capacity', label: 'Capacity' }, { key: 'teacher', label: 'Class Teacher' }, { key: 'room', label: 'Room' }
  ];
  const subjectColumns = [
    { key: 'name', label: 'Subject' }, { key: 'code', label: 'Code' }, { key: 'teacher', label: 'Teacher' }, { key: 'classes', label: 'Classes' }
  ];
  const examColumns = [
    { key: 'name', label: 'Exam' }, { key: 'class', label: 'Class' }, { key: 'subject', label: 'Subject' },
    { key: 'date', label: 'Date' }, { key: 'maxMarks', label: 'Max Marks' }, { key: 'status', label: 'Status', badge: true }
  ];
  const homeworkColumns = [
    { key: 'title', label: 'Title' }, { key: 'class', label: 'Class' }, { key: 'subject', label: 'Subject' },
    { key: 'dueDate', label: 'Due Date' }, { key: 'status', label: 'Status', badge: true }
  ];
  const noticeColumns = [
    { key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'date', label: 'Date' },
    { key: 'published', label: 'Published', bool: true }
  ];
  const documentColumns = [
    { key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'fileType', label: 'Type' },
    { key: 'size', label: 'Size' }, { key: 'published', label: 'Published', bool: true }
  ];
  const userColumns = [
    { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'role', label: 'Role' }
  ];

  // Form generators
  function studentForm(item) {
    return '<div class="form-row"><div class="form-group"><label>Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div><div class="form-group"><label>Name (Arabic)</label><input class="form-control" name="nameAr" value="' + (item?.nameAr || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Class</label><input class="form-control" name="class" value="' + (item?.class || '') + '"></div><div class="form-group"><label>Section</label><input class="form-control" name="section" value="' + (item?.section || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Roll No</label><input class="form-control" name="rollNo" value="' + (item?.rollNo || '') + '"></div><div class="form-group"><label>Gender</label><select class="form-control" name="gender"><option ' + (item?.gender === 'Male' ? 'selected' : '') + '>Male</option><option ' + (item?.gender === 'Female' ? 'selected' : '') + '>Female</option></select></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Date of Birth</label><input class="form-control" type="date" name="dob" value="' + (item?.dob || '') + '"></div><div class="form-group"><label>Status</label><select class="form-control" name="status"><option ' + (item?.status === 'Active' ? 'selected' : '') + '>Active</option><option ' + (item?.status === 'Inactive' ? 'selected' : '') + '>Inactive</option></select></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Phone</label><input class="form-control" name="phone" value="' + (item?.phone || '') + '"></div><div class="form-group"><label>Email</label><input class="form-control" name="email" value="' + (item?.email || '') + '"></div></div>';
  }

  function parentForm(item) {
    return '<div class="form-group"><label>Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Phone</label><input class="form-control" name="phone" value="' + (item?.phone || '') + '"></div><div class="form-group"><label>Email</label><input class="form-control" name="email" value="' + (item?.email || '') + '"></div></div>' +
      '<div class="form-group"><label>Occupation</label><input class="form-control" name="occupation" value="' + (item?.occupation || '') + '"></div>' +
      '<div class="form-group"><label>Address</label><input class="form-control" name="address" value="' + (item?.address || '') + '"></div>';
  }

  function teacherForm(item) {
    return '<div class="form-group"><label>Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Subject</label><input class="form-control" name="subject" value="' + (item?.subject || '') + '"></div><div class="form-group"><label>Qualification</label><input class="form-control" name="qualification" value="' + (item?.qualification || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Experience</label><input class="form-control" name="experience" value="' + (item?.experience || '') + '"></div><div class="form-group"><label>Status</label><select class="form-control" name="status"><option ' + (item?.status === 'Active' ? 'selected' : '') + '>Active</option><option ' + (item?.status === 'Inactive' ? 'selected' : '') + '>Inactive</option></select></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Email</label><input class="form-control" name="email" value="' + (item?.email || '') + '"></div><div class="form-group"><label>Phone</label><input class="form-control" name="phone" value="' + (item?.phone || '') + '"></div></div>';
  }

  function inquiryForm(item) {
    return '<div class="form-group"><label>Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Email</label><input class="form-control" name="email" value="' + (item?.email || '') + '"></div><div class="form-group"><label>Phone</label><input class="form-control" name="phone" value="' + (item?.phone || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Child Name</label><input class="form-control" name="childName" value="' + (item?.childName || '') + '"></div><div class="form-group"><label>Grade</label><input class="form-control" name="grade" value="' + (item?.grade || '') + '"></div></div>' +
      '<div class="form-group"><label>Message</label><textarea class="form-control" name="message">' + (item?.message || '') + '</textarea></div>' +
      '<div class="form-group"><label>Status</label><select class="form-control" name="status"><option ' + (item?.status === 'New' ? 'selected' : '') + '>New</option><option ' + (item?.status === 'Contacted' ? 'selected' : '') + '>Contacted</option><option ' + (item?.status === 'In Progress' ? 'selected' : '') + '>In Progress</option><option ' + (item?.status === 'Resolved' ? 'selected' : '') + '>Resolved</option></select></div>';
  }

  function feeForm(item) {
    return '<div class="form-row"><div class="form-group"><label>Student Name</label><input class="form-control" name="studentName" value="' + (item?.studentName || '') + '"></div><div class="form-group"><label>Class</label><input class="form-control" name="class" value="' + (item?.class || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Amount (SAR)</label><input class="form-control" type="number" name="amount" value="' + (item?.amount || '') + '"></div><div class="form-group"><label>Paid (SAR)</label><input class="form-control" type="number" name="paid" value="' + (item?.paid || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Term</label><input class="form-control" name="term" value="' + (item?.term || '') + '"></div><div class="form-group"><label>Due Date</label><input class="form-control" type="date" name="dueDate" value="' + (item?.dueDate || '') + '"></div></div>' +
      '<div class="form-group"><label>Status</label><select class="form-control" name="status"><option ' + (item?.status === 'Paid' ? 'selected' : '') + '>Paid</option><option ' + (item?.status === 'Partial' ? 'selected' : '') + '>Partial</option><option ' + (item?.status === 'Pending' ? 'selected' : '') + '>Pending</option></select></div>';
  }

  function attendanceForm(item) {
    return '<div class="form-group"><label>Student ID</label><input class="form-control" name="studentId" value="' + (item?.studentId || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Date</label><input class="form-control" type="date" name="date" value="' + (item?.date || '') + '"></div><div class="form-group"><label>Status</label><select class="form-control" name="status"><option ' + (item?.status === 'Present' ? 'selected' : '') + '>Present</option><option ' + (item?.status === 'Absent' ? 'selected' : '') + '>Absent</option><option ' + (item?.status === 'Late' ? 'selected' : '') + '>Late</option></select></div></div>';
  }

  function timetableForm(item) {
    return '<div class="form-row"><div class="form-group"><label>Class</label><input class="form-control" name="class" value="' + (item?.class || '') + '"></div><div class="form-group"><label>Section</label><input class="form-control" name="section" value="' + (item?.section || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Day</label><select class="form-control" name="day"><option ' + (item?.day === 'Sunday' ? 'selected' : '') + '>Sunday</option><option ' + (item?.day === 'Monday' ? 'selected' : '') + '>Monday</option><option ' + (item?.day === 'Tuesday' ? 'selected' : '') + '>Tuesday</option><option ' + (item?.day === 'Wednesday' ? 'selected' : '') + '>Wednesday</option><option ' + (item?.day === 'Thursday' ? 'selected' : '') + '>Thursday</option></select></div><div class="form-group"><label>Time</label><input class="form-control" name="time" value="' + (item?.time || '') + '" placeholder="7:30-8:15"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Subject</label><input class="form-control" name="subject" value="' + (item?.subject || '') + '"></div><div class="form-group"><label>Teacher</label><input class="form-control" name="teacher" value="' + (item?.teacher || '') + '"></div></div>';
  }

  function classForm(item) {
    return '<div class="form-group"><label>Class Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Sections (comma separated)</label><input class="form-control" name="sections" value="' + (item?.sections ? item.sections.join(', ') : '') + '"></div><div class="form-group"><label>Capacity</label><input class="form-control" type="number" name="capacity" value="' + (item?.capacity || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Class Teacher</label><input class="form-control" name="teacher" value="' + (item?.teacher || '') + '"></div><div class="form-group"><label>Room</label><input class="form-control" name="room" value="' + (item?.room || '') + '"></div></div>';
  }

  function subjectForm(item) {
    return '<div class="form-row"><div class="form-group"><label>Subject Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div><div class="form-group"><label>Code</label><input class="form-control" name="code" value="' + (item?.code || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Teacher</label><input class="form-control" name="teacher" value="' + (item?.teacher || '') + '"></div><div class="form-group"><label>Classes</label><input class="form-control" name="classes" value="' + (item?.classes || '') + '"></div></div>';
  }

  function examForm(item) {
    return '<div class="form-group"><label>Exam Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Class</label><input class="form-control" name="class" value="' + (item?.class || '') + '"></div><div class="form-group"><label>Subject</label><input class="form-control" name="subject" value="' + (item?.subject || '') + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Date</label><input class="form-control" type="date" name="date" value="' + (item?.date || '') + '"></div><div class="form-group"><label>Max Marks</label><input class="form-control" type="number" name="maxMarks" value="' + (item?.maxMarks || '') + '"></div></div>';
  }

  function homeworkForm(item) {
    return '<div class="form-group"><label>Title</label><input class="form-control" name="title" value="' + (item?.title || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Class</label><input class="form-control" name="class" value="' + (item?.class || '') + '"></div><div class="form-group"><label>Subject</label><input class="form-control" name="subject" value="' + (item?.subject || '') + '"></div></div>' +
      '<div class="form-group"><label>Description</label><textarea class="form-control" name="description">' + (item?.description || '') + '</textarea></div>' +
      '<div class="form-group"><label>Due Date</label><input class="form-control" type="date" name="dueDate" value="' + (item?.dueDate || '') + '"></div>';
  }

  const eventColumns = [
    { key: 'title', label: 'Title' }, { key: 'date', label: 'Date' }, { key: 'time', label: 'Time' },
    { key: 'location', label: 'Location' }, { key: 'published', label: 'Published', bool: true }
  ];

  function eventForm(item) {
    return '<div class="form-group"><label>Title</label><input class="form-control" name="title" value="' + (item?.title || '') + '"></div>' +
      '<div class="form-group"><label>Title (Arabic)</label><input class="form-control" name="titleAr" value="' + (item?.titleAr || '') + '"></div>' +
      '<div class="form-group"><label>Description</label><textarea class="form-control" name="description">' + (item?.description || '') + '</textarea></div>' +
      '<div class="form-row"><div class="form-group"><label>Date</label><input class="form-control" type="date" name="date" value="' + (item?.date || '') + '"></div><div class="form-group"><label>Time</label><input class="form-control" name="time" value="' + (item?.time || '') + '"></div></div>' +
      '<div class="form-group"><label>Location</label><input class="form-control" name="location" value="' + (item?.location || '') + '"></div>' +
      '<div class="form-group"><label><input type="checkbox" name="published" ' + (item?.published !== false ? 'checked' : '') + '> Published on website</label></div>';
  }

  function renderNoticesModule() {
    const container = document.getElementById('noticesModuleContent');
    if (!container) return;
    container.innerHTML = '<h3 style="color:#1a365d;margin-bottom:15px">Notices</h3><div id="crud-notices"></div><h3 style="color:#1a365d;margin:30px 0 15px">Events</h3><div id="crud-events"></div>';
    renderCRUDTable('notices', noticeColumns, noticeForm);
    renderCRUDTable('events', eventColumns, eventForm);
  }

  function noticeForm(item) {
    return '<div class="form-group"><label>Title</label><input class="form-control" name="title" value="' + (item?.title || '') + '"></div>' +
      '<div class="form-group"><label>Title (Arabic)</label><input class="form-control" name="titleAr" value="' + (item?.titleAr || '') + '"></div>' +
      '<div class="form-group"><label>Content</label><textarea class="form-control" name="content">' + (item?.content || '') + '</textarea></div>' +
      '<div class="form-row"><div class="form-group"><label>Category</label><select class="form-control" name="category"><option ' + (item?.category === 'General' ? 'selected' : '') + '>General</option><option ' + (item?.category === 'Event' ? 'selected' : '') + '>Event</option><option ' + (item?.category === 'Finance' ? 'selected' : '') + '>Finance</option><option ' + (item?.category === 'Sports' ? 'selected' : '') + '>Sports</option><option ' + (item?.category === 'Academic' ? 'selected' : '') + '>Academic</option></select></div><div class="form-group"><label>Date</label><input class="form-control" type="date" name="date" value="' + (item?.date || '') + '"></div></div>' +
      '<div class="form-group"><label><input type="checkbox" name="published" ' + (item?.published !== false ? 'checked' : '') + '> Published on website</label></div>';
  }

  function documentForm(item) {
    return '<div class="form-group"><label>Title</label><input class="form-control" name="title" value="' + (item?.title || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Category</label><select class="form-control" name="category"><option ' + (item?.category === 'Admissions' ? 'selected' : '') + '>Admissions</option><option ' + (item?.category === 'Finance' ? 'selected' : '') + '>Finance</option><option ' + (item?.category === 'Academic' ? 'selected' : '') + '>Academic</option><option ' + (item?.category === 'General' ? 'selected' : '') + '>General</option></select></div><div class="form-group"><label>File Type</label><input class="form-control" name="fileType" value="' + (item?.fileType || 'PDF') + '"></div></div>' +
      '<div class="form-group"><label>Description</label><textarea class="form-control" name="description">' + (item?.description || '') + '</textarea></div>' +
      '<div class="form-group"><label><input type="checkbox" name="published" ' + (item?.published !== false ? 'checked' : '') + '> Published on website</label></div>';
  }

  function userForm(item) {
    return '<div class="form-group"><label>Name</label><input class="form-control" name="name" value="' + (item?.name || '') + '"></div>' +
      '<div class="form-row"><div class="form-group"><label>Email</label><input class="form-control" name="email" value="' + (item?.email || '') + '"></div><div class="form-group"><label>Password</label><input class="form-control" name="password" value="' + (item?.password || '') + '"></div></div>' +
      '<div class="form-group"><label>Role</label><select class="form-control" name="role"><option value="admin" ' + (item?.role === 'admin' ? 'selected' : '') + '>Admin</option><option value="principal" ' + (item?.role === 'principal' ? 'selected' : '') + '>Principal</option><option value="teacher" ' + (item?.role === 'teacher' ? 'selected' : '') + '>Teacher</option><option value="accountant" ' + (item?.role === 'accountant' ? 'selected' : '') + '>Accountant</option></select></div>';
  }

  const idPrefixes = {
    students: 'STU', parents: 'PAR', teachers: 'TCH', inquiries: 'INQ', fees: 'FEE',
    attendance: 'ATT', timetable: 'TT', classes: 'CLS', subjects: 'SUB', exams: 'EXM',
    homework: 'HW', notices: 'NOT', events: 'EVT', documents: 'DOC', users: 'USR'
  };

  function renderCRUDTable(collection, columns, formFn, hideDelete) {
    const container = document.getElementById('crud-' + collection);
    if (!container) return;

    const searchId = 'search-' + collection;
    const filterId = 'filter-' + collection;

    container.innerHTML = '<div class="toolbar"><div class="search-box"><span>🔍</span><input type="text" id="' + searchId + '" placeholder="Search..."></div><div class="btn-group"><button class="btn btn-primary" onclick="addRecord(\'' + collection + '\')">+ Add New</button></div></div>' +
      '<div class="table-responsive"><table class="data-table" id="table-' + collection + '"><thead><tr>' +
      columns.map((c) => '<th>' + c.label + '</th>').join('') + '<th>Actions</th></tr></thead><tbody></tbody></table></div>';

    function refreshTable() {
      const data = getData();
      const search = (document.getElementById(searchId)?.value || '').toLowerCase();
      let items = data[collection] || [];

      if (search) {
        items = items.filter((item) => Object.values(item).some((v) => String(v).toLowerCase().includes(search)));
      }

      const tbody = document.querySelector('#table-' + collection + ' tbody');
      tbody.innerHTML = items.map((item) => {
        const cells = columns.map((col) => {
          let val = item[col.key];
          if (col.array) val = Array.isArray(val) ? val.join(', ') : val;
          if (col.bool) val = val ? '<span class="badge badge-success">Yes</span>' : '<span class="badge badge-danger">No</span>';
          if (col.badge) val = '<span class="badge badge-' + (val === 'Active' || val === 'Paid' || val === 'Present' || val === 'Resolved' ? 'success' : val === 'New' || val === 'Pending' ? 'info' : val === 'Partial' || val === 'Late' || val === 'In Progress' ? 'warning' : 'danger') + '">' + val + '</span>';
          return '<td>' + (val ?? '') + '</td>';
        }).join('');
        const delBtn = hideDelete ? '' : '<button class="btn btn-danger btn-sm" onclick="deleteRecord(\'' + collection + '\',\'' + item.id + '\')">Delete</button>';
        return '<tr>' + cells + '<td class="table-actions"><button class="btn btn-outline btn-sm" onclick="editRecord(\'' + collection + '\',\'' + item.id + '\')">Edit</button>' + delBtn + '</td></tr>';
      }).join('') || '<tr><td colspan="' + (columns.length + 1) + '"><div class="empty-state">No records found</div></td></tr>';
    }

    document.getElementById(searchId).addEventListener('input', refreshTable);
    refreshTable();
    window['_refresh_' + collection] = refreshTable;
  }

  window.addRecord = function (collection) {
    editingId = null;
    const formFns = { students: studentForm, parents: parentForm, teachers: teacherForm, inquiries: inquiryForm, fees: feeForm, attendance: attendanceForm, timetable: timetableForm, classes: classForm, subjects: subjectForm, exams: examForm, homework: homeworkForm, notices: noticeForm, events: eventForm, documents: documentForm, users: userForm };
    openModal('Add ' + collection.replace(/s$/, ''), formFns[collection]());
    document.getElementById('modalSave').onclick = () => saveRecord(collection);
  };

  window.editRecord = function (collection, id) {
    editingId = id;
    const data = getData();
    const item = data[collection].find((i) => i.id === id);
    const formFns = { students: studentForm, parents: parentForm, teachers: teacherForm, inquiries: inquiryForm, fees: feeForm, attendance: attendanceForm, timetable: timetableForm, classes: classForm, subjects: subjectForm, exams: examForm, homework: homeworkForm, notices: noticeForm, events: eventForm, documents: documentForm, users: userForm };
    openModal('Edit ' + collection.replace(/s$/, ''), formFns[collection](item));
    document.getElementById('modalSave').onclick = () => saveRecord(collection);
  };

  window.deleteRecord = function (collection, id) {
    if (!confirm('Are you sure you want to delete this record?')) return;
    const data = getData();
    data[collection] = data[collection].filter((i) => i.id !== id);
    saveData(data);
    if (window['_refresh_' + collection]) window['_refresh_' + collection]();
    showToast('Record deleted successfully.', 'success');
  };

  function saveRecord(collection) {
    const modalBody = document.getElementById('modalBody');
    const inputs = modalBody.querySelectorAll('input, select, textarea');
    const record = {};
    inputs.forEach((input) => {
      if (input.type === 'checkbox') {
        record[input.name] = input.checked;
      } else if (input.name) {
        record[input.name] = input.value;
      }
    });

    if (record.sections) record.sections = record.sections.split(',').map((s) => s.trim());

    const data = getData();

    if (collection === 'fees') {
      record.amount = parseFloat(record.amount) || 0;
      record.paid = parseFloat(record.paid) || 0;
      record.due = record.amount - record.paid;
    }
    if (collection === 'classes') record.capacity = parseInt(record.capacity) || 0;
    if (collection === 'exams') record.maxMarks = parseInt(record.maxMarks) || 0;

    if (editingId) {
      const idx = data[collection].findIndex((i) => i.id === editingId);
      if (idx !== -1) data[collection][idx] = { ...data[collection][idx], ...record };
    } else {
      record.id = generateId(idPrefixes[collection] || 'REC');
      if (collection === 'inquiries') record.date = record.date || new Date().toISOString().slice(0, 10);
      if (collection === 'notices') { record.date = record.date || new Date().toISOString().slice(0, 10); }
      if (collection === 'homework') record.status = 'Active';
      if (collection === 'exams') record.status = 'Scheduled';
      if (collection === 'documents') { record.size = 'N/A'; record.url = '#'; }
      if (collection === 'users') record.permissions = rolePermissions[record.role] || [];
      data[collection].push(record);
    }

    saveData(data);
    closeModal();
    if (window['_refresh_' + collection]) window['_refresh_' + collection]();
    showToast('Record saved successfully.', 'success');
  }

  function renderReports() {
    const data = getData();
    const container = document.getElementById('reportsContent');
    container.innerHTML = '<div class="report-grid">' +
      '<div class="report-card" onclick="generateReport(\'students\')"><div class="icon">👨‍🎓</div><h4>Student Report</h4><p>' + data.students.length + ' students</p></div>' +
      '<div class="report-card" onclick="generateReport(\'fees\')"><div class="icon">💰</div><h4>Fee Report</h4><p>' + data.fees.filter((f) => f.status !== 'Paid').length + ' pending</p></div>' +
      '<div class="report-card" onclick="generateReport(\'attendance\')"><div class="icon">📋</div><h4>Attendance Report</h4><p>' + data.attendance.length + ' records</p></div>' +
      '<div class="report-card" onclick="generateReport(\'staff\')"><div class="icon">👨‍🏫</div><h4>Staff Report</h4><p>' + data.teachers.length + ' teachers</p></div>' +
      '</div><div id="reportOutput" class="panel mt-20" style="display:none"><div class="panel-header"><h2>Report Output</h2><button class="btn btn-outline btn-sm" onclick="document.getElementById(\'reportOutput\').style.display=\'none\'">Close</button></div><div class="panel-body" id="reportBody"></div></div>';
  }

  window.generateReport = function (type) {
    const data = getData();
    let html = '';
    const output = document.getElementById('reportOutput');
    const body = document.getElementById('reportBody');

    if (type === 'students') {
      html = '<table class="data-table"><thead><tr><th>ID</th><th>Name</th><th>Class</th><th>Section</th><th>Status</th></tr></thead><tbody>' +
        data.students.map((s) => '<tr><td>' + s.id + '</td><td>' + s.name + '</td><td>' + s.class + '</td><td>' + s.section + '</td><td>' + s.status + '</td></tr>').join('') + '</tbody></table>';
    } else if (type === 'fees') {
      const total = data.fees.reduce((sum, f) => sum + f.amount, 0);
      const collected = data.fees.reduce((sum, f) => sum + f.paid, 0);
      html = '<p><strong>Total Fees:</strong> SAR ' + total.toLocaleString() + ' | <strong>Collected:</strong> SAR ' + collected.toLocaleString() + ' | <strong>Outstanding:</strong> SAR ' + (total - collected).toLocaleString() + '</p>' +
        '<table class="data-table"><thead><tr><th>Student</th><th>Amount</th><th>Paid</th><th>Due</th><th>Status</th></tr></thead><tbody>' +
        data.fees.map((f) => '<tr><td>' + f.studentName + '</td><td>SAR ' + f.amount.toLocaleString() + '</td><td>SAR ' + f.paid.toLocaleString() + '</td><td>SAR ' + f.due.toLocaleString() + '</td><td>' + f.status + '</td></tr>').join('') + '</tbody></table>';
    } else if (type === 'attendance') {
      const present = data.attendance.filter((a) => a.status === 'Present').length;
      html = '<p><strong>Present:</strong> ' + present + ' / ' + data.attendance.length + '</p>' +
        '<table class="data-table"><thead><tr><th>Student ID</th><th>Date</th><th>Status</th></tr></thead><tbody>' +
        data.attendance.map((a) => '<tr><td>' + a.studentId + '</td><td>' + a.date + '</td><td>' + a.status + '</td></tr>').join('') + '</tbody></table>';
    } else if (type === 'staff') {
      html = '<table class="data-table"><thead><tr><th>Name</th><th>Subject</th><th>Qualification</th><th>Experience</th></tr></thead><tbody>' +
        data.teachers.map((t) => '<tr><td>' + t.name + '</td><td>' + t.subject + '</td><td>' + t.qualification + '</td><td>' + t.experience + '</td></tr>').join('') + '</tbody></table>';
    }

    body.innerHTML = html;
    output.style.display = 'block';
  };

  function renderWebsiteCMS() {
    const data = getData();
    const s = data.settings;
    const w = data.website;
    const container = document.getElementById('cmsContent');
    container.innerHTML =
      '<div class="cms-section"><h3>School Settings</h3>' +
      '<div class="form-row"><div class="form-group"><label>School Name</label><input class="form-control" id="cms_schoolName" value="' + s.schoolName + '"></div><div class="form-group"><label>Phone</label><input class="form-control" id="cms_phone" value="' + s.phone + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Email</label><input class="form-control" id="cms_email" value="' + s.email + '"></div><div class="form-group"><label>WhatsApp Number</label><input class="form-control" id="cms_whatsapp" value="' + s.whatsapp + '"></div></div>' +
      '<div class="form-group"><label>Address</label><input class="form-control" id="cms_address" value="' + s.address + '"></div></div>' +
      '<div class="cms-section"><h3>Homepage Content</h3>' +
      '<div class="form-group"><label>Hero Title</label><input class="form-control" id="cms_heroTitle" value="' + w.heroTitle + '"></div>' +
      '<div class="form-group"><label>Hero Subtitle</label><textarea class="form-control" id="cms_heroSubtitle">' + w.heroSubtitle + '</textarea></div>' +
      '<div class="form-group"><label>About Content</label><textarea class="form-control" id="cms_aboutContent">' + w.aboutContent + '</textarea></div></div>' +
      '<div class="cms-section"><h3>About Page</h3>' +
      '<div class="form-group"><label>Vision</label><textarea class="form-control" id="cms_vision">' + s.vision + '</textarea></div>' +
      '<div class="form-group"><label>Mission</label><textarea class="form-control" id="cms_mission">' + s.mission + '</textarea></div>' +
      '<div class="form-group"><label>Principal Name</label><input class="form-control" id="cms_principal" value="' + s.principal + '"></div></div>' +
      '<div class="cms-section"><h3>Statistics</h3>' +
      '<div class="form-row"><div class="form-group"><label>Students</label><input class="form-control" type="number" id="cms_statStudents" value="' + w.stats.students + '"></div><div class="form-group"><label>Teachers</label><input class="form-control" type="number" id="cms_statTeachers" value="' + w.stats.teachers + '"></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Years</label><input class="form-control" type="number" id="cms_statYears" value="' + w.stats.years + '"></div><div class="form-group"><label>Awards</label><input class="form-control" type="number" id="cms_statAwards" value="' + w.stats.awards + '"></div></div></div>' +
      '<button class="btn btn-primary" onclick="saveCMS()">💾 Save Website Content</button>';
  }

  window.saveCMS = function () {
    const data = getData();
    data.settings.schoolName = document.getElementById('cms_schoolName').value;
    data.settings.phone = document.getElementById('cms_phone').value;
    data.settings.email = document.getElementById('cms_email').value;
    data.settings.whatsapp = document.getElementById('cms_whatsapp').value;
    data.settings.address = document.getElementById('cms_address').value;
    data.settings.vision = document.getElementById('cms_vision').value;
    data.settings.mission = document.getElementById('cms_mission').value;
    data.settings.principal = document.getElementById('cms_principal').value;
    data.website.heroTitle = document.getElementById('cms_heroTitle').value;
    data.website.heroSubtitle = document.getElementById('cms_heroSubtitle').value;
    data.website.aboutContent = document.getElementById('cms_aboutContent').value;
    data.website.stats.students = parseInt(document.getElementById('cms_statStudents').value) || 0;
    data.website.stats.teachers = parseInt(document.getElementById('cms_statTeachers').value) || 0;
    data.website.stats.years = parseInt(document.getElementById('cms_statYears').value) || 0;
    data.website.stats.awards = parseInt(document.getElementById('cms_statAwards').value) || 0;
    saveData(data);
    showToast('Website content saved! Changes will appear on the public site.', 'success');
  };

  // Login
  function initLogin() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.email.value;
      const password = form.password.value;
      const data = getData();
      const user = data.users.find((u) => u.email === email && u.password === password);
      const errorEl = document.getElementById('loginError');
      if (user) {
        data.session = { loggedIn: true, name: user.name, email: user.email, role: user.role };
        saveData(data);
        window.location.href = 'admin-dashboard.html';
      } else {
        errorEl.style.display = 'block';
        errorEl.textContent = 'Invalid email or password. Please try again.';
      }
    });
  }

  function initDashboard() {
    if (!checkAuth()) return;

    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role;
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0);

    document.querySelectorAll('.nav-item').forEach((item) => {
      const module = item.dataset.module;
      if (module && !hasPermission(module)) item.style.display = 'none';
      item.addEventListener('click', () => switchModule(module));
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
      const data = getData();
      data.session = null;
      saveData(data);
      window.location.href = 'admin-login.html';
    });

    document.getElementById('exportBtn').addEventListener('click', exportData);
    document.getElementById('importBtn').addEventListener('click', () => document.getElementById('importFile').click());
    document.getElementById('importFile').addEventListener('change', (e) => {
      if (e.target.files[0]) {
        importData(e.target.files[0]).then(() => {
          showToast('Data imported successfully!', 'success');
          renderModule(currentModule);
          renderDashboard();
        }).catch(() => showToast('Import failed. Invalid JSON file.', 'error'));
      }
    });

    document.getElementById('resetBtn')?.addEventListener('click', () => {
      if (confirm('Reset all data to defaults? This cannot be undone.')) {
        const session = getData().session;
        resetData();
        const data = getData();
        data.session = session;
        saveData(data);
        showToast('Data reset to defaults.', 'success');
        renderModule(currentModule);
        renderDashboard();
      }
    });

    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
    }

    switchModule('dashboard');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLogin();
    if (window.location.pathname.includes('admin-dashboard')) {
      initDashboard();
    }
  });
})();
