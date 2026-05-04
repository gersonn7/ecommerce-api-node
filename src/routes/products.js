import express from "express";
import ProductsControllers from "../controllers/products.js";


const productsRouter = express.Router();

const productsControllers = new ProductsControllers();

productsRouter.get("/", async(req, res)=>{
  const { sucess, statusCode, body  } = await productsControllers.getProducts();
  res.status(statusCode).send( {sucess, statusCode, body} )
})

productsRouter.get("/availables/", async(req, res)=>{
  const { sucess, statusCode, body  } = await productsControllers.getAvailableProducts();
  res.status(statusCode).send( {sucess, statusCode, body} )
})

productsRouter.post("/", async (req, res) => {
  const { sucess, statusCode, body  } = await productsControllers.addProduct(req.body);
  res.status(statusCode).send( {sucess, statusCode, body} )
})

productsRouter.delete("/:id", async (req, res) => {
  const { sucess, statusCode, body  } = await productsControllers.deleteProduct(req.params.id);
  res.status(statusCode).send( {sucess, statusCode, body} )
})

productsRouter.put("/:id", async (req, res) => {
  const { sucess, statusCode, body  } = await productsControllers.updateProduct(req.params.id, req.body);
  res.status(statusCode).send( {sucess, statusCode, body} )
})

export default productsRouter;