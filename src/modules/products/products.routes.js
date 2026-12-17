const express = require("express");
const controller = require("./products.controller");
const { requireAdmin } = require("../../middleware/auth");
const upload = require("../../middleware/upload");

const router = express.Router();

// Public product listing
router.get("/", controller.list);

// Admin product image upload
router.post(
  "/upload-image",
  requireAdmin,
  upload.array("images", 10),
  controller.uploadProductImage
);

// Public product details
router.get("/:id", controller.getById);

// Admin product creation
router.post(
  "/",
  requireAdmin,
  controller.create
);

// Admin storefront label updates
router.patch(
  "/:id/labels",
  requireAdmin,
  controller.updateLabels
);

// Admin product update
router.patch(
  "/:id",
  requireAdmin,
  controller.update
);

// Admin product deletion
router.delete(
  "/:id",
  requireAdmin,
  controller.deactivate
);

module.exports = router;