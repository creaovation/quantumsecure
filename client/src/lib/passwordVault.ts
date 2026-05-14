/**
 * Password Vault - Mock Storage System
 * 
 * Manages password storage with localStorage persistence.
 * In production, this would connect to a backend database.
 */

export interface SavedPassword {
  id: string;
  service: string;
  email: string;
  password: string;
  username?: string;
  website?: string;
  category?: string;
  connectedAccount?: string;
  notes?: string;
  lastModified: number;
  createdAt: number;
  icon?: string;
}

export interface PasswordVaultState {
  passwords: SavedPassword[];
}

const VAULT_KEY = 'quantum-vault-passwords';

// Mock initial data
const MOCK_PASSWORDS: SavedPassword[] = [
  {
    id: '1',
    service: 'Figma',
    email: 'user.email@gmail.com',
    password: 'SecurePass123!',
    website: 'figma.com',
    category: 'Design',
    connectedAccount: 'Google',
    notes: 'Figma pro account for freelance project',
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 30 * 24 * 60 * 60 * 1000,
    icon: '🎨',
  },
  {
    id: '2',
    service: 'Instagram',
    email: 'user.instagram@gmail.com',
    password: 'InstagramPass456#',
    website: 'instagram.com',
    category: 'Social',
    createdAt: Date.now() - 60 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 60 * 24 * 60 * 60 * 1000,
    icon: '📸',
  },
  {
    id: '3',
    service: 'LinkedIn',
    email: 'user.linkedin@gmail.com',
    password: 'LinkedInPass789$',
    website: 'linkedin.com',
    category: 'Social',
    connectedAccount: 'Google',
    createdAt: Date.now() - 90 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 90 * 24 * 60 * 60 * 1000,
    icon: '💼',
  },
  {
    id: '4',
    service: 'Facebook',
    email: 'user.email@gmail.com',
    password: 'fb2024!Secure',
    website: 'facebook.com',
    category: 'Social',
    createdAt: Date.now() - 120 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 120 * 24 * 60 * 60 * 1000,
    icon: '👤',
  },
  {
    id: '5',
    service: 'Snapchat',
    email: 'user.email@gmail.com',
    password: 'Sn@pCh4t!2024',
    website: 'snapchat.com',
    category: 'Social',
    createdAt: Date.now() - 45 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 45 * 24 * 60 * 60 * 1000,
    icon: '👻',
  },
  {
    id: '6',
    service: 'GitHub',
    email: 'user.dev@gmail.com',
    password: 'G!tHub_D3v#2024',
    website: 'github.com',
    category: 'Design',
    connectedAccount: 'Google',
    notes: 'Main dev account',
    createdAt: Date.now() - 15 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 15 * 24 * 60 * 60 * 1000,
    icon: '💻',
  },
  {
    id: '7',
    service: 'Netflix',
    email: 'user.email@gmail.com',
    password: 'password123',
    website: 'netflix.com',
    category: 'Generated',
    createdAt: Date.now() - 200 * 24 * 60 * 60 * 1000,
    lastModified: Date.now() - 200 * 24 * 60 * 60 * 1000,
    icon: '🎬',
  },
];

export function initializeVault(): void {
  const existing = localStorage.getItem(VAULT_KEY);
  if (!existing) {
    localStorage.setItem(VAULT_KEY, JSON.stringify(MOCK_PASSWORDS));
  }
}

export function getPasswords(): SavedPassword[] {
  try {
    const data = localStorage.getItem(VAULT_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addPassword(password: Omit<SavedPassword, 'id' | 'createdAt' | 'lastModified'>): SavedPassword {
  const passwords = getPasswords();
  const newPassword: SavedPassword = {
    ...password,
    id: Date.now().toString(),
    createdAt: Date.now(),
    lastModified: Date.now(),
  };
  passwords.push(newPassword);
  localStorage.setItem(VAULT_KEY, JSON.stringify(passwords));
  return newPassword;
}

export function updatePassword(id: string, updates: Partial<SavedPassword>): SavedPassword | null {
  const passwords = getPasswords();
  const index = passwords.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  passwords[index] = {
    ...passwords[index],
    ...updates,
    id: passwords[index].id,
    createdAt: passwords[index].createdAt,
    lastModified: Date.now(),
  };
  localStorage.setItem(VAULT_KEY, JSON.stringify(passwords));
  return passwords[index];
}

export function deletePassword(id: string): boolean {
  const passwords = getPasswords();
  const filtered = passwords.filter(p => p.id !== id);
  if (filtered.length === passwords.length) return false;
  localStorage.setItem(VAULT_KEY, JSON.stringify(filtered));
  return true;
}

export function searchPasswords(query: string): SavedPassword[] {
  const passwords = getPasswords();
  const lowerQuery = query.toLowerCase();
  return passwords.filter(p =>
    p.service.toLowerCase().includes(lowerQuery) ||
    p.email.toLowerCase().includes(lowerQuery) ||
    p.category?.toLowerCase().includes(lowerQuery)
  );
}

export function getPasswordsByCategory(category: string): SavedPassword[] {
  const passwords = getPasswords();
  return passwords.filter(p => p.category === category);
}

export function getCategories(): string[] {
  const passwords = getPasswords();
  const categories = new Set(passwords.map(p => p.category).filter((c): c is string => Boolean(c)));
  return Array.from(categories);
}
