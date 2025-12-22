import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  defineContract,
  defineChannel,
  defineMessage,
  defineOperation,
  defineServer,
  defineParameter,
  defineServerVariable,
} from "../src/index.js";
import type { InferMessagePayload, InferOperationMessage } from "../src/types.js";

describe("Contract Builders", () => {
  describe("defineMessage", () => {
    it("should create a message with Zod schema", () => {
      const schema = z.object({
        orderId: z.string(),
        amount: z.number(),
      });

      const message = defineMessage({
        payload: schema,
        contentType: "application/json",
        summary: "Order created",
      });

      expect(message.payload).toBe(schema);
      expect(message.contentType).toBe("application/json");
      expect(message.summary).toBe("Order created");
    });

    it("should infer payload type correctly", () => {
      const schema = z.object({
        userId: z.string(),
        email: z.string().email(),
      });

      const message = defineMessage({
        payload: schema,
      });

      type PayloadType = InferMessagePayload<typeof message>;

      const payload: PayloadType = {
        userId: "123",
        email: "test@example.com",
      };

      expect(payload.userId).toBe("123");
      expect(payload.email).toBe("test@example.com");
    });
  });

  describe("defineChannel", () => {
    it("should create a channel definition", () => {
      const channel = defineChannel({
        address: "orders/{orderId}",
        description: "Order events",
        parameters: {
          orderId: { description: "Order ID" },
        },
      });

      expect(channel.address).toBe("orders/{orderId}");
      expect(channel.description).toBe("Order events");
      expect(channel.parameters?.orderId).toEqual({ description: "Order ID" });
    });
  });

  describe("defineOperation", () => {
    it("should create a send operation", () => {
      const message = defineMessage({
        payload: z.object({ id: z.string() }),
      });

      const operation = defineOperation({
        action: "send",
        channel: "orders",
        messages: [message],
        summary: "Publish order",
      });

      expect(operation.action).toBe("send");
      expect(operation.channel).toBe("orders");
      expect(operation.messages).toHaveLength(1);
      expect(operation.summary).toBe("Publish order");
    });

    it("should infer operation message type", () => {
      const message = defineMessage({
        payload: z.object({
          taskId: z.string(),
          status: z.enum(["pending", "completed"]),
        }),
      });

      const operation = defineOperation({
        action: "receive",
        channel: "tasks",
        messages: [message],
      });

      type MessageType = InferOperationMessage<typeof operation>;

      const msg: MessageType = {
        taskId: "456",
        status: "completed",
      };

      expect(msg.taskId).toBe("456");
      expect(msg.status).toBe("completed");
    });
  });

  describe("defineServer", () => {
    it("should create a server definition", () => {
      const server = defineServer({
        host: "rabbitmq.example.com",
        protocol: "amqp",
        protocolVersion: "0.9.1",
        description: "Production server",
      });

      expect(server.host).toBe("rabbitmq.example.com");
      expect(server.protocol).toBe("amqp");
      expect(server.protocolVersion).toBe("0.9.1");
    });
  });

  describe("defineContract", () => {
    it("should create a complete contract", () => {
      const orderSchema = z.object({
        orderId: z.string(),
        amount: z.number(),
      });

      const orderMessage = defineMessage({
        payload: orderSchema,
        contentType: "application/json",
      });

      const orderChannel = defineChannel({
        address: "orders",
        messages: {
          orderCreated: orderMessage,
        },
      });

      const publishOperation = defineOperation({
        action: "send",
        channel: "orders",
        messages: [orderMessage],
      });

      const contract = defineContract({
        channels: {
          orders: orderChannel,
        },
        operations: {
          publishOrder: publishOperation,
        },
        servers: {
          production: defineServer({
            host: "localhost",
            protocol: "amqp",
          }),
        },
      });

      expect(contract.channels.orders).toBe(orderChannel);
      expect(contract.operations.publishOrder).toBe(publishOperation);
      expect(contract.servers?.production.host).toBe("localhost");
    });
  });

  describe("defineParameter", () => {
    it("should create a parameter definition", () => {
      const param = defineParameter({
        description: "Order ID parameter",
        enum: ["order-1", "order-2"],
        default: "order-1",
      });

      expect(param.description).toBe("Order ID parameter");
      expect(param.enum).toEqual(["order-1", "order-2"]);
      expect(param.default).toBe("order-1");
    });
  });

  describe("defineServerVariable", () => {
    it("should create a server variable definition", () => {
      const variable = defineServerVariable({
        enum: ["dev", "prod"],
        default: "dev",
        description: "Environment",
      });

      expect(variable.description).toBe("Environment");
      expect(variable.enum).toEqual(["dev", "prod"]);
      expect(variable.default).toBe("dev");
    });
  });
});
