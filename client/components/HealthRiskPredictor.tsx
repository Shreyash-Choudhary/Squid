import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Heart, Activity, Stethoscope, UserPlus } from "lucide-react";

interface RiskData {
  age: string;
  gender: string;
  height: string;
  weight: string;
  sleepHours: string;
  exerciseFreq: string;
  smoking: string;
  alcohol: string;
  stress: string;
  medicalHistory: string;
  familyHistory: string;
}

interface RiskResults {
  heart: number;
  diabetes: number;
  hypertension: number;
}

export function HealthRiskPredictor({ onDoctorConnect }: { onDoctorConnect: () => void }) {
  const [formData, setFormData] = useState<RiskData>({
    age: "",
    gender: "",
    height: "",
    weight: "",
    sleepHours: "",
    exerciseFreq: "",
    smoking: "",
    alcohol: "",
    stress: "",
    medicalHistory: "",
    familyHistory: "",
  });

  const [results, setResults] = useState<RiskResults | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof RiskData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePredictRisk = async () => {
    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock risk calculation based on form data
    const age = parseInt(formData.age) || 0;
    const bmi = calculateBMI(parseFloat(formData.height), parseFloat(formData.weight));
    const sleepHours = parseInt(formData.sleepHours) || 8;
    
    let heartRisk = Math.min(90, Math.max(5, age * 0.8 + (bmi > 25 ? 15 : 0) + (formData.smoking === "yes" ? 20 : 0)));
    let diabetesRisk = Math.min(85, Math.max(5, age * 0.6 + (bmi > 30 ? 25 : 0) + (formData.familyHistory.toLowerCase().includes("diabetes") ? 15 : 0)));
    let hypertensionRisk = Math.min(80, Math.max(5, age * 0.7 + (formData.stress === "high" ? 15 : 0) + (sleepHours < 6 ? 10 : 0)));

    setResults({
      heart: Math.round(heartRisk),
      diabetes: Math.round(diabetesRisk),
      hypertension: Math.round(hypertensionRisk),
    });
    
    setLoading(false);
  };

  const calculateBMI = (height: number, weight: number): number => {
    if (!height || !weight) return 0;
    const heightInM = height / 100;
    return weight / (heightInM * heightInM);
  };

  const getRiskLevel = (percentage: number): { level: string; color: string } => {
    if (percentage < 30) return { level: "Low", color: "bg-green-500" };
    if (percentage < 60) return { level: "Medium", color: "bg-yellow-500" };
    return { level: "High", color: "bg-red-500" };
  };

  const getRecommendations = (results: RiskResults): string[] => {
    const recommendations = [];
    
    if (results.heart > 50) {
      recommendations.push("Consider cardio exercises and heart-healthy diet");
      recommendations.push("Reduce stress and get regular heart checkups");
    }
    
    if (results.diabetes > 50) {
      recommendations.push("Monitor blood sugar levels regularly");
      recommendations.push("Maintain a balanced diet low in sugar");
    }
    
    if (results.hypertension > 50) {
      recommendations.push("Reduce sodium intake and manage stress");
      recommendations.push("Monitor blood pressure regularly");
    }
    
    recommendations.push("Maintain regular exercise routine");
    recommendations.push("Get adequate sleep (7-9 hours)");
    
    return recommendations;
  };

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center gap-2 justify-center text-2xl">
          <Activity className="h-6 w-6 text-primary" />
          AI Health Risk Predictor
        </CardTitle>
        <CardDescription>
          Get personalized health risk assessment and connect with doctors
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!results ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                placeholder="Enter your age"
                value={formData.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                placeholder="Enter height"
                value={formData.height}
                onChange={(e) => handleInputChange("height", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="Enter weight"
                value={formData.weight}
                onChange={(e) => handleInputChange("weight", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sleep">Sleep Hours</Label>
              <Select value={formData.sleepHours} onValueChange={(value) => handleInputChange("sleepHours", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select sleep hours" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="4">Less than 4 hours</SelectItem>
                  <SelectItem value="6">4-6 hours</SelectItem>
                  <SelectItem value="8">7-8 hours</SelectItem>
                  <SelectItem value="9">More than 8 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="exercise">Exercise Frequency</Label>
              <Select value={formData.exerciseFreq} onValueChange={(value) => handleInputChange("exerciseFreq", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select exercise frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="rarely">Rarely (1-2 times/month)</SelectItem>
                  <SelectItem value="sometimes">Sometimes (1-2 times/week)</SelectItem>
                  <SelectItem value="often">Often (3-4 times/week)</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="smoking">Smoking</Label>
              <Select value={formData.smoking} onValueChange={(value) => handleInputChange("smoking", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select smoking status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">No</SelectItem>
                  <SelectItem value="occasionally">Occasionally</SelectItem>
                  <SelectItem value="yes">Yes, regularly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="alcohol">Alcohol Consumption</Label>
              <Select value={formData.alcohol} onValueChange={(value) => handleInputChange("alcohol", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select alcohol consumption" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">No</SelectItem>
                  <SelectItem value="occasionally">Occasionally</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="heavy">Heavy</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="stress">Stress Level</Label>
              <Select value={formData.stress} onValueChange={(value) => handleInputChange("stress", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select stress level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="medical-history">Medical History</Label>
              <Textarea
                id="medical-history"
                placeholder="Enter any existing medical conditions, medications, surgeries, etc."
                value={formData.medicalHistory}
                onChange={(e) => handleInputChange("medicalHistory", e.target.value)}
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="family-history">Family History</Label>
              <Textarea
                id="family-history"
                placeholder="Enter family history of diseases (diabetes, heart disease, cancer, etc.)"
                value={formData.familyHistory}
                onChange={(e) => handleInputChange("familyHistory", e.target.value)}
              />
            </div>
            
            <div className="md:col-span-2">
              <Button 
                onClick={handlePredictRisk} 
                className="w-full" 
                size="lg"
                disabled={loading || !formData.age || !formData.gender}
              >
                {loading ? "Analyzing..." : "Predict Health Risk"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Your Health Risk Assessment</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Heart className="h-5 w-5 text-red-500" />
                    Heart Disease
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Risk Level</span>
                      <Badge className={getRiskLevel(results.heart).color}>
                        {getRiskLevel(results.heart).level}
                      </Badge>
                    </div>
                    <Progress value={results.heart} className="h-2" />
                    <p className="text-sm text-muted-foreground">{results.heart}% risk</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Activity className="h-5 w-5 text-blue-500" />
                    Diabetes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Risk Level</span>
                      <Badge className={getRiskLevel(results.diabetes).color}>
                        {getRiskLevel(results.diabetes).level}
                      </Badge>
                    </div>
                    <Progress value={results.diabetes} className="h-2" />
                    <p className="text-sm text-muted-foreground">{results.diabetes}% risk</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Stethoscope className="h-5 w-5 text-purple-500" />
                    Hypertension
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Risk Level</span>
                      <Badge className={getRiskLevel(results.hypertension).color}>
                        {getRiskLevel(results.hypertension).level}
                      </Badge>
                    </div>
                    <Progress value={results.hypertension} className="h-2" />
                    <p className="text-sm text-muted-foreground">{results.hypertension}% risk</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Personalized Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {getRecommendations(results).map((rec, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm">{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <div className="flex gap-4">
              <Button onClick={onDoctorConnect} className="flex-1" size="lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Connect with Doctor
              </Button>
              <Button 
                onClick={() => setResults(null)} 
                variant="outline" 
                className="flex-1"
                size="lg"
              >
                Take Assessment Again
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
