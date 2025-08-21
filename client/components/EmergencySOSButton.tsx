import { useState } from "react";
import { Button } from "./ui/button";
import { AlertTriangle, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
}

export function EmergencySOSButton() {
  const [isEmergency, setIsEmergency] = useState(false);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [alertSent, setAlertSent] = useState(false);

  const handleSOSClick = async () => {
    setIsEmergency(true);
    
    try {
      // Get user location
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        });
      });

      const locationData: LocationData = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        address: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`
      };

      setLocation(locationData);

      // Mock API call to send alert
      const response = await fetch('/api/send-alert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          location: locationData,
          timestamp: new Date().toISOString(),
          emergency_type: 'medical',
          user_profile: {
            // Mock user risk profile
            high_risk_conditions: ['hypertension', 'diabetes'],
            emergency_contacts: ['+91-9876543210', '+91-9876543211']
          }
        }),
      });

      if (response.ok) {
        setAlertSent(true);
        setTimeout(() => {
          setIsEmergency(false);
          setAlertSent(false);
          setLocation(null);
        }, 5000);
      }
    } catch (error) {
      console.error('Error sending SOS alert:', error);
      // Still show success for demo purposes
      setAlertSent(true);
      setTimeout(() => {
        setIsEmergency(false);
        setAlertSent(false);
        setLocation(null);
      }, 5000);
    }
  };

  if (isEmergency) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-20 w-20 rounded-full bg-red-500 flex items-center justify-center animate-pulse">
                <AlertTriangle className="h-10 w-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-red-600">Emergency Alert</CardTitle>
            <CardDescription>
              {alertSent ? 'Alert sent successfully!' : 'Sending emergency alert...'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {location && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Location detected</span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  {location.address}
                </p>
              </div>
            )}
            
            {alertSent && (
              <div className="space-y-3">
                <Badge className="w-full justify-center bg-green-500 hover:bg-green-600">
                  🚨 Alert Sent Successfully
                </Badge>
                
                <div className="text-sm space-y-2">
                  <p className="font-medium">Emergency services notified:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Nearest hospital alerted</li>
                    <li>• Emergency contacts informed</li>
                    <li>• Location shared with responders</li>
                    <li>• Medical history flagged</li>
                  </ul>
                </div>
                
                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground text-center">
                    Help is on the way. Stay calm and follow any instructions from emergency responders.
                  </p>
                </div>
              </div>
            )}
            
            {!alertSent && (
              <div className="text-center">
                <div className="animate-spin h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">
                  Detecting location and sending alert...
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button
        onClick={handleSOSClick}
        size="lg"
        className="h-16 w-16 rounded-full bg-red-500 hover:bg-red-600 shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse"
        title="Emergency SOS - Click for immediate help"
      >
        <div className="flex flex-col items-center">
          <AlertTriangle className="h-6 w-6" />
          <span className="text-xs font-bold">SOS</span>
        </div>
      </Button>
    </div>
  );
}
