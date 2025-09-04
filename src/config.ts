import Conf from 'conf';
import { LimeSurveyConfig } from './limesurvey-sdk.js';

export interface CLIConfig extends LimeSurveyConfig {
  defaultFormat?: 'table' | 'json';
}

export class ConfigManager {
  private config: Conf<CLIConfig>;

  constructor() {
    this.config = new Conf<CLIConfig>({
      projectName: 'limesurvey-cli',
      projectSuffix: '',
      defaults: {
        url: '',
        username: '',
        password: '',
        defaultFormat: 'table'
      }
    });
  }

  set(key: keyof CLIConfig, value: string): void {
    this.config.set(key, value);
  }

  get(key: keyof CLIConfig): string | undefined {
    return this.config.get(key) as string;
  }

  getAll(): CLIConfig {
    return this.config.store;
  }

  isConfigured(): boolean {
    const config = this.getAll();
    return !!(config.url && config.username && config.password);
  }

  testConnection(): boolean {
    const config = this.getAll();
    
    if (!config.url || !config.username || !config.password) {
      return false;
    }

    // Basic URL validation
    try {
      new URL(config.url);
      return true;
    } catch {
      return false;
    }
  }

  clear(): void {
    this.config.clear();
  }
}