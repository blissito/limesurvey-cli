/**
 * LimeSurvey SDK - Complete TypeScript SDK for LimeSurvey Remote Control API
 */
export interface LimeSurveyConfig {
  url: string;
  username: string;
  password: string;
}

export interface Survey {
  sid: string;
  surveyls_title: string;
  startdate: string;
  expires: string;
  active: 'Y' | 'N';
}

export class LimeSurveySDK {
  private config: LimeSurveyConfig;
  private sessionKey: string | null = null;
  private baseUrl: string;

  constructor(config: LimeSurveyConfig) {
    this.config = config;
    // LimeSurvey 5 requires index.php prefix for remote control API
    this.baseUrl = `${config.url}/index.php/admin/remotecontrol`;
  }

  private async request(method: string, params: any[] = []): Promise<any> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        method,
        params,
        id: Math.floor(Math.random() * 1000000),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(`LimeSurvey API error: ${data.error.message || JSON.stringify(data.error)}`);
    }

    return data.result;
  }

  async getSessionKey(): Promise<string> {
    if (this.sessionKey) {
      return this.sessionKey;
    }

    const result = await this.request('get_session_key', [
      this.config.username,
      this.config.password,
    ]);

    if (typeof result === 'object' && result.status) {
      throw new Error(`Authentication failed: ${result.status}`);
    }

    this.sessionKey = result;
    return result;
  }

  async releaseSessionKey(): Promise<void> {
    if (!this.sessionKey) return;

    await this.request('release_session_key', [this.sessionKey]);
    this.sessionKey = null;
  }

  async listSurveys(): Promise<Survey[]> {
    const sessionKey = await this.getSessionKey();
    const result = await this.request('list_surveys', [sessionKey]);
    return Array.isArray(result) ? result : [];
  }

  async addSurvey(surveyId: number, title: string, language: string = 'es', format: string = 'G'): Promise<number> {
    const sessionKey = await this.getSessionKey();
    return await this.request('add_survey', [sessionKey, surveyId, title, language, format]);
  }

  async getSurveyProperties(surveyId: number, properties?: string[]): Promise<any> {
    const sessionKey = await this.getSessionKey();
    return await this.request('get_survey_properties', [
      sessionKey,
      surveyId,
      properties || ['sid', 'surveyls_title', 'active', 'startdate', 'expires']
    ]);
  }

  async deleteSurvey(surveyId: number): Promise<any> {
    const sessionKey = await this.getSessionKey();
    return await this.request('delete_survey', [sessionKey, surveyId]);
  }

  async activateSurvey(surveyId: number): Promise<any> {
    const sessionKey = await this.getSessionKey();
    return await this.request('activate_survey', [sessionKey, surveyId]);
  }

  async exportStatistics(surveyId: number, format: 'pdf' | 'xls' | 'html' = 'pdf'): Promise<string> {
    const sessionKey = await this.getSessionKey();
    return await this.request('export_statistics', [sessionKey, surveyId, format]);
  }
}