// Mock data for testing
export const mockUsers: Record<string, any> = {
  'client@example.com': {
    id: '1',
    email: 'client@example.com',
    name: 'John Doe',
    role: 'client',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=client',
    createdAt: new Date().toISOString(),
  },
  'admin@example.com': {
    id: '2',
    email: 'admin@example.com',
    name: 'Jane Admin',
    role: 'owner',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    createdAt: new Date().toISOString(),
  },
};
