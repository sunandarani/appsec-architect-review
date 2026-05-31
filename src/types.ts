/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ApplicationType = 'Homegrown' | 'SaaS' | 'COTS';

export interface ServiceNowApp {
  appId: string;
  appName: string;
  applicationType: ApplicationType;
  businessOwner: string;
  technicalOwner: string;
  productOwner?: string; // Optional field
  businessUnit: string;
  hostingModel: string;
  dataClassification: string;
  businessCriticality: string;
  internetFacing: 'Yes' | 'No' | string;
  authenticationMethod: string;
  environment: string;
  technologyStack: string;
  supportGroup: string;
  lastUpdated: string;
}

export type ChecklistStatus = 'Unanswered' | 'Complete' | 'Not Applicable' | 'Needs Help';

export interface ChecklistItem {
  id: string; // unique ID
  category: string;
  title: string;
  required: boolean; // some critical items might require evidence
}

export interface UserChecklistState {
  itemId: string;
  status: ChecklistStatus;
  comment: string;
  uploadedFileName?: string;
  uploadedFileSize?: string;
}

export interface DraftState {
  selectedAppId: string;
  checklistStates: Record<string, UserChecklistState>;
  overallComments: string;
  savedAt: string;
}

export interface SubmissionData {
  appId: string;
  appName: string;
  applicationType: ApplicationType;
  businessOwner: string;
  technicalOwner: string;
  dataClassification: string;
  businessCriticality: string;
  checklistAnswers: Record<string, UserChecklistState>;
  completionPercentage: number;
  needsHelpItemsCount: number;
  missingRequiredEvidenceCount: number;
  overallComments: string;
  submittedAt: string;
}
