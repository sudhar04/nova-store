import { Request, Response } from "express";
import OrderModel, {
  OrderProduct,
} from "../models/orderModel";

export const createOrder = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { items, shippingAddress } = req.body;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      typeof shippingAddress !== "string" ||
      !shippingAddress.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Valid items and shipping address are required",
      });
      return;
    }

    const validItems = items.every(
      (item: any) =>
        Number.isInteger(item.productId) &&
        item.productId > 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 100
    );

    if (!validItems) {
      res.status(400).json({
        success: false,
        message: "Each item must have a valid productId and quantity",
      });
      return;
    }

    const normalizedItems: OrderProduct[] = items.map(
      (item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
      })
    );

    const orderId = await OrderModel.createOrder(
      userId,
      normalizedItems,
      shippingAddress.trim()
    );

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId,
    });
  } catch (error) {
    console.error("Create order error:", error);

    res.status(400).json({
      success: false,
      message: "Unable to place order. Check product details.",
    });
  }
};

export const getMyOrders = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const orders = await OrderModel.getOrdersByUser(userId);

    const ordersWithItems = await Promise.all(
      orders.map(async (order) => ({
        ...order,
        items: await OrderModel.getOrderItems(order.id),
      }))
    );

    res.status(200).json({
      success: true,
      count: ordersWithItems.length,
      orders: ordersWithItems,
    });
  } catch (error) {
    console.error("Fetch orders error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch orders",
    });
  }
};
