import {
  type User,
  type InsertUser,
  type Startup,
  type InsertStartup,
  type Conversation,
  type InsertConversation,
  type Message,
  type InsertMessage,
  type Resource,
  type InsertResource,
  type Notification,
  type InsertNotification,
  type Favorite,
  type InsertFavorite,
  type ConversationWithUser,
  type MessageWithSender,
  type StartupWithOwner,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Startup methods
  getStartup(id: string): Promise<Startup | undefined>;
  getStartupsByUserId(userId: string): Promise<Startup[]>;
  getAllStartups(): Promise<Startup[]>;
  createStartup(startup: InsertStartup): Promise<Startup>;
  updateStartup(id: string, updates: Partial<Startup>): Promise<Startup | undefined>;
  deleteStartup(id: string): Promise<boolean>;

  // Conversation methods
  getConversation(id: string): Promise<Conversation | undefined>;
  getConversationsByUserId(userId: string): Promise<ConversationWithUser[]>;
  getConversationBetweenUsers(user1Id: string, user2Id: string): Promise<Conversation | undefined>;
  createConversation(conversation: InsertConversation): Promise<Conversation>;
  updateConversation(id: string, updates: Partial<Conversation>): Promise<Conversation | undefined>;

  // Message methods
  getMessage(id: string): Promise<Message | undefined>;
  getMessagesByConversationId(conversationId: string): Promise<MessageWithSender[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<Message | undefined>;

  // Resource methods
  getResource(id: string): Promise<Resource | undefined>;
  getAllResources(): Promise<Resource[]>;
  getResourcesByCategory(category: string): Promise<Resource[]>;
  getFeaturedResources(): Promise<Resource[]>;
  createResource(resource: InsertResource): Promise<Resource>;

  // Notification methods
  getNotification(id: string): Promise<Notification | undefined>;
  getNotificationsByUserId(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<Notification | undefined>;

  // Favorite methods
  getFavorite(id: string): Promise<Favorite | undefined>;
  getFavoritesByUserId(userId: string): Promise<Favorite[]>;
  createFavorite(favorite: InsertFavorite): Promise<Favorite>;
  deleteFavorite(userId: string, favoriteUserId: string): Promise<boolean>;
  isFavorite(userId: string, favoriteUserId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private startups: Map<string, Startup>;
  private conversations: Map<string, Conversation>;
  private messages: Map<string, Message>;
  private resources: Map<string, Resource>;
  private notifications: Map<string, Notification>;
  private favorites: Map<string, Favorite>;

  constructor() {
    this.users = new Map();
    this.startups = new Map();
    this.conversations = new Map();
    this.messages = new Map();
    this.resources = new Map();
    this.notifications = new Map();
    this.favorites = new Map();

    // Seed some initial data
    this.seedData();
  }

  private async seedData() {
    // Seed sample users
    const sampleUsers: InsertUser[] = [
      {
        email: 'sarah@techflow.ai',
        name: 'Sarah Chen',
        firstName: 'Sarah',
        authProvider: 'email',
        password: 'password123',
        companyName: 'TechFlow AI',
        industry: 'Artificial Intelligence',
        location: 'San Francisco, CA',
      },
      {
        email: 'michael@finwave.com',
        name: 'Michael Rodriguez',
        firstName: 'Michael',
        authProvider: 'email',
        password: 'password123',
        companyName: 'FinWave',
        industry: 'FinTech',
        location: 'New York, NY',
      },
      {
        email: 'emily@greentech.com',
        name: 'Emily Watson',
        firstName: 'Emily',
        authProvider: 'email',
        password: 'password123',
        companyName: 'GreenTech Solutions',
        industry: 'Sustainability',
        location: 'Austin, TX',
      },
    ];

    const userIds: string[] = [];
    for (const userData of sampleUsers) {
      const user = await this.createUser(userData);
      userIds.push(user.id);
    }

    // Seed sample startups
    const sampleStartups: InsertStartup[] = [
      {
        userId: userIds[0],
        name: 'TechFlow AI',
        description: 'Building the future of AI-powered workflow automation for modern startups and enterprises',
        industry: 'Artificial Intelligence',
        stage: 'Series A',
        location: 'San Francisco, CA',
        teamSize: 25,
        fundingStage: 'series-a',
        lookingFor: ['Investors', 'Advisors'],
      },
      {
        userId: userIds[1],
        name: 'FinWave',
        description: 'Democratizing access to financial tools for small businesses and freelancers',
        industry: 'FinTech',
        stage: 'Seed',
        location: 'New York, NY',
        teamSize: 12,
        fundingStage: 'seed',
        lookingFor: ['Engineers', 'Investors'],
      },
      {
        userId: userIds[2],
        name: 'GreenTech Solutions',
        description: 'Innovative carbon footprint reduction solutions for businesses',
        industry: 'Sustainability',
        stage: 'Seed',
        location: 'Austin, TX',
        teamSize: 8,
        fundingStage: 'seed',
        lookingFor: ['Co-founder', 'Advisors'],
      },
    ];

    for (const startupData of sampleStartups) {
      await this.createStartup(startupData);
    }

    // Seed sample resources
    const sampleResources: InsertResource[] = [
      {
        title: 'The Ultimate Guide to Finding Product-Market Fit',
        description: 'Learn how to identify and validate your product-market fit',
        category: 'guides',
        url: 'https://example.com/pmf-guide',
        author: 'Sarah Johnson',
        readTime: 12,
        featured: true,
      },
      {
        title: 'How to Pitch Your Startup to Investors',
        description: 'Master the art of pitching your startup idea',
        category: 'articles',
        url: 'https://example.com/pitch-guide',
        author: 'Michael Chen',
        readTime: 8,
        featured: true,
      },
      {
        title: 'Building a Remote-First Company Culture',
        description: 'Create a thriving remote-first organization',
        category: 'videos',
        url: 'https://example.com/remote-culture',
        author: 'Emma Wilson',
        readTime: 15,
        featured: false,
      },
      {
        title: 'Essential Growth Hacking Strategies for 2024',
        description: 'Learn modern growth hacking techniques',
        category: 'guides',
        url: 'https://example.com/growth-hacking',
        author: 'David Park',
        readTime: 10,
        featured: false,
      },
      {
        title: 'Fundraising 101: From Seed to Series A',
        description: 'Complete guide to startup fundraising',
        category: 'articles',
        url: 'https://example.com/fundraising',
        author: 'Lisa Martinez',
        readTime: 14,
        featured: true,
      },
    ];

    for (const resourceData of sampleResources) {
      const id = randomUUID();
      this.resources.set(id, { ...resourceData, id, createdAt: new Date() });
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      id,
      welcomePreferences: insertUser.welcomePreferences || [],
      profileVisibility: insertUser.profileVisibility || 'public',
      messagingPrivacy: insertUser.messagingPrivacy || 'anyone',
      messageNotifications: insertUser.messageNotifications ?? true,
      favoritesNotifications: insertUser.favoritesNotifications ?? true,
      authProvider: insertUser.authProvider || 'email',
      profileImage: insertUser.profileImage || null,
      profileVideo: insertUser.profileVideo || null,
      startupStory: insertUser.startupStory || null,
      companyName: insertUser.companyName || null,
      location: insertUser.location || null,
      industry: insertUser.industry || null,
      goals: insertUser.goals || null,
      favoriteStartup: insertUser.favoriteStartup || null,
      password: insertUser.password || null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Startup methods
  async getStartup(id: string): Promise<Startup | undefined> {
    return this.startups.get(id);
  }

  async getStartupsByUserId(userId: string): Promise<Startup[]> {
    return Array.from(this.startups.values()).filter(startup => startup.userId === userId);
  }

  async getAllStartups(): Promise<Startup[]> {
    return Array.from(this.startups.values());
  }

  async createStartup(insertStartup: InsertStartup): Promise<Startup> {
    const id = randomUUID();
    const startup: Startup = { 
      ...insertStartup,
      id,
      location: insertStartup.location || null,
      website: insertStartup.website || null,
      logoUrl: insertStartup.logoUrl || null,
      coverImage: insertStartup.coverImage || null,
      teamSize: insertStartup.teamSize || null,
      fundingStage: insertStartup.fundingStage || null,
      lookingFor: insertStartup.lookingFor || [],
      createdAt: new Date(),
    };
    this.startups.set(id, startup);
    return startup;
  }

  async updateStartup(id: string, updates: Partial<Startup>): Promise<Startup | undefined> {
    const startup = this.startups.get(id);
    if (!startup) return undefined;
    const updatedStartup = { ...startup, ...updates };
    this.startups.set(id, updatedStartup);
    return updatedStartup;
  }

  async deleteStartup(id: string): Promise<boolean> {
    return this.startups.delete(id);
  }

  // Conversation methods
  async getConversation(id: string): Promise<Conversation | undefined> {
    return this.conversations.get(id);
  }

  async getConversationsByUserId(userId: string): Promise<ConversationWithUser[]> {
    const userConversations = Array.from(this.conversations.values())
      .filter(conv => conv.participant1Id === userId || conv.participant2Id === userId);

    const conversationsWithUsers: ConversationWithUser[] = [];
    for (const conv of userConversations) {
      const otherUserId = conv.participant1Id === userId ? conv.participant2Id : conv.participant1Id;
      const otherUser = await this.getUser(otherUserId);
      if (otherUser) {
        const lastMessage = conv.lastMessageId ? await this.getMessage(conv.lastMessageId) : undefined;
        conversationsWithUsers.push({
          ...conv,
          otherUser,
          lastMessage,
        });
      }
    }

    return conversationsWithUsers.sort((a, b) => 
      b.lastMessageTime.getTime() - a.lastMessageTime.getTime()
    );
  }

  async getConversationBetweenUsers(user1Id: string, user2Id: string): Promise<Conversation | undefined> {
    return Array.from(this.conversations.values()).find(
      conv => 
        (conv.participant1Id === user1Id && conv.participant2Id === user2Id) ||
        (conv.participant1Id === user2Id && conv.participant2Id === user1Id)
    );
  }

  async createConversation(insertConversation: InsertConversation): Promise<Conversation> {
    const id = randomUUID();
    const conversation: Conversation = {
      ...insertConversation,
      id,
      lastMessageId: null,
      lastMessageTime: new Date(),
      createdAt: new Date(),
    };
    this.conversations.set(id, conversation);
    return conversation;
  }

  async updateConversation(id: string, updates: Partial<Conversation>): Promise<Conversation | undefined> {
    const conversation = this.conversations.get(id);
    if (!conversation) return undefined;
    const updatedConversation = { ...conversation, ...updates };
    this.conversations.set(id, updatedConversation);
    return updatedConversation;
  }

  // Message methods
  async getMessage(id: string): Promise<Message | undefined> {
    return this.messages.get(id);
  }

  async getMessagesByConversationId(conversationId: string): Promise<MessageWithSender[]> {
    const conversationMessages = Array.from(this.messages.values())
      .filter(msg => msg.conversationId === conversationId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

    const messagesWithSenders: MessageWithSender[] = [];
    for (const msg of conversationMessages) {
      const sender = await this.getUser(msg.senderId);
      if (sender) {
        messagesWithSenders.push({ ...msg, sender });
      }
    }

    return messagesWithSenders;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      type: insertMessage.type || 'text',
      read: false,
      createdAt: new Date(),
    };
    this.messages.set(id, message);

    // Update conversation's last message
    await this.updateConversation(insertMessage.conversationId, {
      lastMessageId: id,
      lastMessageTime: message.createdAt,
    });

    return message;
  }

  async markMessageAsRead(id: string): Promise<Message | undefined> {
    const message = this.messages.get(id);
    if (!message) return undefined;
    const updatedMessage = { ...message, read: true };
    this.messages.set(id, updatedMessage);
    return updatedMessage;
  }

  // Resource methods
  async getResource(id: string): Promise<Resource | undefined> {
    return this.resources.get(id);
  }

  async getAllResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  async getResourcesByCategory(category: string): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(resource => resource.category === category);
  }

  async getFeaturedResources(): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(resource => resource.featured);
  }

  async createResource(insertResource: InsertResource): Promise<Resource> {
    const id = randomUUID();
    const resource: Resource = {
      ...insertResource,
      id,
      featured: insertResource.featured || false,
      createdAt: new Date(),
    };
    this.resources.set(id, resource);
    return resource;
  }

  // Notification methods
  async getNotification(id: string): Promise<Notification | undefined> {
    return this.notifications.get(id);
  }

  async getNotificationsByUserId(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter(notif => notif.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = {
      ...insertNotification,
      id,
      read: false,
      createdAt: new Date(),
    };
    this.notifications.set(id, notification);
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<Notification | undefined> {
    const notification = this.notifications.get(id);
    if (!notification) return undefined;
    const updatedNotification = { ...notification, read: true };
    this.notifications.set(id, updatedNotification);
    return updatedNotification;
  }

  // Favorite methods
  async getFavorite(id: string): Promise<Favorite | undefined> {
    return this.favorites.get(id);
  }

  async getFavoritesByUserId(userId: string): Promise<Favorite[]> {
    return Array.from(this.favorites.values()).filter(fav => fav.userId === userId);
  }

  async createFavorite(insertFavorite: InsertFavorite): Promise<Favorite> {
    const id = randomUUID();
    const favorite: Favorite = { ...insertFavorite, id, createdAt: new Date() };
    this.favorites.set(id, favorite);
    return favorite;
  }

  async deleteFavorite(userId: string, favoriteUserId: string): Promise<boolean> {
    const favorite = Array.from(this.favorites.values()).find(
      fav => fav.userId === userId && fav.favoriteUserId === favoriteUserId
    );
    if (favorite) {
      return this.favorites.delete(favorite.id);
    }
    return false;
  }

  async isFavorite(userId: string, favoriteUserId: string): Promise<boolean> {
    return Array.from(this.favorites.values()).some(
      fav => fav.userId === userId && fav.favoriteUserId === favoriteUserId
    );
  }
}

export const storage = new MemStorage();
