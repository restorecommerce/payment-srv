import Hyperswitch from '@juspay-tech/hyperswitch-node';
import { ServiceConfig } from '@restorecommerce/service-config';
import { Logger } from '@restorecommerce/logger';
import { Credential } from '@restorecommerce/rc-grpc-clients/dist/generated-server/io/restorecommerce/credential.js';
import {
  AggregatedPaymentListResponse,
  PaymentAdapter,
  PaymentMethodAdapter,
  PaymentRequest,
  PaymentResponse,
  Payment,
  PaymentMethod,
} from "../adapter.js";

export class HyperswitchPaymentAdapter extends PaymentAdapter {
  public readonly type = 'Hyperswitch';
  private __hyperswitch: Hyperswitch;
  
  protected get hyperswitch() {
    if (this.__hyperswitch) {
      return this.__hyperswitch;
    }
    else {
      this.__hyperswitch = new Hyperswitch('');
    }
  }
  
  constructor(
    payment_method: PaymentMethod,
    credential?: Credential,
    cfg?: ServiceConfig,
    logger?: Logger,
  ) {
    super(payment_method, credential, cfg, logger);
  }

  protected async getImpl(
    payments: Payment[],
  ): Promise<PaymentResponse[]> {
    const response = await Promise.all([
      payments.map(
        payment => this.hyperswitch.paymentIntents.retrieve(payment.payment_number).then(
          resp => {
            return payment;
          },
          error => ({
            payload: payment,
            status: this.handleError(error),
          })
        ),
        payments.map(
          payment => this.hyperswitch.payouts.retrieve(payment.payment_number).then(
            resp => {
              return payment;
            },
            error => ({
              payload: payment,
              status: this.handleError(error),
            })
          )
        )
      ),

    ].flat());
    return response;
  }

  protected createImpl(payments: Payment[]): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected updateImpl(payments: Payment[]): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected upsertImpl(payments: Payment[]): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected deleteImpl(payments: Payment[]): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected submitImpl(payments: Payment[], aggregation: AggregatedPaymentListResponse): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected authorizeImpl(payments: PaymentRequest[], aggregation: AggregatedPaymentListResponse): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected captureImpl(payments: PaymentRequest[], aggregation: AggregatedPaymentListResponse): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected cancelImpl(payments: PaymentRequest[], aggregation: AggregatedPaymentListResponse): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
  protected refundImpl(payments: PaymentRequest[], aggregation: AggregatedPaymentListResponse): Promise<PaymentResponse[]> {
      throw new Error("Method not implemented.");
  }
}

export class HyperswitchPaymentMethodAdapter extends PaymentMethodAdapter {
    public readonly type = 'Hyperswitch';

    protected getImpl(payment_methods: PaymentMethod[]): Promise<PaymentMethodResponse[]> {
        throw new Error("Method not implemented.");
    }
    protected createImpl(payment_methods: PaymentMethod[]): Promise<PaymentMethodResponse[]> {
        throw new Error("Method not implemented.");
    }
    protected updateImpl(payment_methods: PaymentMethodResponse[]): Promise<PaymentMethodResponse[]> {
        throw new Error("Method not implemented.");
    }
    protected upsertImpl(payment_methods: PaymentMethodResponse[]): Promise<PaymentMethodResponse[]> {
        throw new Error("Method not implemented.");
    }
    protected deleteImpl(payment_methods: PaymentMethodResponse[]): Promise<PaymentMethodResponse[]> {
        throw new Error("Method not implemented.");
    }

}