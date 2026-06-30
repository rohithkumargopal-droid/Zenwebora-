import fs from "fs";
import path from "path";

const AUTH_FILE = path.join(process.cwd(), "data", "google_auth.json");

export interface GoogleAuthData {
  accessToken: string;
  spreadsheetId?: string;
  adminEmail?: string;
  updatedAt?: string;
}

export interface LeadData {
  id: string;
  name: string;
  email: string;
  project: string;
  budget: string;
  timeline: string;
  createdAt: string;
}

/**
 * Saves or updates the agency owner's Google target tokens on the backend disk
 */
export function saveOwnerToken(data: Partial<GoogleAuthData> & { accessToken: string }) {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  let current: GoogleAuthData = { accessToken: "" };
  if (fs.existsSync(AUTH_FILE)) {
    try {
      current = JSON.parse(fs.readFileSync(AUTH_FILE, "utf-8"));
    } catch (e) {
      console.warn("Failed to read existing google_auth.json, resetting core:", e);
    }
  }

  const updated: GoogleAuthData = {
    ...current,
    ...data,
    updatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(AUTH_FILE, JSON.stringify(updated, null, 2), "utf-8");
  return updated;
}

/**
 * Loads the active owner's Google tokens from backend disk
 */
export function getOwnerToken(): GoogleAuthData | null {
  if (fs.existsSync(AUTH_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(AUTH_FILE, "utf-8"));
    } catch (e) {
      console.error("Failed to parse Owner Auth Telemetry:", e);
    }
  }
  return null;
}

/**
 * Google Workspace Sheet Creation
 */
export async function getOrCreateSpreadsheet(accessToken: string): Promise<string> {
  const tokenRecord = getOwnerToken();
  if (tokenRecord?.spreadsheetId) {
    try {
      // Validate spreadsheet still exists and is reachable
      const checkRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${tokenRecord.spreadsheetId}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (checkRes.ok) {
        return tokenRecord.spreadsheetId;
      }
    } catch (err) {
      console.warn("Spreadsheet ID validation threw error, creating default clean sheets document:");
    }
  }

  // Create standard spreadsheet
  const spreadsheetBody = {
    properties: {
      title: "Zenwebora Agency Leads Hub",
    },
    sheets: [
      {
        properties: {
          title: "Leads Log",
          gridProperties: { frozenRowCount: 1 },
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
    throw new Error("Google API returned empty response for spreadsheet identification.");
  }

  // Set standard headers
  const headerBody = {
    values: [
      [
        "Timestamp",
        "Lead Identifier",
        "Client Name",
        "Client Email",
        "Project Idea / Brief",
        "Selected Budget",
        "Estimated Timeline",
      ],
    ],
  };

  const headerRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads Log!A1:G1?valueInputOption=USER_ENTERED`,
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
    saveOwnerToken({ accessToken, spreadsheetId });
  }

  return spreadsheetId;
}

/**
 * Appends a lead submission row directly to the Zenwebora Google Sheet
 */
export async function appendLeadToGoogleSheet(lead: LeadData, accessToken: string): Promise<boolean> {
  try {
    const spreadsheetId = await getOrCreateSpreadsheet(accessToken);
    const dateStr = new Date(lead.createdAt).toLocaleString("en-US", { timeZoneName: "short" });

    const appendBody = {
      values: [
        [
          dateStr,
          lead.id,
          lead.name,
          lead.email,
          lead.project,
          lead.budget,
          lead.timeline,
        ],
      ],
    };

    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Leads Log!A:G:append?valueInputOption=USER_ENTERED`,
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
      console.error(`Google Sheets appender returned status ${response.status}:`, await response.text());
      return false;
    }

    return true;
  } catch (err) {
    console.error("Disastrous crash on spreadsheet log synchronization:", err);
    return false;
  }
}

/**
 * Sends a premium handcrafted email alert to Zenwebora using the owner's authenticated Gmail API endpoint
 */
export async function sendGmailNotification(lead: LeadData, accessToken: string): Promise<boolean> {
  try {
    const dateStr = new Date(lead.createdAt).toLocaleString("en-US", { timeZoneName: "short" });
    const targetEmail = "zenwebora@gmail.com";

    const emailParts = [
      `To: ${targetEmail}`,
      `Subject: [Zenwebora Lead Alert] New High-Value Lead: ${lead.name}`,
      `Content-Type: text/html; charset=utf-8`,
      `MIME-Version: 1.0`,
      ``,
      `<html>`,
      `<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1c1917; padding: 24px; background-color: #fafaf9; margin: 0;">`,
      `  <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border: 1px solid #e7e5e4; border-radius: 12px; padding: 32px; box-shadow: 0 4px 10px rgba(0,0,0,0.02);">`,
      `    <div style="text-align: center; margin-bottom: 24px;">`,
      `      <span style="font-size: 10px; font-family: monospace; letter-spacing: 0.15em; text-transform: uppercase; color: #78716c; background-color: #f5f5f4; padding: 4px 8px; border-radius: 4px; font-weight: bold;">`,
      `        Pipeline: Automated Lead Telemetry`,
      `      </span>`,
      `    </div>`,
      `    `,
      `    <h2 style="font-size: 20px; font-weight: 800; color: #1c1917; text-align: center; margin: 4px 0 12px 0; letter-spacing: -0.01em;">`,
      `      Nouveau Project Registration`,
      `    </h2>`,
      `    <p style="font-size: 13px; color: #57534e; text-align: center; max-width: 440px; margin: 0 auto 28px auto; line-height: 1.5;">`,
      `      A prospective client has requested a custom-crafted live web compilation sandbox. Ready for 48-hour prototype dispatch.`,
      `    </p>`,
      `    `,
      `    <div style="border-top: 1px solid #f5f5f4; border-bottom: 1px solid #f5f5f4; padding: 18px 0; margin-bottom: 24px;">`,
      `      <table style="width: 100%; border-collapse: collapse;">`,
      `        <tr>`,
      `          <td style="padding: 6px 0; font-size: 10px; color: #78716c; font-family: monospace; text-transform: uppercase; width: 150px; font-weight: bold;">`,
      `            Partner Name`,
      `          </td>`,
      `          <td style="padding: 6px 0; font-size: 13.5px; font-weight: 600; color: #1c1917;">`,
      `            ${lead.name}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 6px 0; font-size: 10px; color: #78716c; font-family: monospace; text-transform: uppercase; font-weight: bold;">`,
      `            Contact Email`,
      `          </td>`,
      `          <td style="padding: 6px 0; font-size: 13.5px; font-weight: 600; color: #3b82f6;">`,
      `            <a href="mailto:${lead.email}" style="color: #3b82f6; text-decoration: none;">${lead.email}</a>`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 6px 0; font-size: 10px; color: #78716c; font-family: monospace; text-transform: uppercase; font-weight: bold;">`,
      `            Partner Budget`,
      `          </td>`,
      `          <td style="padding: 6px 0; font-size: 13.5px; font-weight: 600; color: #16a34a;">`,
      `            ${lead.budget}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 6px 0; font-size: 10px; color: #78716c; font-family: monospace; text-transform: uppercase; font-weight: bold;">`,
      `            Target Timeline`,
      `          </td>`,
      `          <td style="padding: 6px 0; font-size: 13.5px; font-weight: 600; color: #1c1917;">`,
      `            ${lead.timeline}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 6px 0; font-size: 10px; color: #78716c; font-family: monospace; text-transform: uppercase; font-weight: bold;">`,
      `            Lead Reference ID`,
      `          </td>`,
      `          <td style="padding: 6px 0; font-size: 12px; color: #78716c; font-family: monospace;">`,
      `            ${lead.id}`,
      `          </td>`,
      `        </tr>`,
      `        <tr>`,
      `          <td style="padding: 6px 0; font-size: 10px; color: #78716c; font-family: monospace; text-transform: uppercase; font-weight: bold;">`,
      `            Capture Date`,
      `          </td>`,
      `          <td style="padding: 6px 0; font-size: 12px; color: #57534e; font-family: monospace;">`,
      `            ${dateStr}`,
      `          </td>`,
      `        </tr>`,
      `      </table>`,
      `    </div>`,
      `    `,
      `    <div style="margin-bottom: 28px;">`,
      `      <span style="font-size: 10px; font-family: monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #78716c; display: block; margin-bottom: 8px; font-weight: bold;">`,
      `        Concept Guidelines & Vision Briefing:`,
      `      </span>`,
      `      <div style="padding: 16px; background-color: #fafaf9; border-left: 2px solid #1c1917; border-radius: 0 6px 6px 0; font-size: 13px; color: #44403c; line-height: 1.6; font-style: italic;">`,
      `        "${lead.project || "No customized guidelines stated."}"`,
      `      </div>`,
      `    </div>`,
      `    `,
      `    <div style="text-align: center; border-top: 1px solid #f5f5f4; padding-top: 20px;">`,
      `      <p style="font-size: 10px; color: #a8a29e; font-family: monospace; text-transform: uppercase; margin: 0 0 4px 0; font-weight: bold;">`,
      `        Zenwebora Production Console`,
      `      </p>`,
      `      <p style="font-size: 9px; color: #d6d3d1; margin: 0;">`,
      `        Handcrafted Frameworks // Lighthouse Guaranteed 100% Core Web Vitals`,
      `      </p>`,
      `    </div>`,
      `  </div>`,
      `</body>`,
      `</html>`,
    ].join("\r\n");

    const base64Message = Buffer.from(unescape(encodeURIComponent(emailParts)))
      .toString("base64")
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
      console.error(`Gmail Send API returned unexpected status ${sendRes.status}:`, await sendRes.text());
      return false;
    }

    return true;
  } catch (err) {
    console.error("Critical failure during Gmail alert dispatch:", err);
    return false;
  }
}
