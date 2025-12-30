import { overlayToggler } from "./loader.js";

export const req = async (url) => {
  try {
    // LOADER BOSHLANADI
    overlayToggler(true);
    const req = await fetch(url);
    if (!req.ok) {
      throw new Error("Something went wrong");
    }
    const data = await req.json();

    // lOADER TUGAYDI
    return data;
  } catch (error) {
    console.log(error.message);
  } finally {
    overlayToggler(false);
  }
};
