// scripts/seedFirestore.ts
import "dotenv/config";
import admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
}

const db = admin.firestore();

const privacyPolicy = {
  title: "Privacy Policy myBioMtrx",
  version: "1.1.0",
  lastUpdated: new Date("2026-05-14"),
  applicableTo: [
    'myBioMtrx Mobile Application ("Application")',
    'Connected Bluetooth-enabled smart scales and compatible body composition devices, including devices identified as "MY_SCALE" during Bluetooth pairing',
    "Associated APIs, dashboards, analytics systems, support services, report generation tools, and related platforms operated by Pravaah Consulting Inc.",
  ],
  contact: {
    name: "Pravaah Consulting Inc.",
    email: "support@mybiomtrx.com",
    application: "myBioMtrx",
    playStore:
      "https://play.google.com/store/apps/details?id=com.pravaahconsulting.apps.mybiometrix",
  },
  copyright: "© 2026 Pravaah Consulting Inc. All rights reserved.",
  sections: [
    {
      order: 1,
      id: "introduction",
      title: "Introduction",
      content:
        'Welcome to myBioMtrx.\n\nmyBioMtrx ("Company", "we", "us", or "our") is a health and wellness tracking platform operated by Pravaah Consulting Inc. The Application enables users to connect compatible Bluetooth-enabled smart scales and body composition devices to monitor, visualize, analyze, and track body metrics and wellness-related information over time.\n\nThis Privacy Policy explains how we collect, use, process, store, disclose, and protect your information when you use the Service.\n\nBy accessing or using the Service, you agree to the collection and use of information in accordance with this Privacy Policy and applicable laws.',
      items: [
        "Monitor body composition and wellness metrics",
        "Track weight and body analysis trends over time",
        "View reports, graphs, and historical comparisons",
        "Create and manage personal and guest profiles",
        "Generate downloadable and shareable health reports",
        "Access body analysis visualizations and progress tracking tools",
        "Submit support requests and feedback",
      ],
    },
    {
      order: 2,
      id: "definitions",
      title: "Definitions",
      content: "The following terms are used throughout this Privacy Policy:",
      items: [
        {
          term: "SERVICE",
          definition:
            "Refers to the myBioMtrx mobile application, connected smart scale integrations, APIs, analytics systems, reports, dashboards, and related services operated by Pravaah Consulting Inc.",
        },
        {
          term: "PERSONAL DATA",
          definition:
            "Means any information relating to an identified or identifiable natural person.",
        },
        {
          term: "HEALTH DATA",
          definition:
            "Refers to body composition, wellness, fitness, and health-related measurements collected or generated through the Service.",
        },
        {
          term: "USAGE DATA",
          definition:
            "Is data collected automatically through use of the Service, including device information, diagnostics, crash logs, analytics data, and interaction information.",
        },
        {
          term: "COOKIES AND SIMILAR TECHNOLOGIES",
          definition:
            "Refer to technologies used to maintain authentication, preferences, analytics, and application functionality.",
        },
        {
          term: "SMART SCALE",
          definition:
            'Refers to a compatible Bluetooth-enabled body composition scale or connected weighing device used with the Service, including devices identified as "MY_SCALE" during Bluetooth pairing.',
        },
        {
          term: "USER",
          definition: "Means any individual accessing or using the Service.",
        },
        {
          term: "GUEST PROFILE",
          definition:
            "Refers to an additional profile created by a primary user for tracking wellness and body composition information for family members, dependents, or other individuals.",
        },
        {
          term: "BODY ANALYSIS",
          definition:
            "Refers to wellness visualization features within the Service, including body composition breakdowns, muscle balance analysis, fat distribution analysis, graphs, historical comparisons, and related analytics.",
        },
        {
          term: "DATA CONTROLLER",
          definition:
            "Means the natural or legal person that determines the purposes and means of processing Personal Data. For the purposes of this Privacy Policy, Pravaah Consulting Inc. acts as the Data Controller where applicable.",
        },
        {
          term: "SERVICE PROVIDERS",
          definition:
            "Are third-party companies or individuals engaged to support hosting, analytics, diagnostics, customer support, cloud infrastructure, communication delivery, or Service maintenance.",
        },
        {
          term: "DATA SUBJECT",
          definition:
            "Refers to any identified or identifiable individual whose Personal Data is processed through the Service.",
        },
      ],
    },
    {
      order: 3,
      id: "information_we_collect",
      title: "Information We Collect",
      content:
        "We collect different categories of information depending on how you interact with the Service.",
      items: [],
      subsections: [
        {
          id: "personal_information",
          title: "3.1 Personal Information",
          content: "We may collect the following personal information:",
          items: [
            "Full name",
            "Email address",
            "User IDs",
            "Login credentials",
            "Profile images",
            "Age and gender information",
            "Country or region information",
            "Support requests and communication records",
            "Guest profile information added by users",
          ],
        },
        {
          id: "health_body_composition_data",
          title: "3.2 Health & Body Composition Data",
          content:
            "The Service may collect, generate, process, and display wellness and body composition information. Health and wellness measurements are generated algorithmically using data received from connected smart scale devices and user-provided profile information. This includes:",
          items: [
            "Weight",
            "BMI (Body Mass Index)",
            "Body Fat Percentage",
            "Fat Mass",
            "Protein Percentage",
            "Muscle Rate",
            "Skeletal Muscle",
            "Bone Mass",
            "Water Weight",
            "Subcutaneous Fat",
            "BMR (Basal Metabolic Rate)",
            "Visceral Fat",
            "Physical Age",
            "Historical progress records",
            "Date-based measurement logs",
            "Graph-based comparison data",
            "Body analysis visualization data",
            "Muscle balance analysis information",
            "Fat rate analysis information",
          ],
        },
        {
          id: "smart_scale_device_data",
          title: "3.3 Smart Scale & Device Connectivity Data",
          content:
            "To connect and synchronize measurements with compatible smart scales, the Application requires Bluetooth permissions.",
          items: [
            "NOTE ON LOCATION PERMISSION: On certain versions of the Android operating system, the system requires Location permissions to be granted to perform Bluetooth device discovery. myBioMtrx does not collect, store, or transmit your GPS location or real-time physical movements. This permission is used strictly as a technical requirement for the Bluetooth handshake process.",
            "DATA USAGE: Bluetooth data is processed locally on your device to facilitate the connection and is not shared with third parties or used for advertising.",
          ],
          note: "The Application may temporarily cache measurement information locally on the device to improve synchronization performance and offline functionality.",
        },
        {
          id: "body_analysis_visualization_data",
          title: "3.4 Body Analysis & Visualization Data",
          content:
            "The Service provides tools to visualize wellness data. These visualizations are generated locally or via secure cloud processing and are intended for informational purposes only. They should never be used as a substitute for professional medical diagnosis. Visualizations include:",
          items: [
            "Fat rate analysis and muscle balance visualizations",
            "Limb and trunk comparison data",
            "PHYSICAL AGE: This is an estimated metric calculated algorithmically based on your body composition. It is a general wellness reference and does not represent a clinical, medical, or biological assessment.",
          ],
        },
        {
          id: "guest_family_profile_data",
          title: "3.5 Guest & Family Profile Data",
          content:
            "If a Guest Profile is created for a minor under the age of 18 (or the applicable age of majority in your jurisdiction), the primary account holder represents that they are the parent or legal guardian of the minor and have the authority to provide the minor's health and wellness information to the Service. Users creating Guest Profiles are responsible for ensuring they have the authority and consent required to provide information for such individuals. Guest Profiles may include:",
          items: [
            "Name",
            "Age",
            "Gender",
            "Weight and body composition measurements",
            "Wellness tracking information",
            "Historical logs and reports",
          ],
        },
        {
          id: "reports_shared_content",
          title: "3.6 Reports & Shared Content",
          content:
            "The Service allows users to generate, download, save, export, or share wellness reports and body composition summaries. Users are solely responsible for how they choose to share exported reports or wellness information. We may process:",
          items: [
            "Report generation activity",
            "Selected date ranges",
            "Export preferences",
            "Shared report metadata",
            "Download history",
          ],
        },
        {
          id: "support_communication_data",
          title: "3.7 Support & Communication Data",
          content:
            "When users contact support or submit questions through the Help section, we may collect:",
          items: [
            "Support request information",
            "Email address",
            "Device details",
            "Communication history",
            "Diagnostic information related to reported issues",
          ],
          note: "Support requests may be processed through support systems or customer service platforms operated by us or our Service Providers.",
        },
        {
          id: "analytics_usage_data",
          title: "3.8 Analytics & Usage Data",
          content: "We may automatically collect:",
          items: [
            "IP address",
            "Device identifiers",
            "Device model and operating system",
            "App version",
            "Session duration",
            "Pages or screens visited",
            "Interaction logs",
            "Diagnostics",
            "Crash logs",
            "Performance analytics",
            "Error reports",
          ],
        },
        {
          id: "cookies_similar_technologies",
          title: "3.9 Cookies & Similar Technologies",
          content:
            "The Service may use cookies, local storage, SDKs, analytics technologies, and similar tools to:",
          items: [
            "Maintain sessions",
            "Improve application functionality",
            "Remember user preferences",
            "Analyze Service usage",
            "Improve performance and reliability",
            "Detect fraud or unauthorized access",
          ],
        },
      ],
    },
    {
      order: 4,
      id: "how_we_use_information",
      title: "How We Use Your Information",
      content: "We use collected information to:",
      items: [
        "Provide, operate, and maintain the Service",
        "Connect and synchronize compatible smart scales",
        "Process body composition and wellness measurements",
        "Display graphs, analytics, and historical progress reports",
        "Generate downloadable and shareable reports",
        "Support body analysis and visualization features",
        "Enable Guest Profile management",
        "Improve application functionality and user experience",
        "Monitor Service performance and diagnostics",
        "Detect fraud, abuse, or unauthorized access",
        "Respond to support requests and inquiries",
        "Send transactional or service-related communications",
        "Improve analytics and application stability",
        "Comply with legal obligations and enforce agreements",
      ],
    },
    {
      order: 5,
      id: "legal_basis_gdpr",
      title: "Legal Basis for Processing (GDPR)",
      content:
        "We process your Health Data (special category data under Article 9) based on your explicit consent. By checking the consent box during account creation or manually pairing a device, you provide a clear affirmative action for us to process your body composition metrics. You have the right to withdraw this consent at any time; however, withdrawing consent will result in the inability to use the scale-syncing features of the Application.\n\nFor users located in the European Economic Area (EEA) or United Kingdom, we process Personal Data under the following legal bases:",
      items: [
        "Performance of a contract – to provide wellness tracking, smart scale synchronization, analytics, and requested Service functionality.",
        "Legitimate interests – for Service improvement, analytics, diagnostics, fraud prevention, security, and platform stability where such interests are not overridden by your rights.",
        "Consent – for optional permissions such as Bluetooth access, notifications, analytics collection, and certain wellness tracking features.",
        "Legal obligation – where processing is required under applicable laws, regulations, or legal processes.",
      ],
      note: "Users may withdraw consent at any time through device settings or by contacting us.",
    },
    {
      order: 6,
      id: "health_wellness_disclaimer",
      title: "Health & Wellness Disclaimer",
      content:
        "myBioMtrx is intended for general wellness, fitness tracking, body composition monitoring, and informational purposes only.\n\nThe Service is not intended to diagnose, treat, cure, prevent, or monitor any disease or medical condition.\n\nMeasurements, calculations, body analysis results, graphs, wellness insights, and smart scale readings may vary based on device calibration, hydration, environmental conditions, user posture, and other factors.\n\nUsers should not rely solely on the Service for medical decisions, diagnosis, or treatment.\n\nAlways consult qualified healthcare professionals regarding medical concerns, diagnoses, treatment decisions, nutrition planning, or fitness recommendations.\n\nIn case of a medical emergency, contact qualified medical professionals immediately.",
      items: [],
    },
    {
      order: 7,
      id: "smart_scale_devices",
      title: "Role of Smart Scale Devices",
      content:
        'The Service integrates with compatible Bluetooth-enabled smart scales and body composition devices.\n\nConnected devices identified as "MY_SCALE" during Bluetooth discovery are used to transfer body composition and wellness measurements to the Application.\n\nWe do not manufacture guarantees regarding the accuracy, completeness, or reliability of measurements generated by third-party hardware devices.\n\nUsers are responsible for using compatible devices according to manufacturer instructions.',
      items: [],
    },
    {
      order: 8,
      id: "childrens_privacy",
      title: "Children's Privacy (COPPA)",
      content:
        "The Service is not intended for children under the age of 10. Users must be at least 10 years old to use the Service.\n\nParents or guardians creating Guest Profiles for minors are responsible for ensuring appropriate consent and supervision.\n\nWe do not knowingly collect Personal Data from children below the applicable age threshold without appropriate authorization.\n\nIf you believe a child has provided Personal Data without proper authorization, please contact us immediately so we may investigate and delete such information where required.",
      items: [],
    },
    {
      order: 9,
      id: "data_retention",
      title: "Data Retention",
      content:
        "We retain Personal Data and wellness information only for as long as reasonably necessary to provide and maintain the Service, maintain user accounts and wellness history, support historical analytics and reports, resolve disputes and support requests, comply with legal obligations, and enforce agreements and policies.",
      items: [
        "ANONYMIZED DATA: We may retain de-identified or aggregated data (data that cannot be linked back to you) indefinitely for the purpose of improving our body composition algorithms and performing system analytics.",
        "ACCOUNT & HEALTH DATA: Health and body composition measurements are retained for as long as your account remains active. Upon account deletion, health data is purged within 30 days.",
        "DIAGNOSTIC DATA: Crash logs and diagnostic data are retained for up to 90 days.",
        "LEGAL & COMPLIANCE RECORDS: Financial, legal, and compliance records may be retained for up to 7 years where required by applicable law.",
        "DELETION: Users may request deletion of their account and associated data directly within the Application via Settings → Account → Delete Account, or by contacting us at support@mybiomtrx.com. Deletion requests are processed within 30 days, except for data we are legally required to retain.",
      ],
    },
    {
      order: 10,
      id: "data_security",
      title: "Data Security",
      content:
        "We implement commercially reasonable technical and organizational safeguards designed to protect Personal Data and wellness-related information.\n\nNo internet-based system or electronic storage method can be guaranteed to be 100% secure.\n\nIn the event of a data breach affecting your rights or freedoms, we may notify affected users and relevant authorities as required by applicable law.",
      items: [
        "Encrypted data transmission",
        "Secure authentication systems",
        "Access controls",
        "Infrastructure monitoring",
        "Diagnostic monitoring",
        "Cloud security protections",
        "Restricted administrative access",
      ],
    },
    {
      order: 11,
      id: "disclosure_of_information",
      title: "Disclosure of Information",
      content: "We may disclose information in the following circumstances:",
      items: [],
      subsections: [
        {
          id: "service_providers",
          title: "11.1 Service Providers",
          content:
            "We may share information with third-party vendors to operate the Service. These providers are contractually bound to process data only for the purposes we specify.",
          items: [
            "INFRASTRUCTURE: Google Cloud / AWS (Secure cloud hosting and data storage).",
            "ANALYTICS & CRASH REPORTING: Google Firebase / Firebase Crashlytics (App performance monitoring and crash diagnostics).",
            "COMMUNICATION: SendGrid / Firebase Cloud Messaging (Email and push notifications).",
            "CUSTOMER SUPPORT: support@mybiomtrx.com (Support request handling).",
          ],
        },
        {
          id: "legal_requirements",
          title: "11.2 Legal Requirements",
          content:
            "We may disclose information where required by applicable law, subpoena, court order, regulation, or legal process.",
          items: [],
        },
        {
          id: "business_transfers",
          title: "11.3 Business Transfers",
          content:
            "In connection with a merger, acquisition, restructuring, financing, or sale of assets, information may be transferred as part of the transaction. We will provide notice where required before Personal Data becomes subject to a different privacy policy.",
          items: [],
        },
        {
          id: "user_initiated_sharing",
          title: "11.4 User-Initiated Sharing",
          content:
            "Users may voluntarily export, download, or share reports, graphs, or wellness information. We are not responsible for how users distribute or disclose exported information after sharing.",
          items: [],
        },
      ],
    },
    {
      order: 12,
      id: "marketing_communications",
      title: "Marketing & Communications",
      content:
        "We may send service-related or transactional communications including account notifications, synchronization alerts, security notifications, support responses, and service updates.\n\nWhere permitted by law and with appropriate consent, we may also send promotional or product-related communications.\n\nUsers may opt out of marketing communications at any time.",
      items: [],
    },
    {
      order: 13,
      id: "third_party_services",
      title: "Third-Party Services",
      content:
        "The Service may integrate with third-party platforms and services including analytics providers, crash reporting services, cloud infrastructure providers, Bluetooth communication libraries, customer support platforms, and report generation systems.\n\nWe are not responsible for the privacy practices of third-party services. Users are encouraged to review the privacy policies of such providers.",
      items: [],
    },
    {
      order: 14,
      id: "gdpr_rights",
      title: "Your Rights Under GDPR (EU/EEA & UK Users)",
      content:
        "If you are located in the European Economic Area (EEA) or United Kingdom, you may have the following rights regarding your Personal Data:",
      items: [
        "Right to access",
        "Right to rectification",
        "Right to erasure",
        "Right to restrict processing",
        "Right to object",
        "Right to data portability",
        "Right to withdraw consent",
      ],
      note: "To exercise any of these rights, please contact us at support@mybiomtrx.com. We will respond within 30 days. You also have the right to lodge a complaint with your local data protection supervisory authority.",
    },
    {
      order: 15,
      id: "dpdpa_rights",
      title: "Data Rights Under DPDPA (India)",
      content:
        "Users in India have rights under the Digital Personal Data Protection Act, 2023 (DPDPA):",
      items: [
        "RIGHT TO ACCESS: Request information about the Personal Data and Health Data we hold about you.",
        "RIGHT TO CORRECTION & ERASURE: Request correction of inaccurate data or erasure of data that is no longer necessary.",
        "RIGHT TO GRIEVANCE REDRESSAL: Submit grievances regarding processing of your Personal Data to our Data Fiduciary contact at support@mybiomtrx.com. We will respond within 30 days.",
        "RIGHT TO NOMINATE: Under the DPDPA, Indian users may nominate an individual to exercise their data rights in the event of death or incapacity.",
      ],
      note: "For any DPDPA-related concerns, please contact our Grievance Officer at support@mybiomtrx.com.",
    },
    {
      order: 16,
      id: "ccpa_rights",
      title: "Your Rights Under CCPA/CPRA (California Residents)",
      content: "California residents may have the following rights:",
      items: [
        "Right to know what Personal Data we collect",
        "Right to request deletion of Personal Data",
        "Right to correct inaccurate information",
        "Right to limit certain uses of sensitive personal information where applicable",
        "Right to non-discrimination for exercising privacy rights",
      ],
      note: "myBioMtrx does not sell Personal Data for monetary consideration. To submit a request under CCPA/CPRA, please contact us at support@mybiomtrx.com. We will respond within 45 days as required by law.",
    },
    {
      order: 17,
      id: "hipaa_disclaimer",
      title: "HIPAA Disclaimer",
      content:
        "myBioMtrx is a general wellness and fitness tracking platform.\n\nPravaah Consulting Inc. is not a covered entity or business associate as defined under the Health Insurance Portability and Accountability Act (HIPAA), unless explicitly agreed through separate written agreements.\n\nThe Service is not intended to store, process, or manage Protected Health Information (PHI) regulated under HIPAA.\n\nUsers should not upload medical records, clinical diagnoses, insurance records, or other regulated healthcare information into the Service unless specifically authorized through separate agreements.",
      items: [],
    },
    {
      order: 18,
      id: "international_data_transfers",
      title: "International Data Transfers",
      content:
        "Your information may be transferred to and processed in countries outside your jurisdiction where privacy and data protection laws may differ.\n\nWhere required by law, we implement appropriate safeguards for international data transfers.\n\nBy using the Service, you acknowledge and consent to such transfers where permitted by applicable law.",
      items: [],
    },
    {
      order: 19,
      id: "do_not_track",
      title: "Do Not Track Signals",
      content:
        'Certain browsers and devices may transmit "Do Not Track" (DNT) signals. The Service does not currently respond uniformly to all DNT signals. Users may review available privacy settings on their devices and browsers.',
      items: [],
    },
    {
      order: 20,
      id: "policy_changes",
      title: "Changes to This Privacy Policy",
      content:
        "We may update this Privacy Policy periodically to reflect changes in legal requirements, technology, application features, data practices, security practices, or operational requirements.\n\nWhen material changes are made, we may provide notice through the Application, email, or other appropriate methods.\n\nContinued use of the Service after changes become effective constitutes acceptance of the updated Privacy Policy.",
      items: [],
    },
    {
      order: 21,
      id: "app_store_data_safety",
      title: "App Store & Play Store Data Safety",
      content:
        "All data transmitted between the Application and our servers is encrypted using industry-standard TLS (Transport Layer Security). Health and body composition data stored on our servers is protected using industry-standard encryption. Body composition and wellness data collected through the Service is not sold to third parties and is not used for advertising purposes.",
      items: [
        "DATA IN TRANSIT: All data transmitted between the Application and our servers is encrypted using industry-standard TLS (Transport Layer Security).",
        "DATA AT REST: Health and body composition data stored on our servers is protected using industry-standard encryption.",
        "DATA DELETION: Users may request account and data deletion within the Application via Settings → Account → Delete Account, or by contacting support@mybiomtrx.com. Deletion is processed within 30 days.",
        "PERMISSIONS – Bluetooth: Required for smart scale synchronization.",
        "PERMISSIONS – Location: If requested by the OS, it is used only for Bluetooth device discovery. We do not collect or share location history.",
        "PERMISSIONS – Storage: Used only to save exported PDF reports to your device if you choose to download them.",
        "HEALTH DATA: Body composition and wellness data collected through the Service is not sold to third parties and is not used for advertising purposes.",
      ],
    },
    {
      order: 22,
      id: "contact_us",
      title: "Contact Us",
      content:
        "If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:\n\nPravaah Consulting Inc.\nSupport Email: support@mybiomtrx.com\nApplication: myBioMtrx\nGoogle Play Listing: https://play.google.com/store/apps/details?id=com.pravaahconsulting.apps.mybiometrix",
      items: [],
    },
  ],
};

async function seed() {
  try {
    console.log("******Seeding Firestore...");
    await db
      .collection("legal_content")
      .doc("privacy_policy_mybiomtrx")
      .set(privacyPolicy, { merge: false });
    console.log("*******Privacy Policy written to Firestore successfully.");
    console.log("   Collection : legal_content");
    console.log("   Document   : privacy_policy_mybiomtrx");
    console.log(`   Sections   : ${privacyPolicy.sections.length}`);
    process.exit(0);
  } catch (error) {
    console.error("--> Seed failed:", error);
    process.exit(1);
  }
}

seed();