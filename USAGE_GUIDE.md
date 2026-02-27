# Usage Guide - Home Visit Report Automation

## Daily Workflow

### Step 1: After Your Home Visit
After completing a home visit, jot down your notes on your phone or computer. Keep them brief - the AI will expand them into a full report.

### Step 2: Send Email
1. Open Gmail (or your email app)
2. Compose new email
3. **To**: Your own email address (the one you configured)
4. **Subject**: `Home Visit Report` (must match exactly)
5. **Body**: Write your brief notes

### Step 3: Wait for Report
- The system checks every 5 minutes
- You'll receive a formatted report within 5-10 minutes
- Check your inbox for the reply

### Step 4: Review and Use
- Review the generated report
- Copy/paste into your case management system
- Or save the email for your records
- If using Google Sheets backup, it's automatically saved

---

## Email Format Examples

### Example 1: Basic Home Visit

**Subject**: Home Visit Report

**Body**:
```
Client: Jane Smith
Date: March 15, 2024
Location: Client's home, 123 Main St

Visit Notes:
- Arrived at 2pm, client was expecting me
- Home was clean and organized
- Client reported feeling less anxious this week
- Discussed coping strategies we covered last time
- Client is using the breathing exercises daily
- No safety concerns observed
- Client's children were at school
- Next appointment scheduled for March 22
```

### Example 2: School Visit (Child Case)

**Subject**: Home Visit Report

**Body**:
```
Client: Tommy Johnson (age 8)
Date: March 15, 2024
Location: Lincoln Elementary School
Meeting with: Teacher Ms. Davis and school counselor

Visit Notes:
- Met to discuss Tommy's recent behavioral improvements
- Teacher reports he's more focused in class
- Completing homework regularly now
- Making friends, less isolated during recess
- Still needs support with emotional regulation
- Recommended continued counseling sessions
- Parents are engaged and supportive
- Follow-up meeting in 2 weeks
```

### Example 3: Crisis Visit

**Subject**: Home Visit Report

**Body**:
```
Client: Robert Martinez
Date: March 15, 2024
Location: Client's apartment
Type: Emergency/Crisis visit

Visit Notes:
- Responded to crisis call at 4pm
- Client was in distress but safe
- No immediate danger to self or others
- Discussed triggering event (job loss)
- Connected client with emergency resources
- Provided crisis hotline numbers
- Family member (sister) present and supportive
- Safety plan reviewed and updated
- Follow-up visit scheduled for tomorrow
- Supervisor notified
```

---

## Tips for Better Reports

### ✅ DO Include:
- Client name and date
- Location of visit
- Key observations
- What was discussed
- Client's responses and engagement
- Any concerns or red flags
- Next steps and follow-up plans
- Who else was present

### ❌ DON'T Worry About:
- Perfect grammar or formatting
- Complete sentences
- Professional language
- Report structure
- Detailed analysis

The AI handles all of that for you!

---

## Using from Your Phone

### iPhone/Android
1. Open Gmail app
2. Tap compose (✏️)
3. Type your notes
4. Send to yourself
5. Check inbox in 5-10 minutes

### Voice-to-Text
You can dictate your notes:
1. Use voice-to-text on your phone
2. Speak your observations
3. Quick edit for names/dates
4. Send email

---

## Google Sheets Backup (Optional)

If you enabled Google Sheets backup:

### Accessing Your Reports
1. Go to your "Home Visit Reports" spreadsheet
2. All reports are automatically saved
3. Columns: Date, Client, Visit Type, Report, Original Notes

### Benefits
- Searchable archive of all reports
- Easy to find past visits
- Can export to Excel if needed
- Backup in case emails are deleted

### Filtering and Sorting
- Click Data → Create a filter
- Sort by date, client name, etc.
- Search using Ctrl+F (Cmd+F on Mac)

---

## Troubleshooting

### Not Receiving Reports?

**Check 1: Email Subject**
- Must be exactly: `Home Visit Report`
- Case doesn't matter: "home visit report" works too
- But spelling must be exact

**Check 2: Sent from Correct Email**
- Must send from the email you configured
- Check CONFIG.TRIGGER_EMAIL in your script

**Check 3: Wait Time**
- System checks every 5 minutes
- Wait at least 10 minutes before troubleshooting

**Check 4: Check Spam Folder**
- Sometimes replies go to spam
- Mark as "Not Spam" if found there

**Check 5: View Script Logs**
1. Go to https://script.google.com
2. Open your project
3. Click "Executions" (left sidebar)
4. Look for errors

### Report Quality Issues

**Too Brief?**
- Provide more details in your notes
- Include specific observations
- Mention what was discussed

**Wrong Format?**
- Edit the PROMPT_TEMPLATE in the script
- Specify the exact sections you want

**Missing Information?**
- Make sure you include it in your notes
- AI can only work with what you provide

### API Errors

**"API Key Invalid"**
- Check your API key is correct
- Make sure it's for the right provider
- Test key at provider's website

**"Rate Limit Exceeded"**
- Groq: 60 requests/minute (should be plenty)
- OpenAI: Check your usage limits
- Wait a few minutes and try again

**"Model Not Found"**
- Check CONFIG.MODELS in script
- Update to current model names
- See provider's documentation

---

## Customization

### Change Report Format
Edit `PROMPT_TEMPLATE` in the script to change:
- Which sections to include
- Level of detail
- Professional tone
- Specific requirements for your agency

### Change Email Design
Edit `EMAIL_TEMPLATE` in the script to change:
- Colors and styling
- Header/footer text
- Layout

### Change Check Frequency
Default is every 5 minutes. To change:
1. Go to Google Apps Script
2. Click clock icon (⏰)
3. Delete existing trigger
4. Edit `setupTrigger()` function
5. Change `.everyMinutes(5)` to desired frequency
6. Run `setupTrigger()` again

---

## Privacy and Security

### Your Data
- ✅ Emails processed by Google Apps Script (secure)
- ✅ API calls use HTTPS encryption
- ✅ Only you can access your script and data
- ✅ Emails can be deleted after processing

### Best Practices
- 🔒 Never share your API key
- 🔒 Use strong password for Google account
- 🔒 Enable 2-factor authentication
- 🔒 Don't include highly sensitive info in emails
- 🔒 Follow your agency's data policies

### Compliance
- Check with your agency about using AI tools
- Ensure compliance with HIPAA/privacy laws
- Don't include full SSN or highly sensitive data
- Use client initials if required by policy

---

## Weekly Maintenance

### Check Your Usage
- **Groq**: Free, no need to check
- **OpenAI**: Check usage at platform.openai.com
- **Gemini**: Check quota at console.cloud.google.com

### Review Logs
Once a week, check for errors:
1. Go to Google Apps Script
2. Click "Executions"
3. Look for failed runs

### Backup Your Spreadsheet
If using Google Sheets:
1. File → Download → Excel or CSV
2. Save to secure location
3. Do this monthly

---

## FAQ

**Q: Can I use this for multiple clients in one email?**
A: Yes! Just separate each client with clear headers in your notes.

**Q: Can I forward emails to trigger the system?**
A: No, must send from your configured email address.

**Q: Can I use a different email subject for different report types?**
A: Yes, but you'll need to modify the script or create multiple versions.

**Q: How long are reports stored?**
A: Gmail: Forever (unless you delete). Sheets: Forever (unless you delete).

**Q: Can my supervisor access the reports?**
A: Only if you share your Google Sheet or forward the emails.

**Q: Does this work offline?**
A: No, requires internet connection to process.

**Q: Can I use this on multiple devices?**
A: Yes! Works from any device with email access.

**Q: What if I make a typo in my notes?**
A: The AI usually corrects minor typos. For major errors, send a new email.

**Q: Can I edit reports after receiving them?**
A: Yes, copy the report and edit in your word processor or case management system.

---

## Getting Help

### Script Issues
1. Check the logs in Google Apps Script
2. Run `testConfiguration()` function
3. Review SETUP_GUIDE.md

### AI Issues
1. Test your API key at provider's website
2. Check you have credits/quota remaining
3. Try a different AI provider

### Email Issues
1. Check spam folder
2. Verify email address in CONFIG
3. Verify subject line matches exactly

---

## Cost Tracking

### Free Option (Groq)
- 60 requests per minute
- ~1,800 reports per month
- $0 cost

### Paid Options
- **OpenAI**: ~$0.50-2/month for typical use
- **Gemini**: Free tier usually sufficient

### Typical Usage
- 5 reports/week = 20/month
- Well within all free tiers
- Costs only if you exceed limits

---

## Next Steps

1. ✅ Complete setup (see SETUP_GUIDE.md)
2. ✅ Send test email
3. ✅ Verify you receive report
4. ✅ Customize if needed
5. ✅ Start using in daily workflow

**Questions?** Review the SETUP_GUIDE.md or check script logs for errors.
