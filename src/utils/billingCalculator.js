/**
 * Centralized Cart Billing & Tax Breakdown Calculator for WeSoft UserWebsite.
 * Delegates shared billing math to `./billingCalculatorCore.js`.
 */
import { computeCoreCartBilling } from "./billingCalculatorCore.js";

export const computeCartBilling = (
  items,
  payload,
  selectedOrderType = null,
  appliedCoupon = null,
  appliedMembership = null,
  appliedReward = null
) =>
  computeCoreCartBilling(items, payload, selectedOrderType, appliedCoupon, {
    appliedMembership,
    appliedReward,
  });
