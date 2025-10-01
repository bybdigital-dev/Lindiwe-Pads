import { 
  type ContactInquiry, 
  type InsertContactInquiry,
  type ResellerApplication,
  type InsertResellerApplication
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getContactInquiries(): Promise<ContactInquiry[]>;
  createResellerApplication(application: InsertResellerApplication): Promise<ResellerApplication>;
  getResellerApplications(): Promise<ResellerApplication[]>;
}

export class MemStorage implements IStorage {
  private contactInquiries: Map<string, ContactInquiry>;
  private resellerApplications: Map<string, ResellerApplication>;

  constructor() {
    this.contactInquiries = new Map();
    this.resellerApplications = new Map();
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = randomUUID();
    const inquiry: ContactInquiry = {
      ...insertInquiry,
      id,
      createdAt: new Date(),
    };
    this.contactInquiries.set(id, inquiry);
    return inquiry;
  }

  async getContactInquiries(): Promise<ContactInquiry[]> {
    return Array.from(this.contactInquiries.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createResellerApplication(insertApplication: InsertResellerApplication): Promise<ResellerApplication> {
    const id = randomUUID();
    const application: ResellerApplication = {
      ...insertApplication,
      id,
      createdAt: new Date(),
    };
    this.resellerApplications.set(id, application);
    return application;
  }

  async getResellerApplications(): Promise<ResellerApplication[]> {
    return Array.from(this.resellerApplications.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

export const storage = new MemStorage();
