import { RequestHandler } from "express";

interface PredictRiskRequest {
  age: number;
  gender: string;
  height: number;
  weight: number;
  sleepHours: number;
  exerciseFreq: string;
  smoking: string;
  alcohol: string;
  stress: string;
  medicalHistory: string;
  familyHistory: string;
}

interface PredictRiskResponse {
  heart: number;
  diabetes: number;
  hypertension: number;
  recommendations: string[];
}

export const handlePredictRisk: RequestHandler = (req, res) => {
  try {
    const data: PredictRiskRequest = req.body;

    // Mock AI-based risk calculation
    const bmi = data.weight / ((data.height / 100) ** 2);
    
    // Calculate heart disease risk
    let heartRisk = Math.max(5, Math.min(90, 
      data.age * 0.8 + 
      (bmi > 25 ? 15 : 0) + 
      (data.smoking === "yes" ? 20 : 0) +
      (data.exerciseFreq === "never" ? 10 : 0) +
      (data.stress === "high" ? 8 : 0)
    ));

    // Calculate diabetes risk
    let diabetesRisk = Math.max(5, Math.min(85,
      data.age * 0.6 +
      (bmi > 30 ? 25 : bmi > 25 ? 15 : 0) +
      (data.familyHistory.toLowerCase().includes("diabetes") ? 15 : 0) +
      (data.exerciseFreq === "never" ? 12 : 0)
    ));

    // Calculate hypertension risk
    let hypertensionRisk = Math.max(5, Math.min(80,
      data.age * 0.7 +
      (data.stress === "high" ? 15 : data.stress === "medium" ? 8 : 0) +
      (data.sleepHours < 6 ? 10 : 0) +
      (data.alcohol === "heavy" ? 12 : 0) +
      (bmi > 25 ? 10 : 0)
    ));

    // Generate recommendations
    const recommendations = [];
    
    if (heartRisk > 50) {
      recommendations.push("Consider regular cardiovascular exercise");
      recommendations.push("Reduce stress through meditation or yoga");
      recommendations.push("Schedule regular heart health checkups");
    }
    
    if (diabetesRisk > 50) {
      recommendations.push("Monitor blood sugar levels regularly");
      recommendations.push("Maintain a balanced, low-sugar diet");
      recommendations.push("Consider consulting an endocrinologist");
    }
    
    if (hypertensionRisk > 50) {
      recommendations.push("Reduce sodium intake in your diet");
      recommendations.push("Practice stress management techniques");
      recommendations.push("Monitor blood pressure regularly");
    }
    
    if (bmi > 25) {
      recommendations.push("Consider a weight management program");
      recommendations.push("Increase physical activity gradually");
    }
    
    recommendations.push("Maintain regular sleep schedule (7-9 hours)");
    recommendations.push("Stay hydrated and eat balanced meals");

    const response: PredictRiskResponse = {
      heart: Math.round(heartRisk),
      diabetes: Math.round(diabetesRisk),
      hypertension: Math.round(hypertensionRisk),
      recommendations
    };

    res.json(response);
  } catch (error) {
    console.error("Error in health prediction:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
