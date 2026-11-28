import Company from "../models/Company.js";

const serializeCompany = (company) => {
  const result = company.get({ plain: true });
  result._id = result.id;
  delete result.id;
  return result;
};

export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.findAll();
    res.json(companies.map(serializeCompany));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load companies" });
  }
};

export const createCompany = async (req, res) => {
  try {
    const company = await Company.create(req.body);
    res.status(201).json(serializeCompany(company));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create company" });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findByPk(req.params.id);
    const updated = company && await company.update(req.body);
    if (!updated) {
      return res.status(404).json({ message: "Company not found" });
    }
    res.json(serializeCompany(updated));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update company" });
  }
};

export const deleteCompany = async (req, res) => {
  try {
    const deleted = await Company.findByPk(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Company not found" });
    }
    await deleted.destroy();
    res.json({ message: "Company removed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete company" });
  }
};
