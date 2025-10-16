export interface HttpMetrics {
  method: string;
  route: string;
  status: string;
  client_id: string;
  total: number;
}

export interface HttpRequestDuration {
  method: string;
  route: string;
  client_id: string;
  duration: number;
  buckets: Record<string, number>;
}

export interface BusinessMetrics {
  appointments_created: number;
  users_active: number;
  client_id: string;
}

export interface SystemMetrics {
  database_connections: number;
  cache_hit_rate: number;
  memory_usage: number;
  cpu_usage: number;
}

export interface CacheMetrics {
  hits: number;
  misses: number;
  hit_rate: number;
  total_operations: number;
  average_duration: number;
}

export interface RedisStats {
  connected: boolean;
  keysCount: number;
  memoryUsage: string;
  uptime: number;
  version: string;
  used_memory_human: string;
  used_memory_peak_human: string;
}

export interface LogEntry {
  timestamp: string;
  level: "info" | "warn" | "error" | "debug";
  message: string;
  context?: string;
  type:
    | "request"
    | "database"
    | "cache"
    | "security"
    | "business"
    | "performance";
  details?: Record<string, unknown>;
}

export interface MetricsData {
  http_requests: HttpMetrics[];
  http_durations: HttpRequestDuration[];
  business_metrics: BusinessMetrics[];
  system_metrics: SystemMetrics;
  cache_metrics: CacheMetrics;
  redis_stats: RedisStats;
  logs: LogEntry[];
  timestamp: string;
}

export interface DashboardStats {
  total_requests: number;
  average_response_time: number;
  error_rate: number;
  active_users: number;
  cache_hit_rate: number;
  uptime: number;
  last_updated: string;
}
