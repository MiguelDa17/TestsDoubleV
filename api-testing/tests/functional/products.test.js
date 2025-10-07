import axios from "axios";
import { expect } from "chai";

const baseUrl = "https://fakestoreapi.com";

describe("API Testing - Your Store", () => {
  let createdProductId;

  it("1-Deberiaa obtener todos los productos de la categoria 'electronics'", async () => {
    const res = await axios.get(`${baseUrl}/products/category/electronics`);
    expect(res.status).to.equal(200);
    expect(res.data).to.be.an("array");
    expect(res.data[0]).to.have.property("category", "electronics");
  });

  it("2-Deberia obtener los datos de un producto especifico", async () => {
    const res = await axios.get(`${baseUrl}/products/5`);
    expect(res.status).to.equal(200);
    expect(res.data).to.have.property("id", 5);
    expect(res.data).to.have.property("title");
  });

  it("3-Deberia crear un nuevo producto", async () => {
    const newProduct = {
      title: "QA Test Product",
      price: 199.99,
      description: "Producto creado durante prueba tecnica",
      image: "https://placeimg.com/640/480/tech",
      category: "electronics",
    };

    const res = await axios.post(`${baseUrl}/products`, newProduct);
    expect(res.status).to.equal(201);
    expect(res.data).to.have.property("id");
    createdProductId = res.data.id;
    console.log(`Producto creado con ID: ${createdProductId}`);
  });

  it("4-Deberia actualizar la imagen del producto creado", async function () {
    if (!createdProductId) this.skip(); 

    const updatedData = { image: "https://placeimg.com/640/480/nature" };
    const res = await axios.put(`${baseUrl}/products/${createdProductId}`, updatedData);
    expect(res.status).to.equal(200);
    expect(res.data).to.have.property("image", updatedData.image);
    console.log(`Imagen actualizada para producto ID: ${createdProductId}`);
  });
});
