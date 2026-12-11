// Maniq Vigil knowledge check - corrected 26 Nov 2026 against the app's code (commit ce37b20).
// Questions 3, 5, 6, 7 and 8 were changed; 2 was softened. The rest are as written.
export const maniqVigilQuiz = [
  {
    id: 1,
    question: "An IT administrator wants to stop using manual spreadsheets to check whether remote staff have finished required cybersecurity training. Which gap does Maniq Vigil address?",
    options: [
      "Enforcing hardware security keys for VPN access",
      "Proving employee security training completion",
      "Blocking all external USB devices on remote laptops",
      "Automating OS patch deployments across home networks"
    ],
    correctIndex: 1,
    explanation: "IT teams often struggle to prove who has completed security training. Maniq Vigil tracks completion by department and keeps an audit log of training activity."
  },
  {
    id: 2,
    question: "A remote employee will be on a flight without internet and wants to keep working on their training. How does Maniq Vigil support this?",
    options: [
      "By requiring a mobile hotspot sync every 10 minutes",
      "By sending printable PDF worksheets by email",
      "By caching training packs so modules can be completed in offline mode",
      "Offline access is disabled for security compliance"
    ],
    correctIndex: 2,
    explanation: "Each module can be cached as an offline training pack. With the app already open in the browser, cached modules can be completed in offline mode."
  },
  {
    id: 3,
    question: "Which of these is one of Maniq Vigil's gamified training modules?",
    options: [
      "Firewall Rule Tuning for Branch Offices",
      "OAuth Consent Phishing & MFA Push Fatigue Defense",
      "SQL Injection Prevention for Web Developers",
      "Ransomware Recovery and Backup Restoration"
    ],
    correctIndex: 1,
    explanation: "Maniq Vigil's modules focus on remote-work threats: home network and VPN hygiene, OAuth consent phishing and MFA push fatigue, hardware security keys and clean-desk habits, and voice-cloning fraud with out-of-band verification."
  },
  {
    id: 4,
    question: "In the phishing lab, an employee receives an urgent message asking them to act quickly. Which two things does the lab train them to inspect before clicking?",
    options: [
      "IP routing tables and SSL certificate chains",
      "The real link destination and the email headers",
      "Attachment file hashes and sandbox execution logs",
      "DNS zone records and WHOIS registration dates"
    ],
    correctIndex: 1,
    explanation: "The phishing lab teaches employees to check where a link really goes and to read the email's authentication headers before interacting with a message."
  },
  {
    id: 5,
    question: "In the phishing lab, which email authentication results reveal that a simulated phishing message failed verification?",
    options: [
      "An expired TLS 1.2 handshake and an invalid cipher suite",
      "SPF soft fail, DKIM fail and DMARC reject",
      "A mismatched X-Mailer version and a non-standard SMTP port",
      "A blocked reverse DNS lookup and a blacklisted ASN"
    ],
    correctIndex: 1,
    explanation: "For a phishing message, the header panel shows SPF as SOFTFAIL, DKIM as FAIL and DMARC as REJECT (FAILED). A legitimate message passes all three."
  },
  {
    id: 6,
    question: "Which two identity providers does Maniq Vigil's SSO simulation show?",
    options: [
      "Ping Identity and OneLogin",
      "Okta and Azure AD",
      "Auth0 and Keycloak",
      "Duo Security and ForgeRock"
    ],
    correctIndex: 1,
    explanation: "The SSO screen simulates Okta (OIDC) and Azure AD (SAML 2.0) with sample data, showing settings such as just-in-time provisioning and phishing-resistant MFA."
  },
  {
    id: 7,
    question: "A message in the phishing lab comes from no-reply@sso-verify-session.com. What is the main warning sign?",
    options: [
      "The message was sent outside business hours",
      "It is a lookalike domain, not your organisation's real domain",
      "The subject line is written in capital letters",
      "The email has no attachment"
    ],
    correctIndex: 1,
    explanation: "Attackers register domains that look official, like sso-verify-session.com. Always compare the sender's domain, and the real link destination, with your organisation's actual domain."
  },
  {
    id: 8,
    question: "An organisation wants to try Maniq Vigil without sending training data to an outside server. Where are training records and audit logs kept?",
    options: [
      "In a third-party multi-tenant SaaS warehouse",
      "Only in the user's own browser, encrypted with a passphrase they set",
      "In automated daily CSV uploads to an FTP server",
      "In an external blockchain ledger"
    ],
    correctIndex: 1,
    explanation: "Maniq Vigil has no server. In demo mode it runs in memory with sample data; once you set a passphrase, your progress is saved in your browser, encrypted with a key derived from that passphrase."
  },
  {
    id: 9,
    question: "In the IT Analytics view, how is training completion organised for administrators?",
    options: [
      "By employee IP address and browser version",
      "By department, with completion percentages",
      "By time zone and login time",
      "By device operating system and antivirus status"
    ],
    correctIndex: 1,
    explanation: "The IT Analytics view (sample data) shows average completion and phishing catch rate per department, such as Engineering, Finance and Sales, alongside an audit log."
  },
  {
    id: 10,
    question: "A company has offices in Berlin, Madrid, Paris and London. Which languages does Maniq Vigil offer so each team can train in its own language?",
    options: [
      "English, Portuguese, Italian and Dutch",
      "English, Spanish, German and French",
      "English, Japanese, Korean and Mandarin",
      "English, Polish, Swedish and Arabic"
    ],
    correctIndex: 1,
    explanation: "Maniq Vigil's content is available in English, Spanish, German and French."
  }
];
