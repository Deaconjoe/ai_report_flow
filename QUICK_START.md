# Quick Start - 5 Minutes to Your First Report

## What You'll Do
1. Get a free API key (2 minutes)
2. Copy code to Google Apps Script (2 minutes)
3. Send test email (1 minute)

---

## Step 1: Get Free API Key (Groq - Recommended)

1. Go to: **https://console.groq.com**
2. Click "Sign Up" (use Google account for fastest signup)
3. Click "API Keys" in left menu
4. Click "Create API Key"
5. **Copy the key** (starts with `gsk_...`)

✅ **Done!** This is completely free.

---

## Step 2: Set Up Google Apps Script

### 2.1 Create Project
1. Go to: **https://script.google.com**
2. Click "New Project"
3. Name it: "Home Visit Reports"

### 2.2 Add the Code
1. Open file: `google-apps-script.js` (in this folder)
2. **Select All** (Ctrl+A / Cmd+A)
3. **Copy** (Ctrl+C / Cmd+C)
4. Go back to Google Apps Script
5. Delete the default code
6. **Paste** (Ctrl+V / Cmd+V)

### 2.3 Configure (3 things to change)
Find this section at the top of the code:

```javascript
const CONFIG = {
  TRIGGER_EMAIL: 'your-email@gmail.com',        // ← Change this
  TRIGGER_SUBJECT: 'Home Visit Report',
  API_KEY: 'paste-your-api-key-here',           // ← Change this
  AI_PROVIDER: 'groq',                          // ← Already correct
  SHEET_ID: ''
};
```

**Change:**
1. `TRIGGER_EMAIL` → Your Gmail address
2. `API_KEY` → Paste the Groq key you copied

**Example:**
```javascript
const CONFIG = {
  TRIGGER_EMAIL: 'john.smith@gmail.com',
  TRIGGER_SUBJECT: 'Home Visit Report',
  API_KEY: 'gsk_abc123xyz789...',
  AI_PROVIDER: 'groq',
  SHEET_ID: ''
};
```

### 2.4 Save
Click the **Save** icon (💾) at the top

---

## Step 3: Set Up Permissions

1. Click **Run** button (▶️) at top
2. Select function: **`setupTrigger`**
3. Click **Run**
4. Click "Review Permissions"
5. Choose your Google account
6. Click "Advanced" → "Go to Home Visit Reports (unsafe)"
7. Click "Allow"

✅ **Done!** The system is now running automatically.

---

## Step 4: Send Test Email

1. Open **Gmail**
2. Click **Compose**
3. **To**: Your own email
4. **Subject**: `Home Visit Report`
5. **Body**: Copy this example:

```
Client: Test Client
Date: Today
Location: Test location

Visit Notes:
- This is a test of the automated report system
- Met with client to discuss progress
- Client is engaged and cooperative
- No concerns at this time
- Next visit scheduled for next week
```

6. Click **Send**

---

## Step 5: Wait for Report

- System checks every 5 minutes
- You'll receive a formatted report within **5-10 minutes**
- Check your **inbox** for the reply

---

## ✅ Success!

If you received a formatted report, you're all set! 

**Next Steps:**
- Read [USAGE_GUIDE.md](USAGE_GUIDE.md) for daily usage tips
- Customize the report format if needed
- Set up Google Sheets backup (optional)

---

## ❌ Troubleshooting

### No email after 10 minutes?

**Check 1:** Did you use the exact subject line?
- Must be: `Home Visit Report`

**Check 2:** Did you send from the correct email?
- Must match `TRIGGER_EMAIL` in your config

**Check 3:** Check spam folder
- Sometimes replies go to spam

**Check 4:** View logs
1. Go to Google Apps Script
2. Click "Executions" (left sidebar)
3. Look for errors

**Check 5:** Test your API key
- Go to: https://console.groq.com/playground
- Try sending a test message
- If it doesn't work, create a new API key

### Still stuck?
Run the test function:
1. In Google Apps Script
2. Select function: `testConfiguration`
3. Click Run
4. Check logs for error messages

---

## What's Next?

### Daily Use
Just send emails with subject "Home Visit Report" and your notes. That's it!

### Optional Enhancements
- **Google Sheets Backup**: See [SETUP_GUIDE.md](SETUP_GUIDE.md) Step 4
- **Custom Report Format**: Edit `PROMPT_TEMPLATE` in the script
- **Different Email Design**: Edit `EMAIL_TEMPLATE` in the script

### Full Documentation
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [USAGE_GUIDE.md](USAGE_GUIDE.md) - Daily usage and tips
- [README.md](README.md) - System overview

---

## Cost: $0 per month

Using Groq (recommended) is completely free:
- 60 requests per minute
- ~1,800 reports per month
- No credit card required

---

## Support

**Need help?**
1. Check [USAGE_GUIDE.md](USAGE_GUIDE.md) FAQ section
2. Review script logs in Google Apps Script
3. Test your API key at provider's website

**Privacy:**
- Your data stays in your Google account
- No third-party access
- Secure API connections
- You control everything
