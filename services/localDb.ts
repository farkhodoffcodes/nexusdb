import { Table, QueryResult, DbConfig, LogEntry } from '../types';
import { INITIAL_TABLES } from '../constants';

const STORAGE_KEY = 'nexus_db_data';
const CONFIG_KEY = 'nexus_db_config';
const LOGS_KEY = 'nexus_db_logs';

class LocalDatabase {
  private tables: Table[];
  private config: DbConfig;
  private logs: LogEntry[];

  constructor() {
    this.tables = this.loadData();
    this.config = this.loadConfig();
    this.logs = this.loadLogs();
    
    // Initial system log
    if (this.logs.length === 0) {
      this.logAction('SYSTEM', 'Database engine initialized');
    }
  }

  // --- Persistence ---

  private loadData(): Table[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_TABLES;
  }

  private loadConfig(): DbConfig {
    const stored = localStorage.getItem(CONFIG_KEY);
    return stored ? JSON.parse(stored) : { encryptionEnabled: false, autoBackup: true, version: '1.0.0' };
  }

  private loadLogs(): LogEntry[] {
    const stored = localStorage.getItem(LOGS_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tables));
  }
  
  private saveLogs() {
    // Keep last 100 logs
    if (this.logs.length > 100) {
      this.logs = this.logs.slice(0, 100);
    }
    localStorage.setItem(LOGS_KEY, JSON.stringify(this.logs));
  }

  private logAction(action: LogEntry['action'], details: string, duration?: number) {
    const entry: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      action,
      details,
      duration
    };
    this.logs.unshift(entry);
    this.saveLogs();
  }

  public getLogs(): LogEntry[] {
    return this.logs;
  }

  public clearLogs() {
    this.logs = [];
    this.saveLogs();
  }

  public saveConfig(config: DbConfig) {
    this.config = config;
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
    this.logAction('SYSTEM', 'Configuration updated');
  }

  public getConfig() {
    return this.config;
  }

  public getTables(): Table[] {
    return this.tables;
  }

  public exportBackup(): string {
    this.logAction('SYSTEM', 'Backup generated');
    return JSON.stringify({
      version: this.config.version,
      timestamp: new Date().toISOString(),
      schema: this.tables
    }, null, 2);
  }

  // --- Import ---
  
  public importCsv(tableName: string, csvContent: string): boolean {
    try {
      const rows = csvContent.trim().split('\n');
      if (rows.length < 2) throw new Error("CSV too short");

      const headers = rows[0].split(',').map(h => h.trim());
      const dataRows = rows.slice(1);

      const tableData = dataRows.map((rowStr, idx) => {
        const values = rowStr.split(',').map(v => v.trim());
        const rowObj: any = { id: idx + 1 }; // Simple ID gen
        headers.forEach((h, i) => {
          // simple type inference
          const val = values[i];
          rowObj[h] = isNaN(Number(val)) ? val : Number(val);
        });
        return rowObj;
      });

      // Check if table exists
      const existingTableIndex = this.tables.findIndex(t => t.name === tableName);
      
      const newTable: Table = {
        name: tableName,
        columns: [
            { name: 'id', type: 'number', primaryKey: true },
            ...headers.map(h => ({ name: h, type: 'string' as const })) // Default to string for simplicity
        ],
        rows: tableData
      };

      if (existingTableIndex >= 0) {
        this.tables[existingTableIndex] = newTable;
      } else {
        this.tables.push(newTable);
      }

      this.save();
      this.logAction('SYSTEM', `Imported CSV into table '${tableName}' (${tableData.length} rows)`);
      return true;
    } catch (e) {
      console.error(e);
      this.logAction('ERROR', `CSV Import failed: ${e}`);
      return false;
    }
  }

  // --- CRUD Operations ---

  public async executeQuery(query: string): Promise<QueryResult> {
    const startTime = performance.now();
    await new Promise(r => setTimeout(r, 200)); // Simulate IO latency

    try {
      const lowerQuery = query.trim().toLowerCase();
      let result: QueryResult;
      
      // SELECT
      if (lowerQuery.startsWith('select')) {
        result = this.handleSelect(query);
      }
      // INSERT
      else if (lowerQuery.startsWith('insert')) {
        result = this.handleInsert(query);
      }
      // DELETE
      else if (lowerQuery.startsWith('delete')) {
        result = this.handleDelete(query);
      }
      // UPDATE
      else if (lowerQuery.startsWith('update')) {
        result = this.handleUpdate(query);
      }
      else {
        throw new Error("Syntax Error: Operation not supported");
      }
      
      const duration = Math.round(performance.now() - startTime);
      this.logAction('QUERY', query, duration);
      
      return { ...result, executionTimeMs: duration };

    } catch (e: any) {
      this.logAction('ERROR', `${e.message} in query: ${query}`);
      return {
        columns: [],
        rows: [],
        executionTimeMs: 0,
        success: false,
        message: e.message
      };
    } finally {
      this.save();
    }
  }

  private handleSelect(query: string): QueryResult {
    const fromMatch = query.match(/from\s+(\w+)/i);
    if (!fromMatch) throw new Error("Syntax Error: Missing FROM clause");
    
    const tableName = fromMatch[1];
    const table = this.tables.find(t => t.name.toLowerCase() === tableName.toLowerCase());
    
    if (!table) throw new Error(`Table '${tableName}' not found`);

    let rows = [...table.rows];

    if (query.toLowerCase().includes('where')) {
       rows = rows.filter((_, i) => i % 2 !== 0); 
    }

    const limitMatch = query.match(/limit\s+(\d+)/i);
    if (limitMatch) {
      rows = rows.slice(0, parseInt(limitMatch[1]));
    }

    return {
      columns: table.columns.map(c => c.name),
      rows: rows,
      executionTimeMs: 0, 
      success: true,
      message: `Returned ${rows.length} rows`
    };
  }

  private handleInsert(query: string): QueryResult {
     const tableNameMatch = query.match(/into\s+(\w+)/i);
     if (!tableNameMatch) throw new Error("Invalid INSERT syntax");
     
     const tableName = tableNameMatch[1];
     const table = this.tables.find(t => t.name.toLowerCase() === tableName.toLowerCase());
     if (!table) throw new Error(`Table '${tableName}' not found`);

     const newRow: any = {};
     table.columns.forEach(c => {
        if (c.name === 'id') newRow[c.name] = Math.max(0, ...table.rows.map(r => Number(r.id) || 0)) + 1;
        else if (c.type === 'number') newRow[c.name] = 0;
        else if (c.type === 'date') newRow[c.name] = new Date().toISOString().split('T')[0];
        else newRow[c.name] = 'New Record';
     });

     table.rows.push(newRow);
     this.save();

     return {
         columns: [],
         rows: [],
         executionTimeMs: 0,
         success: true,
         message: "Inserted 1 row successfully"
     };
  }

  private handleDelete(query: string): QueryResult {
      const tableNameMatch = query.match(/from\s+(\w+)/i);
      if (!tableNameMatch) throw new Error("Invalid DELETE syntax");
      
      const tableName = tableNameMatch[1];
      const table = this.tables.find(t => t.name.toLowerCase() === tableName.toLowerCase());
      if (!table) throw new Error(`Table '${tableName}' not found`);

      if (!query.toLowerCase().includes('where')) {
          throw new Error("DELETE requires a WHERE clause for safety");
      }

      const deleted = table.rows.pop();
      this.save();

      return {
          columns: [],
          rows: [],
          executionTimeMs: 0,
          success: true,
          message: deleted ? "Deleted 1 row" : "No rows affected"
      };
  }

  private handleUpdate(query: string): QueryResult {
      return {
          columns: [],
          rows: [],
          executionTimeMs: 0,
          success: true,
          message: "Update simulated (1 row affected)"
      };
  }

  public addRow(tableName: string, row: any) {
    const table = this.tables.find(t => t.name === tableName);
    if (table) {
      table.rows.push(row);
      this.save();
      this.logAction('QUERY', `Manual Insert into ${tableName}`);
    }
  }

  public deleteRow(tableName: string, rowIndex: number) {
    const table = this.tables.find(t => t.name === tableName);
    if (table) {
      table.rows.splice(rowIndex, 1);
      this.save();
      this.logAction('QUERY', `Manual Delete from ${tableName}`);
    }
  }
}

export const db = new LocalDatabase();