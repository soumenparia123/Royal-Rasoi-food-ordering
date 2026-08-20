import { asyncHandler } from "../middleware/asyncHandler.js";
import User from "../models/User.js";
import Order from "../models/Order.js";
import Food from "../models/Food.js";

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, data: users });
});

// @desc    Update a user (block/unblock, change role, etc.)
// @route   PUT /api/users/:id
// @access  Private/Admin
export const updateUser = asyncHandler(async (req, res) => {
  const { blocked, role, name, phone } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  if (blocked !== undefined) user.blocked = blocked;
  if (role) user.role = role;
  if (name) user.name = name;
  if (phone) user.phone = phone;
  await user.save();
  res.json({ success: true, data: user });
});

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json({ success: true, message: "User deleted" });
});

// @desc    Admin dashboard summary stats
// @route   GET /api/users/admin/stats
// @access  Private/Admin
export const getAdminStats = asyncHandler(async (req, res) => {
  const [totalOrders, totalCustomers, totalFoods, orders] = await Promise.all([
    Order.countDocuments(),
    User.countDocuments({ role: "customer" }),
    Food.countDocuments(),
    Order.find({ status: { $ne: "Cancelled" } }, "total status"),
  ]);
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status !== "Delivered").length;

  res.json({
    success: true,
    data: { totalOrders, totalCustomers, totalFoods, revenue, pendingOrders },
  });
});
