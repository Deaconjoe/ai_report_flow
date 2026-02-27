# Home Visit Report Automation System

## Overview
This system automates the creation of professional home visit reports and case notes for social workers. Simply send an email with your brief notes, and receive a formatted report back automatically.

## How It Works
1. **Send Email**: Email your brief visit notes to a designated address
2. **AI Processing**: The system uses AI to format and structure your notes into a professional report
3. **Receive Report**: Get the formatted report back via email (and optionally saved to Google Sheets)

## What You Need
- Gmail account (free)
- OpenAI API key (or free alternative like Groq)
- 15 minutes for setup

## Cost
- **Option 1 (Recommended)**: Groq API - **FREE** (60 requests/minute)
- **Option 2**: OpenAI API - ~$0.50-2/month for typical usage
- **Option 3**: Google Gemini API - **FREE** tier available

## Features
- ✅ Email-based (no app to learn)
- ✅ Automatic formatting of case notes
- ✅ Professional report structure
- ✅ Optional Google Sheets backup
- ✅ Runs automatically every 5 minutes
- ✅ Works on phone or computer

## Quick Start
See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup instructions.

## Files in This System
- `SETUP_GUIDE.md` - Step-by-step setup instructions
- `google-apps-script.js` - The automation code (runs in Google)
- `config-template.js` - Configuration file template
- `email-template.html` - Email format template
- `prompt-template.txt` - AI instruction template
- `USAGE_GUIDE.md` - How to use the system daily
