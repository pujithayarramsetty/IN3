# 📊 Excel Upload Guide for Schedulo

This guide explains how to prepare Excel files for uploading exam timetables, faculty data, and classroom information into the Schedulo system.

---

## 📋 Table of Contents
1. [Exam Timetable Upload](#1-exam-timetable-upload)
2. [Faculty Data Upload](#2-faculty-data-upload)
3. [Classroom Data Upload](#3-classroom-data-upload)
4. [Important Notes](#important-notes)
5. [Sample Data Examples](#sample-data-examples)

---

## 1. 📅 Exam Timetable Upload

### Required Columns:
| Column Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| **Exam Name** | Text | Yes | Name of the examination | "Mid-Term Exam" |
| **Subject** | Text | Yes | Subject name | "Data Structures" |
| **Exam Date** | Date | Yes | Date of exam | "2024-12-15" or "15/12/2024" |
| **Start Time** | Time | Yes | Start time (24-hour format) | "09:00" or "14:30" |
| **End Time** | Time | Yes | End time (24-hour format) | "12:00" or "17:30" |
| **Room** | Text | Yes | Room number/name | "A-101" or "Lab 3" |
| **Block** | Text | Optional | Block/Campus name | "A Block", "H Block", "N Block", "Library", "P Block", "U Block" |

### Optional Columns:
| Column Name | Type | Description | Example |
|------------|------|-------------|---------|
| **Course** | Text | Course code or name | "CSE-301" |
| **Semester** | Text | Semester information | "3rd Semester" or "Fall 2024" |
| **Capacity** | Number | Number of students | 60 |

### Column Name Variations (All Accepted):
- **Exam Date**: `Exam Date`, `examDate`, `Date`, `date`
- **Start Time**: `Start Time`, `startTime`, `Start`, `start`
- **End Time**: `End Time`, `endTime`, `End`, `end`
- **Subject**: `Subject`, `subject`, `Course`, `course`
- **Room**: `Room`, `room`, `Room Number`, `roomNumber`
- **Block**: `Block`, `block`, `Campus`, `campus`, `BLOCK`, `CAMPUS`

### Excel Template Structure:
```
| Exam Name      | Subject           | Exam Date  | Start Time | End Time | Room  | Block   | Course  | Semester |
|----------------|-------------------|------------|------------|----------|-------|---------|---------|----------|
| Mid-Term Exam  | Data Structures   | 2024-12-15 | 09:00      | 12:00    | A-101 | A Block | CSE-301 | 3rd Sem  |
| Final Exam     | Database Systems  | 2024-12-16 | 14:00      | 17:00    | H-205 | H Block | CSE-302 | 3rd Sem  |
| Quiz 1         | Operating Systems | 2024-12-17 | 10:00      | 11:00    | N-301 | N Block | CSE-303 | 3rd Sem  |
```

---

## 2. 👥 Faculty Data Upload

### Required Columns:
| Column Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| **Name** | Text | Yes | Full name of faculty | "Dr. John Smith" |
| **Email** | Email | Yes | Email address (must be unique) | "john.smith@university.edu" |

### Optional but Recommended Columns:
| Column Name | Type | Description | Example |
|------------|------|-------------|---------|
| **Employee ID** | Text | Unique employee identifier | "EMP001" or "FAC123" |
| **Block** | Text | Block/Campus assignment | "A Block", "H Block", "N Block", "Library", "P Block", "U Block" |
| **Department** | Text | Department name | "Computer Science" |
| **Designation** | Text | Job title | "Lecturer", "Assistant Professor", "Associate Professor", "Professor", "HOD" |
| **Password** | Text | Initial password (default: "defaultPassword123") | "Welcome@123" |

### Availability Columns (Optional):
| Column Name | Type | Description | Values |
|------------|------|-------------|--------|
| **Monday** | Boolean | Available on Monday | TRUE, FALSE, 1, 0 |
| **Tuesday** | Boolean | Available on Tuesday | TRUE, FALSE, 1, 0 |
| **Wednesday** | Boolean | Available on Wednesday | TRUE, FALSE, 1, 0 |
| **Thursday** | Boolean | Available on Thursday | TRUE, FALSE, 1, 0 |
| **Friday** | Boolean | Available on Friday | TRUE, FALSE, 1, 0 |
| **Saturday** | Boolean | Available on Saturday | TRUE, FALSE, 1, 0 |
| **Sunday** | Boolean | Available on Sunday | TRUE, FALSE, 1, 0 |

### Column Name Variations (All Accepted):
- **Name**: `Name`, `name`, `NAME`, `Full Name`, `fullName`, `FullName`
- **Email**: `Email`, `email`, `EMAIL`, `E-mail`, `e-mail`
- **Employee ID**: `Employee ID`, `employeeId`, `EmployeeId`, `EMPLOYEE ID`, `Employee_ID`, `ID`
- **Block**: `Block`, `block`, `Campus`, `campus`, `BLOCK`, `CAMPUS`
- **Department**: `Department`, `department`, `DEPARTMENT`, `Dept`, `dept`
- **Designation**: `Designation`, `designation`, `DESIGNATION`, `Title`, `title`
- **Password**: `Password`, `password`, `PASSWORD`

### Excel Template Structure:
```
| Name           | Email                    | Employee ID | Block   | Department         | Designation          | Password    | Monday | Tuesday | Wednesday |
|----------------|--------------------------|-------------|---------|--------------------|--------------------|-------------|--------|---------|-----------|
| Dr. John Smith | john.smith@university.edu| EMP001      | A Block | Computer Science   | Professor          | Welcome@123 | TRUE   | TRUE    | TRUE      |
| Dr. Jane Doe   | jane.doe@university.edu  | EMP002      | H Block | Computer Science   | Assistant Professor| Welcome@123 | TRUE   | TRUE    | FALSE     |
| Prof. Bob Lee  | bob.lee@university.edu   | EMP003      | N Block | Information Tech   | Associate Professor| Welcome@123 | TRUE   | FALSE   | TRUE      |
```

---

## 3. 🏫 Classroom Data Upload

### Required Columns:
| Column Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| **Room Number** | Text | Yes | Room identifier | "A-101" or "Lab 3" |

### Optional Columns:
| Column Name | Type | Description | Example |
|------------|------|-------------|---------|
| **Block** | Text | Block/Campus location | "A Block", "H Block", "N Block", "Library", "P Block", "U Block" |
| **Capacity** | Number | Seating capacity | 60 |
| **Floor** | Number | Floor number | 1, 2, 3 |
| **Facilities** | Text | Comma-separated facilities | "Projector, AC, Whiteboard" |
| **Available** | Boolean | Is room available | TRUE, FALSE |

### Column Name Variations (All Accepted):
- **Room Number**: `Room Number`, `roomNumber`, `Room`, `room`
- **Block**: `Block`, `block`, `Campus`, `campus`, `BLOCK`, `CAMPUS`
- **Capacity**: `Capacity`, `capacity`
- **Floor**: `Floor`, `floor`
- **Facilities**: `Facilities`, `facilities`
- **Available**: `Available`, `available`

### Excel Template Structure:
```
| Room Number | Block   | Capacity | Floor | Facilities              | Available |
|-------------|---------|----------|-------|-------------------------|-----------|
| A-101       | A Block | 60       | 1     | Projector, AC, WiFi     | TRUE      |
| H-205       | H Block | 40       | 2     | Whiteboard, AC          | TRUE      |
| N-301       | N Block | 80       | 3     | Projector, Lab Setup    | TRUE      |
| Library-01  | Library | 30       | 1     | Computers, AC, Printer  | TRUE      |
```

---

## 📌 Important Notes

### General Guidelines:
1. **File Format**: Upload files in `.xlsx`, `.xls`, or `.csv` format
2. **File Size**: Maximum 10MB per file
3. **Column Names**: Case-insensitive (can use any variation listed above)
4. **First Row**: Must contain column headers
5. **Empty Rows**: Will be automatically skipped
6. **Duplicates**: 
   - Faculty: Duplicate emails or Employee IDs will update existing records
   - Exams: All exams will be added (duplicates allowed)
   - Classrooms: Duplicate room numbers will update existing records

### Block Names (Standardized):
Always use one of these exact values for Block/Campus:
- **A Block**
- **H Block**
- **N Block**
- **Library**
- **P Block**
- **U Block**

### Date Format:
Accepted date formats:
- `YYYY-MM-DD` (e.g., 2024-12-15)
- `DD/MM/YYYY` (e.g., 15/12/2024)
- `MM/DD/YYYY` (e.g., 12/15/2024)
- Excel date format (numeric)

### Time Format:
Use 24-hour format:
- `HH:MM` (e.g., 09:00, 14:30, 17:00)
- `HH:MM:SS` (e.g., 09:00:00)

### Designation Values:
Valid designations for faculty:
- **Lecturer**
- **Assistant Professor**
- **Associate Professor**
- **Professor**
- **HOD** (Head of Department)

---

## 📝 Sample Data Examples

### Example 1: Complete Exam Timetable
```
Exam Name,Subject,Exam Date,Start Time,End Time,Room,Block,Course,Semester,Capacity
Mid-Term Exam,Data Structures,2024-12-15,09:00,12:00,A-101,A Block,CSE-301,3rd Semester,60
Mid-Term Exam,Database Systems,2024-12-15,14:00,17:00,H-205,H Block,CSE-302,3rd Semester,50
Final Exam,Operating Systems,2024-12-16,09:00,12:00,N-301,N Block,CSE-303,3rd Semester,70
Quiz 1,Computer Networks,2024-12-17,10:00,11:00,P-401,P Block,CSE-304,3rd Semester,40
Lab Exam,Web Development,2024-12-18,14:00,16:00,U-Lab1,U Block,CSE-305,3rd Semester,30
```

### Example 2: Faculty with Availability
```
Name,Email,Employee ID,Block,Department,Designation,Monday,Tuesday,Wednesday,Thursday,Friday
Dr. John Smith,john@uni.edu,EMP001,A Block,Computer Science,Professor,TRUE,TRUE,TRUE,TRUE,TRUE
Dr. Jane Doe,jane@uni.edu,EMP002,H Block,Computer Science,Assistant Professor,TRUE,TRUE,FALSE,TRUE,TRUE
Prof. Bob Lee,bob@uni.edu,EMP003,N Block,Information Technology,Associate Professor,TRUE,FALSE,TRUE,TRUE,FALSE
Ms. Alice Wong,alice@uni.edu,EMP004,Library,Library Science,Lecturer,TRUE,TRUE,TRUE,TRUE,TRUE
Dr. Mike Chen,mike@uni.edu,EMP005,P Block,Computer Science,HOD,FALSE,TRUE,TRUE,TRUE,TRUE
```

### Example 3: Minimal Required Data
```
Name,Email
Dr. John Smith,john@university.edu
Dr. Jane Doe,jane@university.edu
Prof. Bob Lee,bob@university.edu
```

---

## 🚀 Upload Process

### Step 1: Prepare Your Excel File
1. Open Excel or Google Sheets
2. Create columns as per the templates above
3. Fill in your data
4. Save as `.xlsx` or `.csv`

### Step 2: Upload in Schedulo
1. Log in as **Admin**
2. Navigate to **Uploads** section
3. Select the appropriate upload type:
   - **Exam Timetable**
   - **Faculty Data**
   - **Classroom Data**
4. Click **Choose File** and select your Excel file
5. Click **Upload**
6. Review the upload summary

### Step 3: Verify Upload
1. Check the success message showing:
   - Number of records created
   - Number of records updated
   - Any errors (if applicable)
2. Navigate to relevant sections to verify data

---

## ⚠️ Common Errors and Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "Missing required fields" | Required columns are empty | Ensure Name, Email (for faculty) or Exam Name, Subject, Date, Time, Room (for exams) are filled |
| "Invalid date format" | Date not recognized | Use YYYY-MM-DD format (e.g., 2024-12-15) |
| "Invalid time format" | Time not in correct format | Use HH:MM format (e.g., 09:00, 14:30) |
| "Duplicate email/Employee ID" | Email or ID already exists | Existing records will be updated with new data |
| "No data found in file" | Empty file or no data rows | Add at least one data row below headers |

---

## 📞 Support

If you encounter issues:
1. Check that column names match the accepted variations
2. Verify data formats (dates, times, emails)
3. Ensure file is not corrupted
4. Try with a smaller sample file first
5. Check the error details in the upload response

---

## 📥 Download Sample Templates

Create these sample files to get started:

### Sample 1: exam_timetable_template.xlsx
```
Exam Name | Subject | Exam Date | Start Time | End Time | Room | Block
```

### Sample 2: faculty_data_template.xlsx
```
Name | Email | Employee ID | Block | Department | Designation
```

### Sample 3: classroom_data_template.xlsx
```
Room Number | Block | Capacity | Floor | Facilities | Available
```

---

**Last Updated**: November 2024  
**Version**: 1.0  
**System**: Schedulo - Invigilator Allocation System
