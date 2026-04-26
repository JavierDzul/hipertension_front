import { clearToken, getToken } from "../auth/auth";
import type {
  AuthResponse,
  CreateContactPayload,
  CreateContactResponse,
  CreateEvaluationResponse,
  CreateMedicationPayload,
  CreateMedicationResponse,
  Disease,
  EmergencyContact,
  Evaluation,
  EvaluationRequest,
  LoginPayload,
  MeResponse,
  Medication,
  NotificationPreferences,
  RegisterPayload,
  RiskFactor,
  Symptom,
  UpdateNotificationPreferencesResponse,
  UpdateProfilePayload,
} from "../types";

const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMessage = "Ocurrió un error en la solicitud";

    try {
      const errorData = await response.json();
      errorMessage = errorData.error || errorData.message || errorMessage;
    } catch {
      // ignore
    }

    if (response.status === 401) {
      clearToken();
    }

    throw new Error(errorMessage);
  }

  return response.json() as Promise<T>;
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  requiresAuth = true
): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");

  if (requiresAuth) {
    const token = getToken();
    if (!token) {
      throw new Error("No hay sesión activa");
    }
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  return handleResponse<T>(response);
}

/* AUTH */
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  return apiFetch<AuthResponse>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    false
  );
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  return apiFetch<AuthResponse>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    false
  );
}

export async function fetchMe(): Promise<MeResponse> {
  return apiFetch<MeResponse>("/auth/me");
}

/* CATALOG */
export async function fetchDiseases(): Promise<Disease[]> {
  return apiFetch<Disease[]>("/diseases");
}

export async function fetchSymptoms(): Promise<Symptom[]> {
  return apiFetch<Symptom[]>("/symptoms");
}

export async function fetchRiskFactors(): Promise<RiskFactor[]> {
  return apiFetch<RiskFactor[]>("/risk-factors");
}

/* EVALUATIONS */
export async function fetchEvaluations(): Promise<Evaluation[]> {
  return apiFetch<Evaluation[]>("/evaluations");
}

export async function createEvaluation(
  payload: EvaluationRequest
): Promise<CreateEvaluationResponse> {
  return apiFetch<CreateEvaluationResponse>("/evaluations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/* PROFILE */
export async function updateProfile(payload: UpdateProfilePayload): Promise<MeResponse> {
  const response = await apiFetch<{
    message: string;
    user: MeResponse["user"];
    profile: MeResponse["profile"];
  }>("/profile", {
    method: "PUT",
    body: JSON.stringify(payload),
  });

  return {
    user: response.user,
    profile: response.profile,
    notifications: null,
  };
}

/* MEDICATIONS */
export async function fetchMedications(): Promise<Medication[]> {
  return apiFetch<Medication[]>("/medications");
}

export async function createMedication(
  payload: CreateMedicationPayload
): Promise<CreateMedicationResponse> {
  return apiFetch<CreateMedicationResponse>("/medications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function markMedicationTaken(medicationId: number): Promise<CreateMedicationResponse> {
  return apiFetch<CreateMedicationResponse>(`/medications/${medicationId}/take`, {
    method: "PATCH",
    body: JSON.stringify({}),
  });
}

export async function deleteMedication(medicationId: number): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/medications/${medicationId}`, {
    method: "DELETE",
    body: JSON.stringify({}),
  });
}

/* CONTACTS */
export async function fetchContacts(): Promise<EmergencyContact[]> {
  return apiFetch<EmergencyContact[]>("/contacts");
}

export async function createContact(
  payload: CreateContactPayload
): Promise<CreateContactResponse> {
  return apiFetch<CreateContactResponse>("/contacts", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateContact(
  id: number,
  payload: CreateContactPayload
): Promise<CreateContactResponse> {
  return apiFetch<CreateContactResponse>(`/contacts/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteContact(id: number): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/contacts/${id}`, {
    method: "DELETE",
    body: JSON.stringify({}),
  });
}

/* NOTIFICATIONS */
export async function fetchNotificationPreferences(): Promise<NotificationPreferences> {
  return apiFetch<NotificationPreferences>("/notifications/preferences");
}

export async function updateNotificationPreferences(
  payload: NotificationPreferences
): Promise<UpdateNotificationPreferencesResponse> {
  return apiFetch<UpdateNotificationPreferencesResponse>("/notifications/preferences", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}