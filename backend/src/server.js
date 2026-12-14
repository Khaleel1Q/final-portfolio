require('dotenv').config();
const express = require('express'), cors = require('cors'), mongoose = require('mongoose');
const Profile = require('./models/Profile'), Skills = require('./models/Skills'), Experience = require('./models/Experience'), Highlights = require('./models/Highlights'), Education = require('./models/Education'), Recognition = require('./models/Recognition');
const routes = require('./routes/portfolio');
const app = express(), PORT = process.env.PORT || 5000;
const isSeed = process.argv.includes('--seed');
const URI = process.env.MONGODB_URI || (isSeed ? null : 'mongodb://127.0.0.1:27017/angular_portfolio');
app.use(cors()); app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ status: 'ok' })); app.use('/api/portfolio', routes);

const data = {
    name: 'Z Mohammed Khaleelulla', title: 'Senior Frontend Developer',
    tagline: 'Angular • TypeScript • Frontend Architecture • Performance',
    contact: {
        location: 'Bangalore, India',
        phone: '+91 8971011301',
        email: 'khaleelmohammed0770@gmail.com',
        linkedin: 'https://www.linkedin.com/in/mohammed-khaleelulla-z-a2b370180/'
    },
    summary: 'Senior Frontend Developer with 5 years of experience building and supporting enterprise web applications with Angular, TypeScript, JavaScript, RxJS, HTML5, CSS3, and SCSS. Experienced in owning Angular modules from requirements through production, improving application performance, upgrading Angular applications, and building reusable frontend components. Also experienced with REST APIs, Node.js, Express.js, and PostgreSQL, with hands-on experience mentoring developers and working closely with cross-functional teams.',
    skills: {
        frontend: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'PrimeNG', 'Angular Material'],
        architecture: ['Reusable Components', 'Feature Modules', 'Lazy Loading', 'Code Splitting', 'Dependency Injection', 'Angular Upgrades'],
        performance: ['Frontend Performance Optimization', 'Bundle Optimization', 'Tree Shaking'],
        apiData: ['REST APIs', 'Node.js', 'Express.js', 'PostgreSQL'],
        softSkills: ['Technical Leadership', 'Mentoring', 'Code Review', 'Requirement Analysis', 'Problem Solving', 'Cross-functional Collaboration'],
        tools: ['Git', 'GitLab', 'NPM', 'Jira', 'VS Code', 'Chrome DevTools', 'CI/CD', 'Agile/Scrum', 'SDLC', 'SonarQube']
    },
    experience: [
        { title: 'Technology Analyst', company: 'Infosys', period: 'Feb 2025 – Present', location: 'Bangalore, India', bullets: ['Own key Angular modules end-to-end, from requirement analysis and technical design through development, testing, deployment, and production support.', 'Develop enterprise-grade, responsive, and accessible applications using Angular, TypeScript, JavaScript, HTML5, CSS3, SCSS, and RxJS.', 'Improved initial application load time by 30% and reduced the main.js bundle from 1.8 MB to 500 KB through lazy loading, code splitting, bundle optimization, and tree shaking.', 'Refactored large feature modules into smaller lazy-loaded modules, improving bundle distribution, reducing chunk sizes, and making the applications easier to scale.', 'Led Angular 14 to Angular 18 upgrades, resolving breaking changes, third-party dependency issues, and legacy code compatibility problems.', 'Built reusable components, shared modules, directives, pipes, and services to improve consistency and reduce duplicated development effort.', 'Integrated REST APIs and worked with backend developers on error handling, data validation, and reliable frontend-backend communication.', 'Mentor a small team of Angular developers by helping with task planning, technical problems, code reviews, and day-to-day knowledge sharing.', 'Work with QA, Product Owners, Business Analysts, and other teams to investigate defects, support releases, and resolve production issues.', 'Handle Git-based development and release workflows, including branching, pull/merge requests, conflict resolution, reversions, and release coordination.'] },
        { title: 'Application Development Analyst', company: 'Accenture', period: 'Oct 2021 – Feb 2025', location: 'Bangalore, India', bullets: ['Developed and maintained enterprise web applications using Angular, TypeScript, JavaScript, Node.js, and Express.js.', 'Implemented new Angular features, worked on framework upgrades, and resolved production issues to improve application stability and user experience.', 'Identified and addressed frontend security vulnerabilities while following organizational and industry security standards.', 'Developed and integrated REST APIs using Node.js and Express.js to support communication between frontend and backend systems.', 'Optimized PostgreSQL queries and backend data processing to improve application performance and support scalable data operations.', 'Worked closely with cross-functional teams during sprint planning, code reviews, requirement discussions, defect resolution, and production deployments.'] }
    ],
    highlights: ['5 years of experience developing enterprise web applications, with a primary focus on Angular and TypeScript.', 'End-to-end ownership of Angular modules, including design, development, deployment, and production support.', 'Reduced main.js from 1.8 MB to 500 KB and improved initial load time by 30% through frontend performance improvements.', 'Led Angular 14 to Angular 18 migrations and handled framework and dependency compatibility issues.', 'Mentored Angular developers through technical guidance, code reviews, and problem-solving.', 'Experience across the full SDLC, including development, testing, production troubleshooting, Agile delivery, and cross-functional collaboration.'],
    education: [{ qualification: 'Bachelor of Engineering (Computer Science & Engineering)', institution: 'VTU', period: '2017 – 2021' }, { qualification: 'PCMB', institution: 'Vijaya Composite PU College', period: '2015 – 2017' }],
    recognition: ['RISE Insta Award, Infosys', 'Accenture Celebrates Excellence (ACE) Award, Accenture']
};

async function start() {
    try {
        if (isSeed && !URI) {
            throw new Error('MONGODB_URI is required to seed data. Copy backend/.env.example to backend/.env and set your Atlas connection string.');
        }

        await mongoose.connect(URI);
        console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
        if (isSeed) {
            await Profile.findOneAndUpdate(
                {},
                {
                    name: data.name,
                    title: data.title,
                    tagline: data.tagline,
                    contact: data.contact,
                    summary: data.summary
                },
                { upsert: true, new: true }
            );

            await Skills.findOneAndUpdate(
                {},
                data.skills,
                { upsert: true, new: true }
            );

            await Highlights.findOneAndUpdate(
                {},
                { items: data.highlights },
                { upsert: true, new: true }
            );

            await Recognition.findOneAndUpdate(
                {},
                { items: data.recognition },
                { upsert: true, new: true }
            );

            await Experience.deleteMany({});
            await Experience.insertMany(data.experience);

            await Education.deleteMany({});
            await Education.insertMany(data.education);

            console.log('Portfolio data seeded successfully.');

            return mongoose.disconnect();
        }
        app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
    } catch (e) { console.error(e); process.exit(1); }
}
start();