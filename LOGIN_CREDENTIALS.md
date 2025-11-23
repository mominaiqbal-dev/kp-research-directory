# 🔐 LOGIN CREDENTIALS

## **Test Accounts for KP Research Directory**

---

## 👨‍💼 **ADMIN Account**

```
Email:    admin@test.com
Password: (any password - demo mode)
Role:     Admin
```

**Admin Can:**
- ✅ View/Edit/Delete all researchers
- ✅ Add new researchers
- ✅ Add publications
- ✅ Manage users (promote/demote/delete)
- ✅ Export CSV
- ✅ View analytics & charts
- ✅ Send messages
- ✅ Follow researchers

---

## 👨‍🔬 **RESEARCHER Account**

```
Email:    researcher@test.com
Password: (any password - demo mode)
Role:     Researcher
```

**Researcher Can:**
- ✅ View their own profile
- ✅ Edit their own profile
- ✅ Add publications
- ✅ View directory
- ✅ Send messages
- ✅ Follow other researchers
- ✅ Comment on publications
- ✅ Reply to messages

---

## 👁️ **VIEWER Account**

```
Email:    viewer@test.com
Password: (any password - demo mode)
Role:     Viewer
```

**Viewer Can:**
- ✅ View directory
- ✅ View researcher profiles
- ✅ Send messages
- ✅ Follow researchers
- ✅ Comment on publications

---

## 🎯 **Quick Test Guide**

### **Test Admin Features:**
```bash
1. Login: admin@test.com
2. Go to: Admin Dashboard
3. Try:
   - View analytics charts
   - Click "Manage Users"
   - Add new researcher
   - Export CSV
   - Send messages to researchers
```

### **Test Messaging Between Users:**
```bash
1. Login as: admin@test.com
2. Go to any researcher profile
3. Click "Send Message"
4. Type: "Hello, interested in collaboration?"
5. Logout
6. Login as: researcher@test.com
7. Click Messages icon (navbar)
8. View message and reply!
```

### **Test Follow Feature:**
```bash
1. Login as: researcher@test.com
2. Go to another researcher's profile
3. Click "Follow" button
4. See follower count increase
5. Button changes to "Following"
```

### **Test Comments with Replies:**
```bash
1. Login as: admin@test.com
2. Go to any researcher profile with publications
3. Click "0 Comments" on a publication
4. Add comment: "Great research work!"
5. Click "Reply" on the comment
6. Add reply: "Thank you!"
7. See nested reply with indentation
```

---

## 📧 **How Login Works**

### **Email Pattern Matching:**
- Email contains `admin` → Assigned **Admin** role
- Email contains `researcher` → Assigned **Researcher** role
- Any other email → Assigned **Viewer** role

### **Examples:**
```
admin@example.com        → Admin
admin123@test.com        → Admin
researcher@gmail.com     → Researcher
researcher123@test.com   → Researcher
john@test.com            → Viewer
viewer@example.com       → Viewer
```

---

## 🔑 **Create Your Own Test Account**

**On Registration Page:**
```
Name:     [Your Name]
Email:    [any email]
Password: [any password]
Role:     [Select: Admin/Researcher/Viewer]
```

**Or Use Quick Pattern:**
```
admin_yourname@test.com      → Auto Admin role
researcher_yourname@test.com → Auto Researcher role
yourname@test.com            → Auto Viewer role
```

---

## 🚀 **Features to Test Per Role**

### **Admin Dashboard:**
- [ ] View researcher statistics
- [ ] View analytics charts (bar, pie, line)
- [ ] Top researchers ranking
- [ ] Top research areas
- [ ] Search researchers
- [ ] Add new researcher
- [ ] Manage users page
- [ ] Export user data as CSV

### **Researcher Dashboard:**
- [ ] View own publications
- [ ] Add new publication with PDF
- [ ] View profile
- [ ] Edit profile
- [ ] View metrics (citations, h-index)

### **All Users:**
- [ ] Browse directory
- [ ] View researcher profiles
- [ ] Send messages
- [ ] Check inbox (/messages)
- [ ] Reply to messages
- [ ] Follow/unfollow researchers
- [ ] Comment on publications
- [ ] Reply to comments
- [ ] Toggle dark mode

---

## 💡 **Testing Scenarios**

### **Scenario 1: Complete Messaging Flow**
```
Step 1: Login as admin@test.com
Step 2: Find a researcher in directory
Step 3: Click their profile
Step 4: Click "Send Message" (green button)
Step 5: Type message and send
Step 6: Logout
Step 7: Login as researcher@test.com
Step 8: Click Messages icon (red badge shows unread)
Step 9: Click on conversation
Step 10: Read message and reply
Step 11: Logout and login as admin again
Step 12: See the reply! ✅
```

### **Scenario 2: Social Interaction**
```
Step 1: Login as researcher@test.com
Step 2: Go to another researcher's profile
Step 3: Click "Follow" → Count increases
Step 4: Go to a publication
Step 5: Click "0 Comments"
Step 6: Add comment: "Excellent work!"
Step 7: Click "Reply" on own comment
Step 8: Add reply: "Looking forward to more!"
Step 9: See both comments displayed ✅
```

### **Scenario 3: Dark Mode**
```
Step 1: Login with any account
Step 2: Click moon icon (🌙) in navbar
Step 3: Entire UI turns pure black
Step 4: Navigate through pages - all black
Step 5: Click sun icon (☀️)
Step 6: Back to white theme ✅
```

---

## 🎨 **Default Test Users in System**

These researcher profiles exist by default:
- Dr. Ahmed Khan
- Dr. Sarah Ali
- Dr. Hassan Mahmood
- Dr. Fatima Zahra
- Dr. Bilal Ahmed

You can:
- View their profiles
- Send them messages
- Follow them
- Comment on their publications

---

## 📝 **Important Notes**

1. **No Real Password Required**: Any password works in demo mode
2. **Data Persists**: All messages, follows, comments save in localStorage
3. **Role Detection**: Based on email pattern (admin/researcher/viewer)
4. **Multiple Logins**: You can switch between accounts to test messaging
5. **Browser Storage**: Clear localStorage to reset all data

---

## 🔄 **Reset Everything**

To clear all data and start fresh:
```javascript
// Open browser console (F12)
localStorage.clear()
// Then refresh page
```

---

## ✅ **Quick Reference**

| Role | Email | Access Level |
|------|-------|--------------|
| **Admin** | admin@test.com | Full access |
| **Researcher** | researcher@test.com | Edit own profile, add publications |
| **Viewer** | viewer@test.com | View only, can message & follow |

**Password**: Kuch bhi (any text works in demo mode)

---

**Happy Testing! 🚀**

Use these credentials to explore all features of the KP Research Directory platform.
