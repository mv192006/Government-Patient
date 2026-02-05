
import React from 'react';
import { HealthAlert, DistrictStat, UserRole } from './types';

export const HOSPITALS = [
  'Civil Hospital Solapur',
  'Ashwini Hospital & Research Centre',
  'Dr. V. M. Government Medical College',
  'SCSM General Hospital',
  'Lotus Hospital'
];

export const DOCTORS = [
  { id: 'd1', name: 'Dr. Rahul Deshmukh', specialization: 'Cardiologist', hospital: 'Civil Hospital Solapur' },
  { id: 'd2', name: 'Dr. Priya Kulkarni', specialization: 'Pediatrician', hospital: 'Ashwini Hospital' },
  { id: 'd3', name: 'Dr. Amit Patil', specialization: 'General Physician', hospital: 'SCSM General Hospital' },
  { id: 'd4', name: 'Dr. Sneha Shinde', specialization: 'Dermatologist', hospital: 'Lotus Hospital' }
];

export const DISTRICT_ALERTS: HealthAlert[] = [
  {
    id: 'a1',
    title: 'Dengue Outbreak Alert',
    severity: 'High',
    area: 'Jule Solapur',
    description: 'Increase in dengue cases observed in the last 7 days. Residents are advised to clear stagnant water.',
    date: '2026-05-15'
  },
  {
    id: 'a2',
    title: 'Heatwave Advisory',
    severity: 'Medium',
    area: 'All Districts',
    description: 'Temperatures expected to cross 44°C. Stay hydrated and avoid outdoor activities from 12 PM to 4 PM.',
    date: '2026-05-16'
  },
  {
    id: 'a3',
    title: 'Free Vaccination Drive',
    severity: 'Low',
    area: 'Civil Hospital',
    description: 'Polio vaccination drive for children under 5 years on Sunday.',
    date: '2026-05-20'
  }
];

export const DISTRICT_STATS: DistrictStat[] = [
  { name: 'Viral Fever', cases: 120, recovered: 95 },
  { name: 'Malaria', cases: 45, recovered: 30 },
  { name: 'Typhoid', cases: 60, recovered: 52 },
  { name: 'Dengue', cases: 30, recovered: 10 }
];
