# JobHub - Job Portal Website

A modern, fully functional job portal website built with HTML, CSS, and JavaScript using localStorage for data persistence. No backend or database required!

## 🌟 Features

### For Job Seekers
- **Browse Jobs**: Search and filter through available job postings
- **Advanced Filtering**: Filter by category, experience level, job type, and keywords
- **Job Details**: View comprehensive job information and requirements
- **Apply for Jobs**: Submit applications directly through the platform
- **Profile Management**: Create and manage your job seeker profile
- **Application Tracking**: View your applied jobs and application history

### For Employers
- **Post Jobs**: Create and publish new job listings
- **Manage Postings**: View, edit, and delete your job postings
- **Company Profile**: Showcase your company information
- **Job Management**: Track jobs you've posted and manage applications

### General Features
- **User Authentication**: Secure login and registration system
- **Role-Based Access**: Different interfaces for job seekers and employers
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Local Data Storage**: All data stored in browser localStorage (no server needed)
- **Sample Data**: Pre-loaded with sample jobs to get you started

## 📁 File Structure

```
Job Portal/
├── index.html           # Home page with hero section and stats
├── login.html           # User login page
├── register.html        # User registration page
├── jobs.html            # Job listings with search and filters
├── job-detail.html      # Individual job detail page
├── post-job.html        # Job posting form (employer only)
├── profile.html         # User profile page
├── styles.css           # Main stylesheet
├── app.js               # JavaScript functionality
└── README.md            # This file
```

## 🚀 Getting Started

### 1. Basic Setup
- Simply open `index.html` in your web browser
- The application will automatically initialize with sample data on first load

### 2. Sample Login Credentials
**Employer Account:**
- Email: `admin@company.com`
- Password: `admin123`

**Note:** You can create your own accounts by registering

### 3. Creating Your Account
1. Click "Login" in the navigation menu
2. Click "Register here" link
3. Fill in your details:
   - Full Name
   - Email
   - Password
   - Account Type (Job Seeker or Employer)
4. Click "Register" and then login

## 📖 How to Use

### For Job Seekers

#### Browsing Jobs
1. Go to "Browse Jobs" page
2. Use the search box to find jobs by title or keywords
3. Use filters to narrow down results:
   - **Categories**: IT, Finance, Healthcare, Sales, HR
   - **Experience Level**: Entry, Mid, Senior
   - **Job Type**: Full-Time, Part-Time, Contract, Remote
4. Click "View Details" to see full job information

#### Applying for Jobs
1. View a job detail page
2. Click "Apply Now" button
3. Your application is instantly recorded
4. Track your applications in your Profile

#### Managing Your Profile
1. Click "Profile" in the navigation menu
2. View your professional information
3. See all jobs you've applied for
4. Track your application history

### For Employers

#### Posting a Job
1. Login with an employer account
2. Click "Post Job" in the navigation menu
3. Fill in the job details:
   - Job Title, Company Name, Location
   - Salary Range
   - Category, Job Type, Experience Level
   - Description, Requirements, Benefits
4. Click "Post Job" to publish

#### Managing Your Posts
1. Click "Profile" in the navigation menu
2. View all your posted jobs
3. Delete jobs you no longer need
4. See application count for each posting

## 💾 Data Storage

All data is stored locally in your browser using `localStorage`:

- **jobs**: Array of all job postings
- **users**: Array of registered user accounts
- **currentUser**: Currently logged-in user information

**Important:** Data persists only within the same browser. Clearing browser data will reset the application.

### Exporting/Backing Up Data
```javascript
// In browser console, copy all data:
JSON.stringify({
    jobs: localStorage.getItem('jobs'),
    users: localStorage.getItem('users')
})
```

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Change blue */
    --secondary-color: #7c3aed;    /* Change purple */
    --dark-color: #1f2937;         /* Change dark color */
    /* ... other colors */
}
```

### Adding Job Categories
1. Update `jobs.html` category select options
2. Update `post-job.html` category select options
3. Create new sample data with the new categories

### Customizing Job Fields
Edit `post-job.html` to add new fields, then update:
- `job-detail.html` to display new fields
- `jobs.html` to show new fields in listings
- `app.js` to handle new data

## 🔐 Security Notes

**⚠️ Important:** This is a demo application for learning purposes. For production:

1. **Never** use plain text passwords
2. Implement proper backend authentication
3. Use a real database instead of localStorage
4. Add proper validation and sanitization
5. Implement HTTPS
6. Add CSRF protection
7. Implement rate limiting

## 🐛 Troubleshooting

### Data Not Saving
- Check if localStorage is enabled in your browser
- Clear browser cache and try again
- Check browser console for errors (F12)

### Not Seeing Sample Data
- Open browser console (F12)
- Run: `localStorage.clear()`
- Refresh the page

### Can't Login
- Make sure you registered first
- Check email and password match
- Try the sample credentials provided above

### Filter Not Working
- Refresh the page
- Check browser console for errors
- Make sure jobs have the filter values

## 📱 Browser Compatibility

- ✅ Chrome/Chromium (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Responsive design with Grid and Flexbox
- **JavaScript (ES6+)**: Dynamic functionality
- **localStorage API**: Client-side data storage

## 📝 Features Roadmap

- [ ] Email notifications
- [ ] Favorites/Bookmarks
- [ ] Resume upload and management
- [ ] Application status tracking
- [ ] Advanced analytics for employers
- [ ] Messaging between job seekers and employers
- [ ] Video interviews
- [ ] Skill assessments
- [ ] Payment integration for premium features

## 🤝 Contributing

Feel free to fork this project and make improvements!

## 📄 License

This project is open source and available for learning and personal use.

## 🆘 Support

For issues or questions:
1. Check this README
2. Review the code comments
3. Check browser console for error messages
4. Clear localStorage and try again

---

**Happy Job Hunting! 🎯**

Made with ❤️ for learning and development
