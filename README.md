# 💍 Jibon Shati - Matrimony Platform

Jibon Shati is a modern full-stack matrimony platform built with the MERN stack. It connects potential life partners through biodatas, premium memberships, secure contact requests, and admin-controlled matchmaking.

## 🔗 Live Site
👉 [https://jibon-shati.web.app](https://jibon-shati.web.app)

## 🔐 Admin Login
- **Email**: admin@gmail.com  
- **Password**: Rayhan27@

> ⚠️ This is a demo admin account. For real usage, consider implementing role-based admin creation with Firebase Admin SDK.

---

## 🌟 Key Features

- ✅ **User Authentication**  
  Secure login and registration using Firebase Authentication.

- 🔍 **Biodata Browsing**  
  View biodatas with filters like age, division, and biodata type.

- 🌟 **Premium Member Profiles**  
  Special section displaying premium members sorted by age.

- 🔒 **Private Biodata Details Page**  
  Only logged-in users can access full biodata details. Contact info is restricted to premium members.

- ❤️ **Add to Favourites**  
  Save favorite biodatas for later viewing.

- 📬 **Contact Info Request**  
  Users can request contact info by completing a Stripe payment (5 USD).

- 🧾 **Checkout with Stripe**  
  Integrated Stripe payment for requesting biodata contact access.

- 📋 **My Contact Requests Dashboard**  
  Users can view their contact requests and their statuses (Pending/Approved).

- 🛠️ **Admin Dashboard**  
  Admins can manage biodatas, approve contact requests, and view platform stats.

- 📊 **Statistics Section**  
  Dynamic real-time statistics using `react-countup` and `react-query` for total users, males, females, and matched couples.

- 🎉 **Success Stories Section**  
  Users can view or submit success stories of successful matches made via the platform.

---

## 🧑‍💻 Tech Stack

- **Frontend**: React + Tailwind CSS + React Router + Firebase Auth
- **Backend**: Express + MongoDB + Firebase Admin SDK + Stripe
- **Hosting**: Firebase (Frontend), Vercel (Backend)
- **State/Data**: React Query, Context API

---

## 🛠️ Developer Notes

- Jwt token is used in cookies wait and refresh if the token is not seen


---

Feel free to fork this project and modify it for your own matchmaking platform!
"# Jibon-shati-matrimony-app" 
