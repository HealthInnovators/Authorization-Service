import type { User } from '../../domain/entities/User';

export const mapToFhir = (user: User) => {
  if (user.role === 'doctor') {
    return {
      resourceType: 'Practitioner',
      id: user.id,
      active: true,
      name: [{ text: user.fullName }],
      telecom: [{ system: 'email', value: user.email }]
    };
  }
  return {
    resourceType: 'Patient',
    id: user.id,
    active: true,
    name: [{ text: user.fullName }],
    telecom: [{ system: 'email', value: user.email }]
  };
};
