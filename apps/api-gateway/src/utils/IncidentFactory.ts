import { Incident } from '../models/Incident';
import { FireIncident } from '../models/FireIncident';
import { MedicalIncident } from '../models/MedicalIncident';
import { StructuralCollapseIncident } from '../models/StructuralCollapseIncident';

export class IncidentFactory {
  /**
   * Factory method to instantiate the correct Mongoose model based on the incident type.
   * @param payload - The raw JSON body from the incoming POST request.
   * @returns A dynamically instantiated (but unsaved) Mongoose Document.
   */
  static createIncident(payload: any) {
    const { type } = payload;

    if (!type) {
      throw new Error('Incident type is required to route to the correct schema.');
    }

    switch (type.toUpperCase()) {
      case 'FIRE':
        return new FireIncident(payload);
      case 'MEDICAL':
        return new MedicalIncident(payload);
      case 'STRUCTURAL_COLLAPSE':
        return new StructuralCollapseIncident(payload);
      default:
        // Fallback to the base generic incident if no specific subtype is matched
        return new Incident(payload);
    }
  }
}
