# Workflow Diagram

## Visual Overview of the System

```
┌─────────────────────────────────────────────────────────────────┐
│                    HOME VISIT REPORT AUTOMATION                  │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐
│   STEP 1     │
│  After Visit │
└──────┬───────┘
       │
       │ Jot down brief notes
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│  STEP 2: Send Email                                       │
│  ┌────────────────────────────────────────────────────┐  │
│  │ To: your-email@gmail.com                           │  │
│  │ Subject: Home Visit Report                         │  │
│  │                                                     │  │
│  │ Client: John Doe                                   │  │
│  │ Date: Today                                        │  │
│  │ Location: Client's home                            │  │
│  │                                                     │  │
│  │ Visit Notes:                                       │  │
│  │ - Met with client                                  │  │
│  │ - Discussed progress                               │  │
│  │ - No concerns                                      │  │
│  │ - Next visit scheduled                             │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────┬───────────────────────────────────┘
                       │
                       │ Email sent
                       │
                       ▼
┌──────────────────────────────────────────────────────────┐
│  STEP 3: Automatic Processing (Every 5 Minutes)          │
│                                                           │
│  ┌─────────────────────────────────────────────┐         │
│  │  Google Apps Script (Running in Cloud)      │         │
│  │                                              │         │
│  │  1. Check for new emails                    │         │
│  │     ↓                                        │         │
│  │  2. Find "Home Visit Report" emails         │         │
│  │     ↓                                        │         │
│  │  3. Extract your notes                      │         │
│  │     ↓                                        │         │
│  │  4. Send to AI (Groq/OpenAI/Gemini)        │         │
│  │     ↓                                        │         │
│  │  5. Receive formatted report                │         │
│  │     ↓                                        │         │
│  │  6. Email report back to you                │         │
│  │     ↓                                        │         │
│  │  7. Save to Google Sheets (optional)        │         │
│  │     ↓                                        │         │
│  │  8. Mark email as read                      │         │
│  └─────────────────────────────────────────────┘         │
└──────────────────────┬───────────────────────────────────┘
                       │
                       │ 5-10 minutes later
                       │
                       ▼
┌──────────────────────────────────────────────────────────┐
│  STEP 4: Receive Formatted Report                        │
│  ┌────────────────────────────────────────────────────┐  │
│  │ 📧 New Email: "Re: Home Visit Report"             │  │
│  │                                                     │  │
│  │ ┌─────────────────────────────────────────────┐   │  │
│  │ │  HOME VISIT REPORT                          │   │  │
│  │ │                                              │   │  │
│  │ │  CLIENT INFORMATION                         │   │  │
│  │ │  Client Name: John Doe                      │   │  │
│  │ │  Date: [Today's Date]                       │   │  │
│  │ │  Location: Client's home                    │   │  │
│  │ │                                              │   │  │
│  │ │  PURPOSE OF VISIT                           │   │  │
│  │ │  [Professional description...]              │   │  │
│  │ │                                              │   │  │
│  │ │  OBSERVATIONS AND DISCUSSION                │   │  │
│  │ │  [Detailed observations...]                 │   │  │
│  │ │                                              │   │  │
│  │ │  PROGRESS TOWARD GOALS                      │   │  │
│  │ │  [Progress assessment...]                   │   │  │
│  │ │                                              │   │  │
│  │ │  RECOMMENDATIONS AND NEXT STEPS             │   │  │
│  │ │  [Recommendations...]                       │   │  │
│  │ │                                              │   │  │
│  │ │  SOCIAL WORKER ANALYSIS                     │   │  │
│  │ │  [Professional analysis...]                 │   │  │
│  │ └─────────────────────────────────────────────┘   │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────┬───────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────┐
│  STEP 5: Use Your Report                                 │
│                                                           │
│  ✓ Copy/paste into case management system                │
│  ✓ Save email for records                                │
│  ✓ Access from Google Sheets backup (if enabled)         │
│  ✓ Print if needed                                       │
└───────────────────────────────────────────────────────────┘
```

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         YOUR DEVICES                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Phone   │  │  Laptop  │  │  Tablet  │  │  Desktop │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │             │          │
│       └─────────────┴──────────────┴─────────────┘          │
│                          │                                   │
└──────────────────────────┼───────────────────────────────────┘
                           │
                           │ Internet
                           │
┌──────────────────────────▼───────────────────────────────────┐
│                      GOOGLE CLOUD                            │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  Gmail                                                  │  │
│  │  • Receives your emails                                │  │
│  │  • Sends formatted reports back                        │  │
│  └────────────────────────────────────────────────────────┘  │
│                           │                                   │
│                           ▼                                   │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  Google Apps Script (Automation Engine)                │  │
│  │  • Runs every 5 minutes                                │  │
│  │  • Processes emails automatically                      │  │
│  │  • Manages workflow                                    │  │
│  └────────────────────────────────────────────────────────┘  │
│                           │                                   │
│                           ▼                                   │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  Google Sheets (Optional Backup)                       │  │
│  │  • Stores all reports                                  │  │
│  │  • Searchable archive                                  │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────┬───────────────────────────────────┘
                           │
                           │ API Call (HTTPS)
                           │
┌──────────────────────────▼───────────────────────────────────┐
│                    AI PROVIDER                               │
│                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │    Groq     │  │   OpenAI    │  │   Gemini    │          │
│  │   (FREE)    │  │   ($0.50)   │  │   (FREE)    │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│                                                               │
│  • Receives your brief notes                                 │
│  • Generates professional report                             │
│  • Returns formatted text                                    │
└───────────────────────────────────────────────────────────────┘
```

---

## Data Flow

```
Your Brief Notes
      │
      │ (Plain text email)
      ▼
┌─────────────┐
│   Gmail     │ ← Email stored securely
└──────┬──────┘
       │
       │ (Checked every 5 min)
       ▼
┌─────────────────┐
│ Google Apps     │ ← Script extracts notes
│ Script          │
└──────┬──────────┘
       │
       │ (API request via HTTPS)
       ▼
┌─────────────────┐
│ AI Provider     │ ← Processes and formats
│ (Groq/OpenAI)   │
└──────┬──────────┘
       │
       │ (Formatted report returned)
       ▼
┌─────────────────┐
│ Google Apps     │ ← Receives formatted report
│ Script          │
└──────┬──────────┘
       │
       ├──────────────────┬─────────────────┐
       │                  │                 │
       ▼                  ▼                 ▼
┌─────────────┐  ┌──────────────┐  ┌──────────────┐
│   Gmail     │  │ Google Sheets│  │  Mark Read   │
│ (Send back) │  │  (Backup)    │  │              │
└─────────────┘  └──────────────┘  └──────────────┘
       │
       │ (Email notification)
       ▼
┌─────────────────┐
│  You receive    │
│  formatted      │
│  report!        │
└─────────────────┘
```

---

## Timeline Example

```
2:00 PM  │ You finish home visit
         │
2:05 PM  │ You send email with brief notes
         │
         │ ⏰ System checks every 5 minutes
         │
2:10 PM  │ ✓ Script finds your email
         │ ✓ Extracts notes
         │ ✓ Sends to AI (2 seconds)
         │ ✓ AI generates report (3-5 seconds)
         │ ✓ Script sends email back
         │ ✓ Saves to Sheets (if enabled)
         │
2:11 PM  │ 📧 You receive formatted report!
         │
2:15 PM  │ You copy report to case management system
         │
         │ ✅ Done! Total time: 10 minutes
```

---

## Security Layers

```
┌───────────────────────────────────────────────────────────┐
│  Layer 1: Device Security                                 │
│  • Password/biometric lock                                │
│  • Device encryption                                      │
│  • Antivirus software                                     │
└─────────────────────┬─────────────────────────────────────┘
                      │
                      ▼
┌───────────────────────────────────────────────────────────┐
│  Layer 2: Account Security                                │
│  • Strong password                                        │
│  • Two-factor authentication                              │
│  • Google account security                                │
└─────────────────────┬─────────────────────────────────────┘
                      │
                      ▼
┌───────────────────────────────────────────────────────────┐
│  Layer 3: Transmission Security                           │
│  • HTTPS/TLS encryption                                   │
│  • Encrypted API calls                                    │
│  • Secure email transmission                              │
└─────────────────────┬─────────────────────────────────────┘
                      │
                      ▼
┌───────────────────────────────────────────────────────────┐
│  Layer 4: Storage Security                                │
│  • Google's data centers                                  │
│  • Encrypted at rest                                      │
│  • Access controls                                        │
└─────────────────────┬─────────────────────────────────────┘
                      │
                      ▼
┌───────────────────────────────────────────────────────────┐
│  Layer 5: Access Control                                  │
│  • Only you can access your script                        │
│  • Only you can access your emails                        │
│  • Only you can access your sheets                        │
└───────────────────────────────────────────────────────────┘
```

---

## Cost Breakdown

```
┌─────────────────────────────────────────────────────────┐
│  OPTION 1: FREE (Recommended)                           │
├─────────────────────────────────────────────────────────┤
│  • Gmail: FREE                                          │
│  • Google Apps Script: FREE                             │
│  • Google Sheets: FREE                                  │
│  • Groq AI: FREE (60 requests/min)                      │
│  ─────────────────────────────────────────────────────  │
│  TOTAL: $0/month                                        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  OPTION 2: Low Cost                                     │
├─────────────────────────────────────────────────────────┤
│  • Gmail: FREE                                          │
│  • Google Apps Script: FREE                             │
│  • Google Sheets: FREE                                  │
│  • OpenAI API: ~$0.50-2/month                           │
│  ─────────────────────────────────────────────────────  │
│  TOTAL: ~$0.50-2/month                                  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  TYPICAL USAGE                                          │
├─────────────────────────────────────────────────────────┤
│  • 5 reports per week                                   │
│  • 20 reports per month                                 │
│  • Well within all free tiers                           │
│  • No overage charges with Groq                         │
└─────────────────────────────────────────────────────────┘
```

---

## Comparison: Before vs After

```
BEFORE (Manual Process)
─────────────────────────────────────────────────────
1. Complete home visit                    (1 hour)
2. Return to office                       (30 min)
3. Open case management system            (2 min)
4. Type full report from notes            (30-45 min)
5. Format and proofread                   (10 min)
6. Save and file                          (5 min)
─────────────────────────────────────────────────────
TOTAL TIME: ~2.5 hours per report


AFTER (Automated Process)
─────────────────────────────────────────────────────
1. Complete home visit                    (1 hour)
2. Send email with brief notes            (5 min)
3. Wait for formatted report              (5-10 min)
4. Copy to case management system         (2 min)
─────────────────────────────────────────────────────
TOTAL TIME: ~1 hour 15 min per report

TIME SAVED: ~1 hour 15 minutes per report
           ~5 hours per week (if 4 reports)
           ~20 hours per month
           ~240 hours per year
```

---

## Mobile Workflow

```
┌─────────────────────────────────────────────────────┐
│  Using Your Phone                                   │
└─────────────────────────────────────────────────────┘

During/After Visit:
┌──────────────┐
│ 1. Open      │
│    Notes App │  ← Jot quick notes
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ 2. Open      │
│    Gmail App │  ← Compose email
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ 3. Copy/Paste│
│    Notes     │  ← Paste into email
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ 4. Send      │
│    Email     │  ← Send to yourself
└──────┬───────┘
       │
       │ Wait 5-10 minutes
       │
       ▼
┌──────────────┐
│ 5. Check     │
│    Inbox     │  ← Receive report
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ 6. Review    │
│    Report    │  ← Read on phone
└──────────────┘

✓ Can do entire workflow from phone!
✓ No need to return to office first
✓ Report ready before you finish driving
```

---

## Troubleshooting Flow

```
No Report Received?
       │
       ▼
┌──────────────────┐
│ Wait 10 minutes  │ ─── Still nothing? ──┐
└──────────────────┘                       │
                                           ▼
                                    ┌──────────────┐
                                    │ Check Spam   │
                                    └──────┬───────┘
                                           │
                                    Found? │ Not found?
                                           │
                        ┌──────────────────┼──────────────────┐
                        ▼                                     ▼
                ┌───────────────┐                  ┌──────────────────┐
                │ Mark Not Spam │                  │ Check Subject    │
                └───────────────┘                  │ Line Matches     │
                                                   └────────┬─────────┘
                                                            │
                                                     Matches? │ Doesn't match?
                                                            │
                                        ┌───────────────────┼────────────────┐
                                        ▼                                    ▼
                                ┌───────────────┐                  ┌─────────────┐
                                │ Check Email   │                  │ Fix Subject │
                                │ Address       │                  │ and Resend  │
                                └───────┬───────┘                  └─────────────┘
                                        │
                                 Correct? │ Wrong?
                                        │
                        ┌───────────────┼───────────────┐
                        ▼                               ▼
                ┌───────────────┐              ┌────────────────┐
                │ Check Script  │              │ Update CONFIG  │
                │ Logs          │              │ email address  │
                └───────┬───────┘              └────────────────┘
                        │
                        ▼
                ┌───────────────┐
                │ See error?    │
                │ Fix and retry │
                └───────────────┘
```
