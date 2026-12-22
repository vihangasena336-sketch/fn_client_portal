import { Router } from "express";
import acrSyncRouter from "../modules/acr/acr.routes.js";
import adminPropertyRouter from "../modules/property/admin-property.routes.js";
import adminUsersRouter from "../modules/users/admin-users.routes.js";
import bqtSyncRouter from "../modules/bqt/bqt.routes.js";
import authRouter from "../modules/auth/auth.routes.js";
import foSyncRouter from "../modules/fo/fo.routes.js";
import finSyncRouter from "../modules/fin/fin.routes.js";
import gsSyncRouter from "../modules/gs/gs.routes.js";
import hkSyncRouter from "../modules/hk/hk.routes.js";
import healthRouter from "../modules/health.routes.js";
import hrSyncRouter from "../modules/hr/hr.routes.js";
import mntSyncRouter from "../modules/mnt/mnt.routes.js";
import mmSyncRouter from "../modules/mm/mm.routes.js";
import posSyncRouter from "../modules/pos/pos.routes.js";
import propertyRouter from "../modules/property/property.routes.js";
import usersRouter from "../modules/users/users.routes.js";

const apiRouter = Router();

apiRouter.use(healthRouter);
apiRouter.use(authRouter);
apiRouter.use(adminPropertyRouter);
apiRouter.use(adminUsersRouter);
apiRouter.use(propertyRouter);
apiRouter.use(usersRouter);
apiRouter.use(foSyncRouter);
apiRouter.use(finSyncRouter);
apiRouter.use(hrSyncRouter);
apiRouter.use(mntSyncRouter);
apiRouter.use(posSyncRouter);
apiRouter.use(acrSyncRouter);
apiRouter.use(hkSyncRouter);
apiRouter.use(bqtSyncRouter);
apiRouter.use(mmSyncRouter);
apiRouter.use(gsSyncRouter);

export default apiRouter;
