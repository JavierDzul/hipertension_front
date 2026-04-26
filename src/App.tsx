import { useEffect, useState } from "react";
import { clearToken, getToken, saveToken } from "./auth/auth";
import {
  createEvaluation,
  createMedication,
  fetchContacts,
  fetchEvaluations,
  fetchMe,
  fetchMedications,
  fetchNotificationPreferences,
  fetchRiskFactors,
  fetchSymptoms,
  login,
  markMedicationTaken,
  register,
  updateNotificationPreferences,
  createContact, deleteContact, updateContact, updateProfile,
} from "./api/api";
import type {
  EmergencyContact,
  Evaluation,
  Medication,
  NotificationPreferences,
  RiskFactor,
  Symptom,
  User,
  UserProfile,
} from "./types";
import MobileShell from "./components/layout/MobileShell";
import BottomNav from "./components/layout/BottomNav";

import "./styles/theme.css";
import "./styles/app.css";
import AddMedicationScreen, { type NewMedicationForm } from "./components/screens/AddMedicationScreen";
import HistoryScreen from "./components/screens/HistoryScreen";
import HomeScreen from "./components/screens/HomeScreen";
import LoginScreen from "./components/screens/LoginScreen";
import MedicationSavedScreen from "./components/screens/MedicationSavedScreen";
import MedicationScreen from "./components/screens/MedicationScreen";
import NotificationsScreen from "./components/screens/NotificationScreen";
import ProfileScreen from "./components/screens/ProfileScreen";
import RegisterPressureScreen from "./components/screens/RegisterPressureScreen";
import RegisterScreen from "./components/screens/RegisterScreen";
import AddContactScreen, { type ContactFormData } from "./components/screens/AddContactScreen";
import EditContactScreen from "./components/screens/EditContactScreen";
import EditProfileScreen from "./components/screens/EditProfileScreen";

export type ScreenKey =
  | "login"
  | "register"
  | "home"
  | "history"
  | "alerts"
  | "medication"
  | "register-pressure"
  | "profile"
  | "edit-profile"
  | "add-medication"
  | "medication-saved"
  | "add-contact"
  | "edit-contact";


export default function App() {
  const [screen, setScreen] = useState<ScreenKey>("login");
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState<NotificationPreferences | null>(null);
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [riskFactors, setRiskFactors] = useState<RiskFactor[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [savedMedication, setSavedMedication] = useState<Medication | null>(null);
  const [selectedContact, setSelectedContact] = useState<EmergencyContact | null>(null);

  async function loadProtectedData() {
    const [meData, symptomsData, riskFactorsData, evaluationsData, medicationsData, contactsData, notificationsData] =
      await Promise.all([
        fetchMe(),
        fetchSymptoms(),
        fetchRiskFactors(),
        fetchEvaluations(),
        fetchMedications(),
        fetchContacts(),
        fetchNotificationPreferences(),
      ]);

    setUser(meData.user);
    setProfile(meData.profile);
    setNotifications(notificationsData ?? meData.notifications);
    setSymptoms(symptomsData);
    setRiskFactors(riskFactorsData);
    setEvaluations(evaluationsData);
    setMedications(medicationsData);
    setContacts(contactsData);
  }

  useEffect(() => {
    async function bootstrap() {
      try {
        setLoading(true);
        setPageError("");

        const token = getToken();

        if (!token) {
          setScreen("login");
          return;
        }

        await loadProtectedData();
        setScreen("home");
      } catch (err) {
        clearToken();
        setScreen("login");
        setPageError(err instanceof Error ? err.message : "No se pudo cargar la sesión");
      } finally {
        setLoading(false);
      }
    }

    void bootstrap();
  }, []);


  async function handleUpdateProfile(data: {
    first_name?: string;
    last_name?: string;
    birth_date?: string;
    gender?: string;
    weight_kg?: string;
    height_m?: string;
    blood_type?: string;
    diagnosis?: string;
    diagnosis_notes?: string;
  }) {
    const response = await updateProfile(data);
    setUser(response.user);
    setProfile(response.profile);
    setScreen("profile");
  }


  async function handleCreateContact(data: ContactFormData) {
    const response = await createContact(data);
    setContacts((prev) => [...prev, response.contact]);
    setScreen("profile");
  }

  async function handleUpdateContact(id: number, data: ContactFormData) {
    const response = await updateContact(id, data);
    setContacts((prev) =>
      prev.map((item) => (item.id === id ? response.contact : item))
    );
    setSelectedContact(null);
    setScreen("profile");
  }

  async function handleDeleteContact(id: number) {
    await deleteContact(id);
    setContacts((prev) => prev.filter((item) => item.id !== id));
    setSelectedContact(null);
    setScreen("profile");
  }


  async function handleLogin(data: { email: string; password: string }) {
    const response = await login(data);
    saveToken(response.access_token);
    await loadProtectedData();
    setScreen("home");
  }

  async function handleRegister(data: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }) {
    const response = await register(data);
    saveToken(response.access_token);
    await loadProtectedData();
    setScreen("home");
  }

  function handleLogout() {
    clearToken();
    setUser(null);
    setProfile(null);
    setNotifications(null);
    setContacts([]);
    setMedications([]);
    setEvaluations([]);
    setSymptoms([]);
    setRiskFactors([]);
    setSavedMedication(null);
    setScreen("login");
  }

  function handleEvaluationCreated(newEvaluation: Evaluation) {
    setEvaluations((prev) => [newEvaluation, ...prev]);
  }


  async function handleTakeMedication(medicationId: number) {
  const response = await markMedicationTaken(medicationId);

  setMedications((prev) =>
    prev.map((item) =>
      item.id === medicationId ? response.medication : item
    )
  );
}
  async function handleSaveMedication(data: NewMedicationForm) {
    const response = await createMedication(data);

    setMedications((prev) => [...prev, response.medication]);
    setSavedMedication(response.medication);
    setScreen("medication-saved");
  }

  async function handleUpdateNotifications(next: NotificationPreferences) {
    const response = await updateNotificationPreferences(next);
    setNotifications(response.preferences);
  }

  function renderScreen() {




    if (screen === "login") {
      return (
        <LoginScreen
          onSubmit={handleLogin}
          onGoRegister={() => setScreen("register")}
        />
      );
    }

    if (screen === "register") {
      return (
        <RegisterScreen
          onSubmit={handleRegister}
          onGoLogin={() => setScreen("login")}
        />
      );
    }

    if (!user) {
      return <div className="loading-screen">Cargando sesión...</div>;
    }

    if (screen === "home") {
        return (
          <HomeScreen
            user={user}
            profile={profile}
            evaluations={evaluations}
            medications={medications}
            onNavigate={setScreen}
          />
        );
      }

    if (screen === "register-pressure") {
      return (
        <RegisterPressureScreen
          symptoms={symptoms}
          riskFactors={riskFactors}
          onBack={() => setScreen("home")}
          onCreated={(evaluation) => {
            handleEvaluationCreated(evaluation);
          }}
        />
      );
    }

    if (screen === "history") {
      return (
        <HistoryScreen
          evaluations={evaluations}
          onBack={() => setScreen("home")}
        />
      );
    }

    if (screen === "medication") {
      return (
        <MedicationScreen
          medications={medications}
          onBack={() => setScreen("home")}
          onNavigate={(target) => setScreen(target)}
          onMarkTaken={handleTakeMedication}
        />
      );
    }

    if (screen === "add-medication") {
      return (
        <AddMedicationScreen
          onBack={() => setScreen("medication")}
          onSave={handleSaveMedication}
        />
      );
    }

    if (screen === "medication-saved") {
      return (
        <MedicationSavedScreen
          medication={savedMedication}
          onBack={() => setScreen("home")}
          onGoMedication={() => setScreen("medication")}
        />
      );
    }

    if (screen === "profile") {
      return (
        <ProfileScreen
          user={user}
          profile={profile}
          contacts={contacts}
          notifications={notifications}
          onBack={() => setScreen("home")}
          onLogout={handleLogout}
          onAddContact={() => setScreen("add-contact")}
          onEditContact={(contact) => {
            setSelectedContact(contact);
            setScreen("edit-contact");
          }}
          onGoNotifications={() => setScreen("alerts")}
          onEditProfile={() => setScreen("edit-profile")}
        />
      );
    }

    if (screen === "edit-profile") {
      return (
        <EditProfileScreen
          user={user}
          profile={profile}
          onBack={() => setScreen("profile")}
          onSave={handleUpdateProfile}
        />
      );
    }

    if (screen === "alerts" && notifications) {
      return (
        <NotificationsScreen
          preferences={notifications}
          onBack={() => setScreen("home")}
          onChange={handleUpdateNotifications}
        />
      );
    }

    return (
      <div className="placeholder-screen">
        <h2>Pantalla en construcción</h2>
      </div>
    );
  }

  return (
    <MobileShell>
      {loading ? (
        <div className="loading-screen">Cargando datos...</div>
      ) : pageError && !user ? (
        <div className="error-screen">{pageError}</div>
      ) : (
        <>
          {renderScreen()}

         {![
          "login",
          "register",
          "register-pressure",
          "add-medication",
          "medication-saved",
          "add-contact",
          "edit-contact",
          "edit-profile",
        ].includes(screen) &&
          user && <BottomNav current={screen} onNavigate={setScreen} />}
        </>
      )}
    </MobileShell>
  );
}