/**
 * AsyncAPI document types based on AsyncAPI 2.6.0 specification
 */

export interface AsyncApiDocument {
  asyncapi: string;
  info: AsyncApiInfo;
  servers?: Record<string, AsyncApiServer>;
  channels: Record<string, AsyncApiChannel>;
  components?: AsyncApiComponents;
}

export interface AsyncApiInfo {
  title: string;
  version: string;
  description?: string;
  termsOfService?: string;
  contact?: AsyncApiContact;
  license?: AsyncApiLicense;
}

export interface AsyncApiContact {
  name?: string;
  url?: string;
  email?: string;
}

export interface AsyncApiLicense {
  name: string;
  url?: string;
}

export interface AsyncApiServer {
  url: string;
  protocol: string;
  protocolVersion?: string;
  description?: string;
  variables?: Record<string, AsyncApiServerVariable>;
  bindings?: Record<string, unknown>;
}

export interface AsyncApiServerVariable {
  enum?: string[];
  default?: string;
  description?: string;
  examples?: string[];
}

export interface AsyncApiChannel {
  description?: string;
  subscribe?: AsyncApiOperation;
  publish?: AsyncApiOperation;
  parameters?: Record<string, AsyncApiParameter>;
  bindings?: Record<string, unknown>;
}

export interface AsyncApiOperation {
  operationId?: string;
  summary?: string;
  description?: string;
  tags?: AsyncApiTag[];
  message: AsyncApiMessage;
  bindings?: Record<string, unknown>;
}

export interface AsyncApiMessage {
  name?: string;
  title?: string;
  summary?: string;
  description?: string;
  contentType?: string;
  tags?: AsyncApiTag[];
  payload?: object;
  schemaFormat?: string;
  bindings?: Record<string, unknown>;
}

export interface AsyncApiTag {
  name: string;
  description?: string;
}

export interface AsyncApiParameter {
  description?: string;
  schema?: object;
  location?: string;
}

export interface AsyncApiComponents {
  schemas?: Record<string, object>;
  messages?: Record<string, AsyncApiMessage>;
  parameters?: Record<string, AsyncApiParameter>;
}
