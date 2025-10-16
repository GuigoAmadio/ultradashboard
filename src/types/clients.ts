// src/types/clients.ts
export interface Client {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone?: string;
  website?: string;
  status: "ACTIVE" | "INACTIVE" | "PENDING";
  plan: "basic" | "premium" | "enterprise";
  createdAt: string;
  updatedAt: string;
  settings: any;
  activeServices?: string[]; // Lista de serviços ativos para o cliente
  users: number;
  appointments: number;
  orders?: number;
  payments?: number;
  stats?: ClientStats;
}

export interface ClientStats {
  totalUsers: number;
  activeUsers: number;
  totalAppointments: number;
  monthlyAppointments: number;
  avgResponseTime: number;
  uptime: number;
}

export interface CreateClientDto {
  name: string;
  slug?: string;
  email: string;
  phone?: string;
  website?: string;
  plan?: string;
}

export interface UpdateClientDto {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  status?: "ACTIVE" | "INACTIVE" | "PENDING";
  plan?: "basic" | "premium" | "enterprise";
}
