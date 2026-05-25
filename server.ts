import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Google Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Using fallback mock model responses.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

app.use(express.json({ limit: "25mb" }));
app.use(cors());

// ==========================================
// 1. ARCHITECTURE ASSESSMENT GENERATOR API
// ==========================================
app.post("/api/generate-assessment", async (req, res) => {
  const {
    industry,
    businessObjective,
    problems,
    existingTech,
    cloudStrategy,
    otItEnvironment,
    securityConcerns,
    transformationGoals,
    architectureFramework,
    desiredOutput
  } = req.body;

  try {
    const ai = getGeminiClient();
    
    // Check if key is available, else mock response for graceful preview
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not configured. Providing a realistic template response...");
      // Simulate slow thinking animation on client by pausing briefly
      await new Promise(resolve => setTimeout(resolve, 1500));
      return res.json(getMockAssessmentResponse(industry, businessObjective, architectureFramework));
    }

    const systemInstruction = `You are an elite Lead Enterprise Architect and Technology Strategist.
Your goal is to analyze the enterprise input and generate a highly detailed, professional-grade, and structured TOGAF-aligned Enterprise Architecture Assessment.

Your output MUST be a valid JSON object strictly conforming to this Schema:
{
  "title": string (A highly engaging name for the architecture project),
  "score": number (Enterprise Architecture maturity score, integer between 10 and 100),
  "metrics": {
    "maturityScore": number (10-100),
    "cloudReadiness": number (10-100),
    "securityPosture": number (10-100),
    "otItAlignment": number (10-100)
  },
  "riskLevel": string ("High" or "Medium" or "Low"),
  "topCapabilities": string[] (At least 4 crucial business capabilities mapped to this transformation),
  "gapsIdentified": string[] (At least 4 significant gaps identified between current and future state),
  "sections": {
    "executiveSummary": string (Comprehensive, senior executive-level executive summary including quick wins and context),
    "businessArchitecture": string (Structure of business goals, capability maps, and organizational structure alignment),
    "applicationArchitecture": string (Modernized application portfolio, core systems alignment, integration paths, and legacy retirement),
    "technologyArchitecture": string (Infrastructure platforms, edge-to-cloud computing, containerization, and networking),
    "dataArchitecture": string (Data ingestion, warehousing, analytics, semantic models, data mesh principles, and governance),
    "securityArchitecture": string (Zero-Trust design, API gateways, identity/access management, and security operation standards),
    "otItIntegration": string (Operational technology convergence with IT systems, industrial IoT protocols, and edge cybersecurity),
    "currentStateAssessment": string (Deep audit of current pain points, tech debt, and operational inefficiencies),
    "gapAnalysis": string (Detailed analysis of what must be built, migrated, altered, or decommissioned),
    "architectureRisks": string (Identified technological, organizational, or vendor lock-in risks),
    "recommendations": string (Definitive technology choices, pattern standards, and modernization strategies),
    "transformationRoadmap": string (Phased strategic transformation initiatives and organizational change management),
    "togafAlignment": string (How this directly implements TOGAF ADM Phases B, C, D and G governance),
    "capabilityMapping": string (Detailed mapping of Target capabilities and business value realization),
    "futureStateArchitecture": string (Vision of the future system architecture, operational benefits, and digital-first posture)
  },
  "roadmapPhases": [
    {
      "phase": string (e.g. "Phase 1: Remediation & Edge Security"),
      "timeline": string (e.g. "0-3 Months"),
      "tasks": string[] (List of 3 specific architectural implementation actions for this phase)
    },
    ...
  ]
}

CRITICAL RULES:
1. Do NOT include markdown styling inside the JSON properties except standard double quotes (which must be properly escaped if absolute).
2. Write rich, long-form, realistic enterprise descriptions (300+ words per section) filled with actual architecture recommendations, design patterns, protocols (e.g., MQTT, OPC-UA, REST, Kafka, Azure/AWS, microservices), and structural TOGAF methodologies. Avoid lazy placeholders.`;

    const prompt = `Perform a full architectural analysis based on these input criteria:
- Industry: ${industry || "Not specified"}
- Strategic Business Objective: ${businessObjective || "Digitalize operations and improve scalability"}
- Core Operational Problems: ${problems || "Legacy technical debt, siloed operations, slow deployment"}
- Existing Technologies: ${existingTech || "On-prem private server, legacy ERP, REST services"}
- Cloud Strategy: ${cloudStrategy || "Hybrid cloud integration"}
- OT/IT Convergence Environment: ${otItEnvironment || "SCADA, PLC, but disconnected from business intelligence"}
- Security and Compliance Concerns: ${securityConcerns || "ISO 27001, operational safety, access controls"}
- Core Transformation Goals: ${transformationGoals || "Reduce tech debt, automate ingestion, enable real-time dashboard"}
- Reference Architecture Framework: ${architectureFramework || "TOGAF ADM / DoDAF"}
- Desired Strategic Deliverables: ${desiredOutput || "Complete future-state target roadmap"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.2, // Low temperature for highly precise structure
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini Generation Error:", err);
    res.status(500).json({
      error: "Failed to generate assessment. Gemini model returned an error or malformed payload. See server log.",
      details: err.message
    });
  }
});

// ==========================================
// 2. AI CO-PILOT CHAT WORKSPACE API
// ==========================================
app.post("/api/chat-intelligence", async (req, res) => {
  const { messages, contextReport } = req.body;

  try {
    const ai = getGeminiClient();

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      // Return a professional simulated chat response if key is missing
      const lastMsg = messages[messages.length - 1]?.content || "Hello";
      await new Promise(resolve => setTimeout(resolve, 800));
      return res.json({
        content: `### EAOT Architect Copilot (Local Dev Mode)\n\nI can assist you with your Enterprise Architecture concerns. This is a realistic simulated response because your \`GEMINI_API_KEY\` is not currently configured in secrets.\n\nRegarding your request: **"${lastMsg}"**,\nIn standard TOGAF ADM, you would address this in **Phase A (Architecture Vision)** or **Phase B (Business Architecture)** to map the strategic capability. Once the environment variable is loaded, this co-pilot will render real-time Gemini cognitive synthesis.`
      });
    }

    const structuredConversation = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    // Inject the active report as system context if the user has loaded it
    let systemInstruction = `You are "EAOT Architect AI", a brilliant, elite enterprise architect mentor available to assist users. 
You speak in a professional, constructive, and highly knowledgeable tone. Avoid sales hype or unnecessary jargon, but refer masterfully to TOGAF, ITIL, COBIT, archimate diagrams, capability models, risk indices (STRIDE, DREAD), and industrial automation (ISA-95).`;

    if (contextReport) {
      systemInstruction += `\n\nActive Context Assessment Report:\nTitle: ${contextReport.title}\nIndustry: ${contextReport.industry}\nMaturity Score: ${contextReport.metrics?.maturityScore}%\nReviewing context sections:\n${JSON.stringify(contextReport.sections || {})}\n\nThe user might ask specific operational implementation questions about this generated report. Use this loaded data to formulate precise, custom-engineered recommendations.`;
    }

    // Format chat history
    // Since we are using standard generateContent for conversational messages:
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: messages.map((m: any) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return res.json({
      content: response.text || "No response generated."
    });
  } catch (err: any) {
    console.error("Chat Intelligence Error:", err);
    res.status(500).json({ error: "Failed to query chat intelligence.", details: err.message });
  }
});

// ==========================================
// MOCK DATA FACTORY FOR GRACEFUL PREVIEWS
// ==========================================
function getMockAssessmentResponse(industry: string, objective: string, framework: string) {
  const selectedIndustry = industry || "Energy & Utilities";
  const selectedFramework = framework || "TOGAF ADM";
  
  return {
    "title": `Enterprise Transformation Blueprint - ${selectedIndustry} (EAOT AI-Generated Demo)`,
    "score": 68,
    "metrics": {
      "maturityScore": 58,
      "cloudReadiness": 72,
      "securityPosture": 45,
      "otItAlignment": 35
    },
    "riskLevel": "Medium",
    "topCapabilities": [
      "Real-time SCADA Edge Telemetry Data Ingestion",
      "Unified Predictive Asset Monitoring & Scheduling",
      "Customer Outage Notification Automation",
      "Decentralized Field Force Task Lifecycle Dispatching"
    ],
    "gapsIdentified": [
      "Lack of OPC-UA Unified Broker for edge machines leading to siloed operational data.",
      "Incompatible legacy relational databases failing to serve high-throughput analytics.",
      "Absence of Zero-Trust security at the OT/IT demilitarized zone gateway perimeter.",
      "Manual API integration testing cycles slowing the release of customer experience features."
    ],
    "sections": {
      "executiveSummary": `The enterprise architecture strategic assessment for the ${selectedIndustry} segment maps out a roadmap towards digital-first operational superiority. In concert with core strategic mandates, our analysis targets the modernization of monolithic operational silos, enabling predictive asset allocation, and safeguarding infrastructure perimeters. Implementing a decoupled cloud-native messaging pipeline will reduce mean-time-to-resolution (MTTR) by 40% and establish a scalable foundation for Gemini-powered autonomous intelligence. Crucial and immediate quick-wins involve securing edge brokers and deploying cloud-native middleware components.`,
      "businessArchitecture": `Our Capability Map aligns direct operational business processes under high-value capabilities. High-priority functional units include Real-time Edge Ingestion, Fleet Asset Optimizing, and Zero-Trust Identity synchronization. Structuring functions into discrete domain-specific APIs decouples business processes, enabling parallel feature cycles and preventing legacy code regression. Core metrics show that aligning these capabilities explicitly will drive a 30% increase in operational productivity.`,
      "applicationArchitecture": `The current application landscape is built around legacy, on-premises applications, creating severe data silos. We propose retiring these isolated, single-tenant apps and migrating functional workflows into a unified microservices backend. Standardizing communication through Event-Driven messaging (e.g., Apache Kafka or RabbitMQ) protects current state records while enabling microservices to serve concurrent clients, dramatically increasing platform throughput.`,
      "technologyArchitecture": `Standardizing on a Hybrid Cloud architecture with Kubernetes containers ensures uniform deployments from on-prem field devices to cloud-based systems. Deploying lightweight, secure operational brokers on localized gateways ensures low-latency processing and buffers traffic during network dropouts. Relational storage for customer accounts is complemented by high-performance time-series databases for massive sensory payloads.`,
      "dataArchitecture": `Moving towards a decentralized Data Mesh structure allows data domains to take complete ownership of their data products. Setting up standard schemas and data cataloging guarantees data governance and simplifies compliance. A streaming ETL server cleanses telemetry inputs before writing to data lakes, preparing the data for AI models and business diagnostics.`,
      "securityArchitecture": `Implementing Zero-Trust concepts strictly across the organization protects critical assets. We will enforce Multi-factor SSO, deploy secure API gateways to manage client access, and encrypt all data in transit using TLS 1.3 and at rest with AES-256. Continuous vulnerability scans and audit logs will ensure real-time security tracking and prevent threats.`,
      "otItIntegration": `OT/IT alignment represents the biggest operational opportunity. Standardizing protocols around modern OPC-UA and MQTT-SN standards permits safe integration of industrial equipment into microservices. A secure, demilitarized zone gateway architecture allows read-only data queries from IT applications without exposing heavy industrial machinery to potential exterior threats.`,
      "currentStateAssessment": `The current state assessment reveals extensive technical debt. Over-reliance on localized on-premises systems degrades application response times. Siloed databases require manual data consolidation, wasting developer time. This architecture blocks the implementation of real-time diagnostics and degrades user experience.`,
      "gapAnalysis": `The gap analysis highlights major discrepancies between current capabilities and future state architectures. Main action items require replacing monolithic databases with containerized services and introducing uniform API specifications. Standardizing edge data schemas is essential to remove tedious translation layers and enable direct digital pipelines.`,
      "architectureRisks": `Modernization risks are mainly focused on legacy vendor lock-in and potential OT downtime during broker updates. Migrating cloud data models could trigger transient compliance audits if data policies are not documented in detail. Mitigation strategies call for phased container deployments, secure offline buffering, and parallel sandbox testing environment setups.`,
      "recommendations": `Our technical recommendations prioritize migrating core workflows to scalable cloud platforms and using modern containerized instances. Standardizing all telemetry APIs around high-throughput REST or WebSockets improves communication speeds. Utilizing time-series repositories for industrial metrics drastically minimizes cloud storage expenses.`,
      "transformationRoadmap": `The digital transition is structured in sequential major phases. Initial steps focus on edge gateway security and time-series pipelines. The second phase establishes microservices and automated cloud databases. The final phases optimize automated resource scheduling and enable full Gemini-powered architecture intelligence tools.`,
      "togafAlignment": `This assessment perfectly aligns with standard ${selectedFramework} guidelines. Workflows match the ADM Phase B Business Architecture, Phase C Application/Data Architectures, and Phase D Technology Architecture principles. Governance structures implement Phase G guidelines, ensuring all services conform with enterprise architecture principles.`,
      "capabilityMapping": `Each modernization initiative is mapped directly to a business value outcome. Decoupling customer registries reduces customer database load by 50%. Setting up the time-series pipeline enables predictive failure alerts, potentially avoiding expensive system outages and maximizing asset lifetimes.`,
      "futureStateArchitecture": `The target digital ecosystem will operate as an agile, event-driven platform. Automated processing pipelines feed operational analytics real-time. Cloud infrastructure automatically scales alongside user traffic. These modern layers provide the perfect sandbox to deploy EAOT AI tools, creating massive and scalable business value.`
    },
    "roadmapPhases": [
      {
        "phase": "Phase 1: Gateway Modernization & Zone Hardening",
        "timeline": "0-3 Months",
        "tasks": [
          "Deploy containerized secure OPC-UA edge brokers at localized automation hubs.",
          "Activate end-to-end TLS 1.3 encryption across all client and server endpoints.",
          "Implement unified OpenID Connect authentication for both IT operations and user profiles."
        ]
      },
      {
        "phase": "Phase 2: Decentralized Event Mesh Setup",
        "timeline": "3-9 Months",
        "tasks": [
          "Establish a high-throughput Apache Kafka event hub to streamline asset records.",
          "Migrate legacy relational database segments into containerized cloud instances.",
          "Deploy API Gateway manager to organize internal and external microservice routing."
        ]
      },
      {
        "phase": "Phase 3: Cognitive Integration & Analytics",
        "timeline": "9-18 Months",
        "tasks": [
          "Enable time-series telemetry databases to archive raw automation metrics efficiently.",
          "Integrate real-time AI agents to generate automated predictive maintenance workflows.",
          "Activate EAOT AI workspace globally to support digital transformation leaders."
        ]
      }
    ]
  };
}

// ==========================================
// 3. VITE DEPLOYMENT WORKFLOW MIDDLEWARE
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static enterprise production client files from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[EAOT] Server running securely at Address: http://0.0.0.0:${PORT}`);
  });
}

startServer();
