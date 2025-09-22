const Job = require("../models/Job");

exports.createJob = async (req, res) => {
  const job = await Job.create({ ...req.body, postedBy: req.user.id });
  res.status(201).json(job);
};

exports.getJobs = async (req, res) => {
  const jobs = await Job.find().populate("postedBy", "name email");
  res.json(jobs);
};

exports.updateJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job || job.postedBy.toString() !== req.user.id) {
    return res.status(403).json({ msg: "Not authorized" });
  }
  const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job || job.postedBy.toString() !== req.user.id) {
    return res.status(403).json({ msg: "Not authorized" });
  }
  await job.remove();
  res.json({ msg: "Job deleted" });
};