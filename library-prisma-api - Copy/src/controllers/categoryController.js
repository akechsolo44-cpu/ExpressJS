
import {
  getCategories,
  getCategoryById,
  addCategory,
  editCategory
} from '../services/categoryService.js';

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await getCategories();
    return res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};

export const getSingleCategory = async (req, res, next) => {
  try {
    const category = await getCategoryById(Number(req.params.id));

    if (!category) {
      return res.status(404).json({
        message: 'Category not found'
      });
    }

    return res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const category = await addCategory(req.body);
    return res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const category = await editCategory(
      Number(req.params.id),
      req.body
    );

    return res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};
