
export type ColumnType = 'string' | 'number' | 'boolean' | 'date' | 'json';

export interface Column {
  name: string;
  type: ColumnType;
  primaryKey?: boolean;
  foreignKey?: {
    table: string;
    column: string;
  };
}

export interface Table {
  name: string;
  columns: Column[];
  rows: Record<string, any>[];
}

export interface QueryResult {
  columns: string[];
  rows: any[];
  executionTimeMs: number;
  message?: string;
  success: boolean;
}

export type ViewMode = 'dashboard' | 'tables' | 'query' | 'schema' | 'logs' | 'docs' | 'settings' | 'team';

export interface AIQueryResponse {
  sql: string;
  explanation: string;
}

export interface DbConfig {
  encryptionEnabled: boolean;
  autoBackup: boolean;
  version: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  action: 'QUERY' | 'ERROR' | 'SYSTEM' | 'AUTH';
  details: string;
  duration?: number;
}
