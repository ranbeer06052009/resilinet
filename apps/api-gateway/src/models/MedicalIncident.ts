import mongoose, { Schema } from 'mongoose';
import { Incident, IIncident } from './Incident';

export interface IMedicalIncident extends IIncident {
  patientCount: number;
  condition: 'STABLE' | 'CRITICAL' | 'FATAL';
  requiresAmbulance: boolean;
}

const medicalIncidentSchema = new Schema({
  patientCount: { type: Number, required: true, min: 1 },
  condition: {
    type: String,
    enum: ['STABLE', 'CRITICAL', 'FATAL'],
    required: true,
  },
  requiresAmbulance: { type: Boolean, default: true },
});

export const MedicalIncident = Incident.discriminator<IMedicalIncident>('Medical', medicalIncidentSchema);
