// src/models/legalContent.model.ts
import { db } from "../config/firebase.config";

export interface ContactInfo {
  name: string;
  email: string;
  application: string;
  playStore: string;
}

export interface Subsection {
  id: string;
  title: string;
  content: string;
  items: string[];
  note?: string;
}

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface PolicySection {
  order: number;
  id: string;
  title: string;
  content: string;
  items: string[] | DefinitionItem[];
  subsections?: Subsection[];
  note?: string;
}

export interface PrivacyPolicyData {
  title: string;
  version: string;
  lastUpdated: Date | FirebaseFirestore.Timestamp;
  applicableTo: string[];
  contact: ContactInfo;
  copyright: string;
  sections: PolicySection[];
}

export class LegalContentModel {
  private static collection = "legal_content";

  static async getPrivacyPolicy(): Promise<PrivacyPolicyData | null> {
    try {
      const docRef = db
        .collection(this.collection)
        .doc("privacy_policy_mybiomtrx");
      const docSnap = await docRef.get();

      if (!docSnap.exists) {
        return null;
      }

      const data = docSnap.data() as PrivacyPolicyData;

      // Always return sections sorted by order
      if (Array.isArray(data.sections)) {
        data.sections.sort((a, b) => a.order - b.order);
      }

      return data;
    } catch (error) {
      throw error;
    }
  }
}