/**
 * Google Workspace Integration REST API Helpers
 * Uses Client-Side Bearer tokens from Google OAuth flow
 */

interface LeadData {
  name: string;
  email: string;
  project: string;
  budget: string;
  timeline: string;
}

/**
 * Creates or gets a spreadsheet named 'Zenwebora Demo Leads' from the user's Drive.
 * Stores ID in localStorage to avoid creating duplicate sheets across clicks.
 */
export async function getOrCreateSpreadsheet(accessToken: string): Promise<string> {
  const LOCAL_STORAGE_KEY = "zenwebora_leads_spreadsheet_id";
  const cachedId = localStorage.getItem(LOCAL_STORAGE_KEY);

  if (cachedId) {
    try {
      // Validate spreadsheet still exists and is reachable
      const checkRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${cachedId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (checkRes.ok) {
        return cachedId;
      }
    } catch {
      console.warn("Cached spreadsheet ID might be invalid, re-creating standard log.");
    }
  }

  // Define new spreadsheet properties
  const spreadsheetBody = {
    properties: {
      title: "Zenwebora Demo Leads Hub",
    },
    sheets: [
      {
        properties: {
          title: "Leads Log",
          gridProperties: {
            frozenRowCount: 1,
          },
        },
      },
    ],
  };

  const createRes = await fetch("https://sheets.googleapis.com/v4/spreadsheets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(spreadsheetBody),
  });

  if (!createRes.ok) {
    const errorText = await createRes.text();
    throw new Error(`Failed to initialize Google Spreadsheet: ${errorText}`);
  }

  const spreadsheetData = await createRes.json();
  const spreadsheetId = spreadsheetData.spreadsheetId;

  if (!spreadsheetId) {
    throw new Error("Failed to capture spreadsheet ID in creation telemetry.");
  }

  // Populate first header row
  const headerBody = {
    values: [
      ["Timestamp Stamp", "Full Client Name", "Contact Email", "Project Brief / Concept", "Budget Range", "Timeline Target"]
    ]
  };

  const headerRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads Log!A1:F1?valueInputOption=USER_ENTERED`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(headerBody),
    }
  );

  if (headerRes.ok) {
    localStorage.setItem(LOCAL_STORAGE_KEY, spreadsheetId);
  }

  return spreadsheetId;
}

/**
 * Appends a lead submission row directly to the 'Zenwebora Demo Leads' Google Sheet
 */
export async function appendLeadToGoogleSheet(lead: LeadData, accessToken: string): Promise<boolean> {
  try {
    const spreadsheetId = await getOrCreateSpreadsheet(accessToken);
    const dateStr = new Date().toLocaleString("en-US", { timeZoneName: "short" });

    const appendBody = {
      values: [
        [
          dateStr,
          lead.name,
          lead.email,
          lead.project || "No specifications offered",
          lead.budget,
          lead.timeline,
        ],
      ],
    };

    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads Log!A:F:append?valueInputOption=USER_ENTERED`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appendBody),
      }
    );

    if (!response.ok) {
      console.error("Sheets Append Error status:", response.status, await response.text());
      return false;
    }

    return true;
  } catch (err) {
    console.error("Failed to append lead record to Google Sheets:", err);
    return false;
  }
}

/**
 * Sends a high-end luxury client submission email through the authenticated user's Gmail
 */
export async function sendGmailNotification(lead: LeadData, accessToken: string): Promise<boolean> {
  try {
    const dateStr = new Date().toLocaleString("en-US", { timeZoneName: "short" });

    // Format highly polished RFC822 HTML message
    const emailParts = [
      `To: zenwebora@gmail.com, ${lead.email}`,
      `Subject: New Zenwebora Free Demo Request from ${lead.name}`,
      `Content-Type: text/html; charset=utf-8`,
      `MIME-Version: 1.0`,
      ``,
      `<html>`,
      `<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1c1917; padding: 24px; background-color: #fafaf9; margin:0;">`,
      `  <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 36px; box-shadow: 0 4px 12px rgba(28,25,23,0.03);">`,
      `    <div style="text-align: center; margin-bottom: 24px;">`,
      `      <span style="font-size: 11px; font-family: monospace; letter-spacing: 0.15em; text-transform: uppercase; color: #78716c; background-color: #f5f5f4; padding: 4px 8px; border-radius: 4px;">`,
      `        Pipeline: Automated Dispatch Telemetry`,
      `      </span>`,
      `    </div>`,
      `    `,
      `    <h2 style="font-size: 22px; font-weight: 800; color: #1c1917; text-align: center; margin-top: 10px; margin-bottom: 8px; letter-spacing: -0.02em;">`,
      `      Bespoke Demo Site Request`,
      `    </h2>`,
      `    <p style="font-size: 14px; color: #57534e; text-align: center; max-width: 420px; margin: 0 auto 32px auto; line-height: 1.5;">`,
      `      Thank you for connecting with Zenwebora. A custom gold-standard live sandbox draft is being scheduled for layout compilation.`,
      `    </p>`,
      `    `,
      `    <div style="border-top: 1px solid #f5f5f4; border-bottom: 1px solid #f5f5f4; padding: 20px 0; margin-bottom: 24px;">`,
      `      <table style="width: 100%; border-collapse: collapse;">`,
      `        <tr>`,
      `          <td style="padding: 8px 0; font-size: 11px; color: #78716c; font-family: monospace; text-transform: uppercase; width: 140px;">`,
      `            Partner Contact`,
      `          </td>`,
      `          <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #1c1917;">`,
      `            ${lead.name}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 8px 0; font-size: 11px; color: #78716c; font-family: monospace; text-transform: uppercase;">`,
      `            Email Address`,
      `          </td>`,
      `          <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #4285F4;">`,
      `            ${lead.email}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 8px 0; font-size: 11px; color: #78716c; font-family: monospace; text-transform: uppercase;">`,
      `            Estimated Budget`,
      `          </td>`,
      `          <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #1c1917;">`,
      `            ${lead.budget}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 8px 0; font-size: 11px; color: #78716c; font-family: monospace; text-transform: uppercase;">`,
      `            Target Timeline`,
      `          </td>`,
      `          <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #1c1917;">`,
      `            ${lead.timeline}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 8px 0; font-size: 11px; color: #78716c; font-family: monospace; text-transform: uppercase;">`,
      `            Request Timestamp`,
      `          </td>`,
      `          <td style="padding: 8px 0; font-size: 13px; color: #57534e; font-family: monospace;">`,
      `            ${dateStr}`,
      `          </td>`,
      `        </tr>`,
      `      </table>`,
      `    </div>`,
      `    `,
      `    <div style="margin-bottom: 32px;">`,
      `      <span style="font-size: 11px; font-family: monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #78716c; display: block; margin-bottom: 8px;">`,
      `        Concept brief:`,
      `      </span>`,
      `      <div style="padding: 20px; background-color: #fafaf9; border-left: 3px solid #1c1917; border-radius: 0 8px 8px 0; font-size: 13px; color: #44403c; line-height: 1.6; font-style: italic;">`,
      `        "${lead.project || "No specific guidelines submitted."}"`,
      `      </div>`,
      `    </div>`,
      `    `,
      `    <div style="text-align: center; border-top: 1px solid #f5f5f4; padding-top: 24px;">`,
      `      <p style="font-size: 11px; color: #a8a29e; font-family: monospace; text-transform: uppercase; margin: 0 0 4px 0;">`,
      `        Zenwebora custom-coded platform`,
      `      </p>`,
      `      <p style="font-size: 10px; color: #d6d3d1; margin: 0;">`,
      `        Guaranteed Sub-100ms speeds // Fully hand-crafted compilation`,
      `      </p>`,
      `    </div>`,
      `  </div>`,
      `</body>`,
      `</html>`,
    ].join("\r\n");

    // Standard RFC4648 Base64url safe encode
    const base64Message = btoa(unescape(encodeURIComponent(emailParts)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    const sendRes = await fetch("https://www.googleapis.com/gmail/v1/users/me/messages/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ raw: base64Message }),
    });

    if (!sendRes.ok) {
      console.error("Gmail Send Error status:", sendRes.status, await sendRes.text());
      return false;
    }

    return true;
  } catch (err) {
    console.error("Failed to execute Gmail pipeline send:", err);
    return false;
  }
}
