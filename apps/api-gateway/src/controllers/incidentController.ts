import { Request, Response } from 'express';
import { IncidentFactory } from '../utils/IncidentFactory';
import { PriorityScheduler } from '../scheduler/PriorityScheduler';
import { publishEvent } from '../config/kafka';

export const createIncident = async (req: Request, res: Response) => {
  try {
    // Factory instantiates the document but doesn't save it yet
    const incident = IncidentFactory.createIncident(req.body);
    
    // Attempt to save to MongoDB
    const savedIncident = await incident.save();
    
    // Publish to Kafka Event Bus for AI inference
    await publishEvent('incident_created', {
      incidentId: savedIncident.id,
      type: savedIncident.type,
      description: savedIncident.description
    });
    
    // Offload the prioritization to our isolated Worker Thread
    PriorityScheduler.enqueueIncident(savedIncident.id, savedIncident.urgencyLevel);
    
    res.status(201).json({
      success: true,
      data: savedIncident
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create incident'
    });
  }
};
