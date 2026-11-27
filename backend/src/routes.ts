import { Response, Request, Router } from "express";
import multer from "multer";
import uploadConfig from './config/multer'
import { CreateUserController } from "./controllers/user/CreateUserController";
import { validateSchema } from "./middlewares/validateSchamas";
import { authUserSchema, createUserSchema } from "./schemas/userSchemas";
import { AuthUserController } from "./controllers/user/AuthUserController";
import { DetailUserController } from "./controllers/user/DetailUserController";
import { isAuthenticated } from "./middlewares/isAuthenticated";
import { isAdmin } from "./middlewares/isAdmin";
import { CreateServiceController } from "./controllers/Service/CreateServiceController";
import { ListServiceController } from "./controllers/Service/ListServiceController";
import { createServiceSchema, listServiceSchema, updateServiceSchema } from "./schemas/serviceSchemas";
import { DeleteServiceController } from "./controllers/Service/DeleteServiceController";
import { ListOrderController } from "./controllers/order/ListOrderController";
import { CreateOrderController } from "./controllers/order/CreateOrderController";
import { addItemSchema, createOrderSchema, createClientOrderSchema, deleteSchema, detailOrderSchema, finishSchema, removeItemSchema, sendOrderSchema } from "./schemas/orderSchema";
import { AddItemOrderController } from "./controllers/order/AddItemOrderController";
import { RemoveItemOrderController } from "./controllers/order/RemoveItemOrderController";
import { DetailOrderController } from "./controllers/order/DetailOrderController";
import { SendOrderController } from "./controllers/order/SendOrderController";
import { FinishOrderController } from "./controllers/order/FishOrderController";
import { DeleteOrderController } from "./controllers/order/DeleteOrderController";
import { CreatePaymentController } from "./controllers/Payment/CreatePaymentController";
import { DetailPaymentController } from "./controllers/Payment/DetailPaymentController";
import { createPaymentSchema, detailPaymentSchema, listPaymentSchema } from "./schemas/paymentSchema";
import { ListUserController } from "./controllers/user/ListUserController";
import { ListPaymentController } from "./controllers/Payment/ListPaymentController";
import { ExportReportController } from "./controllers/ExportReport/ExportReportController";
import { isStaff } from "./middlewares/isStaff";
import { ManageUserController } from "./controllers/user/ManageUserController";
import { UpdateProfileController } from "./controllers/user/UpdateProfileController";
import { UpdateUserRoleController } from "./controllers/user/UpdateUserRoleController";
import { UpdateManagedUserController } from "./controllers/user/UpdateManagedUserController";
import { DeleteUserController } from "./controllers/user/DeleteUserController";
import { UpdateServiceController } from "./controllers/Service/UpdateServiceController";
import { ClientOrdersController } from "./controllers/order/ClientOrdersController";
import { manageUserSchema, updateProfileSchema, updateUserRoleSchema, updateManagedUserSchema } from "./schemas/userSchemas";

const router = Router();
const upload = multer(uploadConfig);

router.post("/users", validateSchema(createUserSchema), new CreateUserController().handle);

router.post("/session", validateSchema(authUserSchema), new AuthUserController().handle)

router.get("/me", isAuthenticated, new DetailUserController().handle)
router.patch("/me", isAuthenticated, validateSchema(updateProfileSchema), new UpdateProfileController().handle)
router.post("/users/manage", isAuthenticated, isAdmin, validateSchema(manageUserSchema), new ManageUserController().handle)
router.patch("/users/role", isAuthenticated, isAdmin, validateSchema(updateUserRoleSchema), new UpdateUserRoleController().handle)
router.patch("/users", isAuthenticated, isAdmin, validateSchema(updateManagedUserSchema), new UpdateManagedUserController().handle)
router.delete("/users", isAuthenticated, isAdmin, new DeleteUserController().handle)

router.get("/users", isAuthenticated, isAdmin, new ListUserController().handle)

router.post("/service", isAuthenticated, isAdmin, upload.single('file'), validateSchema(createServiceSchema), new CreateServiceController().handle)

router.get("/services", isAuthenticated, validateSchema(listServiceSchema), new ListServiceController().handle)

router.patch("/service", isAuthenticated, isAdmin, upload.single("file"), validateSchema(updateServiceSchema), new UpdateServiceController().handle)
router.delete("/service", isAuthenticated, isAdmin, new DeleteServiceController().handle)

// Pedidos criados e consultados pelo próprio cliente
const clientOrdersController = new ClientOrdersController();
router.post("/client/orders", isAuthenticated, validateSchema(createClientOrderSchema), clientOrdersController.create);
router.get("/client/orders", isAuthenticated, clientOrdersController.list);

//Rotas Order
router.post("/order", isAuthenticated, isStaff, validateSchema(createOrderSchema), new CreateOrderController().handle);

router.get("/orders", isAuthenticated, isStaff, new ListOrderController().handle)

router.post("/order/add", isAuthenticated, isStaff, validateSchema(addItemSchema), new AddItemOrderController().handle)

router.delete("/order/remove", isAuthenticated, isStaff, validateSchema(removeItemSchema), new RemoveItemOrderController().handle);

router.get("/order/detail", isAuthenticated, isStaff, validateSchema(detailOrderSchema), new DetailOrderController().handle);

router.put("/order/send", isAuthenticated, isStaff, validateSchema(sendOrderSchema), new SendOrderController().handle);

router.put("/order/finish", isAuthenticated, isStaff, validateSchema(finishSchema), new FinishOrderController().handle)

router.delete("/order", isAuthenticated, isStaff, validateSchema(deleteSchema), new DeleteOrderController().handle);

router.post("/payment", isAuthenticated, isStaff, validateSchema(createPaymentSchema), new CreatePaymentController().handle);

router.get("/payment/detail", isAuthenticated, isStaff, validateSchema(detailPaymentSchema), new DetailPaymentController().handle);

router.get("/payments", isAuthenticated, isStaff, validateSchema(listPaymentSchema), new ListPaymentController().handle);

router.get("/report", isAuthenticated, isAdmin, new ExportReportController().handle);

export {router};