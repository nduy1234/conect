import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertStartupSchema, insertMessageSchema, insertConversationSchema, insertResourceSchema, insertNotificationSchema, insertFavoriteSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }

      const user = await storage.createUser(userData);
      return res.json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // In a real app, you'd verify password here
      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/social", async (req, res) => {
    try {
      const { provider, name, email } = req.body;
      
      // Check if user exists
      let user = await storage.getUserByEmail(email);
      
      if (!user) {
        // Create new user
        const firstName = name.split(' ')[0];
        user = await storage.createUser({
          email,
          name,
          firstName,
          authProvider: provider,
        });
      }

      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/forgot-password", async (req, res) => {
    try {
      const { email } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        // Don't reveal if user exists
        return res.json({ message: "If the email exists, a reset link has been sent" });
      }

      // In a real app, send password reset email
      return res.json({ message: "If the email exists, a reset link has been sent" });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.patch("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      return res.json(users);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Startup routes
  app.get("/api/startups", async (req, res) => {
    try {
      const { userId, search } = req.query;
      
      let startups = userId 
        ? await storage.getStartupsByUserId(userId as string)
        : await storage.getAllStartups();

      if (search) {
        const searchLower = (search as string).toLowerCase();
        startups = startups.filter(s => 
          s.name.toLowerCase().includes(searchLower) ||
          s.description.toLowerCase().includes(searchLower) ||
          s.industry.toLowerCase().includes(searchLower)
        );
      }

      // Get owner information for each startup
      const startupsWithOwners = await Promise.all(
        startups.map(async (startup) => {
          const owner = await storage.getUser(startup.userId);
          return { ...startup, owner };
        })
      );

      return res.json(startupsWithOwners);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/startups/:id", async (req, res) => {
    try {
      const startup = await storage.getStartup(req.params.id);
      if (!startup) {
        return res.status(404).json({ error: "Startup not found" });
      }

      const owner = await storage.getUser(startup.userId);
      return res.json({ ...startup, owner });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/startups", async (req, res) => {
    try {
      const startupData = insertStartupSchema.parse(req.body);
      const startup = await storage.createStartup(startupData);
      return res.json(startup);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.patch("/api/startups/:id", async (req, res) => {
    try {
      const startup = await storage.updateStartup(req.params.id, req.body);
      if (!startup) {
        return res.status(404).json({ error: "Startup not found" });
      }
      return res.json(startup);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/startups/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteStartup(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Startup not found" });
      }
      return res.json({ message: "Startup deleted successfully" });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Conversation routes
  app.get("/api/conversations", async (req, res) => {
    try {
      const { userId } = req.query;
      
      if (!userId) {
        return res.status(400).json({ error: "userId is required" });
      }

      const conversations = await storage.getConversationsByUserId(userId as string);
      return res.json(conversations);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/conversations", async (req, res) => {
    try {
      const conversationData = insertConversationSchema.parse(req.body);
      
      // Check if conversation already exists
      const existing = await storage.getConversationBetweenUsers(
        conversationData.participant1Id,
        conversationData.participant2Id
      );

      if (existing) {
        return res.json(existing);
      }

      const conversation = await storage.createConversation(conversationData);
      return res.json(conversation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Message routes
  app.get("/api/messages", async (req, res) => {
    try {
      const { conversationId } = req.query;
      
      if (!conversationId) {
        return res.status(400).json({ error: "conversationId is required" });
      }

      const messages = await storage.getMessagesByConversationId(conversationId as string);
      return res.json(messages);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const messageData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(messageData);
      return res.json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.patch("/api/messages/:id/read", async (req, res) => {
    try {
      const message = await storage.markMessageAsRead(req.params.id);
      if (!message) {
        return res.status(404).json({ error: "Message not found" });
      }
      return res.json(message);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Resource routes
  app.get("/api/resources", async (req, res) => {
    try {
      const { category, featured } = req.query;
      
      let resources;
      if (featured === 'true') {
        resources = await storage.getFeaturedResources();
      } else if (category) {
        resources = await storage.getResourcesByCategory(category as string);
      } else {
        resources = await storage.getAllResources();
      }

      return res.json(resources);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/resources/:id", async (req, res) => {
    try {
      const resource = await storage.getResource(req.params.id);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      return res.json(resource);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/resources", async (req, res) => {
    try {
      const resourceData = insertResourceSchema.parse(req.body);
      const resource = await storage.createResource(resourceData);
      return res.json(resource);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Notification routes
  app.get("/api/notifications", async (req, res) => {
    try {
      const { userId } = req.query;
      
      if (!userId) {
        return res.status(400).json({ error: "userId is required" });
      }

      const notifications = await storage.getNotificationsByUserId(userId as string);
      return res.json(notifications);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/notifications", async (req, res) => {
    try {
      const notificationData = insertNotificationSchema.parse(req.body);
      const notification = await storage.createNotification(notificationData);
      return res.json(notification);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.patch("/api/notifications/:id/read", async (req, res) => {
    try {
      const notification = await storage.markNotificationAsRead(req.params.id);
      if (!notification) {
        return res.status(404).json({ error: "Notification not found" });
      }
      return res.json(notification);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Favorite routes
  app.get("/api/favorites", async (req, res) => {
    try {
      const { userId } = req.query;
      
      if (!userId) {
        return res.status(400).json({ error: "userId is required" });
      }

      const favorites = await storage.getFavoritesByUserId(userId as string);
      return res.json(favorites);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/favorites", async (req, res) => {
    try {
      const favoriteData = insertFavoriteSchema.parse(req.body);
      const favorite = await storage.createFavorite(favoriteData);
      return res.json(favorite);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/favorites", async (req, res) => {
    try {
      const { userId, favoriteUserId } = req.body;
      
      if (!userId || !favoriteUserId) {
        return res.status(400).json({ error: "userId and favoriteUserId are required" });
      }

      const deleted = await storage.deleteFavorite(userId, favoriteUserId);
      if (!deleted) {
        return res.status(404).json({ error: "Favorite not found" });
      }
      return res.json({ message: "Favorite removed successfully" });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/favorites/check", async (req, res) => {
    try {
      const { userId, favoriteUserId } = req.query;
      
      if (!userId || !favoriteUserId) {
        return res.status(400).json({ error: "userId and favoriteUserId are required" });
      }

      const isFavorite = await storage.isFavorite(userId as string, favoriteUserId as string);
      return res.json({ isFavorite });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Media upload route (simplified)
  app.post("/api/upload", async (req, res) => {
    try {
      // In a real app, you'd handle file upload here
      // For now, return a mock URL
      const mockUrl = `https://example.com/uploads/${Date.now()}.jpg`;
      return res.json({ url: mockUrl });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
