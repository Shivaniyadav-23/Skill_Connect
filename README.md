<b>🚀 SkillConnect – Full Stack Hobby & Business Platform</b>
<hr>

SkillConnect is a full-stack web application designed to connect users with hobby-based services and small businesses in the Arts, Entertainment, and Recreation domain.

The platform allows users to explore hobbies, businesses to create and manage offers, and admins to control platform activities.

<hr>

<b>🧩 Applications</b>
<hr>

<b>🔹 spring-backend</b>

Spring Boot-based backend application that exposes REST APIs to manage users, hobbies, businesses, and offers.

- Secured using JWT authentication
- Role-based access (User / Business / Admin)
- Uses PostgreSQL/MySQL database
- Includes Swagger for API documentation

---

<b>🔹 react-frontend</b>

ReactJS frontend application that provides an interactive UI for users and businesses.

- Users can explore hobbies and services  
- Businesses can manage offers  
- Admin panel for platform control  
- Uses Semantic UI React for styling  
- Communicates with backend via REST APIs using JWT authentication  

---

<b>✨ Features</b>
<hr>

<b>🔐 Authentication & Security</b>
- JWT-based authentication
- Secure API access
- Role-based authorization

<b>👤 User Features</b>
- User registration & login
- Browse hobbies and services

<b>🏢 Business Features</b>
- Business registration
- Create and manage offers

<b>🛠️ Admin Features (Added by Me)</b>
- Admin signup & login
- Manage platform data (users, hobbies, businesses)

<b>🎟️ Coupon System (Added by Me)</b>
- Create and manage coupons
- Apply discounts to offers
- Integrated across backend and frontend

---

<b>⚙️ Prerequisites</b>
<hr>

- Java 11+
- Node.js & npm
- Docker & Docker Compose

---

<b>⚙️ Setup</b>
<hr>

Clone the repository:

<pre>git clone https://github.com/YOUR_USERNAME/SkillConnect.git</pre>

Navigate to the project:

<pre>cd SkillConnect</pre>

---

<b>▶️ Frontend Setup</b>

<pre>
cd react-frontend
npm install
npm start
</pre>

Access at:
http://localhost:4200

---

<b>▶️ Backend Setup</b>

<pre>
cd spring-backend
docker-compose up --build
</pre>

Backend runs at:
http://localhost:8080

---

<b>📘 API Documentation</b>

Swagger UI:
http://localhost:8080/swagger-ui/index.html

---

<b>🔑 Authentication Flow</b>

- Register/Login using APIs  
- Receive JWT token  
- Use token to access secured endpoints  

---

<b>⚠️ Important Notes</b>

- Do NOT commit real credentials in configuration files  
- Use environment variables or placeholders  
- Email functionality requires valid SMTP configuration  
- Some features may not work without proper configuration  

---

<b>💡 My Contribution</b>

This project was enhanced by me with the following improvements:

- Implemented Admin Module  
- Added Coupon & Discount System  
- Improved backend services and APIs  
- Updated frontend UI components  
- Enhanced security configuration  

---

<b>📌 Future Enhancements</b>

- Payment gateway integration  
- Microservices architecture  
- Real-time notifications  

---

<b>👩‍💻 Author</b>

Shivani Yadav  
GitHub: https://github.com/Shivaniyadav-23
