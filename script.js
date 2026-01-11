// Global variables
const REGISTRAR_PHONE = '+249122693929';
const DEAN_PHONE = '+249918233138';

// Embedded Students Data
const studentsData = {
  "document_info": {
    "title": "كشف نتائج الطلاب",
    "batch": "الدفعة الأولى",
    "generated_date": "2026-01-11",
    "academic_year": "2019-2020",
    "registration_prefix": "19-ش",
    "version": "1.0"
  },
  "grading_system": {
    "total_marks": 4,
    "pass_mark": 2,
    "grading_scale": {
      "excellent": {
        "min": 3.5,
        "max": 4.0,
        "label": "ممتاز"
      },
      "very_good": {
        "min": 3.0,
        "max": 3.49,
        "label": "جيد جداً"
      },
      "good": {
        "min": 2.5,
        "max": 2.99,
        "label": "جيد"
      },
      "pass": {
        "min": 2.0,
        "max": 2.49,
        "label": "مقبول"
      },
      "fail": {
        "min": 0,
        "max": 1.99,
        "label": "راسب"
      }
    },
    "notes": {
      "less_than_2": "راسب ويبقى للإعادة",
      "review_required": "يجب مراجعة الإدارة"
    }
  },
  "summary": {
    "total_students": 41,
    "passed": 17,
    "failed": 7,
    "requires_review": 12,
    "pending": 5,
    "pass_rate": "41.5%"
  },
  "results": {
    "passed_students": [
      {
        "id": 1,
        "registration_number": "19-ش-2",
        "full_name": "أبو القاسم أحمد محمد آدم",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 2,
        "registration_number": "19-ش-3",
        "full_name": "أبو طالب إسحاق آدم عبد الله",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 3,
        "registration_number": "19-ش-5",
        "full_name": "أحمد الهادي أباكورا",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": "المعدل أقل من 2 (إعادة من السمستر الأول)",
        "special_conditions": [
          "low_gpa",
          "retake_from_first_semester"
        ],
        "warning": true
      },
      {
        "id": 4,
        "registration_number": "19-ش-15",
        "full_name": "الواثق بالله محمد مرجي سليمان",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": "يسجل مع الدفعة الجديدة",
        "special_conditions": [
          "register_with_new_batch"
        ]
      },
      {
        "id": 5,
        "registration_number": "19-ش-20",
        "full_name": "بدر الدين محمد قمر رمضان",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 6,
        "registration_number": "19-ش-25",
        "full_name": "حافظ عبد الرحمن إبراهيم",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 7,
        "registration_number": "19-ش-33",
        "full_name": "زهراء أحمد حسن",
        "gender": "female",
        "status": "ناجحة",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 8,
        "registration_number": "19-ش-38",
        "full_name": "عبد الحليم محمد أبكر ضحية",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 9,
        "registration_number": "19-ش-40",
        "full_name": "عبد القادر آدم محمد موسى",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": "مع إزالة مادة مهارات الحاسوب الأساسية",
        "special_conditions": [
          "course_removal",
          "basic_computer_skills_removed"
        ]
      },
      {
        "id": 10,
        "registration_number": "19-ش-41",
        "full_name": "عبد الله يحيى آدم أبكر",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 11,
        "registration_number": "19-ش-49",
        "full_name": "عصام يحيى علي عثمان",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 12,
        "registration_number": "19-ش-52",
        "full_name": "عيسى إبراهيم إدريس",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 13,
        "registration_number": "19-ش-55",
        "full_name": "كوثر إبراهيم زكريا عبد الله",
        "gender": "female",
        "status": "ناجحة",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 14,
        "registration_number": "19-ش-58",
        "full_name": "محمد يوسف أحمد ضحية",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 15,
        "registration_number": "19-ش-63",
        "full_name": "مريم عيسى محمد عمر",
        "gender": "female",
        "status": "ناجحة",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 16,
        "registration_number": "19-ش-71",
        "full_name": "نبيل زكريا حسن آدم",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      },
      {
        "id": 17,
        "registration_number": "19-ش-73",
        "full_name": "نصر الدين عبد الله هارون يونس",
        "gender": "male",
        "status": "ناجح",
        "grade": "pass",
        "notes": null,
        "special_conditions": []
      }
    ],
    "failed_students": [
      {
        "id": 1,
        "registration_number": "19-ش-1",
        "full_name": "أبو القاسم إسماعيل زكريا عبد الله",
        "gender": "male",
        "status": "راسب",
        "grade": "fail",
        "failure_reason": "إعادة",
        "gpa_below_2": true,
        "required_action": "إعادة السنة الدراسية",
        "notes": null
      },
      {
        "id": 2,
        "registration_number": "19-ش-7",
        "full_name": "آدم محمد سليمان أبكر",
        "gender": "male",
        "status": "راسب",
        "grade": "fail",
        "failure_reason": "يبقى للإعادة المعدل أقل من 2",
        "gpa_below_2": true,
        "required_action": "إعادة السنة الدراسية",
        "notes": "المعدل أقل من 2.0"
      },
      {
        "id": 3,
        "registration_number": "19-ش-8",
        "full_name": "أسماء آدم عبد الرحمن",
        "gender": "female",
        "status": "راسبة",
        "grade": "fail",
        "failure_reason": "إعادة يبقى للإعادة المعدل",
        "gpa_below_2": true,
        "required_action": "إعادة السنة الدراسية",
        "notes": null
      },
      {
        "id": 4,
        "registration_number": "19-ش-13",
        "full_name": "الطيب عثمان حامد",
        "gender": "male",
        "status": "راسب",
        "grade": "fail",
        "failure_reason": "اللغة الإنجليزية (2)",
        "gpa_below_2": false,
        "failed_courses": [
          "اللغة الإنجليزية (2)"
        ],
        "required_action": "إعادة المادة الراسب فيها",
        "notes": "رسوب في مادة واحدة"
      },
      {
        "id": 5,
        "registration_number": "19-ش-18",
        "full_name": "إيمان يحيى حسن عثمان",
        "gender": "female",
        "status": "راسبة",
        "grade": "fail",
        "failure_reason": "إعادة",
        "gpa_below_2": true,
        "required_action": "إعادة السنة الدراسية",
        "notes": null
      },
      {
        "id": 6,
        "registration_number": "19-ش-32",
        "full_name": "رماح عز الدين أحمد عبد الله",
        "gender": "male",
        "status": "راسب",
        "grade": "fail",
        "failure_reason": "إعادة",
        "gpa_below_2": true,
        "required_action": "إعادة السنة الدراسية",
        "notes": null
      },
      {
        "id": 7,
        "registration_number": null,
        "full_name": "محمد عيسى سليمان سيسي",
        "gender": "male",
        "status": "راسب",
        "grade": "fail",
        "failure_reason": "إعادة",
        "gpa_below_2": true,
        "required_action": "إعادة السنة الدراسية",
        "notes": "رقم التسجيل غير متوفر",
        "missing_registration": true
      }
    ],
    "requires_administration_review": [
      {
        "id": 1,
        "registration_number": "19-ش-9",
        "full_name": "أم الخير أبكر نوح",
        "gender": "female",
        "status": "قيد المراجعة",
        "required_action": "مقابلة العميد",
        "priority": "urgent",
        "notes": "مراجعة عاجلة",
        "urgency_level": "high"
      },
      {
        "id": 2,
        "registration_number": "19-ش-19",
        "full_name": "بحر الدين موسى آدم",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة شؤون النتائج",
        "priority": "normal",
        "notes": "مشكلة في النتيجة",
        "urgency_level": "medium",
        "issue_type": "result_problem"
      },
      {
        "id": 3,
        "registration_number": "19-ش-21",
        "full_name": "بركة حبيب آدم أرباب",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة العميد",
        "priority": "urgent",
        "notes": "مراجعة عاجلة",
        "urgency_level": "high"
      },
      {
        "id": 4,
        "registration_number": "19-ش-23",
        "full_name": "جمال الدين",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "تواصل مع الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "low"
      },
      {
        "id": 5,
        "registration_number": "19-ش-31",
        "full_name": "رضوان محمد عبد الرحمن عثمان",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "medium"
      },
      {
        "id": 6,
        "registration_number": "19-ش-37",
        "full_name": "عازة مزمل عمر",
        "gender": "female",
        "status": "قيد المراجعة",
        "required_action": "مقابلة العميد",
        "priority": "urgent",
        "notes": "مراجعة عاجلة",
        "urgency_level": "high"
      },
      {
        "id": 7,
        "registration_number": "19-ش-43",
        "full_name": "عبد المجيد محمد آدم إسحاق",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة الإدارة",
        "priority": "normal",
        "notes": "لم يكمل الامتحان",
        "urgency_level": "medium",
        "issue_type": "incomplete_exam"
      },
      {
        "id": 8,
        "registration_number": "19-ش-45",
        "full_name": "عبد الناصر عيسى يوسف",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "medium"
      },
      {
        "id": 9,
        "registration_number": "19-ش-46",
        "full_name": "عثمان سليمان",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "medium"
      },
      {
        "id": 10,
        "registration_number": "19-ش-56",
        "full_name": "مبارك عيسى علي فضل",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "medium"
      },
      {
        "id": 11,
        "registration_number": "19-ش-64",
        "full_name": "مسعود شوقار إدريس",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "تواصل مع الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "low"
      },
      {
        "id": 12,
        "registration_number": "19-ش-72",
        "full_name": "نصر الدين عمر أحمد آدم",
        "gender": "male",
        "status": "قيد المراجعة",
        "required_action": "مقابلة الإدارة",
        "priority": "normal",
        "notes": null,
        "urgency_level": "medium"
      }
    ]
  },
  "statistics": {
    "by_gender": {
      "male": {
        "total": 34,
        "passed": 14,
        "failed": 6,
        "under_review": 10,
        "pass_rate": "41.2%"
      },
      "female": {
        "total": 7,
        "passed": 3,
        "failed": 1,
        "under_review": 2,
        "pass_rate": "42.9%"
      }
    },
    "by_status": {
      "passed": 17,
      "failed": 7,
      "under_review": 12,
      "missing_data": 1
    },
    "special_cases": {
      "low_gpa_passed": 1,
      "course_removal": 1,
      "register_with_new_batch": 1,
      "missing_registration_number": 1,
      "urgent_review_required": 3,
      "incomplete_exam": 1,
      "result_problem": 1
    }
  },
  "actions_required": {
    "urgent": [
      {
        "student": "أم الخير أبكر نوح",
        "registration_number": "19-ش-9",
        "action": "مقابلة العميد - مراجعة عاجلة"
      },
      {
        "student": "بركة حبيب آدم أرباب",
        "registration_number": "19-ش-21",
        "action": "مقابلة العميد - مراجعة عاجلة"
      },
      {
        "student": "عازة مزمل عمر",
        "registration_number": "19-ش-37",
        "action": "مقابلة العميد - مراجعة عاجلة"
      }
    ],
    "medium_priority": [
      {
        "action": "مقابلة الإدارة",
        "count": 6,
        "students": [
          "19-ش-31",
          "19-ش-43",
          "19-ش-45",
          "19-ش-46",
          "19-ش-56",
          "19-ش-72"
        ]
      },
      {
        "action": "مقابلة شؤون النتائج",
        "count": 1,
        "students": [
          "19-ش-19"
        ]
      }
    ],
    "low_priority": [
      {
        "action": "تواصل مع الإدارة",
        "count": 2,
        "students": [
          "19-ش-23",
          "19-ش-64"
        ]
      }
    ],
    "retake_required": {
      "full_year": 6,
      "specific_courses": 1
    }
  },
  "metadata": {
    "created_by": "نظام إدارة النتائج",
    "last_updated": "2026-01-11",
    "document_version": "1.0.0",
    "status": "final",
    "confidentiality": "internal",
    "approved_by": null,
    "approval_date": null,
    "remarks": "هذا الملف يحتوي على نتائج الطلاب للدفعة الأولى ويتطلب المراجعة والموافقة من قبل الإدارة"
  }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateStatistics();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Clear previous results when input changes
    searchInput.addEventListener('input', function() {
        hideAllMessages();
    });
}


// Update statistics
function updateStatistics() {
    if (!studentsData || !studentsData.summary) return;

    document.getElementById('totalStudents').textContent = studentsData.summary.total_students || 0;
    document.getElementById('passedStudents').textContent = studentsData.summary.passed || 0;
    document.getElementById('failedStudents').textContent = studentsData.summary.failed || 0;
    document.getElementById('reviewStudents').textContent = studentsData.summary.requires_review || 0;
}

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    let searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        showError('يرجى إدخال رقم التسجيل أو اسم الطالب');
        return;
    }

    if (!studentsData || !studentsData.results) {
        showError('البيانات غير متوفرة حالياً. يرجى تحديث الصفحة.');
        return;
    }

    // Clean search term
    searchTerm = normalizeArabicText(searchTerm);

    showLoading();
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        const result = searchStudent(searchTerm);
        hideLoading();

        if (result) {
            displayResult(result);
        } else {
            showNotFound();
        }
    }, 500);
}

// Normalize Arabic text for better search
function normalizeArabicText(text) {
    return text
        .trim()
        .replace(/أ|إ|آ/g, 'ا')  // Normalize alef variations
        .replace(/ة/g, 'ه')       // Normalize taa marbouta
        .replace(/ى/g, 'ي')       // Normalize alef maksura
        .toLowerCase();
}

// Search student by number or name
function searchStudent(searchTerm) {
    const lowerSearchTerm = searchTerm.toLowerCase().trim();
    
    // Check if search term is a number
    const isNumber = /^\d+$/.test(searchTerm);
    
    // Search in passed students
    if (studentsData.results && studentsData.results.passed_students) {
        for (let student of studentsData.results.passed_students) {
            if (matchStudent(student, lowerSearchTerm, isNumber)) {
                return {
                    ...student,
                    category: 'passed'
                };
            }
        }
    }

    // Search in failed students
    if (studentsData.results && studentsData.results.failed_students) {
        for (let student of studentsData.results.failed_students) {
            if (matchStudent(student, lowerSearchTerm, isNumber)) {
                return {
                    ...student,
                    category: 'failed'
                };
            }
        }
    }

    // Search in students requiring review
    if (studentsData.results && studentsData.results.requires_administration_review) {
        for (let student of studentsData.results.requires_administration_review) {
            if (matchStudent(student, lowerSearchTerm, isNumber)) {
                return {
                    ...student,
                    category: 'review'
                };
            }
        }
    }

    return null;
}

// Match student based on search criteria
function matchStudent(student, searchTerm, isNumber) {
    // If searching by number
    if (isNumber) {
        const regNumber = student.registration_number;
        if (!regNumber) return false;
        
        // Extract the number from registration format (e.g., "19-ش-2" -> "2")
        const match = regNumber.match(/(\d+)$/);
        if (match && match[1] === searchTerm) {
            return true;
        }
        
        // Also check if it matches the ID field
        if (student.id && student.id.toString() === searchTerm) {
            return true;
        }
    }
    
    // Search by name (handle Arabic text properly)
    const fullName = student.full_name ? student.full_name.toLowerCase().trim() : '';
    const searchTermTrimmed = searchTerm.trim();
    
    // Exact match
    if (fullName === searchTermTrimmed) {
        return true;
    }
    
    // Partial match
    if (fullName.includes(searchTermTrimmed)) {
        return true;
    }
    
    // Search by individual words
    const searchWords = searchTermTrimmed.split(/\s+/);
    const nameWords = fullName.split(/\s+/);
    
    // Check if all search words exist in name
    const allWordsMatch = searchWords.every(searchWord => 
        nameWords.some(nameWord => nameWord.includes(searchWord))
    );
    
    if (allWordsMatch) {
        return true;
    }
    
    // Search by full registration number
    const regNumber = student.registration_number ? student.registration_number.toLowerCase().replace(/\s+/g, '').replace(/–/g, '-').replace(/—/g, '-') : '';
    const searchTermNoSpaces = searchTermTrimmed.replace(/\s+/g, '').replace(/–/g, '-').replace(/—/g, '-');
    
    if (regNumber.includes(searchTermNoSpaces)) {
        return true;
    }
    
    // Try exact registration number match
    if (regNumber === searchTermNoSpaces) {
        return true;
    }
    
    return false;
}

// Display result
function displayResult(student) {
    hideAllMessages();
    
    const resultSection = document.getElementById('resultSection');
    const categoryClass = student.category === 'passed' ? 'success' : 
                         student.category === 'failed' ? 'danger' : 'warning';
    
    const statusText = student.category === 'passed' ? 'ناجح' : 
                      student.category === 'failed' ? 'راسب' : 'قيد المراجعة';
    
    const statusIcon = student.category === 'passed' ? 'fa-check-circle' : 
                      student.category === 'failed' ? 'fa-times-circle' : 'fa-exclamation-circle';

    let html = `
        <div class="result-card ${categoryClass}">
            <div class="result-header">
                <div class="status-badge ${categoryClass}">
                    <i class="fas ${statusIcon}"></i>
                    ${statusText}
                </div>
                <h3>${student.full_name || 'غير محدد'}</h3>
                <p>${student.registration_number || 'رقم التسجيل غير متوفر'}</p>
            </div>

            <div class="result-details">
                <div class="detail-item">
                    <label><i class="fas fa-id-card"></i> رقم التسجيل</label>
                    <div class="value">${student.registration_number || 'غير متوفر'}</div>
                </div>
                <div class="detail-item">
                    <label><i class="fas fa-user"></i> الاسم الكامل</label>
                    <div class="value">${student.full_name || 'غير محدد'}</div>
                </div>
                <div class="detail-item">
                    <label><i class="fas fa-venus-mars"></i> الجنس</label>
                    <div class="value">${student.gender === 'male' ? 'ذكر' : 'أنثى'}</div>
                </div>
                <div class="detail-item">
                    <label><i class="fas fa-chart-line"></i> الحالة</label>
                    <div class="value">${student.status || statusText}</div>
                </div>
            </div>
    `;

    // Add notes section if exists
    if (student.notes || student.failure_reason || student.required_action) {
        html += `
            <div class="notes-section">
                <h4><i class="fas fa-sticky-note"></i> ملاحظات هامة</h4>
        `;
        
        if (student.notes) {
            html += `<p><strong>ملاحظة:</strong> ${student.notes}</p>`;
        }
        
        if (student.failure_reason) {
            html += `<p><strong>سبب الرسوب:</strong> ${student.failure_reason}</p>`;
        }
        
        if (student.required_action) {
            html += `<p><strong>الإجراء المطلوب:</strong> ${student.required_action}</p>`;
        }
        
        if (student.failed_courses && student.failed_courses.length > 0) {
            html += `<p><strong>المواد الراسب فيها:</strong> ${student.failed_courses.join(', ')}</p>`;
        }
        
        html += `</div>`;
    }

    // Add special conditions if exists
    if (student.special_conditions && student.special_conditions.length > 0) {
        html += `
            <div class="notes-section" style="background: #e3f2fd; border-right-color: #2196f3;">
                <h4 style="color: #2196f3;"><i class="fas fa-info-circle"></i> شروط خاصة</h4>
                <ul style="padding-right: 20px; color: #0d47a1;">
        `;
        
        student.special_conditions.forEach(condition => {
            const conditionText = translateCondition(condition);
            html += `<li>${conditionText}</li>`;
        });
        
        html += `</ul></div>`;
    }

    // Add contact section for failed students or students requiring review
    if (student.category === 'failed' || student.category === 'review') {
        html += generateContactSection(student.category);
    }

    html += `</div>`;
    
    resultSection.innerHTML = html;
    resultSection.style.display = 'block';
    
    // Smooth scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Translate special conditions to Arabic
function translateCondition(condition) {
    const translations = {
        'low_gpa': 'معدل منخفض',
        'retake_from_first_semester': 'إعادة من السمستر الأول',
        'register_with_new_batch': 'يسجل مع الدفعة الجديدة',
        'course_removal': 'إزالة مادة',
        'basic_computer_skills_removed': 'تم إزالة مادة مهارات الحاسوب الأساسية'
    };
    return translations[condition] || condition;
}

// Generate contact section
function generateContactSection(category) {
    const title = category === 'failed' ? 
        'للاستفسار عن الرسوب والإعادة' : 
        'للمراجعة والاستفسار';
    
    return `
        <div class="contact-section">
            <h4><i class="fas fa-phone-volume"></i> ${title}</h4>
            <div class="contact-buttons">
                <div class="contact-person">
                    <h5><i class="fas fa-user-tie"></i> المسجل - شؤون النتائج</h5>
                    <div class="contact-links">
                        <a href="https://wa.me/${REGISTRAR_PHONE.replace(/\+/g, '')}" 
                           class="contact-btn whatsapp" 
                           target="_blank">
                            <i class="fab fa-whatsapp"></i>
                            واتساب
                        </a>
                        <a href="tel:${REGISTRAR_PHONE}" 
                           class="contact-btn call">
                            <i class="fas fa-phone"></i>
                            اتصال
                        </a>
                    </div>
                    <p style="margin-top: 10px; font-size: 14px; opacity: 0.9;">
                        ${REGISTRAR_PHONE}
                    </p>
                </div>
                
                <div class="contact-person">
                    <h5><i class="fas fa-user-graduate"></i> عميد الكلية</h5>
                    <div class="contact-links">
                        <a href="https://wa.me/${DEAN_PHONE.replace(/\+/g, '')}" 
                           class="contact-btn whatsapp" 
                           target="_blank">
                            <i class="fab fa-whatsapp"></i>
                            واتساب
                        </a>
                        <a href="tel:${DEAN_PHONE}" 
                           class="contact-btn call">
                            <i class="fas fa-phone"></i>
                            اتصال
                        </a>
                    </div>
                    <p style="margin-top: 10px; font-size: 14px; opacity: 0.9;">
                        ${DEAN_PHONE}
                    </p>
                </div>
            </div>
        </div>
    `;
}

// Show/Hide message functions
function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'block';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

function showNotFound() {
    hideAllMessages();
    document.getElementById('errorMessage').style.display = 'block';
    document.getElementById('errorMessage').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showError(message) {
    hideAllMessages();
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.querySelector('p').innerHTML = message;
    errorDiv.style.display = 'block';
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideAllMessages() {
    document.getElementById('loadingSpinner').style.display = 'none';
    document.getElementById('resultSection').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'none';
}

// Print result function (optional feature)
function printResult() {
    window.print();
}

