export interface Disease {
  id: number;
  code: string;
  name: string;
  description: string;
  is_active: boolean;
}

export interface Symptom {
  id: number;
  code: string;
  name: string;
  description: string;
  symptom_type: string;
  is_alarm: boolean;
  disease_id: number;
}

export interface RiskFactor {
  id: number;
  code: string;
  name: string;
  description: string;
  disease_id: number;
}

export interface EvaluationRequest {
  systolic: number;
  diastolic: number;
  symptoms: string[];
  risk_factors: string[];
}

export interface Evaluation {
  id: number;
  disease_id: number;
  user_id: number;
  systolic: number;
  diastolic: number;
  symptoms: string[];
  risk_factors: string[];
  pressure_category: string;
  risk_level: string;
  prediagnosis: string;
  recommendation: string;
  matched_rules: string[];
  created_at: string;
}

export interface CreateEvaluationResponse {
  message: string;
  evaluation: Evaluation;
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  created_at: string;
}

export interface UserProfile {
  birth_date: string | null;
  gender: string | null;
  weight_kg: string | null;
  height_m: string | null;
  blood_type: string | null;
  diagnosis: string | null;
  diagnosis_notes: string | null;
}

export interface NotificationPreferences {
  critical_alerts: boolean;
  ai_trends: boolean;
  medication_reminders: boolean;
  missed_doses: boolean;
  daily_measurement: boolean;
  health_tips: boolean;
}

export interface Medication {
  id: number;
  name: string;
  dose: string;
  time: string;
  frequency: string;
  notes: string | null;
  is_active: boolean;
  last_taken_at: string | null;
  created_at: string;
}

export interface EmergencyContact {
  id: number;
  full_name: string;
  relationship: string;
  phone: string;
}

export interface AuthResponse {
  message: string;
  access_token: string;
  user: User;
}

export interface MeResponse {
  user: User;
  profile: UserProfile | null;
  notifications: NotificationPreferences | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface CreateMedicationPayload {
  name: string;
  dose: string;
  time: string;
  frequency: string;
  notes: string;
}

export interface CreateMedicationResponse {
  message: string;
  medication: Medication;
}

export interface CreateContactPayload {
  full_name: string;
  relationship: string;
  phone: string;
}

export interface CreateContactResponse {
  message: string;
  contact: EmergencyContact;
}

export interface UpdateNotificationPreferencesResponse {
  message: string;
  preferences: NotificationPreferences;
}

export interface UpdateProfilePayload {
  first_name?: string;
  last_name?: string;
  birth_date?: string;
  gender?: string;
  weight_kg?: string;
  height_m?: string;
  blood_type?: string;
  diagnosis?: string;
  diagnosis_notes?: string;
}