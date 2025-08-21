import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Star, MapPin, Calendar, Phone, Video, MessageSquare } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  experience: number;
  location: string;
  availability: string;
  fee: number;
  image?: string;
  languages: string[];
  qualifications: string[];
}

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialization: "Cardiologist",
    rating: 4.9,
    experience: 15,
    location: "Mumbai Central",
    availability: "Available Today",
    fee: 800,
    languages: ["English", "Hindi"],
    qualifications: ["MD Cardiology", "MBBS", "Fellowship in Interventional Cardiology"],
  },
  {
    id: "2",
    name: "Dr. Rajesh Kumar",
    specialization: "Endocrinologist",
    rating: 4.8,
    experience: 12,
    location: "Bandra West",
    availability: "Available Tomorrow",
    fee: 600,
    languages: ["English", "Hindi", "Marathi"],
    qualifications: ["MD Endocrinology", "MBBS", "Diabetes Specialist"],
  },
  {
    id: "3",
    name: "Dr. Priya Singh",
    specialization: "General Physician",
    rating: 4.7,
    experience: 8,
    location: "Andheri East",
    availability: "Available Today",
    fee: 400,
    languages: ["English", "Hindi"],
    qualifications: ["MBBS", "MD Internal Medicine"],
  },
  {
    id: "4",
    name: "Dr. Amit Sharma",
    specialization: "Cardiologist",
    rating: 4.9,
    experience: 20,
    location: "Powai",
    availability: "Available in 2 days",
    fee: 1000,
    languages: ["English", "Hindi"],
    qualifications: ["MD Cardiology", "MBBS", "DM Cardiology"],
  },
  {
    id: "5",
    name: "Dr. Neha Patel",
    specialization: "Endocrinologist",
    rating: 4.6,
    experience: 10,
    location: "Juhu",
    availability: "Available Today",
    fee: 700,
    languages: ["English", "Hindi", "Gujarati"],
    qualifications: ["MD Endocrinology", "MBBS"],
  },
  {
    id: "6",
    name: "Dr. Vikram Reddy",
    specialization: "General Physician",
    rating: 4.8,
    experience: 14,
    location: "Lower Parel",
    availability: "Available Tomorrow",
    fee: 500,
    languages: ["English", "Hindi", "Telugu"],
    qualifications: ["MBBS", "MD Internal Medicine", "Family Medicine"],
  },
];

export function DoctorConnect({ onBack }: { onBack: () => void }) {
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");

  const specializations = ["all", "Cardiologist", "Endocrinologist", "General Physician"];
  const locations = ["all", "Mumbai Central", "Bandra West", "Andheri East", "Powai", "Juhu", "Lower Parel"];

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSpecialization = selectedSpecialization === "all" || doctor.specialization === selectedSpecialization;
    const matchesLocation = selectedLocation === "all" || doctor.location === selectedLocation;
    return matchesSpecialization && matchesLocation;
  });

  const handleBookAppointment = (doctorId: string, consultationType: string) => {
    // Mock booking functionality
    alert(`Appointment booked with Dr. ${mockDoctors.find(d => d.id === doctorId)?.name} for ${consultationType} consultation`);
  };

  return (
    <div className="w-full max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Connect with Doctors</h2>
          <p className="text-muted-foreground">Find and book appointments with verified healthcare professionals</p>
        </div>
        <Button onClick={onBack} variant="outline">
          Back to Assessment
        </Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        <div className="space-y-2">
          <label className="text-sm font-medium">Specialization</label>
          <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select specialization" />
            </SelectTrigger>
            <SelectContent>
              {specializations.map(spec => (
                <SelectItem key={spec} value={spec}>
                  {spec === "all" ? "All Specializations" : spec}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Location</label>
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map(loc => (
                <SelectItem key={loc} value={loc}>
                  {loc === "all" ? "All Locations" : loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDoctors.map(doctor => (
          <Card key={doctor.id} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={doctor.image} alt={doctor.name} />
                  <AvatarFallback className="text-lg font-semibold">
                    {doctor.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-xl">{doctor.name}</CardTitle>
                  <CardDescription className="font-medium text-primary">
                    {doctor.specialization}
                  </CardDescription>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{doctor.rating}</span>
                    <span className="text-muted-foreground">({doctor.experience} years exp.)</span>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={doctor.availability === "Available Today" ? "default" : "secondary"}>
                    {doctor.availability}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{doctor.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>₹{doctor.fee} consultation</span>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Qualifications</h4>
                <div className="flex flex-wrap gap-1">
                  {doctor.qualifications.map((qual, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {qual}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Languages</h4>
                <p className="text-sm text-muted-foreground">
                  {doctor.languages.join(", ")}
                </p>
              </div>

              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleBookAppointment(doctor.id, "Video")}
                >
                  <Video className="h-4 w-4 mr-1" />
                  Video Call
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleBookAppointment(doctor.id, "In-person")}
                >
                  <Phone className="h-4 w-4 mr-1" />
                  In-person
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => handleBookAppointment(doctor.id, "Chat")}
                >
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No doctors found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters to find available doctors in your area.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
