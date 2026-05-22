export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';
export type AlertStatus = 'new' | 'acknowledged' | 'escalated' | 'dismissed';

export interface Alert {
  id: string;
  cameraName: string;
  cameraId: string;
  location: string;
  eventName: string;
  summary: string;
  severity: AlertSeverity;
  status: AlertStatus;
  time: string;
  confidence: number;
  group: 'today' | 'earlier';
}

export interface Camera {
  id: string;
  name: string;
  location: string;
  online: boolean;
  hasAlert: boolean;
  alertId?: string;
}

export const ALERTS: Alert[] = [
  {
    id: 'a1',
    cameraName: 'ICU Corridor',
    cameraId: 'CAM-03',
    location: 'ICU Corridor',
    eventName: 'Loitering detected',
    summary: 'Person standing near ICU door for 3m 22s without entering. No visible ICU credentials.',
    severity: 'critical',
    status: 'new',
    time: 'Just now',
    confidence: 94,
    group: 'today',
  },
  {
    id: 'a2',
    cameraName: 'Emergency Triage',
    cameraId: 'CAM-10',
    location: 'Emergency Triage',
    eventName: 'Patient on floor',
    summary: 'Patient detected on floor in Emergency Triage area. Immediate medical attention required.',
    severity: 'critical',
    status: 'escalated',
    time: '12 min ago',
    confidence: 96,
    group: 'today',
  },
  {
    id: 'a3',
    cameraName: 'Main Entrance',
    cameraId: 'CAM-01',
    location: 'Main Entrance',
    eventName: 'Queue overflow',
    summary: 'Queue at main entrance has exceeded capacity threshold. Crowd management required.',
    severity: 'medium',
    status: 'new',
    time: '24 min ago',
    confidence: 88,
    group: 'today',
  },
  {
    id: 'a4',
    cameraName: 'Pharmacy Counter',
    cameraId: 'CAM-02',
    location: 'Pharmacy Counter',
    eventName: 'After-hours motion',
    summary: 'Motion detected at Pharmacy Counter outside operational hours. Area should be unoccupied.',
    severity: 'high',
    status: 'acknowledged',
    time: '2 hr ago',
    confidence: 91,
    group: 'today',
  },
  {
    id: 'a5',
    cameraName: 'Parking — North Gate',
    cameraId: 'CAM-04',
    location: 'Parking — North Gate',
    eventName: 'Vehicle abandoned',
    summary: 'Vehicle has been stationary in restricted zone for over 2 hours. No permit detected.',
    severity: 'medium',
    status: 'acknowledged',
    time: '4 hr ago',
    confidence: 97,
    group: 'today',
  },
  {
    id: 'a6',
    cameraName: 'Pediatrics Waiting',
    cameraId: 'CAM-05',
    location: 'Pediatrics Waiting',
    eventName: 'Unaccompanied child',
    summary: 'Child detected in waiting area without visible adult guardian for extended period.',
    severity: 'high',
    status: 'dismissed',
    time: 'Yesterday',
    confidence: 82,
    group: 'earlier',
  },
  {
    id: 'a7',
    cameraName: 'Server Room Door',
    cameraId: 'CAM-07',
    location: 'Server Room Door',
    eventName: 'Door propped open',
    summary: 'Server room door has been propped open for 8+ minutes. Security breach risk.',
    severity: 'critical',
    status: 'acknowledged',
    time: '3 days ago',
    confidence: 99,
    group: 'earlier',
  },
];

export const CAMERAS: Camera[] = [
  {
    id: 'cam-03',
    name: 'ICU Corridor',
    location: 'CAM-03',
    online: true,
    hasAlert: true,
    alertId: 'a1',
  },
  {
    id: 'cam-10',
    name: 'Emergency Triage',
    location: 'CAM-10',
    online: true,
    hasAlert: false,
  },
  {
    id: 'cam-01',
    name: 'Main Entrance',
    location: 'CAM-01',
    online: true,
    hasAlert: false,
  },
  {
    id: 'cam-02',
    name: 'Pharmacy Counter',
    location: 'CAM-02',
    online: true,
    hasAlert: false,
  },
  {
    id: 'cam-04',
    name: 'Parking North',
    location: 'CAM-04',
    online: true,
    hasAlert: false,
  },
  {
    id: 'cam-07',
    name: 'Server Room',
    location: 'CAM-07',
    online: true,
    hasAlert: false,
  },
  {
    id: 'cam-09',
    name: 'Side Entrance',
    location: 'CAM-09',
    online: false,
    hasAlert: false,
  },
];
