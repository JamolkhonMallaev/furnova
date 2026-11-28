import { ExtendedRequest } from "../libs/types/customer";
import { T } from "../libs/types/common"; // @ts-ignore
import { Response } from "express";
import Errors, { HttpCode } from "../libs/Errors";
import OrderService from "../models/Order.service";
import { OrderInquiry, OrderUpdateInput } from "../libs/types/order";
import { OrderStatus } from "../libs/enums/order.enum";

const orderService = new OrderService();

const orderController: T = {};

orderController.createOrder = async (req: ExtendedRequest, res: Response) => {
  try {
    console.log("[createOrder] API ishga tushdi!"); // @ts-ignore
    const result = await orderService.createOrder(req.customer, req.body);

    res.status(HttpCode.CREATED).json(result);
  } catch (err) {
    console.error("Error, createOrder", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standart);
  }
};

orderController.getMyOrders = async (req: ExtendedRequest, res: Response) => {
  try {
    console.log("[getMyOrders] API ishga tushdi!"); // @ts-ignore
    const { page, limit, orderStatus } = req.query;
    const inquiry: OrderInquiry = {
      page: Number(page),
      limit: Number(limit),
      orderStatus: orderStatus as OrderStatus,
    };

    const result = await orderService.getMyOrders(req.customer, inquiry);

    res.status(HttpCode.CREATED).json(result);
  } catch (err) {
    console.error("Error, getMyOrders", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standart);
  }
};

orderController.updateOrder = async (req: ExtendedRequest, res: Response) => {
  try {
    console.log("[updateOrder] API ishga tushdi!"); // @ts-ignore
    const input: OrderUpdateInput = req.body;
    const result = await orderService.updateOrder(req.customer, input);

    res.status(HttpCode.OK).json(result);
  } catch (err) {
    console.error("Error, updateOrder", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standart);
  }
};

export default orderController;
