/**
 * Home Visit Report Automation System
 * 
 * This script automatically processes emails with home visit notes
 * and generates professional reports using AI.
 */

// ============================================================================
// CONFIGURATION - UPDATE THESE VALUES
// ============================================================================

const CONFIG = {
  // Your email address (where you'll send reports from)
  TRIGGER_EMAIL: 'your-email@gmail.com',
  
  // Subject line pattern to look for in emails
  // Use simple text for exact match: 'Home Visit Report'
  // Or use pattern matching: 'visit' will match any subject containing 'visit'
  TRIGGER_SUBJECT: 'visit',
  
  // Set to true to match any subject containing TRIGGER_SUBJECT
  // Set to false for exact subject match
  USE_PATTERN_MATCHING: true,
  
  // Your AI API key (get from Groq, OpenAI, or Gemini)
  API_KEY: 'paste-your-api-key-here',
  
  // Which AI provider: 'groq' (FREE), 'openai', or 'gemini'
  AI_PROVIDER: 'groq',
  
  // Optional: Google Sheet ID for backup storage (leave empty to disable)
  SHEET_ID: '',
  
  // Model selection (you can usually leave these as default)
  MODELS: {
    groq: 'llama-3.1-70b-versatile',
    openai: 'gpt-4o-mini',
    gemini: 'gemini-1.5-flash'
  }
};

// ============================================================================
// AI PROMPT TEMPLATE
// ============================================================================

const PROMPT_TEMPLATE = `You are a professional social work assistant helping to format home visit reports and case notes.

You will receive brief notes from a social worker about a home visit. Your task is to:

1. Create a professional, well-structured home visit report
2. Include all key information provided
3. Organize the information logically
4. Use professional social work language
5. Add a brief analysis section at the end

Format the report with these sections:
- CLIENT INFORMATION (name, date, location)
- PURPOSE OF VISIT
- OBSERVATIONS AND DISCUSSION
- CLIENT ENGAGEMENT AND RESPONSE
- ENVIRONMENTAL ASSESSMENT (if applicable)
- SAFETY CONCERNS (if any)
- PROGRESS TOWARD GOALS
- RECOMMENDATIONS AND NEXT STEPS
- SOCIAL WORKER ANALYSIS

Keep the tone professional but compassionate. Only include sections that are relevant based on the notes provided.

Here are the visit notes:

{VISIT_NOTES}

Please generate the formatted report now.`;

// ============================================================================
// EMAIL TEMPLATE
// ============================================================================

const EMAIL_TEMPLATE = `
<html>
<head>
<style>
  body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
  .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
  .content { padding: 20px; background-color: #f9f9f9; }
  .report { background-color: white; padding: 20px; border-radius: 5px; margin-top: 20px; }
  .footer { padding: 20px; text-align: center; font-size: 12px; color: #666; }
  h2 { color: #4CAF50; }
  .section { margin-bottom: 20px; }
</style>
</head>
<body>
  <div class="header">
    <h1>📋 Home Visit Report</h1>
    <p>Generated automatically by your AI assistant</p>
  </div>
  
  <div class="content">
    <p>Hello,</p>
    <p>Your home visit report has been processed and formatted. Please find the professional report below:</p>
    
    <div class="report">
      {REPORT_CONTENT}
    </div>
  </div>
  
  <div class="footer">
    <p>This report was automatically generated on {DATE}</p>
    <p>Confidential - For professional use only</p>
  </div>
</body>
</html>
`;

// ============================================================================
// MAIN PROCESSING FUNCTION
// ============================================================================

/**
 * Main function that processes home visit emails
 * This runs automatically every 5 minutes via trigger
 */
function processHomeVisitEmails() {
  try {
    Logger.log('Starting email processing...');
    
    // Search for unread emails with the trigger subject
    // Pattern matching: subject contains the text (e.g., 'visit' matches 'Home Visit', 'School Visit', etc.)
    // Exact matching: subject must match exactly
    const query = CONFIG.USE_PATTERN_MATCHING 
      ? `is:unread subject:${CONFIG.TRIGGER_SUBJECT} from:${CONFIG.TRIGGER_EMAIL}`
      : `is:unread subject:"${CONFIG.TRIGGER_SUBJECT}" from:${CONFIG.TRIGGER_EMAIL}`;
    const threads = GmailApp.search(query, 0, 10);
    
    Logger.log(`Found ${threads.length} emails to process`);
    
    threads.forEach(thread => {
      try {
        const messages = thread.getMessages();
        const latestMessage = messages[messages.length - 1];
        
        // Get email content
        const emailBody = latestMessage.getPlainBody();
        const senderEmail = latestMessage.getFrom();
        
        Logger.log(`Processing email from: ${senderEmail}`);
        
        // Generate report using AI
        const report = generateReport(emailBody);
        
        if (report) {
          // Send formatted report back
          sendReportEmail(senderEmail, report, emailBody);
          
          // Save to Google Sheets if configured
          if (CONFIG.SHEET_ID) {
            saveToSheet(report, emailBody);
          }
          
          // Mark as read
          thread.markRead();
          
          Logger.log('Email processed successfully');
        } else {
          Logger.log('Failed to generate report');
        }
        
      } catch (error) {
        Logger.log(`Error processing message: ${error.message}`);
      }
    });
    
    Logger.log('Email processing completed');
    
  } catch (error) {
    Logger.log(`Error in main function: ${error.message}`);
  }
}

// ============================================================================
// AI INTEGRATION FUNCTIONS
// ============================================================================

/**
 * Generate report using selected AI provider
 */
function generateReport(visitNotes) {
  try {
    const prompt = PROMPT_TEMPLATE.replace('{VISIT_NOTES}', visitNotes);
    
    switch (CONFIG.AI_PROVIDER.toLowerCase()) {
      case 'groq':
        return callGroqAPI(prompt);
      case 'openai':
        return callOpenAI(prompt);
      case 'gemini':
        return callGeminiAPI(prompt);
      default:
        Logger.log(`Unknown AI provider: ${CONFIG.AI_PROVIDER}`);
        return null;
    }
  } catch (error) {
    Logger.log(`Error generating report: ${error.message}`);
    return null;
  }
}

/**
 * Call Groq API (FREE & FAST)
 */
function callGroqAPI(prompt) {
  const url = 'https://api.groq.com/openai/v1/chat/completions';
  
  const payload = {
    model: CONFIG.MODELS.groq,
    messages: [
      {
        role: 'user',
        content: prompt
      }
    ],
    temperature: 0.7,
    max_tokens: 2000
  };
  
  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'Authorization': `Bearer ${CONFIG.API_KEY}`
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };
  
  const response = UrlFetchApp.fetch(url, options);
  const json = JSON.parse(response.getContentText());
  
  if (json.choices && json.choices.length > 0) {
    return json.choices[0].message.content;
  }
  
  Logger.log(`Groq API error: ${response.getContentText()}`);
  return null;
}

/**
 * Call OpenAI API
 */
function callOpenAI(prompt) {
  const url = 'https://api.openai.com/v1/chat/completions';
  
  const payload = {
    model: CONFIG.MODELS.openai,
    messages: [
      {
        role: 'user',
        content: prompt
      }
    ],
    temperature: 0.7,
    max_tokens: 2000
  };
  
  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'Authorization': `Bearer ${CONFIG.API_KEY}`
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };
  
  const response = UrlFetchApp.fetch(url, options);
  const json = JSON.parse(response.getContentText());
  
  if (json.choices && json.choices.length > 0) {
    return json.choices[0].message.content;
  }
  
  Logger.log(`OpenAI API error: ${response.getContentText()}`);
  return null;
}

/**
 * Call Google Gemini API
 */
function callGeminiAPI(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.MODELS.gemini}:generateContent?key=${CONFIG.API_KEY}`;
  
  const payload = {
    contents: [{
      parts: [{
        text: prompt
      }]
    }]
  };
  
  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };
  
  const response = UrlFetchApp.fetch(url, options);
  const json = JSON.parse(response.getContentText());
  
  if (json.candidates && json.candidates.length > 0) {
    return json.candidates[0].content.parts[0].text;
  }
  
  Logger.log(`Gemini API error: ${response.getContentText()}`);
  return null;
}

// ============================================================================
// EMAIL FUNCTIONS
// ============================================================================

/**
 * Send formatted report back via email
 */
function sendReportEmail(recipientEmail, report, originalNotes) {
  try {
    // Format report with HTML line breaks
    const formattedReport = report.replace(/\n/g, '<br>');
    
    // Create email body from template
    const emailBody = EMAIL_TEMPLATE
      .replace('{REPORT_CONTENT}', formattedReport)
      .replace('{DATE}', new Date().toLocaleString());
    
    // Send email
    GmailApp.sendEmail(
      recipientEmail,
      `Re: ${CONFIG.TRIGGER_SUBJECT} - Generated Report`,
      report, // Plain text version
      {
        htmlBody: emailBody,
        name: 'Home Visit Report System'
      }
    );
    
    Logger.log(`Report sent to: ${recipientEmail}`);
    
  } catch (error) {
    Logger.log(`Error sending email: ${error.message}`);
  }
}

// ============================================================================
// GOOGLE SHEETS FUNCTIONS
// ============================================================================

/**
 * Save report to Google Sheets for backup
 */
function saveToSheet(report, originalNotes) {
  try {
    if (!CONFIG.SHEET_ID) {
      return;
    }
    
    const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getActiveSheet();
    
    // Extract client name from report (simple extraction)
    const clientMatch = report.match(/Client[:\s]+([^\n]+)/i);
    const clientName = clientMatch ? clientMatch[1].trim() : 'Unknown';
    
    // Extract visit type
    const visitMatch = report.match(/Visit Type[:\s]+([^\n]+)/i);
    const visitType = visitMatch ? visitMatch[1].trim() : 'Home Visit';
    
    // Add row with data
    sheet.appendRow([
      new Date(),
      clientName,
      visitType,
      report,
      originalNotes
    ]);
    
    Logger.log('Report saved to Google Sheets');
    
  } catch (error) {
    Logger.log(`Error saving to sheet: ${error.message}`);
  }
}

// ============================================================================
// SETUP FUNCTIONS
// ============================================================================

/**
 * Set up automatic trigger to run every 5 minutes
 * Run this function once to set up the automation
 */
function setupTrigger() {
  // Delete existing triggers
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => ScriptApp.deleteTrigger(trigger));
  
  // Create new trigger - runs every 5 minutes
  ScriptApp.newTrigger('processHomeVisitEmails')
    .timeBased()
    .everyMinutes(5)
    .create();
  
  Logger.log('Trigger created successfully - will run every 5 minutes');
}

/**
 * Remove all triggers (use this to stop the automation)
 */
function removeTriggers() {
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => ScriptApp.deleteTrigger(trigger));
  Logger.log('All triggers removed');
}

/**
 * Test function - run this to test your configuration
 */
function testConfiguration() {
  Logger.log('Testing configuration...');
  Logger.log(`Email: ${CONFIG.TRIGGER_EMAIL}`);
  Logger.log(`Subject: ${CONFIG.TRIGGER_SUBJECT}`);
  Logger.log(`AI Provider: ${CONFIG.AI_PROVIDER}`);
  Logger.log(`API Key set: ${CONFIG.API_KEY !== 'paste-your-api-key-here'}`);
  Logger.log(`Sheet ID: ${CONFIG.SHEET_ID || 'Not configured'}`);
  
  // Test AI connection
  const testPrompt = 'Say "Configuration test successful" if you can read this.';
  const testResponse = generateReport(testPrompt);
  
  if (testResponse) {
    Logger.log('✅ AI connection successful!');
    Logger.log(`Response: ${testResponse}`);
  } else {
    Logger.log('❌ AI connection failed - check your API key and provider');
  }
}
