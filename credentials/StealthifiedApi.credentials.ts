import type { IAuthenticateGeneric, ICredentialType, INodeProperties } from 'n8n-workflow';

export class StealthifiedApi implements ICredentialType {
  name = 'stealthifiedApi';
  displayName = 'Stealthified API';
  documentationUrl = 'https://stealthified.com/ai-humanizer-api';
  properties: INodeProperties[] = [
    { displayName: 'API Key', name: 'apiKey', type: 'string', typeOptions: { password: true }, default: '', required: true },
    { displayName: 'Base URL', name: 'baseUrl', type: 'string', default: 'https://stealthified.com' },
  ];
  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
  };
}
