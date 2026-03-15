import { AnalysisType, AnalysisType } from "../../../types";
import {
  Brain,
  MessageCircle,
  Shield,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";

export const feature = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Get instant summaries and insights with Google Gemini AI",
  },
  {
    icon: Users,
    title: "Multi-Tenant",
    description: "Separate organizations with isolated document storage",
  },
  {
    icon: Upload,
    title: "Easy-upload",
    description: "Drag and drop or select files in multiple formats",
  },
  {
    icon: Shield,
    title: "Secure",
    description: "Your documents are encrypted and stored securely",
  },
];

export const step = [
  "Sign up for free account",
  "Create an organization",
  "Upload documents",
  "Get AI analysis instantly",
];

export const allowedTypes = [
  "text/plain",
  "application/pdf",
  "application/msword",
  "text/markdown",
];

export const AnalysisTypes: {
  value: AnalysisType; 
  label: string;
  description: string;
  icon: React.ComponentType<any>;
}[] = [
  {
    value: "summary", 
    label: "Summary",
    description: "Generate comprehensive document summary", 
    icon: Sparkles,
  },
  {
    value: "qa", 
    label:"sfdfsdf",
    description: "Generate questions and answers from document",
    icon: MessageCircle,
  },

];