import { Logger } from '@restorecommerce/logger';
import { ServiceConfig } from '@restorecommerce/service-config';
import { Status } from '@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/status.js';
import { Credential } from '@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/credential.js';
/*
import {
  Payment,
  PaymentId,
} from '@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/payment.js';
import {
  PaymentMethod,
  PaymentMethodResponse,
} from '@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/payment_method.js';
*/
import {
  Resource
} from '@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/resource_base.js';

export type Payment = Record<string, any>;
export type PaymentId = Record<string, any>;
export type PaymentMethod = Record<string, any>;
export type PaymentMethodResponse = Record<string, any>;

export type PaymentAdapterType<T extends PaymentAdapter> = new (
  payment_method: PaymentMethod,
  credential?: Credential,
  cfg?: ServiceConfig,
  logger?: Logger,
  kwargs?: any
) => T;
export type PaymentMethodAdapterType<T extends PaymentMethodAdapter> = new (
  credential?: Credential,
  cfg?: ServiceConfig,
  logger?: Logger,
  kwargs?: any
) => T;

export type PaymentResponse = Record<string, any>;
export type AggregatedPaymentListResponse = Record<string, any>;

function createStatusCode(
  entity: string,
  id: string,
  status: Status,
  details?: string,
): Status {
  return {
    id,
    code: status?.code ?? 500,
    message: status?.message?.replaceAll(
      '{details}', details
    ).replaceAll(
      '{entity}', entity
    ).replaceAll(
      '{id}', id
    ) ?? 'Unknown status',
  };
}

function throwStatusCode<T>(
  entity: string,
  id: string,
  status: Status,
  error?: string,
): T {
  throw createStatusCode(
    entity,
    id,
    status,error
  );
}

function catchStatusError<T extends Resource>(e?: any, payload?: T, logger?: Logger): { payload: T, status: Status } {
  const {
    code,
    title,
    message,
    details,
  } = e ?? {};
  const item = {
    payload,
    status: {
    id: payload?.id,
      code: Number.isInteger(code) ? code : 500,
      message: message ? [
        title,
        message,
        details,
      ].filter(s => s).join('; ') : 'Unknwon Error!'
    }
  };
  logger?.warn(e?.stack ?? item.status.message, item);
  return item;
}

export abstract class PaymentAdapter
{
  protected static readonly ADAPTER_TYPES: Record<string, PaymentAdapterType<any>> = {};
  protected static readonly REGISTER: Record<string, PaymentAdapter> = {};
  static cfg: ServiceConfig = null;
  static logger: Logger = null;
  abstract get type(): string;

  protected constructor(
    protected readonly payment_method: PaymentMethod,
    protected readonly credential?: Credential,
    protected readonly cfg?: any,
    protected readonly logger?: Logger,
  ) {
    this.cfg ??= PaymentAdapter.cfg;
    this.logger ??= PaymentAdapter.logger;
  }

  protected abstract getImpl (
    payments: Payment[],
  ): Promise<PaymentResponse[]>;
  protected abstract createImpl (
    payments: Payment[],
  ): Promise<PaymentResponse[]>;
  protected abstract updateImpl (
    payments: Payment[],
  ): Promise<PaymentResponse[]>;
  protected abstract upsertImpl (
    payments: Payment[],
  ): Promise<PaymentResponse[]>;
  protected abstract deleteImpl (
    payments: Payment[],
  ): Promise<PaymentResponse[]>;
  protected abstract submitImpl (
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse,
  ): Promise<PaymentResponse[]>;
  protected abstract authorizeImpl (
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
  ): Promise<PaymentResponse[]>;
  protected abstract captureImpl (
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
  ): Promise<PaymentResponse[]>;
  protected abstract cancelImpl (
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
  ): Promise<PaymentResponse[]>;
  protected abstract refundImpl (
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
  ): Promise<PaymentResponse[]>;

  public async get(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.getImpl(
        payments,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async create(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.createImpl(
        payments,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async update(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.updateImpl(
        payments,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async upsert(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.upsertImpl(
        payments,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async delete(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.deleteImpl(
        payments,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async submit(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.submitImpl(
        payments,
        aggregation,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async authorize(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.authorizeImpl(
        payments,
        aggregation,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async capture(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.captureImpl(
        payments,
        aggregation,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async cancel(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.cancelImpl(
        payments,
        aggregation,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }
  
  public async refund(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    payments = payments?.filter(
      p => p.payment_method_id === this.payment_method.id
    );
    if (payments?.length > 0) {
      return await this.refundImpl(
        payments,
        aggregation,
      ).catch(
        error => payments.map(
          payment => {
            return catchStatusError(
              error, payment
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public static all() {
    return Object.values(PaymentAdapter.REGISTER);
  }

  public static async get(
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg,
        logger,
        kwargs,
      ).get(
        payments,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async create(
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg,
        logger,
        kwargs,
      ).create(
        payments,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async update(
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).update(
        payments,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async upsert(
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).upsert(
        payments,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async delete(
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).delete(
        payments,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async submit(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
        Boolean(pm.shop_id),
      ).submit(
        payments,
        aggregation,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async authorize(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
        Boolean(pm.shop_id),
      ).authorize(
        payments,
        aggregation,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async capture(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
        Boolean(pm.shop_id),
      ).capture(
        payments,
        aggregation,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async cancel(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
        Boolean(pm.shop_id),
      ).cancel(
        payments,
        aggregation,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static async refund(
    payments: PaymentId[],
    aggregation: AggregatedPaymentListResponse,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(aggregation.payment_methods.all.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        aggregation.credentials.get(pm.credential_id, null),
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
        Boolean(pm.shop_id),
      ).refund(
        payments,
        aggregation,
      )
    )).then(
      response => response.flat()
    );
    return results;
  }

  public static register<T extends PaymentAdapter>(
    type_name: string,
    type: PaymentAdapterType<T>
  ) {
    PaymentAdapter.ADAPTER_TYPES[type_name] = type;
    PaymentAdapter.logger?.info(
      'Payment Adapter registered:',
      {
        name: type_name,
        'type': type,
      }
    );
  }

  public static getInstance(
    payment_method: PaymentMethod,
    credential?: Credential,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
    register = false,
  ): PaymentAdapter {
    let adapter = PaymentAdapter.REGISTER[payment_method?.id];
    if (!adapter) {
      if (payment_method.api in PaymentAdapter.ADAPTER_TYPES)
      {
        adapter = new PaymentAdapter.ADAPTER_TYPES[payment_method.api](
          payment_method,
          credential,
          cfg ?? PaymentAdapter.cfg,
          logger ?? PaymentAdapter.logger,
          kwargs,
        );
        if (register) {
          PaymentAdapter.REGISTER[payment_method.id] = adapter;
        }
      }
      else {
        throw new Error(`No API Adapter registered for courier id ${payment_method?.id} with adapter type ${payment_method.api}`);
      }
    }
    return adapter;
  }
};

export abstract class PaymentMethodAdapter
{
  protected static readonly ADAPTER_TYPES: Record<string, PaymentMethodAdapterType<any>> = {};
  protected static readonly REGISTER: Record<string, PaymentMethodAdapter> = {};
  static cfg: ServiceConfig = null;
  static logger: Logger = null;
  abstract get type(): string;

  constructor(
    protected readonly cfg?: any,
    protected readonly logger?: Logger
  ) {}

  protected abstract getImpl (
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]>;
  protected abstract createImpl (
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]>;
  protected abstract updateImpl (
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]>;
  protected abstract upsertImpl (
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]>;
  protected abstract deleteImpl (
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]>;

  public async get(
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]> {
    if (payment_methods?.length > 0) {
      return await this.getImpl(
        payment_methods,
      ).catch(
        error => payment_methods.map(
          payment_method => {
            return catchStatusError(
              error, payment_method
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async create(
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]> {
    if (payment_methods?.length > 0) {
      return await this.getImpl(
        payment_methods,
      ).catch(
        error => payment_methods.map(
          payment_method => {
            return catchStatusError(
              error, payment_method
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async update(
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]> {
    if (payment_methods?.length > 0) {
      return await this.getImpl(
        payment_methods,
      ).catch(
        error => payment_methods.map(
          payment_method => {
            return catchStatusError(
              error, payment_method
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async upsert(
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]> {
    if (payment_methods?.length > 0) {
      return await this.getImpl(
        payment_methods,
      ).catch(
        error => payment_methods.map(
          payment_method => {
            return catchStatusError(
              error, payment_method
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public async delete(
    payment_methods: PaymentMethod[],
  ): Promise<PaymentMethodResponse[]> {
    if (payment_methods?.length > 0) {
      return await this.getImpl(
        payment_methods,
      ).catch(
        error => payment_methods.map(
          payment_method => {
            return catchStatusError(
              error, payment_method
            );
          }
        )
      );
    }
    else {
      return [];
    }
  }

  public static all() {
    return Object.values(PaymentMethodAdapter.REGISTER);
  }

  public static async get(
    payment_methods: PaymentMethod[],
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(payment_methods?.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).get(
        payment_methods,
      )
    )).then(
      response => response.flat()
    ) ?? [];
    return results;
  }

  public static async create(
    payment_methods: PaymentMethod[],
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(payment_methods?.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).create(
        payment_methods,
      )
    )).then(
      response => response.flat()
    ) ?? [];
    return results;
  }

  public static async update(
    payment_methods: PaymentMethod[],
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(payment_methods?.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).create(
        payment_methods,
      )
    )).then(
      response => response.flat()
    ) ?? [];
    return results;
  }

  public static async upsert(
    payment_methods: PaymentMethod[],
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(payment_methods?.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).create(
        payment_methods,
      )
    )).then(
      response => response.flat()
    ) ?? [];
    return results;
  }

  public static async delete(
    payment_methods: PaymentMethod[],
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
  ) {
    const results = await Promise.all(payment_methods?.map(
      (pm: PaymentMethod) => PaymentAdapter.getInstance(
        pm,
        cfg ?? PaymentAdapter.cfg,
        logger ?? PaymentAdapter.logger,
        kwargs,
      ).delete(
        payment_methods,
      )
    )).then(
      response => response.flat()
    ) ?? [];
    return results;
  }

  public static register<T extends PaymentMethodAdapter>(
    type_name: string,
    type: PaymentMethodAdapterType<T>
  ) {
    PaymentMethodAdapter.ADAPTER_TYPES[type_name] = type;
    PaymentMethodAdapter.logger?.info(
      'Payment Adapter registered:',
      {
        name: type_name,
        'type': type,
      }
    );
  }

  public static getInstance(
    payment_method: PaymentMethod,
    cfg?: ServiceConfig,
    logger?: Logger,
    kwargs?: any,
    register = false,
  ): PaymentMethodAdapter {
    let adapter = PaymentMethodAdapter.REGISTER[payment_method?.id];
    if (!adapter) {
      if (payment_method.api in PaymentMethodAdapter.ADAPTER_TYPES)
      {
        adapter = new PaymentMethodAdapter.ADAPTER_TYPES[payment_method.api](
          cfg ?? PaymentMethodAdapter.cfg,
          logger ?? PaymentMethodAdapter.logger,
          kwargs,
        );
        if (register) {
          PaymentMethodAdapter.REGISTER[payment_method.id] = adapter;
        }
      }
      else {
        throw new Error(`No API Adapter registered for courier id ${payment_method?.id} with adapter type ${payment_method.api}`);
      }
    }
    return adapter;
  }
};