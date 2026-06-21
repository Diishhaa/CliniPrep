import { Preparation } from "@/lib/stores/app-store";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";

/**
 * Generate a professional doctor summary PDF
 * Returns the file URI for download or sharing
 */
export async function generateDoctorSummaryPDF(
  preparation: Preparation,
  userEmail?: string
): Promise<string> {
  try {
    // Format the PDF content as HTML
    const htmlContent = generatePDFHTML(preparation, userEmail);

    // Save HTML to file
    const fileName = `CliniPrep_Summary_${Date.now()}.html`;
    const filePath = `${FileSystem.cacheDirectory}${fileName}`;

    await FileSystem.writeAsStringAsync(filePath, htmlContent);

    return filePath;
  } catch (error) {
    console.error("PDF generation error:", error);
    throw new Error("Failed to generate PDF");
  }
}

/**
 * Generate HTML content for the doctor summary
 */
function generatePDFHTML(preparation: Preparation, userEmail?: string): string {
  const appointmentTypeLabel = {
    new: "New Health Problem",
    ongoing: "Ongoing Health Issue",
    followup: "Follow-Up Visit",
  }[preparation.appointmentType];

  const timelineHTML = preparation.timelineEvents
    .map(
      (event) => `
    <div style="margin-bottom: 12px; padding-left: 20px; border-left: 3px solid #3B82F6;">
      <div style="font-weight: 600; color: #1E293B;">${event.symptom}</div>
      <div style="font-size: 12px; color: #64748B;">
        ${event.date} • <span style="color: #14B8A6; font-weight: 500;">${event.severity}</span>
      </div>
    </div>
  `
    )
    .join("");

  const concernsHTML = preparation.patientConcerns
    .map(
      (concern) => `
    <div style="margin-bottom: 8px; padding-left: 16px;">
      <div style="color: #1E293B; font-size: 14px;">• ${concern.text}</div>
    </div>
  `
    )
    .join("");

  const chiefComplaint =
    preparation.conversationHistory[1]?.content ||
    "Patient reported health concerns";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CliniPrep - Doctor Summary</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
      color: #1E293B;
      background: #F8FBFF;
      padding: 20px;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      border-bottom: 2px solid #3B82F6;
      padding-bottom: 20px;
    }
    .header h1 {
      font-size: 28px;
      color: #3B82F6;
      margin-bottom: 8px;
    }
    .header p {
      font-size: 12px;
      color: #64748B;
    }
    .section {
      margin-bottom: 28px;
    }
    .section-title {
      font-size: 16px;
      font-weight: 700;
      color: #1E293B;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #E2E8F0;
    }
    .appointment-type {
      display: inline-block;
      background: #3B82F6;
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 12px;
    }
    .chief-complaint {
      background: #F8FBFF;
      padding: 16px;
      border-left: 4px solid #3B82F6;
      border-radius: 4px;
      font-size: 14px;
      line-height: 1.6;
      color: #1E293B;
    }
    .timeline-item {
      margin-bottom: 12px;
      padding-left: 20px;
      border-left: 3px solid #3B82F6;
    }
    .timeline-symptom {
      font-weight: 600;
      color: #1E293B;
      font-size: 14px;
    }
    .timeline-meta {
      font-size: 12px;
      color: #64748B;
      margin-top: 4px;
    }
    .severity-mild { color: #10B981; font-weight: 500; }
    .severity-moderate { color: #F59E0B; font-weight: 500; }
    .severity-severe { color: #EF4444; font-weight: 500; }
    .concern-item {
      margin-bottom: 8px;
      padding-left: 16px;
      font-size: 14px;
      color: #1E293B;
    }
    .summary-text {
      background: #F0F9FF;
      padding: 16px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 1.7;
      color: #1E293B;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #E2E8F0;
      font-size: 11px;
      color: #64748B;
      text-align: center;
    }
    .disclaimer {
      background: #FEF3C7;
      border-left: 4px solid #F59E0B;
      padding: 12px;
      border-radius: 4px;
      font-size: 12px;
      color: #92400E;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <h1>CliniPrep</h1>
      <p>Pre-Consultation Summary for Healthcare Provider</p>
      ${userEmail ? `<p style="margin-top: 8px; font-size: 11px;">Patient: ${userEmail}</p>` : ""}
    </div>

    <!-- Appointment Type -->
    <div class="section">
      <div class="appointment-type">${appointmentTypeLabel}</div>
    </div>

    <!-- Chief Complaint -->
    <div class="section">
      <div class="section-title">Chief Complaint</div>
      <div class="chief-complaint">${escapeHTML(chiefComplaint)}</div>
    </div>

    <!-- Timeline -->
    ${
      preparation.timelineEvents.length > 0
        ? `
    <div class="section">
      <div class="section-title">Symptom Timeline</div>
      ${preparation.timelineEvents
        .map(
          (event) => `
        <div class="timeline-item">
          <div class="timeline-symptom">${escapeHTML(event.symptom)}</div>
          <div class="timeline-meta">
            ${event.date} • 
            <span class="severity-${event.severity}">${event.severity}</span>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
    `
        : ""
    }

    <!-- Patient Concerns -->
    ${
      preparation.patientConcerns.length > 0
        ? `
    <div class="section">
      <div class="section-title">Patient Questions & Concerns</div>
      ${preparation.patientConcerns
        .map(
          (concern) => `
        <div class="concern-item">• ${escapeHTML(concern.text)}</div>
      `
        )
        .join("")}
    </div>
    `
        : ""
    }

    <!-- Summary -->
    ${
      preparation.summary
        ? `
    <div class="section">
      <div class="section-title">Summary</div>
      <div class="summary-text">${escapeHTML(preparation.summary)}</div>
    </div>
    `
        : ""
    }

    <!-- Disclaimer -->
    <div class="disclaimer">
      <strong>⚠️ Important Disclaimer:</strong> This summary was generated by CliniPrep, an AI-powered pre-consultation assistant. It is NOT a medical diagnosis or treatment recommendation. Please discuss all findings with your healthcare provider.
    </div>

    <!-- Footer -->
    <div class="footer">
      <p>Generated by CliniPrep on ${new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })}</p>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Escape HTML special characters
 */
function escapeHTML(text: string): string {
  const map: { [key: string]: string } = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Share PDF file
 */
export async function sharePDF(filePath: string): Promise<void> {
  try {
    if (!(await Sharing.isAvailableAsync())) {
      throw new Error("Sharing is not available on this device");
    }

    await Sharing.shareAsync(filePath, {
      mimeType: "application/pdf",
      dialogTitle: "Share Doctor Summary",
    });
  } catch (error) {
    console.error("Share error:", error);
    throw new Error("Failed to share PDF");
  }
}

/**
 * Download PDF file to device
 */
export async function downloadPDF(filePath: string): Promise<void> {
  try {
    if (!(await Sharing.isAvailableAsync())) {
      throw new Error("Sharing is not available on this device");
    }

    // On native platforms, use Sharing to save
    await Sharing.shareAsync(filePath, {
      mimeType: "text/html",
    });
  } catch (error) {
    console.error("Download error:", error);
    throw new Error("Failed to download PDF");
  }
}
