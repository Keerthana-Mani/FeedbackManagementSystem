import Feedback from "../models/Feedback.js";

const serializeFeedback = (feedback) => {
  const result = feedback.get({ plain: true });
  result._id = result.id;
  delete result.id;
  return result;
};

export const getFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.findAll({ order: [["createdAt", "DESC"]] });
    res.json(feedbacks.map(serializeFeedback));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load feedback" });
  }
};

export const createFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create(req.body);
    res.status(201).json(serializeFeedback(feedback));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create feedback" });
  }
};

export const updateFeedback = async (req, res) => {
  try {
    const existingFeedback = await Feedback.findByPk(req.params.id);
    const feedback = existingFeedback && await existingFeedback.update(req.body);
    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }
    res.json(serializeFeedback(feedback));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update feedback" });
  }
};
