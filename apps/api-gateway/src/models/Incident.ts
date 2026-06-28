import mongoose, { Schema, Document } from 'mongoose';

// Base Interface
export interface IIncident extends Document {
  title: string;
  description: string;
  status: 'REPORTED' | 'DISPATCHED' | 'RESOLVED' | 'DISMISSED';
  urgencyLevel: number; // 1-10 scale
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  reporterId: string;
  createdAt: Date;
  updatedAt: Date;
}

const incidentSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ['REPORTED', 'DISPATCHED', 'RESOLVED', 'DISMISSED'],
      default: 'REPORTED',
    },
    urgencyLevel: { type: Number, required: true, min: 1, max: 10 },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    reporterId: { type: String, required: true },
  },
  { discriminatorKey: 'type', timestamps: true }
);

// 2dsphere index for spatial queries using MongoDB or PostGIS routing later
incidentSchema.index({ location: '2dsphere' });

export const Incident = mongoose.model<IIncident>('Incident', incidentSchema);
