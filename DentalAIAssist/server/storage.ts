import { drizzle } from "drizzle-orm/neon-http";
import { eq, desc, and, gte, lte, sql } from "drizzle-orm";
import { randomUUID } from "crypto";
import type { 
  User, InsertUser, Doctor, InsertDoctor, Patient, InsertPatient, 
  Appointment, InsertAppointment, Complaint, InsertComplaint,
  AppointmentWithDetails, ComplaintWithPatient
} from "@shared/schema";
import { 
  users, doctors, patients, appointments, complaints 
} from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable must be set");
}

const db = drizzle(process.env.DATABASE_URL);

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User>;
  
  // Doctors
  getDoctors(): Promise<Doctor[]>;
  getDoctor(id: string): Promise<Doctor | undefined>;
  createDoctor(doctor: InsertDoctor): Promise<Doctor>;
  updateDoctor(id: string, doctor: Partial<InsertDoctor>): Promise<Doctor>;
  deleteDoctor(id: string): Promise<void>;
  
  // Patients
  getPatients(): Promise<Patient[]>;
  getPatient(id: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: string, patient: Partial<InsertPatient>): Promise<Patient>;
  deletePatient(id: string): Promise<void>;
  
  // Appointments
  getAppointments(): Promise<AppointmentWithDetails[]>;
  getAppointment(id: string): Promise<AppointmentWithDetails | undefined>;
  getAppointmentsByDate(date: string): Promise<AppointmentWithDetails[]>;
  getTodayAppointments(): Promise<AppointmentWithDetails[]>;
  getTomorrowAppointments(): Promise<AppointmentWithDetails[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, appointment: Partial<InsertAppointment>): Promise<Appointment>;
  deleteAppointment(id: string): Promise<void>;
  
  // Complaints
  getComplaints(): Promise<ComplaintWithPatient[]>;
  getComplaint(id: string): Promise<ComplaintWithPatient | undefined>;
  getActiveComplaints(): Promise<ComplaintWithPatient[]>;
  createComplaint(complaint: InsertComplaint): Promise<Complaint>;
  updateComplaint(id: string, complaint: Partial<InsertComplaint>): Promise<Complaint>;
  deleteComplaint(id: string): Promise<void>;
  
  // Stats
  getStats(): Promise<{
    totalPatients: number;
    totalDoctors: number;
    todayAppointments: number;
    activeComplaints: number;
  }>;
}

export class DbStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async updateUser(id: string, user: Partial<InsertUser>): Promise<User> {
    const result = await db.update(users).set(user).where(eq(users.id, id)).returning();
    return result[0];
  }

  // Doctors
  async getDoctors(): Promise<Doctor[]> {
    return await db.select().from(doctors).orderBy(desc(doctors.createdAt));
  }

  async getDoctor(id: string): Promise<Doctor | undefined> {
    const result = await db.select().from(doctors).where(eq(doctors.id, id)).limit(1);
    return result[0];
  }

  async createDoctor(doctor: InsertDoctor): Promise<Doctor> {
    const result = await db.insert(doctors).values(doctor).returning();
    return result[0];
  }

  async updateDoctor(id: string, doctor: Partial<InsertDoctor>): Promise<Doctor> {
    const result = await db.update(doctors).set(doctor).where(eq(doctors.id, id)).returning();
    return result[0];
  }

  async deleteDoctor(id: string): Promise<void> {
    await db.delete(doctors).where(eq(doctors.id, id));
  }

  // Patients
  async getPatients(): Promise<Patient[]> {
    return await db.select().from(patients).orderBy(desc(patients.createdAt));
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    const result = await db.select().from(patients).where(eq(patients.id, id)).limit(1);
    return result[0];
  }

  async createPatient(patient: InsertPatient): Promise<Patient> {
    const result = await db.insert(patients).values(patient).returning();
    return result[0];
  }

  async updatePatient(id: string, patient: Partial<InsertPatient>): Promise<Patient> {
    const result = await db.update(patients).set(patient).where(eq(patients.id, id)).returning();
    return result[0];
  }

  async deletePatient(id: string): Promise<void> {
    await db.delete(patients).where(eq(patients.id, id));
  }

  // Appointments
  async getAppointments(): Promise<AppointmentWithDetails[]> {
    const result = await db
      .select({
        id: appointments.id,
        patientId: appointments.patientId,
        doctorId: appointments.doctorId,
        appointmentDate: appointments.appointmentDate,
        appointmentTime: appointments.appointmentTime,
        duration: appointments.duration,
        status: appointments.status,
        notes: appointments.notes,
        createdAt: appointments.createdAt,
        updatedAt: appointments.updatedAt,
        patient: patients,
        doctor: doctors,
      })
      .from(appointments)
      .leftJoin(patients, eq(appointments.patientId, patients.id))
      .leftJoin(doctors, eq(appointments.doctorId, doctors.id))
      .orderBy(desc(appointments.appointmentDate));
    
    return result.map(row => ({
      ...row,
      patient: row.patient!,
      doctor: row.doctor!,
    }));
  }

  async getAppointment(id: string): Promise<AppointmentWithDetails | undefined> {
    const result = await db
      .select({
        id: appointments.id,
        patientId: appointments.patientId,
        doctorId: appointments.doctorId,
        appointmentDate: appointments.appointmentDate,
        appointmentTime: appointments.appointmentTime,
        duration: appointments.duration,
        status: appointments.status,
        notes: appointments.notes,
        createdAt: appointments.createdAt,
        updatedAt: appointments.updatedAt,
        patient: patients,
        doctor: doctors,
      })
      .from(appointments)
      .leftJoin(patients, eq(appointments.patientId, patients.id))
      .leftJoin(doctors, eq(appointments.doctorId, doctors.id))
      .where(eq(appointments.id, id))
      .limit(1);
    
    if (result.length === 0) return undefined;
    
    const row = result[0];
    return {
      ...row,
      patient: row.patient!,
      doctor: row.doctor!,
    };
  }

  async getAppointmentsByDate(date: string): Promise<AppointmentWithDetails[]> {
    const startDate = new Date(date);
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + 1);
    
    const result = await db
      .select({
        id: appointments.id,
        patientId: appointments.patientId,
        doctorId: appointments.doctorId,
        appointmentDate: appointments.appointmentDate,
        appointmentTime: appointments.appointmentTime,
        duration: appointments.duration,
        status: appointments.status,
        notes: appointments.notes,
        createdAt: appointments.createdAt,
        updatedAt: appointments.updatedAt,
        patient: patients,
        doctor: doctors,
      })
      .from(appointments)
      .leftJoin(patients, eq(appointments.patientId, patients.id))
      .leftJoin(doctors, eq(appointments.doctorId, doctors.id))
      .where(
        and(
          gte(appointments.appointmentDate, startDate),
          lte(appointments.appointmentDate, endDate)
        )
      )
      .orderBy(appointments.appointmentTime);
    
    return result.map(row => ({
      ...row,
      patient: row.patient!,
      doctor: row.doctor!,
    }));
  }

  async getTodayAppointments(): Promise<AppointmentWithDetails[]> {
    const today = new Date().toISOString().split('T')[0];
    return this.getAppointmentsByDate(today);
  }

  async getTomorrowAppointments(): Promise<AppointmentWithDetails[]> {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    return this.getAppointmentsByDate(tomorrowStr);
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const result = await db.insert(appointments).values(appointment).returning();
    return result[0];
  }

  async updateAppointment(id: string, appointment: Partial<InsertAppointment>): Promise<Appointment> {
    const result = await db.update(appointments).set(appointment).where(eq(appointments.id, id)).returning();
    return result[0];
  }

  async deleteAppointment(id: string): Promise<void> {
    await db.delete(appointments).where(eq(appointments.id, id));
  }

  // Complaints
  async getComplaints(): Promise<ComplaintWithPatient[]> {
    const result = await db
      .select({
        id: complaints.id,
        patientId: complaints.patientId,
        subject: complaints.subject,
        description: complaints.description,
        status: complaints.status,
        priority: complaints.priority,
        createdAt: complaints.createdAt,
        updatedAt: complaints.updatedAt,
        patient: patients,
      })
      .from(complaints)
      .leftJoin(patients, eq(complaints.patientId, patients.id))
      .orderBy(desc(complaints.createdAt));
    
    return result.map(row => ({
      ...row,
      patient: row.patient!,
    }));
  }

  async getComplaint(id: string): Promise<ComplaintWithPatient | undefined> {
    const result = await db
      .select({
        id: complaints.id,
        patientId: complaints.patientId,
        subject: complaints.subject,
        description: complaints.description,
        status: complaints.status,
        priority: complaints.priority,
        createdAt: complaints.createdAt,
        updatedAt: complaints.updatedAt,
        patient: patients,
      })
      .from(complaints)
      .leftJoin(patients, eq(complaints.patientId, patients.id))
      .where(eq(complaints.id, id))
      .limit(1);
    
    if (result.length === 0) return undefined;
    
    const row = result[0];
    return {
      ...row,
      patient: row.patient!,
    };
  }

  async getActiveComplaints(): Promise<ComplaintWithPatient[]> {
    const result = await db
      .select({
        id: complaints.id,
        patientId: complaints.patientId,
        subject: complaints.subject,
        description: complaints.description,
        status: complaints.status,
        priority: complaints.priority,
        createdAt: complaints.createdAt,
        updatedAt: complaints.updatedAt,
        patient: patients,
      })
      .from(complaints)
      .leftJoin(patients, eq(complaints.patientId, patients.id))
      .where(eq(complaints.status, "open"))
      .orderBy(desc(complaints.createdAt));
    
    return result.map(row => ({
      ...row,
      patient: row.patient!,
    }));
  }

  async createComplaint(complaint: InsertComplaint): Promise<Complaint> {
    const result = await db.insert(complaints).values(complaint).returning();
    return result[0];
  }

  async updateComplaint(id: string, complaint: Partial<InsertComplaint>): Promise<Complaint> {
    const result = await db.update(complaints).set(complaint).where(eq(complaints.id, id)).returning();
    return result[0];
  }

  async deleteComplaint(id: string): Promise<void> {
    await db.delete(complaints).where(eq(complaints.id, id));
  }

  // Stats
  async getStats(): Promise<{
    totalPatients: number;
    totalDoctors: number;
    todayAppointments: number;
    activeComplaints: number;
  }> {
    const [patientsCount] = await db.select({ count: sql`count(*)` }).from(patients);
    const [doctorsCount] = await db.select({ count: sql`count(*)` }).from(doctors);
    const todayAppointments = await this.getTodayAppointments();
    const [complaintsCount] = await db.select({ count: sql`count(*)` }).from(complaints).where(eq(complaints.status, "open"));

    return {
      totalPatients: Number(patientsCount.count),
      totalDoctors: Number(doctorsCount.count),
      todayAppointments: todayAppointments.length,
      activeComplaints: Number(complaintsCount.count),
    };
  }
}

export const storage = new DbStorage();
