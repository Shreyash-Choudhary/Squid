import { useState } from "react";
import { HealthRiskPredictor } from "../components/HealthRiskPredictor";
import { DoctorConnect } from "../components/DoctorConnect";
import { PolicyRecommender } from "../components/PolicyRecommender";
import { EmergencySOSButton } from "../components/EmergencySOSButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Activity, 
  Shield, 
  Zap, 
  MessageSquare, 
  MapPin, 
  Newspaper,
  Heart,
  Stethoscope,
  Phone,
  Bot,
  GraduationCap,
  Users
} from "lucide-react";

interface RiskResults {
  heart: number;
  diabetes: number;
  hypertension: number;
}

export default function Index() {
  const [currentView, setCurrentView] = useState<"home" | "doctor">("home");
  const [userRisks, setUserRisks] = useState<RiskResults | null>(null);

  // Mock data for other components
  const mockHealthNews = [
    {
      title: "New Study Shows 30-Minute Daily Walk Reduces Heart Disease Risk by 35%",
      source: "Medical Times",
      time: "2 hours ago",
      category: "Cardiology"
    },
    {
      title: "Breakthrough in Diabetes Treatment: New Insulin Delivery System",
      source: "Health Today",
      time: "4 hours ago",
      category: "Endocrinology"
    },
    {
      title: "Mental Health Awareness: Signs of Stress and Management Techniques",
      source: "Wellness Journal",
      time: "6 hours ago",
      category: "Mental Health"
    }
  ];

  const mockNearbyHospitals = [
    { name: "Apollo Hospital", distance: "2.3 km", type: "Multi-specialty", rating: 4.8 },
    { name: "Fortis Healthcare", distance: "3.1 km", type: "Cardiac Center", rating: 4.7 },
    { name: "Max Hospital", distance: "4.2 km", type: "Emergency Care", rating: 4.6 }
  ];

  if (currentView === "doctor") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <DoctorConnect onBack={() => setCurrentView("home")} />
        </div>
        <EmergencySOSButton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">HealthAssist AI</h1>
                <p className="text-sm text-muted-foreground">Your Personal Health Companion</p>
              </div>
            </div>
            <Badge variant="outline" className="flex items-center gap-1">
              <Activity className="h-3 w-3" />
              AI Powered
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Take Control of Your Health with 
            <span className="text-primary"> AI-Powered Insights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get personalized health risk assessments, connect with doctors, 
            access emergency services, and stay informed with the latest health news.
          </p>
        </div>

        <Tabs defaultValue="assessment" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-7 h-auto p-1">
            <TabsTrigger value="assessment" className="flex flex-col gap-1 p-3">
              <Activity className="h-4 w-4" />
              <span className="text-xs">Assessment</span>
            </TabsTrigger>
            <TabsTrigger value="policy" className="flex flex-col gap-1 p-3">
              <Shield className="h-4 w-4" />
              <span className="text-xs">Insurance</span>
            </TabsTrigger>
            <TabsTrigger value="training" className="flex flex-col gap-1 p-3">
              <GraduationCap className="h-4 w-4" />
              <span className="text-xs">Training</span>
            </TabsTrigger>
            <TabsTrigger value="chatbot" className="flex flex-col gap-1 p-3">
              <Bot className="h-4 w-4" />
              <span className="text-xs">AI Coach</span>
            </TabsTrigger>
            <TabsTrigger value="hospitals" className="flex flex-col gap-1 p-3">
              <MapPin className="h-4 w-4" />
              <span className="text-xs">Hospitals</span>
            </TabsTrigger>
            <TabsTrigger value="news" className="flex flex-col gap-1 p-3">
              <Newspaper className="h-4 w-4" />
              <span className="text-xs">Health News</span>
            </TabsTrigger>
            <TabsTrigger value="community" className="flex flex-col gap-1 p-3">
              <Users className="h-4 w-4" />
              <span className="text-xs">Community</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assessment" className="space-y-8">
            <div className="flex justify-center">
              <HealthRiskPredictor onDoctorConnect={() => setCurrentView("doctor")} />
            </div>
          </TabsContent>

          <TabsContent value="policy" className="space-y-8">
            <div className="flex justify-center">
              <PolicyRecommender userRisks={userRisks} />
            </div>
          </TabsContent>

          <TabsContent value="training" className="space-y-8">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  Emergency Training Hub
                </CardTitle>
                <CardDescription>
                  Learn life-saving skills through interactive training modules
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="text-center">
                      <Heart className="h-12 w-12 text-red-500 mx-auto mb-2" />
                      <CardTitle className="text-lg">CPR Training</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Learn cardiopulmonary resuscitation with interactive simulations
                      </p>
                      <Button className="w-full">Start Training</Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="text-center">
                      <Zap className="h-12 w-12 text-blue-500 mx-auto mb-2" />
                      <CardTitle className="text-lg">First Aid</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Master basic first aid techniques for common emergencies
                      </p>
                      <Button className="w-full">Start Training</Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="text-center">
                      <Activity className="h-12 w-12 text-green-500 mx-auto mb-2" />
                      <CardTitle className="text-lg">Choking Response</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Learn the Heimlich maneuver and choking emergency response
                      </p>
                      <Button className="w-full">Start Training</Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chatbot" className="space-y-8">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-6 w-6 text-primary" />
                  AI Health Coach
                </CardTitle>
                <CardDescription>
                  Get instant health advice and guidance from our AI assistant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 border rounded-lg p-4 bg-muted/30">
                  <div className="space-y-4 h-full overflow-y-auto">
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div className="bg-card p-3 rounded-lg">
                        <p className="text-sm">
                          Hello! I'm your AI Health Coach. I can help you with health questions, 
                          provide wellness tips, and offer guidance on managing your health. 
                          How can I assist you today?
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <input 
                      className="flex-1 px-3 py-2 border rounded-lg text-sm"
                      placeholder="Type your health question here..."
                    />
                    <Button size="sm">Send</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hospitals" className="space-y-8">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  Nearby Hospitals & Clinics
                </CardTitle>
                <CardDescription>
                  Find healthcare facilities near your location
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockNearbyHospitals.map((hospital, index) => (
                    <Card key={index}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <h3 className="font-medium">{hospital.name}</h3>
                          <p className="text-sm text-muted-foreground">{hospital.type}</p>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-sm">{hospital.distance}</span>
                            <Badge variant="outline">⭐ {hospital.rating}</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-4 w-4 mr-1" />
                            Call
                          </Button>
                          <Button size="sm">
                            <MapPin className="h-4 w-4 mr-1" />
                            Directions
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="news" className="space-y-8">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Newspaper className="h-6 w-6 text-primary" />
                  Health News & Awareness
                </CardTitle>
                <CardDescription>
                  Stay updated with the latest health news and medical breakthroughs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockHealthNews.map((news, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="outline">{news.category}</Badge>
                          <span className="text-xs text-muted-foreground">{news.time}</span>
                        </div>
                        <h3 className="font-medium mb-2">{news.title}</h3>
                        <p className="text-sm text-muted-foreground">Source: {news.source}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="community" className="space-y-8">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-primary" />
                  Health Community
                </CardTitle>
                <CardDescription>
                  Connect with others on similar health journeys
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
                  <p className="text-muted-foreground">
                    Join our health community to share experiences, get support, and learn from others.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <EmergencySOSButton />
    </div>
  );
}
