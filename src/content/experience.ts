// Source of truth: public/Sanoj_S_CV.pdf. Newest first, no locations.

export type Job = {
  role: string;
  company: string;
  start: string;
  end: string;
  points: string[];
};

export type Education = {
  title: string;
  school: string;
  start: string;
  end: string;
  note?: string;
};

export const jobs: Job[] = [
  {
    role: "Full Stack Developer",
    company: "Winpro FX",
    start: "Sep 2026",
    end: "Oct 2026",
    points: [
      "Worked with a forex trading platform comprising Client, Admin and Introducing Broker portals, built using Laravel and Vue.js.",
      "Tested referral registration and trading workflows; identified and reported a subdomain-validation defect affecting subdomain creation and approval.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Geekstack",
    start: "Jul 2025",
    end: "Jul 2026",
    points: [
      "Course-booking platform: developed frontend features across four role-based portals, including the quiz builder, analytics dashboards and term-based scheduling.",
      "Developed payment flows on frontend and backend: full or installment payments with VAT, reminder emails and admin refunds, via Stripe and GoCardless.",
      "Legal case management platform: built the admin dashboard, case reminders and a Socket.io chat module, plus two-factor OTP login.",
    ],
  },
  {
    role: "LIMS Operator",
    company: "TÜV SÜD South Asia",
    start: "Feb 2022",
    end: "Jan 2024",
    points: [
      "Entered lab test results in the Laboratory Information Management System (LIMS) and tracked subcontracted samples.",
      "Prepared test reports for international buyers including Primark, Costco, Coupang and Guess.",
    ],
  },
];

export const education: Education[] = [
  {
    title: "Full Stack Development (Training)",
    school: "NxtWave",
    start: "May 2024",
    end: "Jun 2025",
  },
  {
    title: "BSc Mathematics with Computer Application",
    school: "Hindusthan College of Arts and Science",
    start: "Jun 2017",
    end: "Apr 2020",
    note: "First Class, CGPA: 7.03",
  },
];
