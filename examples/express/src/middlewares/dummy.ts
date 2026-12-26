import {
	createTransformRecord,
	type Middleware,
} from "controller-abstractions";
import type * as Express from "express";
import type { DummyContext, ServiceBindings } from "~/bindings";

export const dummyMiddleware: Middleware<
	Express.Request,
	any,
	ServiceBindings,
	DummyContext
> = (i) =>
	// ><>
	createTransformRecord(i, { meow: true });
