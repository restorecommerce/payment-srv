import {
  PaymentMethod,
  PaymentMethodResponse
} from "@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/payment_method.js";
import {
  AggregatedPaymentListResponse,
  Payment,
  PaymentAdapter,
  PaymentMethodAdapter,
  PaymentRequest,
  PaymentResponse
} from "../adapter.js";
import { createStatusCode } from "../utils.js";

export class DummyPayment extends PaymentAdapter {
  public readonly entity: string = 'Payment';
  public readonly type: string = 'dummy';

  protected readonly status_codes = {
    OK: {
      code: 200,
      message: 'success',
    }
  };

  protected async getImpl(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }

  protected async createImpl(
    payments: Payment[]
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async updateImpl(
    payments: Payment[]
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async upsertImpl(
    payments: Payment[]
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async deleteImpl(
    payments: Payment[]
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async submitImpl(
    payments: Payment[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async authorizeImpl(
    payments: PaymentRequest[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async captureImpl(
    payments: PaymentRequest[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async cancelImpl(
    payments: PaymentRequest[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async refundImpl(
    payments: PaymentRequest[],
    aggregation: AggregatedPaymentListResponse
  ): Promise<PaymentResponse[]> {
    return payments.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
}

export class DummyPaymentMethod extends PaymentMethodAdapter {
  public readonly entity: string = 'PaymentMethod';
  public readonly type: string = 'dummy';

  protected readonly status_codes = {
    OK: {
      code: 200,
      message: 'success',
    }
  };

  protected async getImpl(
    payment_methods: PaymentMethod[]
  ): Promise<PaymentMethodResponse[]> {
    return payment_methods.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async createImpl(
    payment_methods: PaymentMethod[]
  ): Promise<PaymentMethodResponse[]> {
    return payment_methods.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async updateImpl(
    payment_methods: PaymentMethod[]
  ): Promise<PaymentMethodResponse[]> {
    return payment_methods.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async upsertImpl(
    payment_methods: PaymentMethod[]
  ): Promise<PaymentMethodResponse[]> {
    return payment_methods.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
  protected async deleteImpl(
    payment_methods: PaymentMethod[]
  ): Promise<PaymentMethodResponse[]> {
    return payment_methods.map(
      payload => ({
        payload,
        status: createStatusCode(
          this.entity,
          payload.id,
          this.status_codes.OK
        ),
      })
    );
  }
    
}