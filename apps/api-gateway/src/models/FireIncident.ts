import mongoose, { Schema } from 'mongoose';
import { Incident, IIncident } from './Incident';

export interface IFireIncident extends IIncident {
  fireScale: 'SMALL' | 'MEDIUM' | 'LARGE' | 'WILDFIRE';
  chemicalInvolved: boolean;
  estimatedSpreadRate?: number; // meters per hour
}

const fireIncidentSchema = new Schema({
  fireScale: {
    type: String,
    enum: ['SMALL', 'MEDIUM', 'LARGE', 'WILDFIRE'],
    required: true,
  },
  chemicalInvolved: { type: Boolean, default: false },
  estimatedSpreadRate: { type: Number },
});

export const FireIncident = Incident.discriminator<IFireIncident>('Fire', fireIncidentSchema);
