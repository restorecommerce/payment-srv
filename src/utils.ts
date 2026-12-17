import { Status } from "@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/status.js";



export const createStatusCode = (
    entity: string,
    id: string,
    status: Status,
    details?: string,
  ): Status => ({
    id,
    code: status?.code ?? 500,
    message: status?.message?.replaceAll(
      '{entity}', entity
    ).replaceAll(
      '{id}', id
    ).replaceAll(
      '{details}', details
    ) ?? 'Unknown status',
  });