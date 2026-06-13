import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class InfluxdataApi implements ICredentialType {
        name = 'N8nDevInfluxdataApi';

        displayName = 'Influxdata API';

        icon: Icon = { light: 'file:../nodes/Influxdata/influxdata.png', dark: 'file:../nodes/Influxdata/influxdata.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '/api/v2',
                        required: true,
                        placeholder: '/api/v2',
                        description: 'The base URL of your Influxdata API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
