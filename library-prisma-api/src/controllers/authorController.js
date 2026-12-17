
import {
  getAuthors,
  getAuthorById,
  addAuthor,
  editAuthor
} from '../services/authorService.js';

export const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await getAuthors();
    return res.status(200).json(authors);
  } catch (error) {
    next(error);
  }
};

export const getSingleAuthor = async (req, res, next) => {
  try {
    const author = await getAuthorById(Number(req.params.id));

    if (!author) {
      return res.status(404).json({
        message: 'Author not found'
      });
    }

    return res.status(200).json(author);
  } catch (error) {
    next(error);
  }
};

export const createAuthor = async (req, res, next) => {
  try {
    const author = await addAuthor(req.body);
    return res.status(201).json(author);
  } catch (error) {
    next(error);
  }
};

export const updateAuthor = async (req, res, next) => {
  try {
    const author = await editAuthor(
      Number(req.params.id),
      req.body
    );

    return res.status(200).json(author);
  } catch (error) {
    next(error);
  }
};
