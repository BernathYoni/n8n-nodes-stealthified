import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

export class Stealthified implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Stealthified',
    name: 'stealthified',
    group: ['transform'],
    version: 1,
    description: 'Humanize AI text across 13 languages and score drafts with built-in GPTZero detection',
    defaults: { name: 'Stealthified' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'stealthifiedApi', required: true }],
    properties: [
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
          { name: 'Humanize Text', value: 'humanize' },
          { name: 'Detect AI (GPTZero)', value: 'detect' },
        ],
        default: 'humanize',
      },
      { displayName: 'Text', name: 'text', type: 'string', typeOptions: { rows: 5 }, default: '', required: true },
      { displayName: 'Run Built-In GPTZero Check', name: 'detect', type: 'boolean', default: true },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    const creds = await this.getCredentials('stealthifiedApi');
    const base = String(creds.baseUrl || 'https://stealthified.com').replace(/\/+$/, '');
    for (let i = 0; i < items.length; i++) {
      const op = this.getNodeParameter('operation', i) as string;
      const text = this.getNodeParameter('text', i) as string;
      const detect = this.getNodeParameter('detect', i) as boolean;
      const endpoint = op === 'detect' ? `${base}/v1/detect` : `${base}/v1/humanize`;
      const body = op === 'detect' ? { text } : { text, detect };
      const response = await this.helpers.httpRequestWithAuthentication.call(this, 'stealthifiedApi', {
        method: 'POST',
        url: endpoint,
        body,
        json: op === 'detect',
      });
      out.push({ json: typeof response === 'string' ? { text: response } : response });
    }
    return [out];
  }
}
