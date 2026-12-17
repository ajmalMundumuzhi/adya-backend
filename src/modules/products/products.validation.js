const { z } = require("zod");

const sizeOptionSchema = z.object({
  size: z.string().trim().min(1, "Size is required"),

  sku: z.string().trim().optional(),

  price: z.coerce.number().nonnegative(),

  compareAtPrice: z.coerce
    .number()
    .nonnegative()
    .nullable()
    .optional(),

  weightGrams: z.coerce.number().int().positive({
    message: "Weight must be greater than 0 grams"
  }),

  stock: z.coerce.number().int().nonnegative().default(0),

  isActive: z.boolean().default(true)
});

const productVariantSchema = z.object({
  color: z.string().trim().min(1, "Colour is required"),

  images: z.array(z.string().url()).default([]),

  sizes: z.array(sizeOptionSchema).min(1),

  isActive: z.boolean().default(true)
});

// Product fields without default values.
// This prevents partial updates from resetting existing data.
const productFields = {
  name: z.string().trim().min(1),

  slug: z.string().trim().optional(),

  description: z.string().optional(),

  categoryId: z.string().nullable().optional(),

  subcategoryIds: z.array(z.string()).optional(),

  offerId: z.string().nullable().optional(),

  isActive: z.boolean(),

  isBestSeller: z.boolean(),

  isNewArrival: z.boolean(),

  isOnSale: z.boolean(),

  isSoldOut: z.boolean(),

  details: z.record(z.string(), z.unknown()).optional(),

  variants: z.array(productVariantSchema).min(1)
};

// Product creation validation
const createProductSchema = z.object({
  ...productFields,

  description: z.string().optional().default(""),

  subcategoryIds: z.array(z.string()).optional().default([]),

  isActive: z.boolean().default(true),

  isBestSeller: z.boolean().default(false),

  isNewArrival: z.boolean().default(false),

  isOnSale: z.boolean().default(false),

  isSoldOut: z.boolean().default(false),

  details: z.record(
    z.string(),
    z.unknown()
  ).optional().default({})
});

// Product update validation.
// Only submitted fields will be updated.
const updateProductSchema = z.object(
  productFields
).partial();

// Independent storefront label validation
const updateProductLabelsSchema = z.object({
  isBestSeller: z.boolean().optional(),

  isNewArrival: z.boolean().optional(),

  isOnSale: z.boolean().optional(),

  isSoldOut: z.boolean().optional()
})
.strict()
.refine(
  (data) =>
    Object.values(data).some(
      (value) => typeof value === "boolean"
    ),
  {
    message: "At least one product label must be provided"
  }
);

module.exports = {
  createProductSchema,
  updateProductSchema,
  updateProductLabelsSchema
};