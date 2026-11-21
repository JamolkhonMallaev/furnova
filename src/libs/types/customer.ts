import { ObjectId } from "mongoose";
import { CustomerStatus, CustomerType } from "../enums/customer.enum"; // @ts-ignore
import { Request } from "express"; // @ts-ignore
import { Session } from "express-session";

export interface Customer {
  _id: ObjectId;
  customerType: CustomerType;
  status: CustomerStatus;
  name: string;
  phone: string;
  password?: string;
  address?: string;
  description?: string;
  image?: string;
  points: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerInput {
  customerType?: CustomerType;
  status?: CustomerStatus;
  name: string;
  phone: string;
  password: string;
  address?: string;
  description?: string;
  image?: string;
  points?: number;
}

export interface LoginInput {
  name: string;
  password: string;
}

export interface CustomerUpdateInput {
  _id: ObjectId;
  status?: CustomerStatus;
  name?: string;
  phone?: string;
  password?: string;
  address?: string;
  description?: string;
  image?: string;
}

export interface ExtendedRequest extends Request {
  customer: Customer; // @ts-ignore
  file: Express.Multer.File; // @ts-ignore
  files: Express.Multer.File[];
}

export interface AdminRequest extends Request {
  customer: Customer;
  session: Session & { customer: Customer }; // @ts-ignore
  file: Express.Multer.File; // @ts-ignore
  files: Express.Multer.File[];
}
