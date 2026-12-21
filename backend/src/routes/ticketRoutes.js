import express from "express";
import authorizeRoles from "../middleware/roleMiddleware.js";

import {
    getTickets,
    getTicketById,
    createTicket,
    updateTicket,
    updateTicketStatus,
    deleteTicket
} from "../controllers/ticketController.js";

const router = express.Router();

router.get("/", getTickets);
router.post("/", createTicket);
router.get("/:id", getTicketById);
router.put("/:id", updateTicket);
router.patch("/:id/status", updateTicketStatus);
router.delete("/:id", authorizeRoles("admin"), deleteTicket);

export default router;