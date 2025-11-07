# 🔧 Allocation Generation Troubleshooting

## ❌ Error: 400 Bad Request

When you see this error while generating allocations, it means the server received your request but couldn't process it due to missing or invalid data.

---

## 🔍 Common Causes & Solutions

### 1. **No Exams Found**

**Error Message:**
```
No exams found for [Department] department in [Campus]. 
Please upload exam timetable first.
```

**Cause:** No exam data exists for your department and campus combination.

**Solution:**
1. Go to **Uploads** page
2. Upload **Exam Timetable** CSV/Excel file
3. Ensure the file contains:
   - Subject ✅
   - Exam Date ✅
   - Start Time ✅
   - End Time ✅
   - Room ✅
4. **Important:** Department is automatically set to YOUR department
5. Try generating allocations again

**Check Your Data:**
- Go to **Department Exams** page
- Verify exams are showing up
- If no exams appear, upload was unsuccessful

---

### 2. **No Faculty Members Found**

**Error Message:**
```
No allocations could be generated. This might be because:
• No faculty members found for [Department] department in [Campus]
• Please upload faculty data first

Found: X exams, 0 faculty members
```

**Cause:** No faculty data exists for your department.

**Solution:**
1. Go to **Uploads** page
2. Upload **Faculty Data** CSV/Excel file
3. Ensure the file contains:
   - Name ✅
   - Email ✅
4. **Important:** Department defaults to YOUR department if not specified
5. Try generating allocations again

**Verify Faculty Upload:**
- Check backend terminal for upload confirmation
- Should see: "X faculty created, Y updated"

---

### 3. **Department/Campus Mismatch**

**Cause:** Uploaded data has different department or campus than your account.

**Example:**
- Your account: Department = "CSE", Campus = "A Block"
- Uploaded exams: Department = "Computer Science", Campus = "Main Block"
- Result: No match, no allocations

**Solution:**

**Option 1: Update Your Profile**
1. Go to **My Profile**
2. Update Department to match uploaded data
3. Update Campus to match uploaded data
4. Save changes
5. Try again

**Option 2: Re-upload Data**
1. Edit your Excel/CSV files
2. Ensure Department column matches your profile exactly
3. Ensure Block/Campus column matches your profile
4. Re-upload files
5. Try again

---

## 📋 Pre-Flight Checklist

Before generating allocations, ensure:

- [ ] **Exams uploaded** - Check "Department Exams" page shows exams
- [ ] **Faculty uploaded** - At least 1 faculty member needed
- [ ] **Department matches** - Your profile department = uploaded data department
- [ ] **Campus matches** - Your profile campus = uploaded data campus/block
- [ ] **Logged in** - Fresh login with valid token

---

## 🧪 Step-by-Step Testing

### Step 1: Verify Your Profile
```
1. Go to "My Profile"
2. Note your Department: _____________
3. Note your Campus: _____________
```

### Step 2: Upload Minimal Test Data

**Create test_exams.csv:**
```csv
Subject,Exam Date,Start Time,End Time,Room
Test Subject,2024-12-15,09:00,12:00,A-101
```

**Create test_faculty.csv:**
```csv
Name,Email
Test Faculty,test@university.edu
```

### Step 3: Upload Files
```
1. Go to "Uploads" page
2. Upload test_exams.csv → Should see "1 Created"
3. Upload test_faculty.csv → Should see "1 Created"
```

### Step 4: Verify Data
```
1. Go to "Department Exams" → Should see 1 exam
2. Backend should show faculty count when generating
```

### Step 5: Generate Allocations
```
1. Go to "Allocations" page
2. Click "Generate Allocations"
3. Should succeed with 1 allocation
```

---

## 🔍 Debugging with Console

### Browser Console (F12)

Look for these logs:
```javascript
Generating allocations with config: {maxHoursPerDay: 4, ...}
Allocation generation error: ...
Error response: {message: "..."}
```

### Backend Terminal

Look for these logs:
```
=== ALLOCATION GENERATION STARTED ===
User: [Your Name]
Department: [Your Department]
Campus: [Your Campus]
Config: {...}
Exam query: {department: "...", campus: "..."}
Found X exams for [Department] department
Found Y faculty members for [Department] department in [Campus]
```

**If you see:**
- `Found 0 exams` → Upload exams
- `Found 0 faculty` → Upload faculty
- `ERROR: No exams found` → Department/campus mismatch

---

## 📊 Data Requirements

### Minimum Data Needed

| Data Type | Minimum | Recommended |
|-----------|---------|-------------|
| Exams | 1 | 5+ |
| Faculty | 1 | 3+ per exam |
| Classrooms | 0 (optional) | All rooms used |

### Data Relationships

```
Your Profile
├── Department: "CSE"
└── Campus: "A Block"

Must Match ↓

Uploaded Exams
├── Department: "CSE" (auto-set)
└── Campus/Block: "A Block"

Uploaded Faculty
├── Department: "CSE" (auto-set or specified)
└── Campus/Block: "A Block"
```

---

## ⚠️ Common Mistakes

### ❌ Wrong Department Name
```
Profile: "Computer Science"
Upload: "CSE"
Result: No match ❌
```

### ✅ Correct Department Name
```
Profile: "CSE"
Upload: "CSE" (or leave blank for auto-set)
Result: Match ✅
```

### ❌ Wrong Campus Name
```
Profile: "A Block"
Upload: "Main Block"
Result: No match ❌
```

### ✅ Correct Campus Name
```
Profile: "A Block"
Upload: "A Block" (or leave blank for auto-set)
Result: Match ✅
```

---

## 🎯 Quick Fixes

### Fix 1: Clear and Re-upload
```
1. Delete all exams from database (if possible)
2. Delete all faculty from database (if possible)
3. Update your profile with correct department/campus
4. Re-upload exams (department auto-set)
5. Re-upload faculty (department auto-set)
6. Try generating allocations
```

### Fix 2: Update Profile to Match Data
```
1. Check what department/campus is in uploaded files
2. Go to "My Profile"
3. Update Department to match
4. Update Campus to match
5. Save
6. Try generating allocations
```

---

## 📞 Still Not Working?

### Collect This Information:

1. **Your Profile:**
   - Department: _______________
   - Campus: _______________

2. **Browser Console Error:**
   ```
   [Copy full error message here]
   ```

3. **Backend Terminal Output:**
   ```
   [Copy allocation generation logs here]
   ```

4. **Upload Results:**
   - Exams uploaded: Yes/No, Count: ___
   - Faculty uploaded: Yes/No, Count: ___

5. **Department Exams Page:**
   - Shows exams: Yes/No
   - Count visible: ___

---

## ✅ Success Indicators

When everything is working correctly:

**Browser Console:**
```
Generating allocations with config: {...}
Allocation response: {count: 5, conflictsDetected: 0}
```

**Backend Terminal:**
```
=== ALLOCATION GENERATION STARTED ===
Found 10 exams for CSE department
Found 15 faculty members for CSE department in A Block
Generated 10 allocations
Saved 10 allocations successfully
```

**UI:**
```
✅ Allocations generated successfully! 10 allocations created.
```

---

**Last Updated:** November 7, 2024  
**Issue:** 400 Bad Request on allocation generation  
**Status:** Troubleshooting guide created
