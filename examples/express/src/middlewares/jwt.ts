import {
	createTransformRecord,
	type Middleware,
} from "controller-abstractions";
import type * as Express from "express";

import type { AuthContext, DummyContext, ServiceBindings } from "~/bindings";

export const jwtMiddleware: Middleware<
	Express.Request,
	// this middleware depends on dummyMiddleware for some reason
	DummyContext,
	ServiceBindings,
	AuthContext
> = (i) =>
	// ><>
	createTransformRecord(i, { user: null });
