import type { Api } from '../../contract/api';
import type { Appointment, Doctor } from '../../contract/types';
import { delay, fail, getDb, nextId, write } from '../db';
import { actorId, assertMember, myMembers } from './ctx';

const ownMemberIds = () => new Set(myMembers().map((m) => m.id));

export const healthApi: Api['health'] = {
  async prescriptions() {
    await delay(170);
    const id = actorId();
    return getDb().prescriptions.filter((p) => p.userId === id);
  },

  async sendToPharmacy(rxId, pharmacyId) {
    await delay(280);
    return write((db) => {
      const rx = db.prescriptions.find((p) => p.id === rxId && p.userId === actorId());
      if (!rx) fail('نسخه پیدا نشد.');
      rx.pharmacyId = pharmacyId;
      rx.status = 'dispensed';
      return rx;
    });
  },

  async records(memberId) {
    await delay(200);
    const ids = ownMemberIds();
    return getDb()
      .records.filter((r) => ids.has(r.memberId) && (!memberId || r.memberId === memberId))
      .sort((a, b) => b.date.localeCompare(a.date));
  },

  async vitals(kind, memberId) {
    await delay(160);
    const ids = ownMemberIds();
    return getDb()
      .vitals.filter(
        (v) => ids.has(v.memberId) && (!kind || v.kind === kind) && (!memberId || v.memberId === memberId),
      )
      .sort((a, b) => a.date.localeCompare(b.date));
  },

  async addVital(input) {
    await delay(240);
    assertMember(input.memberId);
    return write((db) => {
      const vital = { ...input, id: nextId('v'), date: new Date().toISOString() };
      db.vitals.push(vital);
      return vital;
    });
  },

  async meds(memberId) {
    await delay(150);
    const ids = ownMemberIds();
    return getDb().meds.filter((m) => ids.has(m.memberId) && (!memberId || m.memberId === memberId));
  },

  async doctors(q) {
    await delay(200);
    const term = q?.specialty?.trim();
    return getDb().doctors.filter(
      (d) =>
        (!term || d.specialty.includes(term)) &&
        (!q?.city || d.city === q.city) &&
        (!q?.video || d.videoVisit),
    );
  },

  async slots(doctorId) {
    await delay(170);
    const doctor = getDb().doctors.find((d) => d.id === doctorId);
    if (!doctor) fail('پزشک پیدا نشد.');
    return getDb()
      .slots.filter((s) => s.doctorId === doctorId && s.free)
      .sort((a, b) => a.start.localeCompare(b.start))
      .slice(0, 12);
  },

  async book(input) {
    await delay(320);
    assertMember(input.memberId);
    return write((db) => {
      const slot = db.slots.find((s) => s.id === input.slotId && s.free);
      if (!slot) fail('این نوبت دیگر آزاد نیست.');
      const doctor = db.doctors.find((d) => d.id === slot.doctorId) as Doctor | undefined;
      if (!doctor) fail('پزشک پیدا نشد.');
      slot.free = false;
      const appointment: Appointment = {
        id: nextId('ap'),
        userId: actorId(),
        memberId: input.memberId,
        doctorId: doctor.id,
        start: slot.start,
        mode: input.mode,
        status: 'booked',
      };
      db.appointments.push(appointment);
      return appointment;
    });
  },

  async appointments() {
    await delay(180);
    const id = actorId();
    return getDb()
      .appointments.filter((a) => a.userId === id)
      .sort((a, b) => b.start.localeCompare(a.start));
  },

  async cancel(id) {
    await delay(240);
    return write((db) => {
      const appointment = db.appointments.find((a) => a.id === id && a.userId === actorId());
      if (!appointment) fail('نوبت پیدا نشد.');
      appointment.status = 'cancelled';
      const slot = db.slots.find((s) => s.doctorId === appointment.doctorId && s.start === appointment.start);
      if (slot) slot.free = true;
      return appointment;
    });
  },
};
