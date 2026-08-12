import fs from 'fs';

const pdfContent = `%PDF-1.4
1 0 obj <</Type /Catalog /Pages 2 0 R>> endobj
2 0 obj <</Type /Pages /Kids [3 0 R] /Count 1>> endobj
3 0 obj <</Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources <</Font <(/F1 4 0 R /F2 5 0 R)>>>> /Contents 6 0 R>> endobj
4 0 obj <</Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold>> endobj
5 0 obj <</Type /Font /Subtype /Type1 /BaseFont /Helvetica>> endobj
6 0 obj <</Length 2800>> stream
BT
/F1 22 Tf 180 745 Td (HARIKRISNAN V) Tj
/F1 13 Tf -30 -20 Td (Full Stack Developer) Tj
/F2 10 Tf -50 -16 Td (Bangalore | +91-9361898726 | harikrishnanv9361@gmail.com) Tj
/F2 10 Tf 20 -14 Td (LinkedIn: linkedin.com/in/harikrishnan-v- | GitHub: github.com/Harikrishnan9361/VAHAD-TMS) Tj

/F1 11 Tf -110 -26 Td (PROFESSIONAL SUMMARY) Tj
/F2 9.5 Tf 0 -14 Td (Full Stack Developer with hands-on experience building responsive, scalable web applications using HTML,) Tj
/F2 9.5 Tf 0 -12 Td (CSS, JavaScript, Python (Django), and MySQL. Skilled in developing end-to-end solutions, integrating) Tj
/F2 9.5 Tf 0 -12 Td (databases, and creating user-friendly, performance-optimized systems.) Tj

/F1 11 Tf 0 -22 Td (TECHNICAL SKILLS) Tj
/F2 9.5 Tf 0 -14 Td (- Languages: HTML, CSS, JavaScript, Python) Tj
/F2 9.5 Tf 0 -12 Td (- Frameworks & Libraries: Django, React (Basic), Node.js, NumPy, Pandas) Tj
/F2 9.5 Tf 0 -12 Td (- Databases: MySQL) Tj
/F2 9.5 Tf 0 -12 Td (- Tools & Platforms: Git, GitHub, VS Code) Tj

/F1 11 Tf 0 -22 Td (WORK EXPERIENCE) Tj
/F1 10 Tf 0 -14 Td (Besant Technologies - Full-Stack Development Trainee for 6 Months) Tj
/F2 9.5 Tf 0 -12 Td (- Developed a scalable full-stack e-commerce web application using Python and Django.) Tj
/F2 9.5 Tf 0 -12 Td (- Designed and optimized SQL database schemas maintaining 99.9% data accuracy across 100+ daily transactions.) Tj
/F2 9.5 Tf 0 -12 Td (- Built 10+ mobile-responsive web pages using HTML5, CSS3, and JavaScript.) Tj

/F1 11 Tf 0 -22 Td (PROJECTS) Tj
/F1 10 Tf 0 -14 Td (1. VAHAD - Tourist Management System (HTML, CSS, JS, Python, Django, MySQL)) Tj
/F2 9.5 Tf 0 -12 Td (- Built full-stack Tourist Management System to discover, explore, and plan visits to destinations.) Tj
/F2 9.5 Tf 0 -12 Td (- Implemented categorized listings, search functionality, and MySQL database ORM integration.) Tj
/F1 10 Tf 0 -14 Td (2. E-Commerce Web Application (Django, MySQL, JavaScript)) Tj
/F2 9.5 Tf 0 -12 Td (- Built robust user authentication system and product listing engine managing 50+ items.) Tj
/F2 9.5 Tf 0 -12 Td (- Optimized database queries reducing page load speed by 25% for high-traffic pages.) Tj

/F1 11 Tf 0 -22 Td (EDUCATION) Tj
/F1 10 Tf 0 -14 Td (Bachelor of Engineering (B.E.) in Computer Science [2022 - 2026]) Tj
/F2 9.5 Tf 0 -12 Td (Surya Engineering College, Anna University) Tj

/F1 11 Tf 0 -22 Td (CERTIFICATIONS & LANGUAGES) Tj
/F2 9.5 Tf 0 -14 Td (- Full-Stack Web Development & Python/MySQL (Besant Technologies)) Tj
/F2 9.5 Tf 0 -12 Td (- Languages: English, Tamil, Telugu) Tj
ET
endstream
endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000062 00000 n 
0000000125 00000 n 
0000000282 00000 n 
0000000353 00000 n 
0000000419 00000 n 
trailer <</Size 7 /Root 1 0 R>>
startxref
3100
%%EOF`;

fs.writeFileSync('public/resume.pdf', pdfContent);
console.log('Successfully generated public/resume.pdf with updated resume contents');
