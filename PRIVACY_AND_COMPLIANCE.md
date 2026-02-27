# Privacy and Compliance Guide

## Important Considerations for Social Workers

Before using this automation system, review these privacy and compliance considerations.

---

## HIPAA Compliance

### Is This System HIPAA Compliant?

**Short Answer:** It depends on your implementation and agency policies.

**Key Considerations:**

1. **Email Transmission**
   - Gmail uses encryption (TLS) for email transmission
   - Emails are stored on Google servers
   - Google Workspace can be HIPAA compliant with proper Business Associate Agreement (BAA)
   - Personal Gmail accounts are NOT HIPAA compliant

2. **AI Processing**
   - **Groq**: Check their privacy policy and BAA availability
   - **OpenAI**: Offers BAA for enterprise customers, not for API usage
   - **Google Gemini**: Can be HIPAA compliant through Google Cloud with BAA

3. **Data Storage**
   - Google Apps Script runs on Google infrastructure
   - Google Sheets storage follows Google's security policies
   - Data is stored in your personal Google account

### Recommendations for HIPAA Compliance

**Option 1: De-identify Information**
- Use client initials instead of full names
- Use client ID numbers instead of names
- Remove specific addresses
- Avoid including dates of birth, SSN, or other PHI

**Example:**
```
Client: Client #12345 (Initials: M.R.)
Date: March 15, 2024
Location: Client's residence

Visit Notes:
[Your observations without identifying details]
```

**Option 2: Use Compliant Services**
- Google Workspace with BAA (not personal Gmail)
- Azure OpenAI with BAA
- Self-hosted solutions

**Option 3: Agency Approval**
- Get written approval from your agency
- Follow agency's data security policies
- Document your compliance measures

---

## Data Privacy Best Practices

### What to Include
✅ Client initials or ID numbers
✅ General observations
✅ Professional assessments
✅ Service information

### What to AVOID
❌ Full names (use initials)
❌ Social Security Numbers
❌ Specific addresses (use "client's home")
❌ Phone numbers
❌ Dates of birth
❌ Medical record numbers
❌ Highly sensitive diagnoses

---

## Security Measures

### Built-In Security

1. **Google Apps Script**
   - Runs in your Google account
   - Only you have access
   - Encrypted connections (HTTPS)

2. **API Communications**
   - All API calls use HTTPS encryption
   - API keys stored securely in script
   - No data stored on third-party servers (beyond processing)

3. **Email Security**
   - Gmail uses TLS encryption
   - Two-factor authentication recommended
   - Email can be deleted after processing

### Additional Security Steps

**Enable Two-Factor Authentication**
1. Go to myaccount.google.com/security
2. Enable 2-Step Verification
3. Use authenticator app (not SMS)

**Use Strong Passwords**
- Minimum 12 characters
- Mix of letters, numbers, symbols
- Unique password for Google account

**Regular Security Checks**
1. Review account activity monthly
2. Check authorized apps
3. Update passwords quarterly

**Secure Your Devices**
- Use device passwords/biometrics
- Enable device encryption
- Keep software updated
- Use antivirus software

---

## Agency Policies

### Before Using This System

**Check with Your Agency:**
1. ✅ Are you allowed to use AI tools?
2. ✅ What are the data security requirements?
3. ✅ Do you need approval for new tools?
4. ✅ What are the documentation standards?
5. ✅ Are there approved AI vendors?

**Get Written Approval:**
- Document your request
- Explain the system and security measures
- Get supervisor/IT approval in writing
- Keep approval documentation

**Follow Agency Protocols:**
- Use only approved email accounts
- Follow data retention policies
- Report any security incidents
- Comply with audit requirements

---

## Data Retention

### Email Retention
- Decide how long to keep emails
- Set up automatic deletion if required
- Follow agency retention policies

### Google Sheets Retention
- Regularly archive old reports
- Delete records per agency policy
- Export and secure backup if needed

### Script Logs
- Google Apps Script keeps execution logs
- Logs automatically expire after a period
- No client data stored in logs

---

## What Data is Shared?

### With Google
- ✅ Email content (stored in Gmail)
- ✅ Script code (stored in Apps Script)
- ✅ Sheet data (if using Sheets backup)

### With AI Provider (Groq/OpenAI/Gemini)
- ✅ Your visit notes (sent for processing)
- ✅ Generated reports (returned to you)
- ❌ Data is NOT used for training (per most AI providers' policies)
- ❌ Data is NOT stored long-term (processed and discarded)

### Not Shared
- ❌ No data shared with other users
- ❌ No data sold to third parties
- ❌ No public access to your data

---

## Incident Response

### If You Suspect a Security Breach

**Immediate Steps:**
1. Stop using the system
2. Change your Google password
3. Revoke API keys
4. Notify your supervisor
5. Document the incident

**Investigation:**
1. Check Google account activity
2. Review Apps Script execution logs
3. Check for unauthorized access
4. Review recent emails

**Reporting:**
1. Follow agency incident reporting procedures
2. Notify IT department
3. Document timeline and actions taken
4. Preserve evidence

---

## Compliance Checklist

Before using this system, complete this checklist:

### Technical Security
- [ ] Two-factor authentication enabled
- [ ] Strong, unique password set
- [ ] Device security enabled
- [ ] Antivirus software active
- [ ] Software/OS up to date

### Agency Compliance
- [ ] Supervisor approval obtained
- [ ] IT department notified/approved
- [ ] Agency policies reviewed
- [ ] Compliance officer consulted (if applicable)
- [ ] Documentation requirements understood

### Data Protection
- [ ] Decision made on using full names vs. initials
- [ ] PHI handling procedures understood
- [ ] Data retention policy established
- [ ] Backup procedures defined
- [ ] Deletion procedures defined

### AI Provider
- [ ] Privacy policy reviewed
- [ ] Terms of service accepted
- [ ] Data usage policy understood
- [ ] BAA obtained (if required)
- [ ] Approved by agency (if required)

---

## State-Specific Regulations

### Check Your State Requirements

Different states have different regulations:
- Some require specific consent for AI use
- Some have stricter data protection laws
- Some require specific security measures

**Resources:**
- Your state's social work licensing board
- Your state's data privacy laws
- Your agency's legal department

---

## Client Consent

### Should You Tell Clients?

**Consider:**
- Agency policy on AI tool disclosure
- Ethical obligations for transparency
- Client's right to know how data is used

**Sample Disclosure:**
"I use a secure computer system to help format my case notes and reports. Your information is protected and kept confidential according to our privacy policies."

---

## Alternatives for High-Security Needs

If your agency requires maximum security:

### Option 1: Self-Hosted Solution
- Run AI locally on your computer
- Use open-source models (Llama, Mistral)
- No data leaves your device

### Option 2: Agency-Approved Platform
- Use only agency-approved tools
- Work with IT to implement
- May have higher costs

### Option 3: Manual Process
- Use AI only for formatting, not content
- Review and edit all AI output
- Keep sensitive details out of AI processing

---

## Regular Compliance Review

### Monthly
- [ ] Review account security settings
- [ ] Check for unusual activity
- [ ] Verify API key security
- [ ] Review recent reports for compliance

### Quarterly
- [ ] Update passwords
- [ ] Review agency policy changes
- [ ] Check for software updates
- [ ] Audit data retention

### Annually
- [ ] Complete security training
- [ ] Review and renew approvals
- [ ] Update compliance documentation
- [ ] Assess new security measures

---

## Questions to Ask Your Agency

1. Can I use AI tools for case documentation?
2. What level of de-identification is required?
3. Do I need a Business Associate Agreement?
4. What are the approved AI vendors?
5. What security measures are required?
6. How should I handle data breaches?
7. What are the documentation requirements?
8. Can I use personal email accounts?
9. What are the data retention requirements?
10. Do I need client consent for AI use?

---

## Disclaimer

**This guide provides general information only and is not legal advice.**

- Consult your agency's legal department
- Follow your agency's specific policies
- Comply with your state's regulations
- Seek professional legal advice for compliance questions

**Your responsibility:**
- You are responsible for compliance with all applicable laws
- You must follow your agency's policies
- You must protect client confidentiality
- You must use professional judgment

---

## Resources

### HIPAA Information
- HHS.gov/hipaa
- Your agency's HIPAA compliance officer

### Data Security
- Google Security Center: safety.google
- NIST Cybersecurity Framework

### Professional Ethics
- NASW Code of Ethics
- Your state licensing board
- Your agency's ethics committee

### AI Provider Privacy Policies
- Groq: groq.com/privacy
- OpenAI: openai.com/privacy
- Google: policies.google.com/privacy

---

## Summary

**Key Points:**
1. ✅ This system CAN be secure if properly configured
2. ⚠️ Always check agency policies first
3. ⚠️ Consider de-identifying client information
4. ✅ Use strong security measures
5. ✅ Get proper approvals before use
6. ⚠️ Regular compliance reviews are essential

**When in Doubt:**
- Ask your supervisor
- Consult IT department
- Review agency policies
- Err on the side of caution
