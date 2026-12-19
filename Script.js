let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;

const studentForm = document.getElementById('studentForm');
const rollNoInput = document.getElementById('rollNo');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const exportBtn = document.getElementById('exportBtn');
const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('studentTableBody');
const emptyMsg = document.getElementById('emptyMsg');
const totalCount = document.getElementById('totalCount');

function saveData() {
  localStorage.setItem('students', JSON.stringify(students));
}

function updateCounter() {
  totalCount.textContent = students.length;
}

function renderTable(filterText = '') {
  tableBody.innerHTML = '';
  const filtered = students.filter(s =>
    s.fullName.toLowerCase().includes(filterText.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(filterText.toLowerCase()) ||
    s.course.toLowerCase().includes(filterText.toLowerCase())
  );

  updateCounter();

  if (filtered.length === 0) {
    emptyMsg.style.display = 'block';
    return;
  }

  emptyMsg.style.display = 'none';

  filtered.forEach((student) => {
    const realIndex = students.indexOf(student);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.rollNo}</td>
      <td>${student.fullName}</td>
      <td>${student.email}</td>
      <td>${student.course}</td>
      <td>
        <button class="action-btn btn-edit" onclick="editStudent(${realIndex})">Edit</button>
        <button class="action-btn btn-delete" onclick="deleteStudent(${realIndex})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

studentForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const studentData = {
    rollNo: rollNoInput.value.trim(),
    fullName: fullNameInput.value.trim(),
    email: emailInput.value.trim(),
    course: courseInput.value
  };

  if (editIndex === -1) {
    students.push(studentData);
  } else {
    students[editIndex] = studentData;
    editIndex = -1;
    submitBtn.textContent = 'Add Student';
  }

  saveData();
  studentForm.reset();
  renderTable(searchInput.value);
});

function editStudent(index) {
  const s = students[index];
  rollNoInput.value = s.rollNo;
  fullNameInput.value = s.fullName;
  emailInput.value = s.email;
  courseInput.value = s.course;
  editIndex = index;
  submitBtn.textContent = 'Update Student';
}

function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this student?')) {
    students.splice(index, 1);
    saveData();
    renderTable(searchInput.value);
  }
}

resetBtn.addEventListener('click', () => {
  studentForm.reset();
  editIndex = -1;
  submitBtn.textContent = 'Add Student';
});

searchInput.addEventListener('input', (e) => {
  renderTable(e.target.value);
});

exportBtn.addEventListener('click', () => {
  if (students.length === 0) {
    alert('No student data to export!');
    return;
  }

  let csvContent = 'Roll No,Full Name,Email,Course\n';
  students.forEach(s => {
    csvContent += `"${s.rollNo}","${s.fullName}","${s.email}","${s.course}"\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'students_list.csv';
  link.click();
  URL.revokeObjectURL(url);
});

renderTable();
