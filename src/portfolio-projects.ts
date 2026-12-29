export type PortfolioProject = {
  title: string; tags: string[]; year: string; role: string; description: string; visual: string; detail: string; challenge: string; approach: string;
  fullName?: string; tools?: string; features?: { name: string; body: string }[]; contributions?: string[]; stages?: string[];
};

export const projects: PortfolioProject[] = [
  {
    "title": "LCP",
    "fullName": "Life Care Plan",
    "tags": [
      "Legal-medical",
      "Case Management"
    ],
    "year": "2025",
    "role": "UI/UX Designer & Product Designer",
    "description": "From medical records to courtroom-ready reports.",
    "visual": "lcp",
    "detail": "A comprehensive legal-medical case management platform designed for law firms, attorneys, life care planners, and physicians to manage patient cases arising from accidents and personal injuries. The platform centralizes medical records, physician assessments, legal documentation, and life care planning workflows, enabling users to generate structured, courtroom-ready reports.",
    "challenge": "Responsible for end-to-end product design, translating business requirements and complex legal-medical workflows into intuitive, user-centric digital experiences.",
    "approach": "Mapped user journeys and information architecture, created wireframes and interactive prototypes, and designed high-fidelity interfaces and reusable components in collaboration with stakeholders and development teams.",
    "tools": "Figma, FigJam, Adobe Photoshop, Adobe Illustrator, Miro, Jira, Confluence, OpenAI API (AI feature understanding), Microsoft Teams",
    "features": [
      {
        "name": "Records Management",
        "body": "Designed intuitive document management interfaces for uploading, organizing, and reviewing medical records, including X-rays, clinical reports, and historical medical documentation. Incorporated AI-powered summarization concepts to help physicians quickly review extensive medical records."
      },
      {
        "name": "Patient Interviews",
        "body": "Designed structured physician-led interview workflows with 30 predefined questions to capture patient medical history, functional limitations, and accident-related information."
      },
      {
        "name": "Exhibits Management",
        "body": "Designed secure document and image upload interfaces for managing injury-related photographs and supporting evidence, with clear categorization and accessibility."
      },
      {
        "name": "Medical Opinions",
        "body": "Designed structured assessment screens for physicians to document injury evaluations, medical opinions, and Average Residual Years calculations based on relevant patient demographic inputs."
      },
      {
        "name": "Care Requirements",
        "body": "Designed interfaces to document long-term patient care needs, including medication, nursing assistance, medical equipment, rehabilitation, and future medical expenses."
      },
      {
        "name": "Report Generation & Review",
        "body": "Designed consolidated report review workflows, enabling users to organize medical assessments, care requirements, supporting documents, and generate courtroom-ready PDF reports."
      }
    ],
    "contributions": [
      "Conducted requirement analysis and translated business requirements into user flows, functional design requirements, and interface specifications.",
      "Designed end-to-end user journeys, information architecture, wireframes, and high-fidelity UI screens using Figma.",
      "Created interactive prototypes to demonstrate complex workflows across records management, patient interviews, medical opinions, and report generation.",
      "Designed reusable UI components, form structures, data tables, navigation patterns, and consistent design elements.",
      "Improved usability of medical document management and physician assessment workflows through structured information hierarchy and simplified interactions.",
      "Conceptualized AI-assisted document summarization experiences to improve medical record review and information accessibility.",
      "Collaborated with business analysts, stakeholders, and development teams to validate requirements and ensure accurate design implementation.",
      "Contributed to optimizing case management workflows, reducing user friction, and improving the overall efficiency and accuracy of legal-medical documentation."
    ],
    "stages": [
      "Records",
      "Assessments",
      "Care plans",
      "Reports"
    ]
  },
  {
    "title": "LEO",
    "fullName": "Legal Experts Opinion Platform",
    "tags": [
      "LegalTech",
      "Consultation Booking"
    ],
    "year": "",
    "role": "UI/UX Designer & Product Designer",
    "description": "Find the right legal expert. Book with confidence.",
    "visual": "leo",
    "detail": "A web-based legal consultation and lawyer-booking platform designed to connect individuals and businesses with qualified advocates and legal professionals. The platform simplifies access to legal services by allowing users to register, select their case category, explore suitable legal experts, review advocate profiles, and book consultations based on their legal requirements.\n\nThe platform streamlines lawyer discovery and appointment booking through a centralized interface for case categorization, legal expert selection, consultation scheduling, and booking management.",
    "challenge": "Responsible for designing the end-to-end user experience, transforming the lawyer discovery and consultation booking process into a simple, accessible, and user-friendly digital experience.",
    "approach": "Mapped user journeys and information architecture across registration, case selection, lawyer discovery, and appointment booking, then created wireframes, interactive prototypes, high-fidelity interfaces, and reusable components in collaboration with stakeholders and development teams.",
    "tools": "Figma, FigJam, Miro, Adobe Photoshop, Adobe Illustrator, Jira, Confluence, ChatGPT, Gemini",
    "features": [
      {
        "name": "User Registration & Login",
        "body": "Designed intuitive authentication and onboarding interfaces to help users create accounts, log in, and access legal consultation services."
      },
      {
        "name": "Case Type Selection",
        "body": "Designed structured case categorization interfaces allowing users to select legal requirements such as civil disputes, criminal cases, family matters, property disputes, corporate matters, and other legal categories."
      },
      {
        "name": "Lawyer Discovery",
        "body": "Designed lawyer listing and discovery screens to help users explore available advocates based on case type, specialization, experience, and other relevant information."
      },
      {
        "name": "Lawyer Profiles",
        "body": "Designed detailed advocate profile pages displaying professional experience, areas of specialization, qualifications, consultation details, and other relevant credentials to support informed selection."
      },
      {
        "name": "Lawyer Booking & Appointment Scheduling",
        "body": "Designed appointment-booking workflows allowing users to select a preferred legal expert, choose available consultation slots, and submit booking requests."
      },
      {
        "name": "Booking Management",
        "body": "Designed interfaces for users to view upcoming consultations, track booking status, and access their previous consultation details."
      },
      {
        "name": "Consultation Management",
        "body": "Designed structured consultation interfaces to provide users with clear appointment information, lawyer details, and consultation status."
      },
      {
        "name": "User Dashboard",
        "body": "Designed a centralized dashboard providing access to user profiles, selected case categories, booked consultations, and appointment history."
      }
    ],
    "contributions": [
      "Conducted requirement analysis to understand user expectations, legal consultation workflows, and lawyer-booking requirements.",
      "Defined user journeys and information architecture covering registration, case selection, lawyer discovery, and appointment booking.",
      "Designed low-fidelity wireframes, user flows, interactive prototypes, and high-fidelity UI screens using Figma.",
      "Designed intuitive case categorization and navigation experiences to help users identify relevant legal services.",
      "Created lawyer listing cards and detailed advocate profile layouts to improve information accessibility and comparison.",
      "Designed appointment scheduling interfaces with clear availability indicators and booking status visibility.",
      "Established reusable UI components, form elements, navigation patterns, and consistent design standards.",
      "Focused on simplifying the lawyer discovery process, reducing booking friction, and improving the overall consultation experience.",
      "Collaborated with stakeholders, business analysts, and development teams to validate requirements and ensure design feasibility."
    ],
    "stages": [
      "Register",
      "Case type",
      "Discover",
      "Book"
    ]
  },
  {
    "title": "ORTHO",
    "fullName": "Orthopedic Hospital Management Platform",
    "tags": [
      "Healthcare",
      "Clinical Workflows"
    ],
    "year": "",
    "role": "UI/UX Designer & Product Designer",
    "description": "A connected patient journey, from intake to discharge.",
    "visual": "ortho",
    "detail": "A comprehensive clinical and operational management platform designed specifically for orthopedic hospitals and clinics. The application streamlines the complete patient journey, from initial intake and registration to consultation, diagnostics, procedures, billing, and patient discharge.\n\nThe platform brings together patient flow management, appointment scheduling, imaging and surgery tracking, insurance claims, and clinician workload into a centralized dashboard. It provides real-time operational visibility across OPD, diagnostics, inpatient wards, and operating rooms, helping healthcare teams improve coordination, optimize resource utilization, and deliver a better patient experience.",
    "challenge": "Responsible for designing end-to-end clinical and operational workflows, translating complex orthopedic hospital processes into intuitive, efficient, and scalable digital experiences.",
    "approach": "Mapped user journeys and information architecture, created wireframes and interactive prototypes, and designed high-fidelity interfaces and reusable components in collaboration with stakeholders and development teams.",
    "tools": "Figma, FigJam, Adobe Photoshop, Adobe Illustrator, Miro, Jira, Confluence, ChatGPT, Gemini",
    "features": [
      {
        "name": "Patient Intake & Registration",
        "body": "Designed structured patient onboarding and registration workflows to capture demographic details, medical history, contact information, insurance details, and visit information while minimizing manual data-entry complexity."
      },
      {
        "name": "Front Office Management",
        "body": "Designed front-office interfaces to manage patient check-ins, registrations, appointment verification, queue management, and patient movement across different departments."
      },
      {
        "name": "Appointment & Booking Management",
        "body": "Designed appointment scheduling interfaces with calendar views, provider availability, time slots, room allocation, and booking status indicators to simplify appointment coordination."
      },
      {
        "name": "Consultation Management",
        "body": "Designed physician-facing consultation screens to access patient history, record clinical observations, document diagnoses, and manage consultation progress."
      },
      {
        "name": "Diagnostics & Imaging",
        "body": "Designed diagnostic workflow interfaces to track patients moving through test requests, sample collection, imaging, and report uploads, providing clear visibility into diagnostic progress."
      },
      {
        "name": "Procedure & Surgery Management",
        "body": "Designed procedure management screens to monitor planned procedures, surgery schedules, patient status, and operational readiness across orthopedic departments."
      },
      {
        "name": "Patient Flow Management",
        "body": "Designed centralized patient tracking interfaces to monitor patient movement across OPD, diagnostics, consultation rooms, inpatient wards, and operating rooms, with clear status indicators and workflow stages."
      },
      {
        "name": "Insurance & Claims Management",
        "body": "Designed insurance information and claims management interfaces to capture policy details, track claim status, manage supporting documentation, and monitor reimbursement workflows."
      },
      {
        "name": "Clinical & Operational Dashboard",
        "body": "Designed centralized dashboards displaying patient volume, appointment status, department activity, clinician workload, diagnostic progress, and surgery status to support real-time operational decision-making."
      }
    ],
    "contributions": [
      "Conducted requirement analysis and translated hospital operational requirements into user stories, user flows, and functional design specifications.",
      "Mapped end-to-end patient journeys covering intake, registration, consultation, diagnostics, procedures, bookings, and discharge.",
      "Designed information architecture and navigation structures for different hospital departments and user roles.",
      "Created low-fidelity wireframes, interactive prototypes, and high-fidelity UI designs using Figma.",
      "Designed data-intensive dashboards, patient management grids, appointment calendars, booking interfaces, and clinical workflow screens.",
      "Developed reusable UI components, status indicators, form patterns, and design standards to maintain consistency across modules.",
      "Designed role-based interfaces for hospital administrators, front-office staff, physicians, nurses, and operational teams.",
      "Simplified complex patient movement workflows through visual status tracking, structured navigation, and clear information hierarchy.",
      "Collaborated with business analysts, stakeholders, and development teams to validate requirements and ensure design feasibility.",
      "Focused on improving operational visibility, reducing workflow friction, and enhancing the overall patient and healthcare staff experience."
    ],
    "stages": [
      "Intake",
      "Consultation",
      "Diagnostics",
      "Discharge"
    ]
  },
  {
    "title": "RPM",
    "fullName": "R&D Project Management Platform",
    "tags": [
      "Pharmaceutical",
      "Enterprise UX"
    ],
    "year": "",
    "role": "UI/UX Designer & Product Designer",
    "description": "Clarity across complex pharmaceutical R&D projects.",
    "visual": "rpm",
    "detail": "An enterprise-grade R&D Project Management platform designed for pharmaceutical companies to plan, execute, monitor, and control research and development projects using Critical Chain Project Management (CCPM) and Stage-Gate methodologies.\n\nThe platform provides centralized visibility into project progress, stage-wise activities, resource allocation, task dependencies, timelines, and project buffers. It enables R&D teams, project managers, and decision-makers to monitor multiple projects, identify bottlenecks, manage resource constraints, and make informed Go, Kill, Hold, or Rework decisions at critical project milestones.\n\nBy integrating Critical Chain Project Management principles with structured Stage-Gate workflows, the platform helps pharmaceutical organizations improve project execution, protect critical timelines, and optimize R&D resource utilization.",
    "challenge": "Responsible for translating complex pharmaceutical R&D project management methodologies into intuitive, data-driven enterprise product experiences.",
    "approach": "Mapped user journeys and information architecture, created wireframes and interactive prototypes, and designed high-fidelity interfaces and reusable components in collaboration with stakeholders and development teams.",
    "tools": "Figma, FigJam, Miro, Adobe Photoshop, Adobe Illustrator, Jira, Confluence, ChatGPT, Gemini",
    "features": [
      {
        "name": "R&D Project Dashboard",
        "body": "Designed centralized dashboards displaying project portfolios, overall progress, stage status, project health, completion percentages, and milestone tracking to provide management-level visibility."
      },
      {
        "name": "Stage-Gate Management",
        "body": "Designed structured project workflows covering multiple development stages and decision gates, enabling teams to track activities, deliverables, approvals, and milestone completion."
      },
      {
        "name": "Critical Chain Project Management (CCPM)",
        "body": "Designed interfaces to visualize critical chain activities, task dependencies, project buffers, feeding buffers, and resource constraints to help project managers monitor schedule risks."
      },
      {
        "name": "Project Timeline & Gantt Chart",
        "body": "Designed interactive Gantt chart interfaces to visualize project schedules, task durations, start and end dates, dependencies, milestones, and completion status."
      },
      {
        "name": "Gate Decision Management",
        "body": "Designed gate review interfaces supporting Go, Kill, Hold, Rework, and Redirect decisions, with structured decision fields, remarks, checklists, and approval tracking."
      },
      {
        "name": "Task & Activity Management",
        "body": "Designed hierarchical task management screens to organize projects into stages, modules, activities, and individual tasks, with ownership, priority, status, and timeline information."
      },
      {
        "name": "Resource & Requisition Management",
        "body": "Designed resource allocation and material requisition interfaces to manage requested materials, quantities, availability, reservations, issued quantities, and associated costs."
      },
      {
        "name": "Project Portfolio Analytics",
        "body": "Designed analytical dashboards with graphical representations of project health, stage-wise progress, on-track and off-track projects, and portfolio-level performance."
      },
      {
        "name": "Buffer Monitoring",
        "body": "Designed visual indicators and tracking interfaces to help project managers monitor buffer consumption and identify projects requiring corrective action."
      },
      {
        "name": "Reports & Project Tracking",
        "body": "Designed reporting interfaces to track project performance, milestone completion, delays, resource utilization, and overall R&D portfolio progress."
      }
    ],
    "contributions": [
      "Conducted requirement analysis to understand pharmaceutical R&D processes, Stage-Gate governance, and Critical Chain Project Management methodologies.",
      "Translated business requirements into functional workflows, information architecture, user journeys, and detailed design specifications.",
      "Designed end-to-end project management workflows covering project initiation, stage planning, task execution, gate reviews, and project closure.",
      "Created wireframes, interactive prototypes, and high-fidelity UI designs using Figma.",
      "Designed complex Gantt charts, project tracking grids, portfolio dashboards, progress indicators, and analytical visualizations.",
      "Developed intuitive interfaces for managing task dependencies, project buffers, resource allocation, and stage-wise deliverables.",
      "Designed standardized Go, Kill, Hold, Rework, and Redirect decision workflows for project governance.",
      "Established reusable UI components, design patterns, status indicators, and visual standards across different project modules.",
      "Collaborated with stakeholders, business analysts, and development teams to validate workflows and ensure design feasibility.",
      "Focused on simplifying complex project management processes, improving project visibility, and enabling faster, data-driven decision-making across pharmaceutical R&D teams."
    ],
    "stages": [
      "Plan",
      "Execute",
      "Review",
      "Decide"
    ]
  }
];
