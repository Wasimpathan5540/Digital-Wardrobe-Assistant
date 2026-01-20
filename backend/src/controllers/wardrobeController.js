const WardrobeItem = require("../models/WardrobeItem");

// ADD ITEM
const addItem = async (req, res) => {
  try {
    const item = await WardrobeItem.create({
      user: req.user,
      ...req.body,
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL ITEMS (user specific)
const getItems = async (req, res) => {
  try {
    const items = await WardrobeItem.find({ user: req.user });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE ITEM
const updateItem = async (req, res) => {
  try {
    const item = await WardrobeItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      req.body,
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE ITEM
const deleteItem = async (req, res) => {
  try {
    const item = await WardrobeItem.findOneAndDelete({
      _id: req.params.id,
      user: req.user,
    });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// FILTER ITEMS BY SEASON & OCCASION
const filterItems = async (req, res) => {
  try {
    const { season, occasion } = req.query;

    let filter = { user: req.user };

    if (season) filter.season = season;
    if (occasion) filter.occasion = occasion;

    const items = await WardrobeItem.find(filter);
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// OUTFIT SUGGESTION
const suggestOutfit = async (req, res) => {
  try {
    const { season, occasion } = req.query;

    const items = await WardrobeItem.find({
      user: req.user,
      ...(season && { season }),
      ...(occasion && { occasion }),
    });

    const top = items.find(i => i.type === "shirt" || i.type === "jacket");
    const bottom = items.find(i => i.type === "jeans" || i.type === "pants");
    const shoes = items.find(i => i.type === "shoes");

    if (!top || !bottom || !shoes) {
      return res.status(400).json({
        message: "Not enough items to suggest an outfit",
      });
    }

    res.json({ top, bottom, shoes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// DASHBOARD STATS
const dashboardStats = async (req, res) => {
  try {
    const total = await WardrobeItem.countDocuments({ user: req.user });

    const byType = await WardrobeItem.aggregate([
      { $match: { user: req.user } },
      { $group: { _id: "$type", count: { $sum: 1 } } },
    ]);

    res.json({ total, byType });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addItem, getItems, updateItem, deleteItem,filterItems,suggestOutfit,dashboardStats, };
