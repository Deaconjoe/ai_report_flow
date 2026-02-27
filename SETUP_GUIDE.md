# Setup Guide - Home Visit Report Automation

## Prerequisites
- Gmail account
- 15 minutes of time
- Basic computer skills (copy/paste)

---

## Step 1: Choose Your AI Provider (FREE Option Recommended)

### Option A: Groq (RECOMMENDED - FREE & FAST)
1. Go to https://console.groq.com
2. Sign up with Google or email (free)
3. Click "API Keys" in left menu
4. Click "Create API Key"
5. Copy the key (starts with `gsk_...`)
6. **Cost**: FREE (60 requests/minute)

### Option B: OpenAI (Paid but Popular)
1. Go to https://platform.openai.com
2. Sign up and add payment method
3. Go to API Keys section
4. Create new key
5. **Cost**: ~$0.50-2/month

### Option C: Google Gemini (FREE Tier)
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Create API key
4. **Cost**: FREE tier available

---

## Step 2: Set Up Google Apps Script

### 2.1 Create New Project
1. Go to https://script.google.com
2. Click "New Project"
3. Name it "Home Visit Report Automation"

### 2.2 Copy the Code
1. Delete any default code in the editor
2. Open the file `google-apps-script.js` from this folder
3. Copy ALL the code
4. Paste it into the Google Apps Script editor
5. Click the save icon (💾)

### 2.3 Configure Your Settings
At the top of the script, you'll see a configuration section. Update these values:

```javascript
const CONFIG = {
  // Your email address
  TRIGGER_EMAIL: 'your-email@gmail.com',
  
  // Subject line to look for
  TRIGGER_SUBJECT: 'Home Visit Report',
  
  // Your AI API key (from Step 1)
  API_KEY: 'paste-your-api-key-here',
  
  // Which AI to use: 'groq', 'openai', or 'gemini'
  AI_PROVIDER: 'groq',
  
  // Optional: Google Sheet ID for backup (leave empty if not using)
  SHEET_ID: ''
};
```

**Example:**
```javascript
const CONFIG = {
  TRIGGER_EMAIL: 'john.smith@gmail.com',
  TRIGGER_SUBJECT: 'Home Visit Report',
  API_KEY: 'gsk_abc123xyz...',
  AI_PROVIDER: 'groq',
  SHEET_ID: ''
};
```

---

## Step 3: Set Up Permissions

### 3.1 First Run
1. Click the "Run" button (▶️) at the top
2. Select function: `setupTrigger`
3. Click "Run"
4. You'll see "Authorization required" - click "Review Permissions"
5. Choose your Google account
6. Click "Advanced" → "Go to Home Visit Report Automation (unsafe)"
7. Click "Allow"

### 3.2 Verify Trigger
1. Click the clock icon (⏰) on the left sidebar
2. You should see a trigger running every 5 minutes
3. If not, run `setupTrigger` again

---

## Step 4: Optional - Set Up Google Sheets Backup

If you want reports automatically saved to a spreadsheet:

### 4.1 Create Spreadsheet
1. Go to https://sheets.google.com
2. Create new spreadsheet
3. Name it "Home Visit Reports"
4. Add these column headers in row 1:
   - A1: Date
   - B1: Client Name
   - C1: Visit Type
   - D1: Report
   - E1: Analysis

### 4.2 Get Sheet ID
1. Look at the URL: `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`
2. Copy the SHEET_ID part
3. Paste it in the CONFIG section of your script:
   ```javascript
   SHEET_ID: 'paste-sheet-id-here'
   ```
4. Save the script

---

## Step 5: Test the System

### 5.1 Send Test Email
1. Open Gmail
2. Compose new email
3. **To**: Your own email address
4. **Subject**: `Home Visit Report` (or whatever you set in CONFIG)
5. **Body**: Write a brief test note:
   ```
   Client: John Doe
   Date: Today
   Location: Client's home
   
   Visit Notes:
   - Met with client at home
   - Discussed progress on goals
   - Client reported feeling better
   - Home environment clean and safe
   - Next visit scheduled for next week
   ```
6. Send the email

### 5.2 Wait for Response
- The system checks every 5 minutes
- You should receive a formatted report within 5-10 minutes
- Check your inbox for the reply

### 5.3 Troubleshooting
If you don't receive a response after 10 minutes:

1. **Check Script Logs**:
   - Go to Google Apps Script
   - Click "Executions" (left sidebar)
   - Look for errors

2. **Common Issues**:
   - Wrong email address in CONFIG
   - Wrong subject line
   - API key not working (test at provider's website)
   - Permissions not granted

3. **Manual Test**:
   - In Google Apps Script, select function `processHomeVisitEmails`
   - Click Run
   - Check logs for errors

---

## Step 6: Customize (Optional)

### Change Report Format
Edit the `PROMPT_TEMPLATE` in the script to change how reports are formatted.

### Change Email Template
Edit the `EMAIL_TEMPLATE` in the script to change how response emails look.

### Change Check Frequency
1. In Google Apps Script, click clock icon (⏰)
2. Delete existing trigger
3. Run `setupTrigger` again
4. Or manually create trigger with different frequency

---

## Security Notes

- ✅ Your API key is stored securely in Google Apps Script
- ✅ Only you can access your script
- ✅ Emails are processed and deleted from Gmail
- ✅ No data is shared with third parties
- ⚠️ Never share your API key with anyone
- ⚠️ Never commit API keys to public repositories

---

## Need Help?

### Check Logs
1. Go to Google Apps Script
2. Click "Executions" (left sidebar)
3. Look for error messages

### Test API Key
- **Groq**: https://console.groq.com/playground
- **OpenAI**: https://platform.openai.com/playground
- **Gemini**: https://makersuite.google.com

### Common Questions
See [USAGE_GUIDE.md](USAGE_GUIDE.md) for daily usage tips and FAQ.

---

## Next Steps
Once setup is complete, see [USAGE_GUIDE.md](USAGE_GUIDE.md) for how to use the system in your daily workflow.
