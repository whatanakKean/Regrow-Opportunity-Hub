import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface Job {
  id: string;
  title: string;
  company: string;
  companyOverview?: string;
  description: string;
  requirements?: string[];
  salary: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  category: string;
  skills: string[];
  type: 'Full Time' | 'Part Time' | 'Contract';
  deadline: string;
}

export interface UserProfile {
  name: string;
  skills: string[];
  bio: string;
  preferences: {
    categories: string[];
    minSalary: number;
  };
}

export async function matchJobs(userProfile: UserProfile, jobs: Job[]) {
  const prompt = `
    As a career advisor, match the following user profile with the available jobs.
    User Profile:
    - Name: ${userProfile.name}
    - Skills: ${userProfile.skills.join(", ")}
    - Bio: ${userProfile.bio}
    - Preferences: ${userProfile.preferences.categories.join(", ")}
    
    Available Jobs:
    ${jobs.map(j => `- [${j.id}] ${j.title} at ${j.company} (Skills: ${j.skills.join(", ")})`).join("\n")}
    
    Return a JSON array of job IDs that are the best matches, sorted by relevance.
    Example: ["job1", "job3"]
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text || "[]");
    return result as string[];
  } catch (error) {
    console.error("AI Matching Error:", error);
    return jobs.map(j => j.id); // Fallback to all jobs
  }
}
