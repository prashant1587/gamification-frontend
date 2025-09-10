export type Role = 'Admin' | 'PartnerManager' | 'PartnerUser';

export function getAuth() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role: Role = (user.role as Role) || 'PartnerUser';
  return { token, role };
}
