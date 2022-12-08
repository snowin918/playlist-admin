import Product from '../../models/Product';
import Cart from '../../models/Cart';
import connectDb from '../../utils/connectDb';
import objectId from '../../utils/generateObject';
import shortid from 'shortid';
import { verifyToken } from '../../utils/verify';

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case 'GET':
      await handleGetRequest(req, res);
      break;
    case 'POST':
      await handlePostRequest(req, res);
      break;
    case 'PUT':
      await handlePutRequest(req, res);
      break;
    case 'DELETE':
      await handleDeleteRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  const { _id, type } = req.query;

  let product = await Product.findOne({ _id });

  if (!('authorization' in req.headers)) {
    return res.status(200).json({ product });
  } else {
    try {
      await verifyToken(req);

      return res.status(200).json({ product });
    } catch (error) {
      console.error(error);
      return res.status(403).send('Please login again');
    }
  }
}

async function handlePostRequest(req, res) {
  const { name, price, description, mediaUrl } = req.body;
  try {
    if (!name || !price || !description || !mediaUrl) {
      return res.status(422).send('Product missing one or more fields');
    }

    const product = await new Product({
      _id: objectId(),
      name,
      price,
      description,
      mediaUrl,
      sku: shortid.generate(),
      partnerProduct: true,
      owner: 'partner@rangetrainerpro.com',
    }).save();

    await new ActivityFeed({
      _id: objectId(),
      user: 'partner@gmail.com',
      message: 'You have created product named ' + name + ' .',
      mediaUrl: mediaUrl,
      userUrl: partner.mediaUrl,
    }).save();

    return res.status(201).json(product);
  } catch (error) {
    console.error(error);
    return res.status(500).send('Server error in creating product');
  }
}

async function handleDeleteRequest(req, res) {
  const { _id } = req.query;
  try {
    // 1) Delete product by id
    await Product.findOneAndDelete({ _id });
    // 2) Remove product from all carts, referenced as 'product'
    await Cart.updateMany(
      { 'products.product': _id },
      { $pull: { products: { product: _id } } }
    );
    return res.status(204).json({});
  } catch (error) {
    console.error(error);
    return res.status(500).send('Error deleting product');
  }
}

async function handlePutRequest(req, res) {
  const { _id, name, price, description, mediaUrl } = req.body;

  try {
    if (!name || !price || !description) {
      return res.status(422).send('Product missing one or more fields');
    }

    let product = await Product.findOne({ _id });
    if (mediaUrl && mediaUrl != product.mediaUrl) product.mediaUrl = mediaUrl;
    if (name != product.name) product.name = name;
    if (price != product.price) product.price = price;
    if (description != product.description) product.description = description;

    try {
      await product.save();
    } catch (error) {
      console.log(error);
    }
    return res.status(200).json('Product updated.');
  } catch (error) {
    console.error(error);
    return res.status(403).send('Please login again');
  }
}
