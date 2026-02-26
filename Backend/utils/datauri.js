import DataUriParser from "datauri/parser.js";
import path from "path";

const parser = new DataUriParser();

const getDataUri = (file) => {
  if (!file) {
    throw new Error("No file received");
  }

  if (!file.originalname || !file.buffer) {
    throw new Error("Invalid file object");
  }

  const extName = path.extname(file.originalname);
  return parser.format(extName, file.buffer);
};

export default getDataUri;

