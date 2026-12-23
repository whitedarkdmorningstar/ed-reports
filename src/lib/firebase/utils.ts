import { Counter } from "@/constants/counter/counter.schema";
import * as fs from "firebase/firestore";
import { DutyDateTime, getDutyDateTime } from "../helpers/get-duty-datetime";
import { app } from "./app";

const COLLECTION = "reports-ed";

export interface ReportRecord extends Counter, DutyDateTime {
  id: string;
  createdAt: fs.Timestamp | null;
  updatedAt?: fs.Timestamp | null;
  isDeleted?: boolean;
  deletedAt?: fs.Timestamp | null;
}

function getReportsCollection() {
  return fs.collection(fs.getFirestore(app), COLLECTION);
}

export async function saveReportAsync(data: Counter, date: Date) {
  const duty = getDutyDateTime(date);
  const id = `${duty.date}-${duty.time}`;
  const docRef = fs.doc(getReportsCollection(), id);

  await fs.setDoc(docRef, {
    ...duty,
    ...data,
    isDeleted: false,
    createdAt: fs.serverTimestamp(),
  });
}

export async function getReportsAsync(date: Date): Promise<ReportRecord[]> {
  const d = getDutyDateTime(date);
  const q = fs.query(
    getReportsCollection(),
    fs.where("date", "==", d.date),
    fs.where("isDeleted", "==", false),
  );

  const snapshot = await fs.getDocs(q);

  return snapshot.docs.map((doc) => {
    const raw = doc.data() as Omit<ReportRecord, "id">;
    return {
      ...raw,
      id: doc.id,
    };
  });
}

export async function getReportAsync(id: string): Promise<ReportRecord | null> {
  const docRef = fs.doc(getReportsCollection(), id);
  const snapshot = await fs.getDoc(docRef);

  if (!snapshot.exists()) return null;

  const raw = snapshot.data() as Omit<ReportRecord, "id">;
  return { ...raw, id: snapshot.id };
}

export async function deleteReportAsync(id: string): Promise<void> {
  const docRef = fs.doc(getReportsCollection(), id);
  await fs.updateDoc(docRef, {
    isDeleted: true,
    deletedAt: fs.serverTimestamp(),
  });
}

export async function updateReportAsync(
  id: string,
  data: Partial<Omit<ReportRecord, "id" | "createdAt">>,
): Promise<void> {
  const docRef = fs.doc(getReportsCollection(), id);
  const {
    isDeleted: _ignored,
    deletedAt: _ignoredDeletedAt,
    ...payload
  } = data;

  await fs.updateDoc(docRef, {
    ...payload,
    updatedAt: fs.serverTimestamp(),
  });
}
