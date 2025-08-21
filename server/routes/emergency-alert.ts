import { RequestHandler } from "express";

interface EmergencyAlertRequest {
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  timestamp: string;
  emergency_type: string;
  user_profile?: {
    high_risk_conditions?: string[];
    emergency_contacts?: string[];
    medical_history?: string;
  };
}

interface EmergencyAlertResponse {
  success: boolean;
  alert_id: string;
  estimated_response_time: string;
  nearest_hospital: {
    name: string;
    distance: string;
    contact: string;
  };
  contacts_notified: string[];
}

export const handleEmergencyAlert: RequestHandler = (req, res) => {
  try {
    const alertData: EmergencyAlertRequest = req.body;

    // Mock emergency alert processing
    const alertId = `EMG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // Mock nearest hospital based on location
    const nearestHospital = {
      name: "City Emergency Hospital",
      distance: "2.3 km",
      contact: "+91-9876543210"
    };

    // Mock emergency contacts notification
    const emergencyContacts = alertData.user_profile?.emergency_contacts || [
      "+91-9876543210",
      "+91-9876543211"
    ];

    // Simulate alert processing delay
    console.log(`Emergency alert received:`, {
      id: alertId,
      location: alertData.location,
      type: alertData.emergency_type,
      timestamp: alertData.timestamp
    });

    // In a real application, this would:
    // 1. Validate the emergency request
    // 2. Find nearest emergency services
    // 3. Send notifications to emergency contacts
    // 4. Alert nearby hospitals
    // 5. Dispatch emergency responders
    // 6. Log the emergency in the system

    const response: EmergencyAlertResponse = {
      success: true,
      alert_id: alertId,
      estimated_response_time: "8-12 minutes",
      nearest_hospital: nearestHospital,
      contacts_notified: emergencyContacts
    };

    res.json(response);
  } catch (error) {
    console.error("Error processing emergency alert:", error);
    res.status(500).json({ 
      success: false,
      error: "Failed to process emergency alert" 
    });
  }
};
