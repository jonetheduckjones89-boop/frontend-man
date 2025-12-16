import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Lead submission endpoint
  app.post("/api/leads", async (req, res) => {
    try {
      const { company_name, website, email, clinic_type, answers } = req.body;

      // Validate required fields
      if (!company_name || !website || !email) {
        return res.status(400).json({
          message: "Missing required fields: company_name, website, email"
        });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          message: "Invalid email format"
        });
      }

      // URL validation
      if (!website.match(/^https?:\/\/.+/)) {
        return res.status(400).json({
          message: "Invalid website URL format"
        });
      }

      // Create lead in storage
      const lead = await storage.createLead({
        companyName: company_name,
        website,
        email,
        clinicType: clinic_type,
        answers: answers || {},
      });

      // Return success without exposing internal lead data
      return res.status(201).json({
        success: true,
        id: lead.id
      });
    } catch (error) {
      console.error("Error creating lead:", error);
      return res.status(500).json({
        message: "Failed to process request"
      });
    }
  });

  // Optional: Get all leads (for future dashboard - currently no auth)
  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getLeads();
      return res.json({ leads });
    } catch (error) {
      console.error("Error fetching leads:", error);
      return res.status(500).json({
        message: "Failed to fetch leads"
      });
    }
  });

  return httpServer;
}
