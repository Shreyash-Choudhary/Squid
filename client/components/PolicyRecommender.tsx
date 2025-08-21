import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Shield, IndianRupee, CheckCircle, Info } from "lucide-react";

interface HealthPolicy {
  id: string;
  name: string;
  provider: string;
  coverage: string;
  premium: number;
  coverageAmount: string;
  diseases: string[];
  features: string[];
  type: "monthly" | "annual";
  recommended?: boolean;
}

const mockPolicies: HealthPolicy[] = [
  {
    id: "1",
    name: "Diabetes Care Plus",
    provider: "HealthFirst Insurance",
    coverage: "Comprehensive diabetes management",
    premium: 299,
    coverageAmount: "₹5L",
    diseases: ["diabetes", "hypertension"],
    features: [
      "Free glucose monitoring strips",
      "Annual eye check-ups",
      "Diabetic foot care",
      "Nutritionist consultations"
    ],
    type: "monthly",
    recommended: true
  },
  {
    id: "2",
    name: "Heart Care Premium",
    provider: "CardioProtect",
    coverage: "Complete cardiovascular protection",
    premium: 450,
    coverageAmount: "₹10L",
    diseases: ["heart", "hypertension"],
    features: [
      "24/7 cardiac emergency",
      "Angioplasty coverage",
      "Cardiac rehabilitation",
      "Preventive health check-ups"
    ],
    type: "monthly",
    recommended: true
  },
  {
    id: "3",
    name: "Hypertension Care Basic",
    provider: "WellCare Insurance",
    coverage: "Blood pressure management",
    premium: 199,
    coverageAmount: "₹3L",
    diseases: ["hypertension"],
    features: [
      "BP monitoring device",
      "Monthly doctor consultations",
      "Medication coverage",
      "Lifestyle coaching"
    ],
    type: "monthly"
  },
  {
    id: "4",
    name: "Complete Health Shield",
    provider: "MegaHealth",
    coverage: "Comprehensive health coverage",
    premium: 15000,
    coverageAmount: "₹25L",
    diseases: ["diabetes", "heart", "hypertension", "cancer", "stroke"],
    features: [
      "Worldwide coverage",
      "All major diseases covered",
      "No waiting period",
      "Cashless treatment",
      "Family floater option"
    ],
    type: "annual",
    recommended: true
  },
  {
    id: "5",
    name: "Senior Citizen Health Plan",
    provider: "AgeCare Insurance",
    coverage: "Specialized elderly care",
    premium: 800,
    coverageAmount: "₹8L",
    diseases: ["diabetes", "heart", "hypertension", "arthritis"],
    features: [
      "No age limit",
      "Pre-existing conditions covered",
      "Home healthcare",
      "Emergency ambulance"
    ],
    type: "monthly"
  }
];

export function PolicyRecommender({ userRisks }: { userRisks?: { heart: number; diabetes: number; hypertension: number } }) {
  const [recommendedPolicies, setRecommendedPolicies] = useState<HealthPolicy[]>([]);

  useEffect(() => {
    if (userRisks) {
      const filtered = mockPolicies.filter(policy => {
        let isRelevant = false;
        
        if (userRisks.diabetes > 40 && policy.diseases.includes("diabetes")) {
          isRelevant = true;
        }
        if (userRisks.heart > 40 && policy.diseases.includes("heart")) {
          isRelevant = true;
        }
        if (userRisks.hypertension > 40 && policy.diseases.includes("hypertension")) {
          isRelevant = true;
        }
        
        return isRelevant;
      });
      
      setRecommendedPolicies(filtered.length > 0 ? filtered : mockPolicies.slice(0, 3));
    } else {
      setRecommendedPolicies(mockPolicies);
    }
  }, [userRisks]);

  const handleApplyPolicy = (policyId: string) => {
    const policy = mockPolicies.find(p => p.id === policyId);
    alert(`Application initiated for ${policy?.name}. You will be redirected to the provider's website.`);
  };

  const getRecommendationReason = (policy: HealthPolicy) => {
    if (!userRisks) return null;
    
    const reasons = [];
    if (userRisks.diabetes > 40 && policy.diseases.includes("diabetes")) {
      reasons.push("High diabetes risk detected");
    }
    if (userRisks.heart > 40 && policy.diseases.includes("heart")) {
      reasons.push("Cardiovascular risk identified");
    }
    if (userRisks.hypertension > 40 && policy.diseases.includes("hypertension")) {
      reasons.push("Hypertension risk found");
    }
    
    return reasons.length > 0 ? reasons.join(", ") : null;
  };

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          Health Policy Recommendations
        </CardTitle>
        <CardDescription>
          {userRisks 
            ? "Based on your health risk assessment, here are personalized insurance recommendations"
            : "Explore health insurance policies to protect yourself and your family"
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendedPolicies.map(policy => (
            <Card key={policy.id} className={`relative ${policy.recommended ? 'ring-2 ring-primary' : ''}`}>
              {policy.recommended && (
                <Badge className="absolute -top-2 left-4 bg-primary">
                  Recommended
                </Badge>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{policy.name}</CardTitle>
                    <CardDescription className="font-medium text-primary">
                      {policy.provider}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-2xl font-bold">
                      <IndianRupee className="h-5 w-5" />
                      {policy.premium.toLocaleString()}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      /{policy.type}
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Coverage</h4>
                  <p className="text-sm text-muted-foreground">{policy.coverage}</p>
                  <Badge variant="outline" className="mt-1">
                    Up to {policy.coverageAmount}
                  </Badge>
                </div>
                
                {getRecommendationReason(policy) && (
                  <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          Why this is recommended:
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          {getRecommendationReason(policy)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                <div>
                  <h4 className="font-medium mb-2">Key Features</h4>
                  <ul className="space-y-1">
                    {policy.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Covers</h4>
                  <div className="flex flex-wrap gap-1">
                    {policy.diseases.map(disease => (
                      <Badge key={disease} variant="secondary" className="text-xs capitalize">
                        {disease === "heart" ? "Heart Disease" : disease}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <Button 
                  onClick={() => handleApplyPolicy(policy.id)}
                  className="w-full"
                  variant={policy.recommended ? "default" : "outline"}
                >
                  Apply Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h3 className="font-medium mb-2">Important Note</h3>
          <p className="text-sm text-muted-foreground">
            These recommendations are based on your health risk assessment. Please consult with insurance 
            advisors and read policy documents carefully before making a decision. Prices and terms may vary 
            based on age, medical history, and other factors.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
