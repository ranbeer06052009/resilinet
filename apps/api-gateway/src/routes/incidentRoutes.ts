import { Router } from 'express';
import { createIncident } from '../controllers/incidentController';

const router = Router();

router.post('/', createIncident);

export default router;
