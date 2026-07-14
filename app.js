// Update navigation based on login status
function updateNavigation() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    
    const navAuth = document.getElementById('nav-auth');
    const navLogout = document.getElementById('nav-logout');
    const navPost = document.getElementById('nav-post');
    const navProfile = document.getElementById('nav-profile');
    
    if (navAuth) navAuth.style.display = currentUser ? 'none' : 'block';
    if (navLogout) navLogout.style.display = currentUser ? 'block' : 'none';
    if (navPost) navPost.style.display = (currentUser && currentUser.accountType === 'employer') ? 'block' : 'none';
    if (navProfile) navProfile.style.display = currentUser ? 'block' : 'none';
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

// Update stats on home page
function updateStats() {
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const jobCountElem = document.getElementById('job-count');
    const userCountElem = document.getElementById('user-count');
    
    if (jobCountElem) jobCountElem.textContent = jobs.length;
    if (userCountElem) userCountElem.textContent = users.length;
}

// Initialize sample data if empty
function initializeSampleData() {
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    
    if (jobs.length === 0) {
        const sampleJobs = [
            {
                id: 1,
                title: "Senior Frontend Developer",
                company: "Tech Innovations Inc",
                location: "San Francisco, CA",
                salary: "$120,000 - $150,000",
                category: "IT",
                type: "Full-Time",
                level: "Senior",
                description: "We are looking for an experienced Frontend Developer with expertise in React and modern web technologies. You will work on building scalable and user-friendly web applications for our clients.",
                requirements: ["5+ years of experience", "React expertise", "JavaScript/TypeScript", "REST APIs", "Git"],
                benefits: ["Health Insurance", "401(k)", "Remote Work", "Professional Development"],
                postedBy: 1,
                postedDate: new Date().toLocaleDateString()
            },
            {
                id: 2,
                title: "Data Scientist",
                company: "AI Solutions Ltd",
                location: "New York, NY",
                salary: "$100,000 - $130,000",
                category: "IT",
                type: "Full-Time",
                level: "Mid",
                description: "Join our data science team to work on machine learning projects that impact millions of users. We're looking for someone passionate about data analysis and predictive modeling.",
                requirements: ["3+ years of experience", "Python/R", "Machine Learning", "SQL", "Statistical Analysis"],
                benefits: ["Health Insurance", "Gym Membership", "Flexible Hours", "Stock Options"],
                postedBy: 1,
                postedDate: new Date().toLocaleDateString()
            },
            {
                id: 3,
                title: "Financial Analyst",
                company: "Global Finance Group",
                location: "New York, NY",
                salary: "$80,000 - $110,000",
                category: "Finance",
                type: "Full-Time",
                level: "Entry",
                description: "We are seeking a talented Financial Analyst to join our growing team. Analyze financial data and help drive strategic business decisions.",
                requirements: ["Degree in Finance/Accounting", "Excel expertise", "Financial modeling", "CFA preferred"],
                benefits: ["Competitive Salary", "Bonus", "Health Insurance", "Career Growth"],
                postedBy: 1,
                postedDate: new Date().toLocaleDateString()
            },
            {
                id: 4,
                title: "Marketing Manager",
                company: "Creative Agency Co",
                location: "Los Angeles, CA",
                salary: "$90,000 - $120,000",
                category: "Sales",
                type: "Full-Time",
                level: "Mid",
                description: "Lead marketing campaigns and strategy for our diverse client base. Experience with digital marketing and campaign management required.",
                requirements: ["5+ years marketing experience", "Digital Marketing", "Campaign Management", "Analytics"],
                benefits: ["Performance Bonus", "Health Insurance", "Remote Work", "Creative Freedom"],
                postedBy: 1,
                postedDate: new Date().toLocaleDateString()
            },
            {
                id: 5,
                title: "Junior Java Developer",
                company: "Enterprise Systems Inc",
                location: "Chicago, IL",
                salary: "$60,000 - $80,000",
                category: "IT",
                type: "Full-Time",
                level: "Entry",
                description: "Start your career with us! We're looking for a Java developer to join our development team. We provide mentorship and training.",
                requirements: ["Java knowledge", "Object-Oriented Programming", "Problem-solving", "Learning mindset"],
                benefits: ["Training Program", "Health Insurance", "Mentorship", "Growth Opportunities"],
                postedBy: 1,
                postedDate: new Date().toLocaleDateString()
            },
            {
                id: 6,
                title: "Registered Nurse",
                company: "City Medical Center",
                location: "Boston, MA",
                salary: "$65,000 - $85,000",
                category: "Healthcare",
                type: "Full-Time",
                level: "Mid",
                description: "Join our dedicated nursing team at a leading medical facility. Provide compassionate patient care in a dynamic healthcare environment.",
                requirements: ["RN License", "Clinical experience", "Patient care", "CPR Certification"],
                benefits: ["Competitive Salary", "Shift Differentials", "Health Insurance", "Continuing Education"],
                postedBy: 1,
                postedDate: new Date().toLocaleDateString()
            }
        ];
        
        localStorage.setItem('jobs', JSON.stringify(sampleJobs));
    }
}

// Initialize sample user if none exists
function initializeSampleUser() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.length === 0) {
        const sampleUser = {
            id: 1,
            name: "Company Admin",
            email: "admin@company.com",
            password: "admin123",
            accountType: "employer",
            profile: {
                description: "Sample employer account"
            },
            appliedJobs: []
        };
        
        users.push(sampleUser);
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
    updateStats();
    initializeSampleData();
    initializeSampleUser();
});
