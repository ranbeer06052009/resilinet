import mongoose, { Schema } from 'mongoose';
import { Incident, IIncident } from './Incident';

export interface IStructuralCollapseIncident extends IIncident {
  buildingType: 'RESIDENTIAL' | 'COMMERCIAL' | 'INDUSTRIAL' | 'PUBLIC_INFRASTRUCTURE';
  estimatedPeopleTrapped: number;
  collapseSeverity: 'PARTIAL' | 'TOTAL';
}

const structuralCollapseIncidentSchema = new Schema({
  buildingType: {
    type: String,
    enum: ['RESIDENTIAL', 'COMMERCIAL', 'INDUSTRIAL', 'PUBLIC_INFRASTRUCTURE'],
    required: true,
  },
  estimatedPeopleTrapped: { type: Number, default: 0 },
  collapseSeverity: {
    type: String,
    enum: ['PARTIAL', 'TOTAL'],
    required: true,
  },
});

export const StructuralCollapseIncident = Incident.discriminator<IStructuralCollapseIncident>('StructuralCollapse', structuralCollapseIncidentSchema);
